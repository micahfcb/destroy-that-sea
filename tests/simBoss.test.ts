// The boss frame and every boss in the list.
import { test } from "node:test";
import assert from "node:assert/strict";
import { FLOOR, HALF_WIDTH, STEP, SURFACE, type BossId, type SwimEvent } from "../src/contract.ts";
import { bossCheckpoint, strike } from "../src/sim/boss.ts";
import { BOSSES } from "../src/sim/bosses/index.ts";
import { pilot, skipTo, stepSwim, type Skill } from "../src/sim/index.ts";
import { BEGINNER } from "../src/sim/pilot/index.ts";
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
  test(`${id}: the beginner reacts late and takes at most two looks at each cue`, () => {
    const sea = atBoss([id], 1);
    const cues = new Map<string, number>();
    let rolls = 0, skips = 0, wrongInputs = 0;
    while (sea.phase !== "lost" && sea.phase !== "arrival" && sea.time < 140) {
      const input = pilot(sea, "beginner", (d) => {
        assert.ok(d.input - d.observed >= BEGINNER.delay - 1e-8);
        const first = cues.get(d.cue);
        if (d.look === 1) {
          assert.equal(first, undefined);
          cues.set(d.cue, d.observed);
        } else {
          assert.ok(first !== undefined && d.observed - first >= 2.2 - 1e-8);
          cues.set(d.cue, Infinity);
        }
        if (d.outcome === "skip") assert.ok(!d.move && !d.press);
        skips += Number(d.outcome === "skip");
        wrongInputs += Number(d.outcome === "wrong" && (d.move || d.press));
        rolls++;
      });
      assert.ok(Math.hypot(input.dx, input.dy) <= BEGINNER.finger * STEP + 1e-8);
      stepSwim(sea, input, STEP);
      sea.events.length = 0;
    }
    assert.ok(rolls > 20 && skips > 0 && wrongInputs > 0);
  });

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

  test(`${id}: missed chances never restore boss health`, () => {
    const sea = atBoss([id], 1);
    while (sea.phase === "bossIntro") stepSwim(sea, REST, STEP);
    strike(sea.boss!, sea, "test", 0, 0, 0);
    stepSwim(sea, REST, STEP);
    let left = sea.boss!.left;
    for (let i = 0; i < 45 / STEP; i++) {
      sea.me.safe = 2;
      stepSwim(sea, { ...REST, shoot: i % 24 === 0 }, STEP);
      const remaining = sea.boss?.left ?? 0;
      assert.ok(remaining <= left + 1e-8);
      left = remaining;
      sea.events.length = 0;
    }
  });

  test(`${id}: every attack follows a sign of at least 1.5 s`, () => {
    const { stages, other } = BOSSES[id]!;
    assert.deepEqual([stages.length, other.length], [3, 3]);
    assert.notDeepEqual(stages.slice(1), other.slice(1), "two orders");
    for (const acts of [...stages, ...other]) {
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
  test(`${id}: nothing it threw is still ahead when its weak part has just opened`, () => {
    // The whale has no such moment: its heart opens on a beat.
    if (id === "gummywhale") return;
    for (let seed = 1; seed <= 8; seed++) {
      const sea = atBoss([id], seed);
      let act = "";
      while (sea.phase !== "arrival" && sea.phase !== "lost" && sea.time < 200) {
        stepSwim(sea, pilot(sea, "average"), STEP);
        sea.events.length = 0;
        if (!sea.boss || sea.phase !== "boss" || sea.boss.act === act) continue;
        act = sea.boss.act;
        if (sea.fight!.now?.open) assert.ok(!sea.bubbles.some((b) => b.foe && b.age < 9 && b.z > sea.me.z + 1), `seed ${seed}: ${act}`);
      }
    }
  });

  test(`${id}: counts missed chances, waits longer after two, and a hit starts the count again`, () => {
    const sea = atBoss([id], 1);
    let most = 0, atSign = 0;
    while (sea.phase === "bossIntro") stepSwim(sea, REST, STEP);
    assert.equal(sea.boss!.missed, 0);
    for (let i = 0; i < 60 / STEP && most < 3; i++) {
      sea.me.safe = 9;
      stepSwim(sea, REST, STEP);
      // The number is right before the next act is reported.
      if (sea.events.some((e) => e.type === "bossAct")) atSign = sea.boss!.missed!;
      sea.events.length = 0;
      most = Math.max(most, sea.boss!.missed!);
      assert.equal(atSign, sea.boss!.missed);
    }
    assert.ok(most >= 3, `${most}`);
    strike(sea.boss!, sea, "test", 0, 0, 0);
    assert.equal(sea.boss!.missed, 0);
  });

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

test("a lost boss fight ends the swim, and the swimmer comes to rest", () => {
  const sea = atBoss(["puffer"], 1);
  while (sea.phase !== "lost" && sea.time < 400) stepSwim(sea, REST, STEP);
  assert.equal(sea.phase, "lost");
  assert.equal(sea.boss?.id, "puffer", "the boss is still there, so the next try knows where to start");
  const { z } = sea.me;
  for (let i = 0; i < 240; i++) stepSwim(sea, REST, STEP);
  assert.ok(sea.me.speed < 0.1 && sea.me.z - z < 8);
});

for (const id of Object.keys(BOSSES) as BossId[]) {
  test(`${id}: another try starts at the boss in the stage that was reached, whole and rested, and can be won`, () => {
    for (const stage of [0, 1, 2]) {
      const sea = newSea({ bosses: [id], seed: 4, atBoss: stage });
      assert.deepEqual([sea.phase, sea.boss?.id, sea.boss?.stage, sea.me.hearts, sea.me.breath, sea.money], ["bossIntro", id, stage, 3, 1, 0]);
      assert.deepEqual([sea.things.length, sea.course.length], [0, 0], "clear water");
      assert.ok(Math.abs(sea.progress - 0.86 - 0.08 * (1 - sea.boss!.left)) < 0.001, "the way line stands at the boss");
      assert.ok(sea.events.some((e) => e.type === "bossIntro"));
      const from = sea.time;
      let told = false;
      while (sea.phase === "bossIntro") stepSwim(sea, REST, STEP);
      assert.ok(sea.time - from <= 2.1, "a short entrance");
      // The first attack has its sign like every other.
      while (!sea.fight!.now?.attack) {
        told ||= sea.boss!.tell && sea.boss!.actLong >= 1.5;
        stepSwim(sea, REST, STEP);
      }
      assert.ok(told);
      const stages: number[] = [];
      let paid = 0;
      fight(sea, "strong", (e) => {
        if (e.type === "bossStage") stages.push(sea.boss!.stage);
        if (e.type === "arrive") paid = e.money;
      });
      assert.deepEqual(stages, [0, 1, 2].slice(stage), "what was beaten stays beaten");
      assert.ok(sea.arrived && paid === sea.money && paid < 90, `only the boss and what comes after pay: ${paid}`);
      assert.deepEqual([sea.songScore, sea.puzzleScore], [0, {}], "songs and puzzles are not judged");
      assert.ok(sea.goals[0].done && !sea.goals.some((g) => g.id === "hearts" && g.done));
    }
  });
}

test("losing a boss on purpose pays nothing", () => {
  const sea = newSea({ bosses: ["puffer"], atBoss: 1 });
  while (sea.phase !== "lost" && sea.time < 400) stepSwim(sea, REST, STEP);
  assert.deepEqual([sea.phase, sea.money], ["lost", 0]);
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

test("a mixed boss retry keeps the exact turn, its short intro and the shared bar", () => {
  for (const level of [0, 2]) {
    const stages = [level === 0 ? 0 : 1, level === 0 ? 0 : 1, 2, 2];
    for (const [turn, stage] of stages.entries()) {
      const setup = { bosses: ["eel", "walrus"] as BossId[], level, atBoss: turn };
      const sea = newSea(setup);
      const id = setup.bosses[turn % 2];
      const left = 1 - turn / stages.length;
      assert.deepEqual([sea.boss?.id, sea.boss?.stage, sea.boss?.left], [id, stage, left]);

      while (sea.phase === "bossIntro" && sea.time < 2.1) stepSwim(sea, REST, STEP);
      assert.equal(sea.phase, "boss");
      assert.ok(sea.time <= 2.1 && sea.boss?.left === left);
      sea.me.hearts = 0;
      for (let i = 0; i < 120; i++) stepSwim(sea, REST, STEP);
      assert.equal(sea.phase, "lost");
      assert.deepEqual(bossCheckpoint(sea), { id, turn });

      const retry = newSea({ ...setup, atBoss: bossCheckpoint(sea)!.turn });
      assert.deepEqual([retry.boss?.id, retry.boss?.left, retry.me.hearts], [id, left, 3]);
      assert.ok(Math.abs(retry.progress - (0.86 + 0.08 * (1 - left))) < 0.001);
    }
  }
});
