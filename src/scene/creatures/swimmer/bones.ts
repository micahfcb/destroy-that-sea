/**
 * The swimmer's skeleton. It is built standing: up is +y, the face looks to +z, so its right hand is at -x.
 * Moves turn the whole figure flat for swimming.
 */
import type { V3 } from "../build/model.ts";
import { Skeleton } from "../build/skeleton.ts";

export const BONE = {
  hips: 0, chest: 1, head: 2, hairA: 3, hairB: 4,
  armL: 5, foreL: 6, handL: 7, armR: 8, foreR: 9, handR: 10,
  thighL: 11, shinL: 12, footL: 13, tipL: 14, thighR: 15, shinR: 16, footR: 17, tipR: 18,
} as const;
export const ARM = { x: 0.165, y: 0.42, upper: 0.255, fore: 0.225 };
export const HEAD_AT: V3 = [0, 0.7, 0];

/** The bone on the other side. */
export const otherSide = (b: number): number =>
  b >= 5 && b <= 7 ? b + 3 : b >= 8 && b <= 10 ? b - 3 : b >= 11 && b <= 14 ? b + 4 : b >= 15 ? b - 4 : b === 3 ? 4 : b === 4 ? 3 : b;

/** `tail` hangs the second hair bone on the first one, for one long tail instead of two short ones. `back` hangs it on the hips. */
export function createSkeleton(hair: { a: V3; b: V3; chain?: boolean; back?: boolean }): Skeleton {
  const { x, y, upper, fore } = ARM;
  const arm = (s: number): V3[] => [[s * x, y, 0], [s * (x + upper), y, 0], [s * (x + upper + fore), y, 0]];
  const leg = (s: number): V3[] => [[s * 0.085, -0.04, 0], [s * 0.095, -0.36, 0.01], [s * 0.1, -0.68, 0], [s * 0.1, -0.95, 0.0]];
  const [l1, l2, l3] = arm(1), [r1, r2, r3] = arm(-1), [a1, a2, a3, a4] = leg(1), [b1, b2, b3, b4] = leg(-1);
  return new Skeleton([
    [-1, [0, 0, 0]], [0, [0, 0.17, 0]], [1, [0, 0.52, 0]], [2, hair.a], [hair.back ? 0 : hair.chain ? 3 : 2, hair.b],
    [1, l1], [5, l2], [6, l3], [1, r1], [8, r2], [9, r3],
    [0, a1], [11, a2], [12, a3], [13, a4], [0, b1], [15, b2], [16, b3], [17, b4],
  ]);
}
