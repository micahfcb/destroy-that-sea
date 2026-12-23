// Someone who has just learned to read and count: sees what is new, thinks for a second and a half, and then swims slowly.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP } from "../src/contract.ts";
import { CITIES } from "../src/sim/cities/index.ts";
import type { Placer } from "../src/sim/cities/types.ts";
import { placePattern } from "../src/sim/course.ts";
import { stepSwim } from "../src/sim/index.ts";
import { PAY, SPEED } from "../src/sim/rules.ts";
import type { Critter, Sea } from "../src/sim/state.ts";
import { openSea, REST } from "./simTools.ts";

const THINKS = 1.5;
const SWIMS = 5;
const SEEDS = 30;

const things = (sea: Sea, skin: string): Critter[] => sea.things.filter((c) => c.skin === skin && c.mood !== "gone" && c.z > sea.me.z);

/** The values of the rows that still come, the nearest first. */
function rowsOf(sea: Sea): Critter[][] {
  const rows = new Map<number, Critter[]>();
  for (const gum of things(sea, "gum")) rows.set(gum.z, [...(rows.get(gum.z) ?? []), gum]);
  return [...rows.entries()].sort((a, b) => a[0] - b[0]).map(([, row]) => row);
}
const fills = (rows: Critter[][], rest: number): boolean =>
  rest === 0 || (rest > 0 && rows.length > 0 && (fills(rows.slice(1), rest) || rows[0].some((g) => fills(rows.slice(1), rest - g.a))));

/** Where the right answer is now. Null: nothing to do, or nothing in this row fits. */
function answer(sea: Sea): Critter | null {
  const { puzzle } = sea;
  if (!puzzle) return things(sea, "key")[0] ?? null;
  if (puzzle.over) return null;
  if (puzzle.name === "keys") return things(sea, "lock").find((c) => c.a === puzzle.value) ?? null;
  if (puzzle.name === "pattern") {
    const lit = things(sea, "question").some((c) => c.state === 2);
    return lit ? things(sea, "door").find((c) => c.a === puzzle.need)! : null;
  }
  const rows = rowsOf(sea), rest = puzzle.need - puzzle.value;
  return rows[0]?.find((g) => fills(rows.slice(1), rest - g.a)) ?? null;
}

/** Swims the puzzle and gives back whether it paid. */
function solves(city: "pirate" | "robot" | "candy", seed: number, place: (p: Placer) => void): boolean {
  const course = placePattern({ id: "test", group: "riddle", length: 150, place }, CITIES[city]!, 100, 0.5, { s: seed }, SPEED);
  const sea = openSea(course, { themes: [city], city });
  let goal = null as Critter | null, since = 0;
  while (!sea.puzzle?.over && sea.me.z < 400) {
    const next = answer(sea);
    if (next?.id !== goal?.id) [goal, since] = [next, sea.time];
    let dx = 0, dy = 0;
    if (goal && sea.time - since > THINKS) [dx, dy] = [goal.x - sea.wantX, goal.y - sea.wantY];
    const far = Math.hypot(dx, dy), step = Math.min(1, (SWIMS * STEP) / Math.max(far, 0.01));
    stepSwim(sea, { ...REST, dx: dx * step, dy: dy * step }, STEP);
  }
  assert.equal(sea.me.hearts, 3);
  assert.ok(sea.money === 0 || sea.money === PAY.riddle[0]);
  return sea.money > 0;
}

for (const [name, city, place] of [
  ["keys and locks", "pirate", (p: Placer) => p.keys(8, 68)],
  ["row of lights", "robot", (p: Placer) => p.lights(130)],
  ["jar and gums", "candy", (p: Placer) => p.sum(4)],
] as const) {
  test(`${name}: slow thinking and slow swimming is enough for the first level`, (t) => {
    let right = 0;
    for (let seed = 1; seed <= SEEDS; seed++) right += Number(solves(city, seed, place));
    t.diagnostic(`${right} of ${SEEDS} right`);
    assert.ok(right >= SEEDS * 0.8);
  });
}
