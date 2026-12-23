/**
 * The iron shark: numbers that its sculpt (art/cast/roboshark.py), its shader (body.ts) and its acting (part.ts) share.
 * It is built at radius 1 with its nose toward +z. Every part is stiff. Each corner carries the kind of its part and the
 * joint it turns on.
 */
import { BufferAttribute, type BufferGeometry } from "three";

export const KIND = {
  torso: 0, head: 1, jaw: 2, eye: 3, lid: 4, low: 5, brow: 6, piston: 7, neck: 8, side: 9, dorsal: 10, seg: 11, door: 12, core: 13, throat: 14, pod: 15,
} as const;
/** Joints and places in the calm body. */
export const NECK = [0, 0.06, 0.42] as const, JAW = [0, -0.1, 0.5] as const, HEART = [0, -0.41, -0.22] as const;
export const EYE = { at: [0.5, 0.43, 0.98] as const, look: [0.22, 0.02, 0.975] as const };
export const POD = [1.02, 0.24, 0.5] as const, MOUTH = [0, -0.2, 1.3] as const;
/** Radians that the jaw opens, and metres (at radius 1) that the neck gets longer when it rears up. */
export const JAW_OPEN = 0.62, STRETCH = 0.4;

/** Half width of the way that the beams leave free, as in the rules. Read from there it would close a ring of imports. */
export const GAP = 1.65;

/** The file keeps kind and joint from -1 to 1. A mirrored part has its joint on the other side. */
export function unpack(g: BufferGeometry): void {
  const packed = g.attributes.color, at = g.attributes.position;
  if (!packed) return;
  const rig = new Float32Array(packed.count * 4);
  for (let i = 0; i < packed.count; i++) {
    const kind = Math.round(packed.getX(i) * 16), x = packed.getY(i) * 3;
    rig.set([kind, at.getX(i) < 0 && x > 0.05 ? -x : x, packed.getZ(i) * 3, packed.getW(i) * 3], i * 4);
  }
  g.deleteAttribute("color");
  g.setAttribute("aRig", new BufferAttribute(rig, 4));
}
