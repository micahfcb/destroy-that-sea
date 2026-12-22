/** A child in swimwear: skin, shirt, shorts, face, goggles. Cloth is a little thicker than the body, so it has real hems. */
import { Clay, tint, type Line, type Paint } from "../build/clay.ts";
import { Model, add, mirrored, rgb, smooth, type V3 } from "../build/model.ts";
import { curve, dot, eye, ring, tube } from "../build/shapes.ts";
import { BADGES, patch } from "./badges.ts";
import { ARM, BONE, otherSide } from "./bones.ts";
import { addHair } from "./hair.ts";
import type { Kid } from "./outfits.ts";

const { chest, hips, head, armL, foreL, handL, armR, foreR, thighL, shinL, footL, thighR, shinR, footR } = BONE;
const Y = ARM.y, ELBOW = ARM.x + ARM.upper, WRIST = ELBOW + ARM.fore;

/** One hand with a thumb and four fingers, a little spread. Its palm looks down. */
export function hands(m: Model, color: number, fine: number, grow = 1): void {
  const c = new Clay().ball([WRIST + 0.045, Y, 0], [0.052, 0.024, 0.043], { color }).limb([WRIST - 0.03, Y, 0], [WRIST + 0.02, Y, 0], 0.034, 0.03, { k: 0.02 });
  for (let i = 0; i < 4; i++) {
    const z = (i - 1.5) * 0.0225, long = 0.054 - Math.abs(i - 1.6) * 0.007;
    c.limb([WRIST + 0.075, Y, z], [WRIST + 0.08 + long, Y - 0.008, z * 1.35], 0.0145 * grow, 0.0115 * grow, { k: 0.007 });
  }
  c.limb([WRIST + 0.025, Y, 0.032], [WRIST + 0.066, Y - 0.012, 0.072], 0.016 * grow, 0.012 * grow, { k: 0.012 });
  const hand = c.skin({ cell: 0.0185 * Math.min(fine, 1.2) });
  m.add(hand, handL).add(mirrored(hand), otherSide(handL));
}

function skin(m: Model, kid: Kid, fine: number): void {
  const g = kid.girth, o = { both: true, k: 0.03, color: kid.skin };
  const c = new Clay().limb([0, 0.42, 0], [0, 0.57, 0.01], 0.06 * g, 0.058, { bone: chest, color: kid.skin });
  // Skin under long sleeves would only push through the cloth.
  if (kid.sleeve < 2) c.limb([0.1, Y - 0.005, 0], [ELBOW, Y, 0], 0.062 * g, 0.045 * g, { ...o, bone: armL, bone2: armR });
  c.limb([kid.sleeve < 2 ? ELBOW : WRIST - 0.05, Y, 0], [WRIST, Y, 0], kid.sleeve < 2 ? 0.047 * g : 0.034, 0.034, { ...o, bone: foreL, bone2: foreR });
  if (kid.legs < 2) {
    c.limb([0.085, -0.06, 0], [0.095, -0.36, 0.01], 0.088 * g, 0.058 * g, { ...o, bone: thighL, bone2: thighR })
      .limb([0.095, -0.36, 0.01], [0.1, -0.68, 0], 0.057 * g, 0.038, { ...o, bone: shinL, bone2: shinR })
      .ball([0.097, -0.47, -0.018], [0.052 * g, 0.09, 0.05 * g], { ...o, bone: shinL, bone2: shinR });
  }
  c.limb([0.1, -0.64, 0], [0.1, -0.76, 0.012], 0.038, 0.036, { ...o, bone: footL, bone2: footR });
  m.add(c.skin({ cell: 0.04 * fine, soft: 0.022 }));
  hands(m, kid.skin, fine);
}

function clothes(m: Model, kid: Kid, fine: number): void {
  const g = kid.girth;
  const shirt = rgb(kid.shirt), panel = rgb(kid.panel), trim = rgb(kid.trim), badgeColor = rgb(kid.badgeColor), shorts = rgb(kid.shorts), stripe = rgb(kid.stripe);
  const one = kid.legs === 0 || kid.legs === 2;
  const top = new Clay()
    .ball([0, 0.33, -0.002], [0.162 * g, 0.15, 0.112 * g], { bone: chest })
    .ball([0, 0.13, 0.008], [0.138 * g, 0.17, 0.106 * g], { bone: chest, k: 0.12 })
    .ball([0, -0.01, 0], [0.148 * g, 0.075, 0.112 * g], { bone: hips, k: 0.1 })
    .limb([0, 0.415, -0.004], [0.13, 0.42, 0], 0.075 * g, 0.066 * g, { bone: chest, both: true, k: 0.05 });
  if (kid.sleeve === 0) top.limb([0.13, 0.37, 0], [0.165, 0.47, 0], 0.045 * g, 0.036 * g, { bone: chest, both: true, k: 0.05 });
  if (kid.sleeve > 0) top.limb([ARM.x - 0.02, Y, 0], [kid.sleeve === 1 ? 0.31 : ELBOW, Y, 0], 0.072 * g, (kid.sleeve === 1 ? 0.069 : 0.056) * g, { bone: armL, bone2: armR, both: true, k: 0.04 });
  if (kid.sleeve === 1) top.ring([0.315, Y, 0], 0.058 * g, 0.013, { both: true, bone: armL, bone2: armR, k: 0.012, turn: [0, Math.PI / 2, 0] });
  if (kid.sleeve === 2) top.limb([ELBOW, Y, 0], [WRIST - 0.04, Y, 0], 0.056 * g, 0.043, { bone: foreL, bone2: foreR, both: true, k: 0.02 });
  if (!one) top.ring([0, 0.005, 0], 0.138 * g, 0.014, { bone: hips, k: 0.014, turn: [Math.PI / 2, 0, 0], flat: [1, 0.76] });
  top.ring([0, 0.487, 0.0], 0.056, 0.014, { bone: chest, k: 0.014, turn: [Math.PI / 2 - 0.12, 0, 0] });

  // Panels run down both sides, the badge sits large on the back where it is always seen.
  const side: Line = (x, y, _z) => Math.abs(x) - (0.118 - 0.05 * Math.sin(Math.min(Math.max(y, 0), 0.42) * 7.2)) * g;
  const collar: Line = (x, y, z) => 0.032 - Math.max(Math.abs(Math.hypot(x, z) - 0.052), Math.abs(y - 0.487));
  const cuff: Line = (x) => Math.abs(x) - (kid.sleeve === 1 ? 0.302 : WRIST - 0.075);
  const hem: Line = (_x, y) => 0.024 - y;
  const shoulder: Line = (x) => Math.abs(x) - 0.188;
  const lines: Line[] = [side, collar];
  if (kid.sleeve) lines.push(cuff, shoulder);
  if (!one) lines.push(hem);
  const paint: Paint = (x, y, z, _nx, _ny, _nz, c) => {
    tint(c, shirt, 1);
    if (side(x, y, z) > 0 && (!kid.sleeve || shoulder(x, y, z) < 0)) tint(c, panel, 1);
    if (collar(x, y, z) > 0 || (kid.sleeve && cuff(x, y, z) > 0) || (!one && hem(x, y, z) > 0)) tint(c, trim, 1);
  };
  m.add(top.skin({ cell: 0.041 * fine, soft: 0.03, paint, lines }));
  m.add(patch((x, y) => { const s = top.touch([x * 0.1, 0.27 + y * 0.1, -0.5], [x * 0.09, 0.27 + y * 0.1, 0]); return add(s.at, s.out, 0.005); }, BADGES[kid.badge], badgeColor), chest);

  const low = new Clay().ball([0, -0.035, 0], [0.152 * g, 0.088, 0.116 * g], { bone: hips });
  const leg = { both: true, bone: thighL, bone2: thighR, k: 0.04 };
  if (kid.legs === 0) low.ball([0.082, -0.07, 0], [0.088 * g, 0.055, 0.1 * g], { ...leg, k: 0.05 });
  if (kid.legs === 1) low.limb([0.084, -0.06, 0], [0.1, -0.215, 0.006], 0.1 * g, 0.094 * g, leg).ring([0.1, -0.222, 0.006], 0.082 * g, 0.014, { ...leg, k: 0.012, turn: [Math.PI / 2, 0, 0] });
  if (kid.legs === 2) {
    low.limb([0.085, -0.06, 0], [0.095, -0.36, 0.01], 0.097 * g, 0.067 * g, leg)
      .limb([0.095, -0.36, 0.01], [0.1, -0.62, 0], 0.067 * g, 0.05, { ...leg, bone: shinL, bone2: shinR })
      .ball([0.097, -0.47, -0.02], [0.058 * g, 0.09, 0.056 * g], { ...leg, bone: shinL, bone2: shinR });
  }
  const end = kid.legs === 1 ? -0.203 : kid.legs === 2 ? -0.6 : -0.098;
  const seam: Line = (x, _y, z) => (Math.abs(x) > 0.09 ? Math.abs(z + 0.004) - 0.02 : 0.05);
  const edge: Line = (_x, y) => (kid.legs ? y - end : 1);
  m.add(low.skin({
    cell: 0.043 * fine, soft: 0.03, lines: [seam, edge],
    paint: (x, y, z, _nx, _ny, _nz, c) => {
      tint(c, shorts, 1);
      if (seam(x, y, z) < 0 || edge(x, y, z) < 0) tint(c, stripe, 1);
    },
  }));
}

/** Eyes, mouth, brows and goggles. The face shows at the start, at the city and in the shop. */
export function face(m: Model, o: { eyes: number; brow: number; goggles?: number; freckles?: boolean; lip?: number }, on: (x: number, y: number) => { at: V3; out: V3 }): void {
  const at: V3 = [0.062, 0.688, 0.128];
  m.add(eye({ at, r: 0.05, look: [0.1, 0.02, 1], iris: o.eyes, pupilSize: 0.2, irisSize: 0.32, detail: 14 }), head);
  m.add(eye({ at: [-at[0], at[1], at[2]], r: 0.05, look: [-0.1, 0.02, 1], iris: o.eyes, pupilSize: 0.2, irisSize: 0.32, detail: 14 }), head);
  const line = (f: (t: number) => readonly [number, number], thick: number, color: number, lift = 0.0) =>
    tube((t) => { const s = on(...f(t)); return [s.at[0], s.at[1], s.at[2] + lift]; }, (t) => thick * Math.sqrt(Math.sin(Math.PI * (0.06 + t * 0.88))), rgb(color), 9, 6);
  m.add(line((t) => [(t - 0.5) * 0.085, 0.592 + 0.03 * Math.pow((t - 0.5) * 2, 2)], 0.0085, o.lip ?? 0x8a2a30), head);
  for (const s of [-1, 1]) m.add(line((t) => [s * (0.03 + t * 0.065), 0.752 + 0.012 * Math.sin(t * Math.PI)], 0.01, o.brow, 0.004), head);
  if (o.freckles) for (const [x, y] of [[0.075, 0.645], [0.098, 0.652], [0.086, 0.632]]) for (const s of [-1, 1]) { const p = on(s * x, y); m.add(dot(p.at, p.out, 0.0055, rgb(0xc87848), 0, 5), head); }
  if (o.goggles !== undefined) {
    const color = rgb(o.goggles), dark = rgb(0x22304e);
    // Pushed up to the forehead, so the face stays open and the strap shows from behind.
    for (const s of [-1, 1]) {
      const p = on(s * 0.06, 0.8), q: V3 = [p.at[0] * 1.06, p.at[1] + 0.012, p.at[2] + 0.022], n: V3 = [s * 0.25, 0.42, 0.9];
      m.add(ring(q, n, 0.042, 0.014, color, 14, 7, 1), head).add(dot(q, n, 0.042, rgb(0xbdf4ff), 0.35, 12), head);
    }
    m.add(tube(curve([[-0.03, 0.835, 0.185], [0, 0.838, 0.19], [0.03, 0.835, 0.185]]), () => 0.012, dark, 3, 6), head);
    m.add(ring([0, 0.785, -0.014], [0, 0.94, -0.3], 0.182, 0.021, color, 26, 6), head);
  }
}

export function headOf(m: Model, kid: Pick<Kid, "skin" | "blush">, fine: number) {
  const blush = rgb(kid.blush);
  const c = new Clay()
    .ball([0, 0.705, 0], [0.165, 0.172, 0.165], { color: kid.skin })
    .ball([0, 0.632, 0.03], [0.125, 0.098, 0.12], { k: 0.09 })
    .ball([0.07, 0.638, 0.082], 0.05, { k: 0.06, both: true })
    .ball([0.168, 0.685, -0.012], [0.022, 0.042, 0.032], { k: 0.012, both: true })
    .ball([0, 0.655, 0.158], [0.024, 0.02, 0.026], { k: 0.02 });
  m.add(c.skin({ cell: 0.038 * fine, paint: (x, y, z, _nx, _ny, _nz, k) => tint(k, blush, smooth(0.045, 0.012, Math.hypot(Math.abs(x) - 0.092, y - 0.64, z - 0.12)) * 0.65) }), head);
  return (x: number, y: number) => c.touch([x, y, 0.5], [x * 0.8, y, 0]);
}

export function buildKid(m: Model, kid: Kid, fine: number): void {
  skin(m, kid, fine);
  clothes(m, kid, fine);
  const on = headOf(m, kid, fine);
  face(m, { eyes: kid.eyes, brow: kid.hairColor, goggles: kid.goggles, freckles: kid.freckles }, on);
  addHair(m, kid, fine);
}
