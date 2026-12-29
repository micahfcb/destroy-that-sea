import assert from "node:assert/strict";
import { test } from "node:test";
import { STEP } from "../src/contract.ts";
import { afterLoss, afterWin, freshProgress, ROUTE, setupFor, swimReward } from "../src/game/progress.ts";
import { createSwimSave, resumeBoss } from "../src/game/resting.ts";
import { bossCheckpoint } from "../src/sim/boss.ts";
import { createSwim, stepSwim } from "../src/sim/index.ts";
import type { Sea } from "../src/sim/state.ts";
import { STORAGE_KEY } from "../src/store.js";

const idle = { dx: 0, dy: 0, shoot: false };

function memory(initial: object = freshProgress()) {
  let text = JSON.stringify(initial), writes = 0;
  const storage = {
    getItem: (key: string) => key === STORAGE_KEY ? text : null,
    setItem: (key: string, value: string) => {
      assert.equal(key, STORAGE_KEY);
      text = value;
      writes++;
    },
  } as Storage;
  return { storage, open: () => createSwimSave({ storage }), raw: () => JSON.parse(text), writes: () => writes };
}

test("a hidden swim on the way pays its coins exactly once and has no checkpoint offer", () => {
  const disk = memory({ ...freshProgress(), money: 13, lossesInRow: 2 });
  const live = disk.open();
  const swim = createSwim(setupFor(live.progress, "beach", 1));
  swim.money = 27;
  live.checkpoint(live.progress, swim, 0);
  live.checkpoint(live.progress, swim, 0); // pagehide follows visibilitychange
  assert.equal(disk.writes(), 1);
  assert.equal(live.progress.money, 13);
  const reloaded = disk.open();
  assert.equal(reloaded.progress.money, 40);
  assert.equal(reloaded.progress.help, -0.6);
  assert.equal(reloaded.progress.lossesInRow, 2);
  assert.equal(reloaded.offer, undefined);
  assert.equal(disk.open().progress.money, 40);
  assert.equal(disk.writes(), 2);
});

for (const [city, level, turn] of [
  ["beach", 0, 0], ["beach", 0, 2], ["fireice", 0, 3], ["crazy", 6, 3],
] as const) {
  test(`${city} level ${level} can resume turn ${turn} with its route goals and full hearts`, () => {
    const progress = { ...freshProgress(), open: [...ROUTE], crazyLevel: level };
    const disk = memory(progress), live = disk.open();
    const setup = setupFor(progress, city, 91);
    const swim = createSwim({ ...setup, atBoss: turn });
    const goal = swim.goals.find((g) => ["chain", "clam", "clever", "chests"].includes(g.id))!;
    Object.assign(goal, { have: goal.need, done: true });
    swim.money = 19;
    swim.me.hearts = 1;
    live.checkpoint(progress, swim, 0);
    const reloaded = disk.open();
    assert.equal(reloaded.progress.money, 19);
    const retry = resumeBoss(reloaded.progress, reloaded.offer, city)!;
    assert.deepEqual(retry.setup.themes, setup.themes);
    assert.equal(retry.setup.level, setup.level);
    assert.equal(retry.setup.seed, setup.seed);
    assert.equal(retry.setup.atBoss, turn);
    const next = createSwim(retry.setup);
    assert.equal(next.me.hearts, 3);
    assert.equal(next.money, 0);
    assert.deepEqual(bossCheckpoint(next), bossCheckpoint(swim));
    assert.deepEqual(retry.goals.filter((g) => g.done).map((g) => g.id), [goal.id]);
    const twice = disk.open();
    assert.equal(twice.progress.money, 19);
    assert.equal(twice.offer?.boss?.turn, turn);
    assert.equal(disk.writes(), 2);
  });
}

test("a won turn resumes at the next turn even during the end animation", () => {
  const disk = memory(), live = disk.open();
  const swim = createSwim({ ...setupFor(live.progress, "beach", 1), atBoss: 0 }) as Sea;
  while (swim.phase === "bossIntro") stepSwim(swim, idle, STEP);
  assert.ok(swim.fight);
  swim.fight.need = 0;
  stepSwim(swim, idle, STEP);
  live.checkpoint(live.progress, swim, 0);
  assert.equal(bossCheckpoint(swim)?.turn, 0, "the end animation still shows the old turn");
  const reloaded = disk.open();
  assert.equal(reloaded.offer?.boss?.turn, 1);
  assert.equal(reloaded.progress.money, swim.money);
});

for (const won of [false, true]) {
  test(`a live swim that was hidden can ${won ? "win" : "lose"} with a single payout`, () => {
    const progress = { ...freshProgress(), money: 40 };
    const disk = memory(progress), live = disk.open();
    const swim = createSwim({ ...setupFor(progress, "beach", 1), atBoss: 1 });
    swim.money = 53;
    live.checkpoint(progress, swim, 0);
    assert.equal(disk.raw().money, 40);
    swim.money += 7;
    const { earned, treasure } = swimReward(progress, "beach", won, swim.money, 0);
    const next = won ? afterWin(progress, "beach", earned + treasure) : afterLoss(progress, earned);
    live.settle(next);
    const reloaded = disk.open();
    assert.equal(reloaded.offer, undefined);
    assert.equal(reloaded.progress.money, won ? 320 : 100);
    assert.equal(reloaded.progress.lossesInRow, won ? 0 : 1);
  });
}

test("graphics-loss banking and a later reload pay only the outstanding part", () => {
  const progress = { ...freshProgress(), money: 40 };
  const disk = memory(progress), live = disk.open();
  const swim = createSwim({ ...setupFor(progress, "beach", 1), atBoss: 0 });
  swim.money = 53;
  live.checkpoint(progress, swim, 0);
  const banked = { ...progress, money: progress.money + swim.money };
  live.bank(banked);
  swim.money += 7;
  live.checkpoint(banked, swim, 53);
  const reloaded = disk.open();
  assert.equal(reloaded.progress.money, 100);
  assert.equal(reloaded.offer?.boss?.turn, 0);
  const retry = resumeBoss(reloaded.progress, reloaded.offer, "beach")!;
  const next = createSwim(retry.setup);
  next.money = 20;
  const reward = swimReward(reloaded.progress, "beach", true, next.money, 0);
  const outcome = afterWin(reloaded.progress, "beach", reward.earned + reward.treasure);
  reloaded.settle(outcome);
  assert.equal(disk.open().progress.money, 320);
  assert.equal(disk.open().offer, undefined);
});

test("starting another city or starting over clears the resting boss", () => {
  const progress = { ...freshProgress(), open: ["beach", "ice"] as const };
  const disk = memory(progress), live = disk.open();
  const swim = createSwim({ ...setupFor(live.progress, "beach", 1), atBoss: 0 });
  swim.money = 8;
  live.checkpoint(live.progress, swim, 0);
  const reloaded = disk.open();
  assert.equal(resumeBoss(reloaded.progress, reloaded.offer, "ice"), undefined);
  reloaded.clear(reloaded.progress);
  assert.equal(disk.open().offer, undefined);
  assert.equal(disk.open().progress.money, 8);
  const next = createSwim({ ...setupFor(reloaded.progress, "ice", 1), atBoss: 0 });
  reloaded.checkpoint(reloaded.progress, next, 0);
  assert.equal(disk.open().offer?.city, "ice");
  reloaded.settle(freshProgress());
  assert.deepEqual(disk.open().progress, freshProgress());
  assert.equal(disk.open().offer, undefined);
});

test("damaged or impossible snapshots cannot pay or offer a retry", () => {
  const valid = { city: "beach", seed: 1, level: 0, themes: ["beach"], coins: 12, boss: { turn: 0, goals: [] } };
  for (const resting of [
    "boss", null, [], { ...valid, city: "ice", themes: ["ice"] },
    { ...valid, boss: { turn: 3, goals: [] } }, { ...valid, coins: 1e8 },
    { ...valid, coins: "12" }, { ...valid, seed: -1 }, { ...valid, themes: ["ice"] },
    { ...valid, boss: { turn: 1, goals: [{ id: "arrive", need: 1 }] } },
  ]) {
    const disk = memory({ ...freshProgress(), money: 31, resting });
    const reload = disk.open();
    assert.equal(reload.progress.money, 31);
    assert.equal(reload.offer, undefined);
    assert.equal(disk.raw().resting, undefined);
  }
});

test("test addresses leave the ordinary save untouched", () => {
  const disk = memory(), live = disk.open();
  const swim = createSwim({ ...setupFor(live.progress, "beach", 1), atBoss: 0 });
  swim.money = 15;
  live.checkpoint(live.progress, swim, 0);
  const before = disk.raw();
  const testSave = createSwimSave({ storage: disk.storage, testAddress: true });
  assert.equal(testSave.offer, undefined);
  assert.equal(testSave.progress.money, 0);
  testSave.checkpoint(testSave.progress, swim, 0);
  testSave.settle(afterWin(testSave.progress, "beach", 15));
  assert.deepEqual(disk.raw(), before);
  assert.equal(disk.writes(), 1);
});

test("a live swim still works when storage throws", () => {
  const blocked = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } };
  const live = createSwimSave({ storage: blocked as unknown as Storage });
  const swim = createSwim(setupFor(live.progress, "beach", 1));
  swim.money = 12;
  live.checkpoint(live.progress, swim, 0);
  live.settle(afterLoss(live.progress, swim.money));
});
