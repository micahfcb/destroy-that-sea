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

test("a lost boss fight starts again once with full hearts, then the swim is lost", () => {
  const sea = atBoss(["puffer"], 1);
  const seen: string[] = [];
  const losses: number[] = [];
  let hearts = 3;
  for (let i = 0; i < 60 * 400 && sea.phase !== "lost"; i++) {
    stepSwim(sea, REST, STEP);
    for (const e of sea.events) if (e.type === "phase" || e.type === "lost") seen.push(e.type === "phase" ? e.phase : "end");
    sea.events.length = 0;
    if (sea.me.hearts > hearts) losses.push(sea.retries);
    hearts = sea.me.hearts;
  }
  assert.deepEqual(seen, ["boss", "bossIntro", "boss", "end", "lost"]);
  assert.deepEqual(losses, [0]);
  const { z } = sea.me;
  for (let i = 0; i < 240; i++) stepSwim(sea, REST, STEP);
  assert.ok(sea.me.speed < 0.1 && sea.me.z - z < 8, "the swimmer comes to rest");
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
