// The ends of the scale: who does not watch the sea never wins, whatever the help, and a beginner who tries gets there.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP } from "../src/contract.ts";
import { createSwim, pilot, stepSwim, type Skill } from "../src/sim/index.ts";
import { HEARTS } from "../src/sim/rules.ts";
import { setup } from "./simTools.ts";

const SWIMS = 24;

/** Share of swims that were won at the first try. Some of them do reach the boss, because the seas are mild for beginners. */
function wins(skill: Skill, help: number): number {
  let won = 0;
  for (let seed = 1; seed <= SWIMS; seed++) {
    const swim = createSwim(setup({ seed, help }));
    // Longer fights than this are a draw at best.
    while (swim.phase !== "lost" && swim.phase !== "arrival" && swim.time < 300) {
      stepSwim(swim, pilot(swim, skill), STEP);
      swim.events.length = 0;
      assert.ok(swim.me.hearts <= HEARTS);
    }
    won += Number(swim.phase === "arrival");
  }
  return won / SWIMS;
}

for (const help of [0, -0.6, -1]) {
  test(`help ${help}: nobody wins without thinking`, (t) => {
    for (const skill of ["none", "masher", "tapper", "parker", "circler", "coins"] as const) {
      const won = wins(skill, help);
      t.diagnostic(`${skill}: ${(won * 100).toFixed(0)}% won`);
      assert.ok(won <= 0.05, `${skill}: ${won}`);
    }
  });
}

test("a beginner reaches the first boss in most swims, and then beats it within three tries", (t) => {
  let reached = 0, beaten = 0;
  for (let seed = 1; seed <= 60; seed++) {
    let start = setup({ seed, first: true });
    for (let i = 0; i < 3; i++) {
      const swim = createSwim(start);
      while (swim.phase !== "lost" && swim.phase !== "arrival") {
        stepSwim(swim, pilot(swim, "beginner"), STEP);
        swim.events.length = 0;
      }
      const won = swim.phase === "arrival";
      if (!won && !swim.boss) break;
      reached += Number(!i);
      beaten += Number(won);
      if (won || !swim.boss) break;
      start = { ...start, atBoss: swim.boss.stage };
    }
  }
  t.diagnostic(`reached ${reached} of 60, then beat it ${beaten} times`);
  assert.ok(reached >= 36 && beaten >= reached * 0.85);
});
