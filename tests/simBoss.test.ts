// The boss frame and every boss in the list.
import { test } from "node:test";
import assert from "node:assert/strict";
import { FLOOR, HALF_WIDTH, STEP, SURFACE, type BossId, type SwimEvent } from "../src/contract.ts";
import { BOSSES } from "../src/sim/bosses/index.ts";
import { pilot, skipTo, stepSwim, type Skill } from "../src/sim/index.ts";
import { BODY } from "../src/sim/rules.ts";
import type { Sea } from "../src/sim/state.ts";
import { newSea, REST } from "./simTools.ts";

function atBoss(bosses: BossId[], seed: number): Sea {
  const sea = newSea({ bosses, seed });
  skipTo(sea, "boss");
  sea.events.length = 0;
  return sea;
}

function fight(sea: Sea, skill: Skill, seen: (e: SwimEvent) => void = () => {}): void {
  while (!sea.arrived && sea.phase !== "lost" && sea.time < 500) {
    stepSwim(sea, pilot(sea, skill), STEP);
    sea.events.forEach(seen);
    sea.events.length = 0;
  }
}

for (const id of Object.keys(BOSSES) as BossId[]) {
  test(`${id}: shows its trick safely, then has three stages and leaves`, () => {
    const sea = atBoss([id], 3);
    for (let i = 0; sea.phase === "bossIntro"; i++) {
      assert.ok(i < 60 * 15, "the intro ends");
      stepSwim(sea, REST, STEP);
      assert.equal(sea.me.hearts, 3);
    }
    sea.events.length = 0;
    const stages: number[] = [], phases: string[] = [];
    let money = 0;
    fight(sea, "strong", (e) => {
      if (e.type === "bossStage") stages.push(sea.boss!.stage);
      if (e.type === "phase") phases.push(e.phase);
      if (e.type === "coin" && sea.phase === "bossOut") money += e.money;
      if (e.type === "arrive") assert.equal(e.money, sea.money);
    });
    assert.deepEqual(stages, [0, 1, 2]);
    assert.deepEqual(phases, ["bossOut", "arrival"]);
    assert.ok(money >= 10, `the shower gave ${money}`);
    assert.equal(sea.boss, null);
  });

  test(`${id}: every attack follows a sign of at least 1.5 s`, () => {
    const { stages } = BOSSES[id]!;
    assert.equal(stages.length, 3);
    for (const acts of stages) {
      acts.forEach((act, i) => {
        const before = acts[(i + acts.length - 1) % acts.length];
        if (act.attack) assert.ok(before.tell && before.long >= 1.5, act.name);
      });
      assert.ok(acts.some((act) => act.attack));
    }
  });

  test(`${id}: nothing it throws arrives sooner than people can see it`, () => {
    for (let seed = 1; seed <= 8; seed++) {
      const sea = atBoss([id], seed);
      const born = new Map<number, number>();
      while (sea.phase !== "arrival" && sea.phase !== "lost" && sea.time < 200) {
        stepSwim(sea, pilot(sea, "average"), STEP);
        for (const b of sea.bubbles) {
          if (!b.foe) continue;
          if (!born.has(b.id)) born.set(b.id, sea.time);
          if (Math.abs(b.z - sea.me.z) < 1) assert.ok(sea.time - born.get(b.id)! >= 1.15, "thrown things fly long enough");
        }
        sea.events.length = 0;
      }
    }
  });
}

for (const id of Object.keys(BOSSES) as BossId[]) {
  test(`${id}: whatever it throws, a safe place is one short move away`, () => {
    for (let seed = 1; seed <= 12; seed++) {
      const sea = atBoss([id], seed);
      const known = new Set<number>();
      while (sea.phase !== "arrival" && sea.phase !== "lost" && sea.time < 200) {
        stepSwim(sea, pilot(sea, seed % 2 ? "weak" : "strong"), STEP);
        sea.events.length = 0;
        const fresh = sea.bubbles.filter((b) => b.foe && !known.has(b.id));
        if (!fresh.length) continue;
        fresh.forEach((b) => known.add(b.id));
        const lands = sea.bubbles.filter((b) => b.foe).map((b) => {
          const time = (b.z - sea.me.z) / (sea.me.speed - b.vz);
          return { x: b.x + b.vx * time, y: b.y + b.vy * time, r: b.r };
        });
        assert.ok(nearestSafe(sea.me.x, sea.me.y, lands) <= 3, `seed ${seed} from ${sea.me.x.toFixed(1)}, ${sea.me.y.toFixed(1)}`);
      }
    }
  });
}

/** Metres to the nearest place in the path that nothing hits, with a hand's width to spare. */
function nearestSafe(x: number, y: number, lands: { x: number; y: number; r: number }[]): number {
  let least = Infinity;
  for (let px = -HALF_WIDTH; px <= HALF_WIDTH; px += 0.25) {
    for (let py = FLOOR; py <= SURFACE; py += 0.25) {
      const free = lands.every((l) => Math.abs(l.x - px) > BODY.x + l.r + 0.1 || Math.abs(l.y - py) > BODY.y + l.r + 0.1);
      if (free) least = Math.min(least, Math.hypot(px - x, py - y));
    }
  }
  return least;
}

test("a lost boss fight starts again in the stage that was reached, with full hearts, as often as needed", () => {
  const sea = atBoss(["puffer"], 1);
  while (sea.fight!.turn < 1 || sea.fight!.mode !== "stage") stepSwim(sea, pilot(sea, "strong"), STEP);
  assert.equal(sea.boss!.stage, 1);
  sea.events.length = 0;
  const seen: string[] = [], { z } = sea.me;
  let hearts = sea.me.hearts, losses = 0;
  sea.time = 0;
  while (losses < 5) {
    assert.ok(sea.time < 400, "it goes on");
    stepSwim(sea, REST, STEP);
    for (const e of sea.events) if (e.type === "phase" || e.type === "lost") seen.push(e.type === "phase" ? e.phase : "end");
    sea.events.length = 0;
    if (sea.me.hearts > hearts) {
      losses++;
      assert.deepEqual([sea.me.hearts, sea.me.breath, sea.boss!.stage], [3, 1, 1]);
      assert.ok(sea.boss!.left > 0.66 && sea.boss!.left < 0.67, "the bar keeps the first stage");
    }
    hearts = sea.me.hearts;
  }
  assert.deepEqual(seen, Array.from({ length: 5 }, (_, i) => (i ? ["boss", "bossIntro"] : ["bossIntro"])).flat());
  assert.ok(sea.me.z > z, "never back to the beach");
  fight(sea, "strong");
  assert.ok(sea.arrived, "and it can still be won");
});

test("a swim that is lost before the boss comes to rest", () => {
  const sea = newSea();
  while (sea.phase !== "lost") stepSwim(sea, REST, STEP);
  const { z } = sea.me;
  for (let i = 0; i < 240; i++) stepSwim(sea, REST, STEP);
  assert.ok(sea.me.speed < 0.1 && sea.me.z - z < 8);
});

test("puffer: every spike has passed before the mouth starts to open, also those that bubbles shook loose", () => {
  for (const skill of ["beginner", "tapper", "strong"] as const) {
    for (let seed = 1; seed <= 6; seed++) {
      const sea = atBoss(["puffer"], seed);
      let mouths = 0;
      while (!sea.arrived && sea.time < 200) {
        stepSwim(sea, pilot(sea, skill), STEP);
        for (const e of sea.events) {
          if (e.type !== "bossAct" || e.act !== "gulp") continue;
          mouths++;
          assert.ok(!sea.bubbles.some((b) => b.foe && b.age < 4 && b.z > sea.me.z - BODY.z - b.r), `${skill}, seed ${seed}, stage ${sea.boss!.stage}: ${sea.bubbles.filter((b) => b.foe).map((b) => (b.z - sea.me.z).toFixed(1))}`);
        }
        sea.events.length = 0;
      }
      assert.ok(mouths > 2);
    }
  }
});

test("puffer: bubbles at the swollen body bounce, never undo a hit, and shake one slow spike loose at most every 3 s", () => {
  const sea = atBoss(["puffer"], 2);
  let need = Infinity, stage = -1, bounces = 0, last = -9, loose = 0;
  const known = new Set<number>();
  while (sea.time < 150) {
    // It stays in line with the body and shoots all the time, and nothing hurts it.
    sea.me.safe = 9;
    sea.me.breath = 1;
    sea.wantX = sea.boss?.x ?? 0;
    sea.wantY = sea.boss?.y ?? -4;
    const act = sea.boss?.act;
    stepSwim(sea, { ...REST, shoot: act === "puffUp" }, STEP);
    if (sea.fight?.mode === "stage") {
      if (sea.fight.turn !== stage) [stage, need] = [sea.fight.turn, sea.fight.need];
      assert.ok(sea.fight.need <= need, "a hit stays a hit");
      need = sea.fight.need;
    }
    for (const b of sea.bubbles) {
      if (!b.foe || known.has(b.id)) continue;
      known.add(b.id);
      if (sea.boss!.act !== "puffUp") continue;
      loose++;
      assert.ok(sea.time - last >= 3, "not more often");
      assert.ok((b.z - sea.me.z) / (sea.me.speed - b.vz) > 1.6, "slow");
      last = sea.time;
    }
    bounces += sea.events.filter((e) => e.type === "bounce").length;
    sea.events.length = 0;
  }
  assert.ok(bounces > 20 && loose > 3, `${bounces} bounces, ${loose} spikes`);
});

test("two bosses of a mixed sea take turns", () => {
  const second: BossId = "walrus";
  const before = BOSSES[second];
  BOSSES[second] = { ...BOSSES.puffer!, id: second, create: (sea) => ({ ...BOSSES.puffer!.create(sea), id: second }) };
  try {
    const sea = atBoss(["puffer", second], 2);
    const order: string[] = [];
    fight(sea, "strong", (e) => { if (e.type === "bossStage") order.push(e.boss); });
    assert.deepEqual(order, ["puffer", second, "puffer", second]);
    assert.ok(sea.arrived);
  } finally {
    if (before) BOSSES[second] = before;
    else delete BOSSES[second];
  }
});
