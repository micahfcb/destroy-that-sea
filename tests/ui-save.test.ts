import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanProgress, freshProgress } from "../src/game/progress.ts";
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
