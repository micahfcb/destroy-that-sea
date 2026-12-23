/**
 * The bones of the walrus king, in the metres of his sculpt (art/cast/walrus.py): he has radius 1 and looks to +z.
 * A pair counts left (+x), then right. Each piece of his armor has a bone of its own, so that it can fly off.
 */
import { Vector3 } from "three";
import type { V3 } from "../../creatures/build/model.ts";

export const BONE = {
  chest: 0, hips: 1, tail: 2, head: 3, jaw: 4, tongue: 5, pad: 6, eye: 8, lid: 10, brow: 12, arm: 14, hand: 16, hind: 18, cap: 20,
  helmet: 21, shoulder: 22, plate: 24, back: 25,
} as const;

const both = (parent: number, x: number, y: number, z: number, step = 0): [number, V3][] => [[parent, [x, y, z]], [parent + step, [-x, y, z]]];
/** Parent and joint of each bone, in the order of `BONE`. */
export const BONES: readonly (readonly [number, V3])[] = [
  [-1, [0, 0, 0]], [BONE.chest, [0, -0.02, -0.62]], [BONE.hips, [0, 0.04, -1.32]], [BONE.chest, [0, 0.2, 0.66]],
  [BONE.head, [0, 0.1, 1.02]], [BONE.jaw, [0, 0.12, 1.12]],
  ...both(BONE.head, 0.1, 0.28, 1.36), ...both(BONE.head, 0.235, 0.585, 1.3), ...both(BONE.head, 0.235, 0.585, 1.3), ...both(BONE.head, 0.25, 0.75, 1.4),
  ...both(BONE.chest, 0.62, -0.14, 0.36), ...both(BONE.arm, 1.22, -0.3, 0.36, 1), ...both(BONE.tail, 0.1, 0.05, -1.72),
  [BONE.head, [0, 0.82, 0.92]], [BONE.head, [0, 0.86, 0.92]], ...both(BONE.chest, 0.8, 0.44, 0.2), [BONE.chest, [0, -0.46, 0.94]],
  [BONE.chest, [0, 0.9, 0.16]], [BONE.hips, [0, 0.9, -0.42]], [BONE.hips, [0, 0.64, -1]],
];

/** Where the eyes look at rest, for the left one. */
export const LOOK = new Vector3(0.2, 0.02, 0.98).normalize();
/** The tips of the tusks, the middle of his nose and of his belly, for sparks, air and light. */
export const TUSK = new Vector3(0.21, -0.8, 1.42), NOSE = new Vector3(0, 0.42, 1.6), BELLY = new Vector3(0, -0.95, -0.1);
