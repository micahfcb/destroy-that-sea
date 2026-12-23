/**
 * The giant puffer: numbers that its sculpt (art/cast/puffer.py), its shader (body.ts) and its acting (part.ts) share.
 * It is built at radius 1 with its mouth toward +z. Each corner carries the kind of its part and the place where the
 * part is fixed, so that it rides on the skin while the skin swells and the mouth opens.
 */
import { BufferAttribute, type BufferGeometry } from "three";
import { smooth } from "../../ease.ts";

export const KIND = { skin: 0, hold: 1, thorn: 2, eye: 3, lid: 4, brow: 5, side: 6, tail: 7, crown: 8, prong: 9, tooth: 11, throat: 12 } as const;
/**
 * The mouth is a cone from the middle of the body. `way`: where it looks. Angles from there: the hole while shut and
 * open, the outer rim of the lips, and the end of the face that makes room.
 */
export const MOUTH = { way: [0, -0.2, 0.9798] as const, shut: 0.12, open: 0.98, lip: 0.32, reach: 2.3 };
export const EYE = { look: [0.34, 0.04, 0.94] as const };

/** The file keeps kind and place from -1 to 1. A mirrored part has its place on the other side. */
export function unpack(g: BufferGeometry): void {
  const packed = g.attributes.color, at = g.attributes.position;
  if (!packed) return;
  const rig = new Float32Array(packed.count * 4), glow = new Float32Array(packed.count);
  for (let i = 0; i < packed.count; i++) {
    const kind = Math.round(packed.getX(i) * 16), x = packed.getY(i) * 2, y = packed.getZ(i) * 2, z = packed.getW(i) * 2;
    rig.set([kind, at.getX(i) < 0 && x > 0.05 ? -x : x, y, z], i * 4);
    const far = Math.hypot(at.getX(i) - x, at.getY(i) - y, at.getZ(i) - z);
    glow[i] = kind === KIND.throat ? 1 : kind === KIND.thorn ? 0.1 + 0.5 * smooth(0.15, 0.4, far) : kind === KIND.eye ? 0.4 : kind >= KIND.crown && kind <= KIND.prong + 1 ? 0.08 + 0.5 * smooth(0.45, 0.75, far) : 0.08;
  }
  g.deleteAttribute("color");
  g.setAttribute("aRig", new BufferAttribute(rig, 4));
  g.setAttribute("aGlow", new BufferAttribute(glow, 1));
}
