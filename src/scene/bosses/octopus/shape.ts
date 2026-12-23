/**
 * The octopus captain: numbers that its sculpt (art/cast/octopus.py), its shaders (body.ts, limbs.ts) and its acting
 * share. The head is built at radius 1 and looks toward +z. Each corner carries the kind of its part and the place
 * where the part is fixed.
 */
import { BufferAttribute, type BufferGeometry } from "three";

export const KIND = { skin: 0, hold: 1, eye: 2, lid: 3, brow: 4, mouth: 5, curl: 6, hat: 7, mast: 8, flag: 9, anchor: 10, dome: 11, lining: 12, hoop: 13 } as const;
/** Metres of one unit of the sculpt: the head has the radius that the rules give it. */
export const SIZE = 1.9;
/** The head hangs a little lower than the place in the rules, so that its soft place lies where the shots go. */
export const LOWER = -0.4;
export const EYE = { look: [0.24, 0, 0.97] as const };
/** Where the soft place looks, and how far from the middle its light sits. */
export const SOFT = { way: [0, 0.68, 0.73] as const, far: 1.08 };
/** The hat turns back around this line, like the lid of a chest. */
export const HINGE = [0, 0.18, -0.82] as const;
/** Where the arms begin, for the right side from top to bottom, and where they leave the head. */
export const ROOTS = [
  { at: [0.7, -0.66, -0.12], way: [0.95, 0.1, -0.3] },
  { at: [0.72, -0.88, 0.2], way: [0.95, -0.3, 0.1] },
  { at: [0.34, -1.02, 0.44], way: [0.45, -0.85, 0.3] },
] as const;
/** Length of the arm in the sculpt. */
export const REACH = 5;

const GLOW: Partial<Record<number, number>> = { [KIND.eye]: 0.5, [KIND.dome]: 1, [KIND.lining]: 1, [KIND.anchor]: 0.22, [KIND.hoop]: 0.2, [KIND.curl]: 0.14 };

/** The file keeps kind and place from -1 to 1. A mirrored part has its place on the other side. */
export function unpack(g: BufferGeometry): void {
  const packed = g.attributes.color, at = g.attributes.position;
  if (!packed) return;
  const rig = new Float32Array(packed.count * 4), glow = new Float32Array(packed.count);
  for (let i = 0; i < packed.count; i++) {
    const kind = Math.round(packed.getX(i) * 16), x = packed.getY(i) * 2;
    rig.set([kind, at.getX(i) < 0 && x > 0.03 && kind < KIND.hat ? -x : x, packed.getZ(i) * 2, packed.getW(i) * 2], i * 4);
    glow[i] = GLOW[kind] ?? 0.05;
  }
  g.deleteAttribute("color");
  g.setAttribute("aRig", new BufferAttribute(rig, 4));
  g.setAttribute("aGlow", new BufferAttribute(glow, 1));
}
