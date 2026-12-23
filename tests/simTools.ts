// Shared by the tests of the rules: swims with a fixed setup, and the search for an open path.
import assert from "node:assert/strict";
import { FLOOR, HALF_WIDTH, STEP, SURFACE, type SwimInput, type SwimSetup } from "../src/contract.ts";
import { FIXED } from "../src/sim/animals/shark.ts";
import { reachZ, touches } from "../src/sim/bodies.ts";
import { createSwim, stepSwim } from "../src/sim/index.ts";
import { BODY, CHAIN_REACH } from "../src/sim/rules.ts";
import type { Placement, Sea } from "../src/sim/state.ts";
import { isDanger } from "../src/sim/things.ts";

export const setup = (more: Partial<SwimSetup> = {}): SwimSetup => ({
  city: "beach", themes: ["beach"], bosses: ["puffer"], level: 0, seed: 1,
  upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0, ...more,
});

export const REST: SwimInput = { dx: 0, dy: 0, shoot: false };

export const newSea = (more: Partial<SwimSetup> = {}): Sea => createSwim(setup(more)) as Sea;

/** A swim that is past the start, with only these things on its way. */
export function openSea(course: Placement[] = [], more: Partial<SwimSetup> = {}): Sea {
  const sea = newSea(more);
  sea.course = [...course].sort((a, b) => a.at - b.at);
  sea.next = 0;
  run(sea, 2.6);
  sea.events.length = 0;
  return sea;
}

export function run(sea: Sea, seconds: number, input: SwimInput | (() => SwimInput) = REST): void {
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i++) stepSwim(sea, typeof input === "function" ? input() : input, STEP);
}

/** Where a swimmer waits while the search looks for a way. Rocks stand at none of these places. */
export const HERE = [[0, -3], [-6, -1.5], [6, -9], [-5, -8], [5, -2]] as const;
const CLEAR_SIGHT = 55;
const CELL = 0.5;
const COLS = Math.round((HALF_WIDTH * 2) / CELL) + 1;
const ROWS = Math.floor((SURFACE - FLOOR) / CELL) + 1;
const cellX = (i: number): number => -HALF_WIDTH + i * CELL;
const cellY = (j: number): number => FLOOR + j * CELL;

/**
 * Floods the places that a swimmer without upgrades can reach while the sea moves on. One cell each 0.05 s is
 * 10 m/s, well below the real top speed. The swimmer itself waits at (x, y), where sharks aim at it. When a shark
 * fixes the line of its charge, only the place nearest to its aim counts, because it would have followed a moving swimmer.
 * Returns the smallest number of places that were open, 0 when there was no way through.
 */
export function openWay(sea: Sea, x: number, y: number, untilZ: number): number {
  const { me } = sea;
  let now = new Uint8Array(COLS * ROWS);
  now[near(x, y)] = 1;
  let least = Infinity;
  const charged = new Set<number>();
  for (let step = 0; me.z < untilZ && sea.phase === "swim"; step++) {
    me.x = sea.wantX = x;
    me.y = sea.wantY = y;
    me.safe = 9;
    stepSwim(sea, REST, STEP);
    sea.events.length = 0;
    if (step % 3) continue;
    for (const c of sea.things) {
      if (c.kind !== "shark" || c.state !== FIXED || charged.has(c.id)) continue;
      charged.add(c.id);
      now = onlyNearest(now, x, y);
    }
    const next = new Uint8Array(COLS * ROWS);
    const close = sea.things.filter((c) => isDanger(c) && Math.abs(c.z - me.z) < reachZ(c) + BODY.z + 0.5);
    let open = 0;
    for (let i = 0; i < COLS; i++) {
      for (let j = 0; j < ROWS; j++) {
        const at = i * ROWS + j;
        const reached = now[at] || (i > 0 && now[at - ROWS]) || (i < COLS - 1 && now[at + ROWS])
          || (j > 0 && now[at - 1]) || (j < ROWS - 1 && now[at + 1]);
        if (!reached || close.some((c) => touches(c, cellX(i), cellY(j), me.z, BODY.x, BODY.y, BODY.z + 0.2))) continue;
        next[at] = 1;
        open++;
      }
    }
    least = Math.min(least, open);
    if (!open) return 0;
    now = next;
  }
  return least;
}

const near = (x: number, y: number): number => Math.round((x + HALF_WIDTH) / CELL) * ROWS + Math.round((y - FLOOR) / CELL);

function onlyNearest(cells: Uint8Array, x: number, y: number): Uint8Array<ArrayBuffer> {
  let best = -1, least = Infinity;
  cells.forEach((on, at) => {
    const far = Math.hypot(cellX(Math.floor(at / ROWS)) - x, cellY(at % ROWS) - y);
    if (on && far < least) {
      least = far;
      best = at;
    }
  });
  const out = new Uint8Array(cells.length);
  if (best >= 0) out[best] = 1;
  return out;
}

/** How many drifting fish are linked, each near enough to the next for a chain. */
export function largestShoal(fish: Placement[]): number {
  const left = new Set(fish);
  let most = 0;
  for (const first of fish) {
    const group = left.delete(first) ? [first] : [];
    for (const a of group) {
      for (const b of left) if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < CHAIN_REACH && left.delete(b)) group.push(b);
    }
    most = Math.max(most, group.length);
  }
  return most;
}

/** A resting swimmer goes the whole way. Every danger must be seen, and must warn, long enough before it. */
export function watchDangers(sea: Sea, seed: number): void {
  const seen = new Map<number, number>(), warned = new Map<number, number>(), done = new Set<number>();
  while (sea.phase === "start" || sea.phase === "swim") {
    sea.me.safe = 9;
    stepSwim(sea, REST, STEP);
    for (const c of sea.things) {
      if (!isDanger(c) || c.passed) continue;
      const ahead = c.z - sea.me.z;
      if (ahead < CLEAR_SIGHT && !seen.has(c.id)) seen.set(c.id, sea.time);
      // What broke out of a bubble shakes and is red, which is a sign too.
      if ((c.mood === "warn" || c.mood === "angry") && !warned.has(c.id)) warned.set(c.id, sea.time);
      if (done.has(c.id) || ahead > reachZ(c) + BODY.z) continue;
      done.add(c.id);
      const sight = sea.time - (seen.get(c.id) ?? sea.time);
      assert.ok(sight >= 1.2, `seed ${seed}: ${c.kind} ${c.skin} was seen for ${sight.toFixed(2)} s`);
      const sign = sea.time - (warned.get(c.id) ?? sea.time);
      const least = c.kind === "fish" ? 1.2 : 1.5;
      // A fork must be readable long before it.
      if (c.skin === "ridge" && c.hz > 5) assert.ok(sight >= 2.5, `seed ${seed}: the fork was seen for ${sight.toFixed(2)} s`);
      assert.ok(sign >= least, `seed ${seed}: ${c.kind} ${c.skin} warned ${sign.toFixed(2)} s ahead`);
    }
    sea.events.length = 0;
  }
}
