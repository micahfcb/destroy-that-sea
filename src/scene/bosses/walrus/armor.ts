/** The ice armor: it cracks, flies off in pieces that tumble through the sea, and grows back piece by piece. */
import { Matrix4, Quaternion, Vector3 } from "three";
import { smooth } from "../../ease.ts";
import type { Skeleton } from "../../creatures/build/skeleton.ts";
import { BONE, BONES } from "./bones.ts";

/** The pieces in the order in which they grow back: from the chest over the shoulders to the helmet, his pride. */
const PIECES = [BONE.plate, BONE.back + 2, BONE.back + 1, BONE.back, BONE.shoulder, BONE.shoulder + 1, BONE.helmet];
/** Seconds of a flight, and between two pieces that grow. */
const FLIES = 1.9, STEP = 0.07;
type Piece = { bone: number; from: Matrix4; middle: Vector3; way: Vector3; axis: Vector3; spin: number };

export function createArmor(skeleton: Skeleton) {
  const pieces: Piece[] = PIECES.map((bone, i) => {
    const middle = new Vector3(...BONES[bone][1]), way = middle.clone();
    // The helmet goes up in a high arc, the rest flies out to all sides and toward the eye.
    if (bone === BONE.helmet) way.set(0.35, 2.4, 0.5); else way.set(way.x * 2.6 + (i % 2 ? 0.7 : -0.7), way.y * 1.3 + 0.7, Math.abs(way.z) * 0.8 + 1);
    return { bone, from: new Matrix4(), middle, way, axis: new Vector3(Math.sin(i * 2.1), Math.cos(i * 1.3), Math.sin(i * 0.7 + 1)).normalize(), spin: 4 + (i % 3) * 1.7 };
  });
  const turn = new Quaternion(), step = new Matrix4(), size = new Vector3(), at = new Vector3();
  let on = true, t = 99;
  return {
    /** Puts all pieces on or takes them away, without a show. */
    reset(worn: boolean) { on = worn; t = 99; },
    get worn() { return on; },
    /** Seconds since it broke or began to grow. */
    get age() { return t; },
    burst() {
      if (!on) return;
      on = false; t = 0;
      for (const p of pieces) p.from.copy(skeleton.matrices[p.bone]);
    },
    grow() { if (!on) { on = true; t = 0; } },
    /** After the bones are solved. loose: 0 firm to 1 about to fall. */
    update(dt: number, time: number, loose: number) {
      t += dt;
      pieces.forEach((p, i) => {
        const m = skeleton.matrices[p.bone];
        if (on) {
          // It grows out of him, a little too large first, and settles.
          const k = (t - i * STEP) / 0.4, big = k <= 0 ? 0 : k >= 1 ? 1 : smooth(0, 0.6, k) * (1 + 0.28 * Math.sin(Math.min(k, 1) * Math.PI));
          if (big === 1 && !loose) return;
          const out = 1 + loose * (0.07 + 0.03 * Math.sin(time * 47 + i * 2));
          m.multiply(step.makeTranslation(p.middle.x * out, p.middle.y * out, p.middle.z * out)).multiply(step.makeScale(big, big, big)).multiply(step.makeTranslation(-p.middle.x, -p.middle.y, -p.middle.z));
          return;
        }
        const left = 1 - smooth(0.55, 1, t / FLIES), far = (1 - Math.exp(-2.2 * t)) / 2.2 * 2.3;
        // The place in the moment of the break, then a push that the water slows down, and a slow fall.
        at.copy(p.middle).applyMatrix4(p.from).addScaledVector(p.way, far);
        at.y -= 0.55 * t * t;
        m.compose(at, turn.setFromAxisAngle(p.axis, p.spin * far), size.setScalar(left)).multiply(step.copy(p.from).setPosition(0, 0, 0)).multiply(step.makeTranslation(-p.middle.x, -p.middle.y, -p.middle.z));
      });
    },
  };
}
export type Armor = ReturnType<typeof createArmor>;
