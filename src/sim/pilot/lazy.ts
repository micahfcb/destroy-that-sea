/**
 * Players who do not think. None of them may win, or the game teaches to zone out.
 * They see the real sea without delay, so a person who plays like this does worse.
 *
 * - masher: holds the button and slides around.
 * - wiggle: slides the same way and taps.
 * - tapper: stays in the middle and taps.
 * - parker: taps too, but parks at an edge or in a corner. The seed says where.
 * - circler: swims in a circle and taps.
 * - coins: follows coins and taps, and never dodges.
 */
import { FLOOR, HALF_WIDTH, STEP, SURFACE, type Swim, type SwimInput } from "../../contract.ts";
import { clamp } from "../maths.ts";

export type Lazy = "masher" | "wiggle" | "tapper" | "parker" | "circler" | "coins";
const LAZY: ReadonlySet<string> = new Set(["masher", "wiggle", "tapper", "parker", "circler", "coins"]);
export const isLazy = (skill: string): skill is Lazy => LAZY.has(skill);

const FINGER = 10;
/** A steady tap: seconds from one to the next, and how long the finger stays down. */
export const TAP_EVERY = 0.4;
export const TAP_DOWN = 0.08;
const PARKED: readonly (readonly [number, number])[] = [
  [-HALF_WIDTH, FLOOR], [HALF_WIDTH, SURFACE], [HALF_WIDTH, -7], [-HALF_WIDTH, SURFACE], [HALF_WIDTH, FLOOR], [-HALF_WIDTH, -5],
];

function goal(swim: Swim, skill: Lazy): readonly [number, number] {
  const { me, time, setup } = swim;
  if (skill === "parker") return PARKED[setup.seed % PARKED.length];
  if (skill === "circler") return [5 * Math.cos(time * 1.6 + setup.seed), -4.6 + 2.6 * Math.sin(time * 1.6 + setup.seed)];
  if (skill === "tapper") return [0, -3.5];
  let coin = null, least = 32;
  for (const c of swim.things) {
    const ahead = c.z - me.z;
    if ((c.kind !== "coin" && c.kind !== "chest") || c.mood === "gone" || ahead < 0 || ahead >= least) continue;
    least = ahead;
    coin = c;
  }
  return coin ? [coin.x, coin.y] : [me.x, me.y];
}

export function drift(swim: Swim, skill: Lazy): SwimInput {
  if (skill === "masher" || skill === "wiggle") {
    const t = swim.time + (swim.setup.seed % 97);
    return {
      dx: (Math.sin(t * 1.1) + Math.sin(t * 2.3 + 1)) * 3.2 * STEP,
      dy: (Math.sin(t * 0.9 + 2) + Math.sin(t * 1.9)) * 2 * STEP,
      shoot: skill === "masher" || swim.time % TAP_EVERY < TAP_DOWN,
    };
  }
  const { me } = swim, [x, y] = goal(swim, skill);
  const step = FINGER * STEP;
  return { dx: clamp((x - me.x) * 0.2, -step, step), dy: clamp((y - me.y) * 0.2, -step, step), shoot: swim.time % TAP_EVERY < TAP_DOWN };
}
