/** Everything good is round, warm and gold, and turns slowly. Nothing dangerous in the sea looks like that. */
import { Clay } from "../build/clay.ts";
import { Model, add, rgb, smooth, type Rgb, type Rig } from "../build/model.ts";
import { brick, disc, dot, lathe, loft, star } from "../build/shapes.ts";
import type { Species } from "./species.ts";

const GOLD = rgb(0xffb60a), LIGHT = rgb(0xffe06a), DEEP = rgb(0xe07f00);

function coinAt(m: Model, at: readonly [number, number, number], axis: readonly [number, number, number], r: number, sides: number, how: Rig = [0, 0, 0, 0], plain = false): void {
  const h = r * 0.2;
  if (plain) m.add(lathe(at, axis, [[0, -h], [r * 0.72, -h], [r, -h], [r, h], [r * 0.72, h], [0, h]], (i) => (i < 2 || i > 3 ? [...DEEP, 0.4] : [...GOLD, 0.45]), sides), how);
  else m.add(lathe(at, axis, [
    [0, -h * 0.72], [r * 0.7, -h * 0.72], [r * 0.74, -h], [r * 0.93, -h], [r, -h * 0.6], [r, h * 0.6], [r * 0.93, h], [r * 0.74, h], [r * 0.7, h * 0.72], [r * 0.7, h * 0.72], [0, h * 0.72],
  ], (i) => (i < 2 || i > 8 ? [...DEEP, 0.4] : [...GOLD, 0.45]), sides), how);
  m.add(star([at[0] + axis[0] * h * 0.7, at[1] + axis[1] * h * 0.7, at[2] + axis[2] * h * 0.7], axis, r * 0.56, h * 0.55, LIGHT, 0.5), how);
}
function coin(fine: number): Model {
  const m = new Model();
  // A row of coins is long, so the far ones have to be cheap.
  const far = fine > 1.8;
  coinAt(m, [0, 0, 0], [0, 0, 1], 0.42, far ? 11 : 18, undefined, far);
  m.add(star([0, 0, -0.06], [0, 0, -1], 0.235, 0.046, LIGHT, 0.5));
  return m;
}

const LID: Rig = [1, 0, 0, 0];
/** The box stands at y = -0.65. The lid turns around its back edge. */
function chest(fine: number): Model {
  const m = new Model();
  const wood = rgb(0xb4622a), dark = rgb(0x7c3d18), inside = rgb(0x4a2210);
  const plank = (i: number): Rgb => (i % 2 ? wood : [wood[0] * 0.8, wood[1] * 0.78, wood[2] * 0.75]);
  for (let i = 0; i < 3; i++) {
    const y = -0.53 + i * 0.22;
    m.add(brick([0, y, 0.5], [0.76, 0.108, 0.06], 0.035, plank(i))).add(brick([0, y, -0.5], [0.76, 0.108, 0.06], 0.035, plank(i)));
    m.both(brick([0.72, y, 0], [0.06, 0.108, 0.5], 0.035, plank(i + 1)));
  }
  m.add(brick([0, -0.6, 0], [0.74, 0.05, 0.5], 0.03, inside));
  for (const x of [-0.72, 0.72]) for (const z of [-0.5, 0.5]) m.add(brick([x, -0.31, z], [0.105, 0.36, 0.105], 0.045, GOLD, 0.25));
  m.add(brick([0, 0.0, 0.56], [0.82, 0.055, 0.04], 0.03, GOLD, 0.25)).both(brick([0.79, 0.0, 0], [0.04, 0.055, 0.56], 0.03, GOLD, 0.25));
  // The treasure inside: a glowing heap with coins on top.
  m.add(new Clay().ball([0, -0.22, 0], [0.62, 0.3, 0.42], { color: 0xffc414, glow: 1 }).skin({ cell: 0.15 * fine }));
  for (const [x, y, z, a] of [[-0.3, 0.02, 0.16, 0.5], [0.12, 0.08, 0.2, -0.4], [0.36, 0.0, 0.05, 0.9], [-0.05, 0.1, -0.08, 0.1], [-0.42, -0.04, -0.12, -0.8]] as const) {
    coinAt(m, [x, y, z], [Math.sin(a) * 0.6, 0.75, 0.5], 0.17, 12);
  }
  // The lid is half a barrel with gold hoops.
  const arch = (r: number, x0: number, x1: number, c: (v: number) => readonly number[], flip: boolean) => loft({
    u: 1, v: 12, flip, color: (_u, v) => c(v), at: (u, v) => [x0 + (x1 - x0) * u, 0.05 + Math.sin(v * Math.PI) * r * 0.86, Math.cos(v * Math.PI) * r],
  });
  m.add(arch(0.54, -0.76, 0.76, (v) => plank(Math.floor(v * 5.99)), true), LID).add(arch(0.47, -0.74, 0.74, () => [...inside, 0.1], false), LID);
  for (const x of [-0.7, 0, 0.7]) m.add(arch(0.585, x - 0.1, x + 0.1, () => [...GOLD, 0.25], true), LID);
  for (const s of [-1, 1]) {
    m.add(loft({ u: 1, v: 10, flip: s < 0, color: dark, at: (u, v) => [s * 0.76, 0.05 + Math.sin(v * Math.PI) * 0.47 * u, Math.cos(v * Math.PI) * 0.54 * u] }), LID);
    for (const x of [-0.8, -0.6, -0.1, 0.1, 0.6, 0.8]) m.add(loft({ u: 1, v: 10, flip: s < 0, color: DEEP, at: (u, v) => [x + s * 0.001, 0.05 + Math.sin(v * Math.PI) * 0.5 * (0.93 + 0.07 * u), Math.cos(v * Math.PI) * 0.585 * (0.93 + 0.07 * u)] }), LID);
  }
  m.add(brick([0, 0.06, 0.6], [0.17, 0.17, 0.06], 0.05, LIGHT, 0.4), LID).add(disc([0, 0.05, 0.65], [0, 0, 1], 0.055, 0.03, dark, 0, 10), LID);
  return m;
}

function heart(fine: number): Model {
  const m = new Model();
  const shine = rgb(0xffd6e0);
  const body = new Clay()
    .ball([0.2, 0.15, 0], [0.26, 0.24, 0.2], { both: true, color: 0xff2850, turn: [0, 0, -0.5], glow: 0.5, k: 0.03 })
    .limb([0.17, 0.08, 0], [0.02, -0.34, 0], 0.235, 0.07, { both: true, k: 0.1, color: 0xff2850, glow: 0.5 });
  m.add(body.skin({ cell: 0.066 * fine, paint: (_x, y, _z, _nx, _ny, _nz, c) => { c[2] += 0.12 * smooth(0.2, -0.4, y); } }));
  for (const f of [-1, 1]) for (const [x, y, r] of [[-0.25, 0.24, 0.07], [-0.36, 0.12, 0.032]] as const) {
    const s = body.touch([x * f, y, f], [x * f * 0.9, y * 0.9, 0]);
    m.add(dot(add(s.at, s.out, 0.012), s.out, r, shine, 0.9, 10));
  }
  return m;
}

const still = { nose: 1, long: 2, waves: 0 };
const GLEAM = { gloss: 1, rim: 0xffd76a };
export const treasure: Record<string, Record<string, Species>> = {
  coin: { coin: { build: still, half: [0.4, 0.4, 0.15], model: coin, look: GLEAM, room: 64 } },
  chest: { chest: { build: { ...still, jaw: [0.05, -0.54] }, half: [0.8, 0.65, 0.6], model: chest, look: { gloss: 0.7, rim: 0xffd76a }, room: 5 } },
  heart: { heart: { build: still, half: [0.5, 0.5, 0.3], model: heart, look: { gloss: 1, rim: 0xffa0c0 }, room: 4 } },
};
