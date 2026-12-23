import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOOKS } from "../src/scene/creatures/looks.ts";
import { OUTFITS } from "../src/scene/creatures/swimmer/outfits.ts";

test("every plain swimmer has a picture that takes its colors and hair from its own model", () => {
  const source = readFileSync(new URL("../src/ui/art/Goods.tsx", import.meta.url), "utf8");
  const hair: Record<string, string> = { tousled: "wavy", ponytail: "bun", puffs: "puffs", braids: "braids", bob: "bob", curls: "curls" };
  for (const { id, suit } of LOOKS) {
    const o = OUTFITS[id];
    assert.equal(!!o.suit, suit, id);
    if (o.suit) continue;
    const found = source.match(new RegExp(`${id}: like\\("(\\w+)", "\\w+", "(\\w+)"\\)`));
    assert.deepEqual(found?.slice(1), [id, hair[o.hair]], id);
  }
});
