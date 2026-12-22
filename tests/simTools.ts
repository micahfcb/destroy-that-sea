// Shared by the tests of the rules: swims with a fixed setup, and the search for an open path.
import { FLOOR, HALF_WIDTH, STEP, SURFACE, type SwimInput, type SwimSetup } from "../src/contract.ts";
import { FIXED } from "../src/sim/animals/shark.ts";
import { reachZ, touches } from "../src/sim/bodies.ts";
import { createSwim, stepSwim } from "../src/sim/index.ts";
import { BODY } from "../src/sim/rules.ts";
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
