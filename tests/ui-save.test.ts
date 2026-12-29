import assert from "node:assert/strict";
import { test } from "node:test";
import { afterWin, cleanProgress, freshProgress, openCity, ROUTE, setupFor } from "../src/game/progress.ts";
import { buy, ITEMS, shopPurse } from "../src/game/shop.ts";
import { readyStars } from "../src/game/state.ts";
import { goalsFor, retryGoalsFor } from "../src/sim/goals.ts";
import { createStore, STORAGE_KEY } from "../src/store.js";

function memory() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
    removeItem: (key: string) => { data.delete(key); },
  };
}
const open = (storage: unknown) => createStore(freshProgress(), { storage: storage as Storage, validate: cleanProgress });

test("progress survives a reload under one key", () => {
  const storage = memory();
  const saved = { ...freshProgress(), money: 77, side: "left" as const, music: false, seenHints: ["steer"] };
  assert.equal(open(storage).save(saved), true);
  assert.deepEqual([...storage.data.keys()], [STORAGE_KEY]);
  const { money, side, music, seenHints } = open(storage).load();
  assert.deepEqual({ money, side, music, seenHints }, { money: 77, side: "left", music: false, seenHints: ["steer"] });
});

test("reloading after a purchase keeps the upgrade and the next fare", () => {
  const storage = memory(), [flippers, bubbles] = ITEMS;
  open(storage).save(buy(afterWin(freshProgress(), "beach", 320), flippers));
  const loaded = open(storage).load();
  assert.equal(loaded.upgrades.flippers, 1);
  assert.deepEqual(shopPurse(loaded), { fare: 200, saved: 200, spendable: 0 });
  assert.equal(buy(loaded, bubbles), loaded);
  open(storage).save(openCity(loaded, "ice"));
  const opened = open(storage).load();
  assert.equal(opened.money, 0);
  assert.equal(openCity(opened, "ice"), opened);
});

test("Crazy Sea keeps a historical result after reload and only carries matching goals at the same checkpoint", () => {
  const storage = memory();
  const progress = { ...freshProgress(), open: [...ROUTE], won: ROUTE.slice(0, -1) };
  const first = setupFor(progress, "crazy", 118);
  const earned = goalsFor(first).map((g) => ({ ...g, done: g.id === "arrive" || g.id === "chain" }));
  assert.deepEqual(earned.slice(1).map((g) => [g.id, g.need]), [["chain", 4], ["chests", 5]]);
  open(storage).save(afterWin(progress, "crazy", 100, earned));
  const loaded = open(storage).load();
  const next = setupFor(loaded, "crazy", 239);
  const nextGoals = goalsFor(next);
  assert.equal(loaded.stars.crazy, 3);
  assert.equal(next.level, 1);
  assert.deepEqual(nextGoals.slice(1).map((g) => [g.id, g.need]), [["clever", 3], ["clam", 1]]);
  assert.equal(readyStars(loaded, next), undefined);
  assert.ok(nextGoals.every((g) => !g.done));
  const anotherResult = afterWin(loaded, "crazy", 100, nextGoals.map((g) => ({ ...g, done: g.id !== "clever" })));
  assert.equal(anotherResult.stars.crazy, 3, "two results with two stars do not add up to three");

  const done = (goals: ReturnType<typeof retryGoalsFor>) => goals.filter((g) => g.done).map((g) => g.id);
  assert.deepEqual(done(retryGoalsFor({ ...first, atBoss: 1 }, first, earned)), ["chain"]);
  assert.deepEqual(done(retryGoalsFor({ ...first, level: next.level, atBoss: 1 }, first, earned)), []);
  assert.deepEqual(done(retryGoalsFor({ ...first, seed: next.seed, atBoss: 1 }, first, earned)), []);
  const wrongTarget = earned.map((g) => ({ ...g, need: g.need + 1 }));
  assert.deepEqual(done(retryGoalsFor({ ...first, atBoss: 1 }, first, wrongTarget)), []);
});

test("broken or old data never stops the game", () => {
  for (const text of ["", "{", "[]", "null", "7", '{"money":"many","open":5,"upgrades":null,"side":"up"}', '{"money":12}']) {
    const storage = memory();
    storage.setItem(STORAGE_KEY, text);
    const progress = open(storage).load();
    assert.ok(progress.open.includes("beach"), text);
    assert.equal(progress.side, "right");
    assert.ok(Number.isFinite(progress.money));
  }
});

test("without storage the progress lasts for the visit", () => {
  const blocked = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); }, removeItem() {} };
  const store = open(blocked);
  assert.equal(store.save({ ...freshProgress(), money: 5 }), false);
  assert.equal(store.load().money, 5);
});
