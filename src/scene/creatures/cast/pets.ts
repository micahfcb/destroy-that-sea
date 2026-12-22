/** Three small friends: soft, big eyes, bright. */
import { Clay, tint, type Paint } from "../build/clay.ts";
import { Model, add, mirrored, norm, rgb, smooth, type Rgb, type Rig, type V3 } from "../build/model.ts";
import { curve, dot, eye, fin, lathe, lid, tube, type EyeOptions } from "../build/shapes.ts";
import { PUFF_BUILD, puff } from "./fish.ts";
import type { Species } from "./species.ts";

function eyes(m: Model, o: EyeOptions, lidColor: number): void {
  m.both(eye({ detail: 16, pupilSize: 0.25, irisSize: 0.36, ...o }), [0, 0, 1, 0]);
  const top = lid(o.at, o.r, o.look, lidColor, 0.28);
  m.add(top, [0, 0, 2, 0]).add(mirrored(top), [0, 0, 2, 0]);
}

const TURTLE_EYE: EyeOptions = { at: [0.115, 0.1, 0.62], r: 0.085, look: [0.7, 0.15, 0.7], iris: 0x3a7a2a };
function turtle(fine: number): Model {
  const m = new Model();
  const jade = rgb(0x17a566), mint = rgb(0x8df0a0), moss = rgb(0x0c6a50), honey = rgb(0xffb83a), skin = rgb(0x86e67c), cream = rgb(0xfff3c8), spot = rgb(0x35a457);
  const shell = new Clay().ball([0, 0.02, -0.02], [0.41, 0.34, 0.49]).ball([0, -0.26, -0.02], [0.6, 0.25, 0.7], { k: 0.04, cut: true });
  m.add(shell.skin({
    cell: [0.085 * fine, 0.07 * fine, 0.085 * fine], paint: (_x, _y, _z, _nx, _ny, _nz, c) => tint(c, moss, 1),
  }));
  m.add(tube((t) => [0.43 * Math.sin(t * Math.PI * 2), 0.005, -0.02 + 0.51 * Math.cos(t * Math.PI * 2)], () => 0.05, honey, 24, 6));
  // Raised plates: one row along the back, one on each side.
  const plate = (x: number, z: number, r: number) => {
    const s = shell.touch([x * 2.2, 1, z * 1.3], [0, 0, z * 0.7]);
    return lathe(add(s.at, s.out, -0.02), s.out, [[r, 0], [r * 0.93, 0.032], [r * 0.93, 0.032], [r * 0.5, 0.048], [0, 0.05]], (i) => (i < 2 ? jade : i < 4 ? jade : mint), 6);
  };
  for (let i = 0; i < 4; i++) m.add(plate(0, 0.3 - i * 0.215, i % 3 ? 0.115 : 0.095));
  for (let i = 0; i < 3; i++) m.both(plate(0.21, 0.19 - i * 0.215, i === 1 ? 0.11 : 0.095));
  const body = new Clay().ball([0, -0.05, -0.02], [0.34, 0.12, 0.42], { color: 0xfff3c8 }).ball([0, 0.07, 0.56], [0.16, 0.15, 0.18], { color: 0x7fe07a, k: 0.05 })
    .limb([0, 0, 0.3], [0, 0.05, 0.5], 0.11, 0.11, { k: 0.08, color: 0x7fe07a }).ball([0.09, 0.01, 0.62], 0.07, { both: true, k: 0.06 }).limb([0, -0.02, -0.42], [0, -0.03, -0.56], 0.06, 0.02, { k: 0.05, color: 0x7fe07a });
  m.add(body.skin({ cell: 0.06 * fine, paint: (_x, y, z, _nx, ny, _nz, c) => { if (z > 0.25) tint(c, cream, smooth(0.0, -0.08, y + ny * 0.03)); } }));
  const skinned = (_u: number, v: number): Rgb => (v < 0.5 ? skin : cream);
  m.both(fin({ front: curve([[0.24, -0.03, 0.36], [0.55, -0.02, 0.4], [0.86, -0.08, 0.14]]), back: curve([[0.26, -0.04, 0.14], [0.5, -0.05, 0.14], [0.82, -0.09, 0.02]]), across: [0, 1, 0], thick: 0.045, color: skinned, u: 7 }), (x) => [0, smooth(0.22, 0.75, Math.abs(x)), 0, 0]);
  m.both(fin({ front: curve([[0.2, -0.05, -0.28], [0.36, -0.06, -0.4], [0.42, -0.08, -0.56]]), back: curve([[0.12, -0.05, -0.38], [0.24, -0.07, -0.5], [0.36, -0.08, -0.62]]), across: [0, 1, 0], thick: 0.04, color: skinned, u: 5 }), (x) => [0, smooth(0.15, 0.6, Math.abs(x)) * 0.6, 0, 0]);
  for (const [x, z, r] of [[0.45, 0.31, 0.035], [0.56, 0.25, 0.028], [0.66, 0.2, 0.022]] as const) m.both(dot([x, 0.015, z], [0, 1, 0], r, spot), (px) => [0, smooth(0.22, 0.75, Math.abs(px)), 0, 0]);
  eyes(m, TURTLE_EYE, 0x4fc060);
  return m;
}

const DOLPHIN_EYE: EyeOptions = { at: [0.165, 0.04, 0.42], r: 0.07, look: [0.85, 0.08, 0.5], iris: 0x2458b0 };
const below = (_x: number, y: number, z: number) => y + 0.05 - 0.04 * Math.sin(z * 5 + 0.4);
function dolphin(fine: number): Model {
  const m = new Model();
  const sky = rgb(0x4aa8ee), deep = rgb(0x2468c0), white = rgb(0xf6fcff), blush = rgb(0xffa8b8);
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    tint(c, sky, 1); tint(c, deep, smooth(0.06, 0.22, y + ny * 0.05));
    if (below(x, y, z) < 0) tint(c, white, 1);
    tint(c, blush, smooth(0.07, 0.02, Math.hypot(Math.abs(x) - 0.19, y + 0.055, z - 0.34)) * 0.7);
  };
  m.add(new Clay()
    .trunk([[0.62, 0.02, 0, 0], [0.48, 0.03, 0.14, 0.14], [0.2, 0.02, 0.21, 0.22], [-0.15, 0.02, 0.17, 0.18], [-0.5, 0.03, 0.07, 0.08], [-0.72, 0.04, 0, 0]])
    .limb([0, -0.03, 0.55], [0, -0.045, 0.79], 0.065, 0.038, { k: 0.06 }).ball([0, 0.08, 0.5], [0.1, 0.09, 0.12], { k: 0.08 })
    .skin({ cell: [0.055 * fine, 0.055 * fine, 0.07 * fine], paint, lines: [below] }));
  const c = (_u: number, _v: number): Rgb => deep;
  m.add(fin({ front: curve([[0, 0.17, 0.1], [0, 0.32, 0.0], [0, 0.4, -0.14]]), back: curve([[0, 0.17, -0.12], [0, 0.26, -0.12], [0, 0.39, -0.17]]), across: [1, 0, 0], thick: 0.035, color: c, u: 6 }));
  m.both(fin({ front: curve([[0.14, -0.08, 0.28], [0.3, -0.15, 0.2], [0.42, -0.2, 0.04]]), back: curve([[0.13, -0.09, 0.12], [0.26, -0.15, 0.06], [0.4, -0.2, 0.0]]), across: [0.4, 1, 0], thick: 0.03, color: c, u: 6 }), (x) => [0, smooth(0.14, 0.4, Math.abs(x)), 0, 0]);
  m.both(fin({ front: curve([[0, 0.04, -0.6], [0.16, 0.045, -0.7], [0.28, 0.05, -0.86]]), back: curve([[0, 0.04, -0.77], [0.12, 0.045, -0.8], [0.27, 0.05, -0.89]]), across: [0, 1, 0], thick: 0.03, color: c, u: 6 }));
  eyes(m, DOLPHIN_EYE, 0x3a90dc);
  return m;
}

const EYE_LOOK = (e: EyeOptions): V3 => norm(e.look);
const flipper: Rig[1] = 0;
export const pets: Record<string, Species> = {
  turtle: { build: { nose: 0.7, long: 1.3, waves: 0.4, vertical: true, stiff: 0.6, fin: [0.24, flipper], eye: TURTLE_EYE.at, look: EYE_LOOK(TURTLE_EYE) }, half: [0.5, 0.3, 0.6], model: turtle, look: { gloss: 0.8 }, room: 1 },
  dolphin: { build: { nose: 0.7, long: 1.5, waves: 0.7, vertical: true, stiff: 0.12, fin: [0.13, -0.08], eye: DOLPHIN_EYE.at, look: EYE_LOOK(DOLPHIN_EYE) }, half: [0.25, 0.25, 0.7], model: dolphin, look: { gloss: 0.95 }, room: 1 },
  puffer: { build: PUFF_BUILD, half: [0.31, 0.31, 0.46], model: (fine) => puff(fine, { top: 0xff8ec8, high: 0xd84a9e, belly: 0xfff4e0, dot: 0xb02a80, lid: 0xe868b0, fin: 0xffd24a, finEdge: 0xff8a3c }), room: 1 },
};
