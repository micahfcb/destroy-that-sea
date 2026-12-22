/** Four fish that nobody mixes up: a round one, a tall one, a spiky ball and a lamp carrier from the deep. */
import { Clay, tint, type Paint } from "../build/clay.ts";
import { Model, mirrored, mix, norm, rgb, smooth, type Rgb, type Rig, type V3 } from "../build/model.ts";
import { curve, dot, eye, fin, lid, spike, tube, type EyeOptions } from "../build/shapes.ts";
import type { Species } from "./species.ts";

const EYE: Rig = [0, 0, 1, 0], LID: Rig = [0, 0, 2, 0];
/** Keeps its form while the body swells, and thorns that come out then. */
const HOLD: Rig = [0, 0, 0, -0.02], THORN = -0.001;
const flap = (from: number, to: number) => (x: number): Rig => [0, smooth(from, to, Math.abs(x)), 0, 0];
const trail = (strength: number): Rig => [0, 0, 0, -strength];

/** A fin whose color runs from the root to a bright edge, with fine rays. */
const rays = (root: Rgb, edge: Rgb, count = 5) => (u: number, v: number): Rgb => {
  const t = smooth(0.35, 1, u) * 0.75 + (Math.sin(v * Math.PI * 2 * count) > 0.4 ? 0.1 : 0);
  return [mix(root[0], edge[0], t), mix(root[1], edge[1], t), mix(root[2], edge[2], t)];
};
const FAR = 1.8;
/** `fine` as for the skin: far away a fin has fewer steps. */
const flat = (fine: number, o: { front: V3[]; back: V3[]; across?: V3; thick?: number; color: (u: number, v: number) => Rgb; u?: number; v?: number }) =>
  fin({ front: curve(o.front), back: curve(o.back), across: o.across ?? [1, 0, 0], thick: o.thick ?? 0.035, color: o.color, u: Math.round((o.u ?? 5) * (fine < FAR ? 1.6 : 1)), v: Math.round((o.v ?? 8) * (fine < FAR ? 1.6 : 1)) });

function eyes(m: Model, o: EyeOptions, lidColor: number, cover = 0.32): void {
  m.both(eye({ detail: 14, ...o }), EYE);
  const top = lid(o.at, o.r, o.look, lidColor, cover);
  m.add(top, LID).add(mirrored(top), LID);
}

const clownSash = (_x: number, y: number, z: number) => Math.abs(z - 0.04 - 0.1 * Math.cos(y * 4.2)) - 0.09;
/** Round and cheerful: coral red, one wide cream sash, turquoise fin edges. */
function clown(fine: number): Model {
  const m = new Model();
  const red = rgb(0xff5a3c), rose = rgb(0xe8306a), cream = rgb(0xfff3d6), line = rgb(0x7a1846), gold = rgb(0xffb03a), sea = rgb(0x28d8d0);
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    if (c[1] < 0.02) return;
    tint(c, red, 1);
    tint(c, rose, smooth(0.05, 0.36, y + ny * 0.08));
    tint(c, gold, smooth(-0.06, -0.3, y));
    const s = clownSash(x, y, z);
    if (s < 0.03) tint(c, s < 0 ? cream : line, 1);
    tint(c, rose, smooth(0.42, 0.52, z) * 0.7 * (1 - smooth(0.1, 0.2, Math.abs(x))));
  };
  const body = new Clay()
    .trunk([[0.54, 0, 0, 0], [0.4, 0.01, 0.19, 0.2], [0.14, 0.01, 0.255, 0.33], [-0.18, 0, 0.19, 0.27], [-0.42, 0, 0.075, 0.12], [-0.56, 0, 0, 0]])
    .ball([0.13, -0.05, 0.34], 0.12, { k: 0.12, both: true })
    .ring([0, -0.035, 0.535], 0.058, 0.032, { k: 0.05, flat: [1.15, 0.8] })
    .ball([0, -0.035, 0.57], [0.045, 0.028, 0.07], { k: 0.02, cut: true, color: 0x40061c });
  m.add(body.skin({ cell: [0.06 * fine, 0.066 * fine, 0.06 * fine], paint, lines: [clownSash, (x, y, z) => clownSash(x, y, z) - 0.03] }));
  const orange = rgb(0xff7040);
  m.add(flat(fine, { front: [[0, 0.26, 0.24], [0, 0.5, 0.12], [0, 0.55, -0.1]], back: [[0, 0.2, -0.26], [0, 0.34, -0.32], [0, 0.42, -0.3]], color: rays(orange, sea, 6), u: 7 }));
  m.add(flat(fine, { front: [[0, -0.26, -0.02], [0, -0.42, -0.14], [0, -0.46, -0.26]], back: [[0, -0.17, -0.28], [0, -0.28, -0.36], [0, -0.38, -0.36]], color: rays(orange, sea) }));
  m.add(flat(fine, { front: [[0, 0.02, -0.44], [0, 0.22, -0.6], [0, 0.31, -0.82]], back: [[0, -0.02, -0.55], [0, 0.03, -0.76], [0, 0.22, -0.9]], color: rays(orange, sea) }), trail(0.4));
  m.add(flat(fine, { front: [[0, -0.02, -0.44], [0, -0.2, -0.6], [0, -0.29, -0.8]], back: [[0, 0.02, -0.55], [0, -0.02, -0.76], [0, -0.21, -0.88]], color: rays(orange, sea) }), trail(0.4));
  m.both(flat(fine, { front: [[0.2, -0.05, 0.18], [0.38, -0.02, 0.14], [0.5, -0.07, -0.02]], back: [[0.2, -0.17, 0.08], [0.32, -0.24, -0.04], [0.45, -0.2, -0.1]], across: [0.5, 0.4, 1], color: rays(orange, sea) }), flap(0.2, 0.42));
  eyes(m, CLOWN_EYE, 0xd8305c);
  return m;
}
const CLOWN_EYE: EyeOptions = { at: [0.155, 0.1, 0.38], r: 0.1, look: [0.72, 0.12, 0.7], iris: 0x2a78e8, pupilSize: 0.22, irisSize: 0.34 };

const tangBands = (_x: number, y: number, z: number) => Math.min(Math.abs(z - 0.27 + y * 0.22) - 0.06, Math.abs(z + 0.17 - y * 0.12) - 0.075);
/** Tall and flat with long sails: lemon yellow with violet bands. */
function tang(fine: number): Model {
  const m = new Model();
  const lemon = rgb(0xffd92e), amber = rgb(0xff9f1c), violet = rgb(0x5b2bd0), pale = rgb(0xfff6c4), lilac = rgb(0xb48cff);
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    tint(c, lemon, 1);
    tint(c, amber, smooth(0.1, 0.5, y + ny * 0.1));
    tint(c, pale, smooth(0.0, -0.36, y));
    if (tangBands(x, y, z) < 0) tint(c, violet, 1);
    tint(c, lilac, smooth(0.43, 0.5, z));
  };
  const body = new Clay()
    .trunk([[0.58, -0.05, 0, 0], [0.46, -0.03, 0.095, 0.12], [0.2, 0.02, 0.165, 0.37], [-0.08, 0.02, 0.155, 0.43], [-0.32, 0, 0.09, 0.24], [-0.46, 0, 0.05, 0.09], [-0.56, 0, 0, 0]])
    .ring([0, -0.05, 0.57], 0.035, 0.024, { k: 0.04 });
  m.add(body.skin({ cell: [0.055 * fine, 0.075 * fine, 0.062 * fine], paint, lines: [tangBands] }));
  const sail = rays(amber, violet, 6), low = rays(lemon, violet, 5);
  m.add(flat(fine, { front: [[0, 0.3, 0.22], [0, 0.64, 0.02], [0, 0.86, -0.4], [0, 0.9, -0.82]], back: [[0, 0.2, -0.32], [0, 0.4, -0.42], [0, 0.62, -0.62], [0, 0.84, -0.88]], color: sail, u: 9 }), trail(0.25));
  m.add(flat(fine, { front: [[0, -0.28, 0.14], [0, -0.58, -0.04], [0, -0.74, -0.42], [0, -0.76, -0.72]], back: [[0, -0.18, -0.32], [0, -0.36, -0.42], [0, -0.54, -0.56], [0, -0.72, -0.78]], color: low, u: 9 }), trail(0.25));
  m.add(flat(fine, { front: [[0, 0.03, -0.42], [0, 0.2, -0.6], [0, 0.3, -0.78]], back: [[0, -0.02, -0.5], [0, 0.05, -0.68], [0, 0.24, -0.82]], color: low }), trail(0.4));
  m.add(flat(fine, { front: [[0, -0.03, -0.42], [0, -0.2, -0.6], [0, -0.3, -0.78]], back: [[0, 0.02, -0.5], [0, -0.05, -0.68], [0, -0.24, -0.82]], color: low }), trail(0.4));
  m.both(flat(fine, { front: [[0.13, -0.03, 0.16], [0.3, 0.03, 0.08], [0.4, 0.0, -0.06]], back: [[0.13, -0.13, 0.08], [0.25, -0.16, -0.04], [0.36, -0.12, -0.12]], across: [0.5, 0.3, 1], color: low }), flap(0.13, 0.34));
  eyes(m, TANG_EYE, 0x4a20b8);
  return m;
}
const TANG_EYE: EyeOptions = { at: [0.115, 0.08, 0.31], r: 0.095, look: [0.85, 0.1, 0.5], iris: 0xff5a9c, pupilSize: 0.23, irisSize: 0.35 };

const puffLine = (_x: number, y: number, z: number) => y + 0.05 - 0.02 * Math.sin(z * 9);
const freckles = (x: number, y: number, z: number) => Math.min(Math.sin(x * 15 + 1) * Math.sin(z * 14) * Math.sin(y * 13 + 0.6) - 0.3, (y - 0.06) * 8);
type PuffCoat = { top: number; high: number; belly: number; dot: number; lid: number; fin: number; finEdge: number };
const MINT: PuffCoat = { top: 0x2fc78c, high: 0x11807a, belly: 0xfffbe6, dot: 0x0d5f63, lid: 0x17907e, fin: 0xffc04a, finEdge: 0xff7a3c };
const PUFF_BALL = [0, 0.02, 0.44] as const;
/** A small ball with freckles. When it is cross it becomes a big ball with thorns. */
export function puff(fine: number, coat: PuffCoat = MINT): Model {
  const m = new Model();
  const mint = rgb(coat.top), deep = rgb(coat.high), cream = rgb(coat.belly), freckle = rgb(coat.dot), blush = rgb(0xff9a8a);
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    tint(c, mint, 1);
    tint(c, deep, smooth(0.14, 0.34, y + ny * 0.06));
    if (freckles(x, y, z) > 0) tint(c, freckle, 1);
    if (puffLine(x, y, z) < 0) tint(c, cream, 1);
    tint(c, blush, smooth(0.1, 0.03, Math.hypot(Math.abs(x) - 0.2, y + 0.05, z - 0.3)) * 0.8);
  };
  const body = new Clay()
    .trunk([[0.46, 0, 0, 0], [0.34, 0.01, 0.2, 0.2], [0.08, 0.02, 0.3, 0.3], [-0.22, 0.01, 0.19, 0.2], [-0.42, 0.01, 0.065, 0.08], [-0.52, 0.01, 0, 0]]);
  m.add(body.skin({ cell: 0.062 * fine, paint, lines: [puffLine, freckles] }));
  const lips = new Clay()
    .ball([0, -0.03, 0.42], [0.12, 0.09, 0.075], { color: 0xffa090 })
    .ring([0, -0.03, 0.47], 0.062, 0.034, { k: 0.03, flat: [1.2, 0.75], color: 0xff8f84 })
    .ball([0, -0.03, 0.5], [0.05, 0.026, 0.06], { k: 0.015, cut: true, color: 0x3a0820, edge: 0.05 });
  m.add(lips.skin({ cell: 0.036 * fine }), HOLD);
  // Thorns wait deep inside until the body swells.
  const gold = 2.39996;
  for (let i = 1; i < 34; i++) {
    const h = 1 - (i / 34) * 2, a = i * gold, r = Math.sqrt(1 - h * h);
    const d: V3 = [r * Math.cos(a), h, r * Math.sin(a)];
    if (d[2] > 0.72 || d[2] < -0.93) continue;
    m.add(spike([d[0] * 0.02, 0.02 + d[1] * 0.02, d[2] * 0.02], d, 0.13, 0.03, h < -0.1 ? cream : mint, 5, rgb(0xffd23a)), [d[0], d[1], d[2], THORN]);
  }
  const c = rays(rgb(coat.fin), rgb(coat.finEdge));
  m.add(flat(fine, { front: [[0, 0.22, -0.12], [0, 0.36, -0.24], [0, 0.38, -0.34]], back: [[0, 0.12, -0.3], [0, 0.2, -0.38], [0, 0.3, -0.4]], color: c, u: 5 }), trail(0.2));
  m.add(flat(fine, { front: [[0, 0.06, -0.42], [0, 0.17, -0.56], [0, 0.17, -0.72]], back: [[0, -0.04, -0.42], [0, -0.15, -0.56], [0, -0.13, -0.72]], color: c }), trail(0.5));
  m.both(flat(fine, { front: [[0.26, 0.04, 0.1], [0.42, 0.12, 0.05], [0.5, 0.06, -0.06]], back: [[0.26, -0.1, 0.02], [0.38, -0.12, -0.06], [0.47, -0.06, -0.12]], across: [0.4, 0.3, 1], color: c }), flap(0.26, 0.42));
  eyes(m, PUFF_EYE, coat.lid);
  return m;
}
const PUFF_EYE: EyeOptions = { at: [0.17, 0.13, 0.27], r: 0.105, look: [0.6, 0.15, 0.78], iris: 0x7a3cff, pupilSize: 0.23, irisSize: 0.35 };

/** From the deep: a grumpy underbite and its own lamp. */
function angler(fine: number): Model {
  const m = new Model();
  const plum = rgb(0x4b2a86), night = rgb(0x24155a), wine = rgb(0x8f3f9e), lampColor = rgb(0x7dffea), tooth = rgb(0xf2fff8);
  const paint: Paint = (_x, y, _z, _nx, ny, _nz, c) => {
    if (c[0] > c[2] * 2.2) return;
    tint(c, plum, 1);
    tint(c, night, smooth(0.08, 0.34, y + ny * 0.06));
    tint(c, wine, smooth(-0.05, -0.28, y));
  };
  const body = new Clay()
    .trunk([[0.46, 0.06, 0, 0], [0.34, 0.05, 0.26, 0.22], [0.08, 0.02, 0.31, 0.34], [-0.2, 0.01, 0.2, 0.24], [-0.42, 0.01, 0.07, 0.1], [-0.54, 0.01, 0, 0]])
    .ball([0, -0.08, 0.42], [0.24, 0.085, 0.3], { k: 0.03, cut: true, color: 0x6a1030, edge: 0.05 });
  m.add(body.skin({ cell: 0.068 * fine, paint }));
  // A row of small lights along the side.
  for (let i = 0; i < 5; i++) {
    const z = 0.12 - i * 0.12, s = body.touch([1, 0.06 - i * 0.012, z], [0, 0.03, z]);
    m.both(dot(s.at, s.out, 0.036 - i * 0.004, lampColor, 0.9));
  }
  const jaw = new Clay()
    .ball([0, -0.17, 0.28], [0.29, 0.15, 0.31], { color: 0x5a3496 })
    .ball([0, -0.06, 0.34], [0.22, 0.1, 0.25], { k: 0.03, cut: true, color: 0x8a1c3c, edge: 0.05 });
  m.add(jaw.skin({ cell: 0.064 * fine }), (_x, _y, z) => [smooth(0.02, 0.16, z), 0, 0, 0]);
  for (let i = 0; i < 4; i++) {
    const a = 0.2 + i * 0.42, s = Math.sin(a), c = Math.cos(a);
    m.both(spike([0.24 * s, -0.11, 0.3 + 0.25 * c], [0.15 * s, 1, 0.2 * c], i % 2 ? 0.1 : 0.16, 0.03, tooth, 5), [1, 0, 0, 0]);
    if (i < 3) m.both(spike([0.19 * Math.sin(a + 0.2), -0.02, 0.28 + 0.18 * Math.cos(a + 0.2)], [0, -1, 0.1], 0.08, 0.022, tooth, 5));
  }
  const c = rays(rgb(0x6a3cae), rgb(0x3ff0e0));
  m.add(flat(fine, { front: [[0, 0.22, -0.1], [0, 0.42, -0.24], [0, 0.44, -0.4]], back: [[0, 0.12, -0.32], [0, 0.24, -0.4], [0, 0.36, -0.46]], color: c }), trail(0.2));
  m.add(flat(fine, { front: [[0, 0.06, -0.42], [0, 0.24, -0.58], [0, 0.27, -0.8]], back: [[0, -0.05, -0.42], [0, -0.22, -0.58], [0, -0.23, -0.78]], color: c }), trail(0.5));
  m.both(flat(fine, { front: [[0.26, -0.04, 0.02], [0.42, 0.02, -0.06], [0.5, -0.04, -0.18]], back: [[0.24, -0.16, -0.06], [0.36, -0.18, -0.16], [0.46, -0.13, -0.24]], across: [0.4, 0.3, 1], color: c }), flap(0.26, 0.42));
  m.add(tube(curve([[0, 0.3, 0.1], [0, 0.56, 0.14], [0, 0.66, 0.4], [0, 0.52, 0.6]]), (t) => 0.026 - 0.012 * t, rgb(0x5a3496), 9, 6), HOLD);
  m.add(new Clay().ball([0, 0.46, 0.63], [0.075, 0.085, 0.075], { color: 0x9dfff0, glow: 1 }).skin({ cell: 0.04 * fine }), HOLD);
  eyes(m, ANGLER_EYE, 0x3a2070, 0.36);
  return m;
}
const ANGLER_EYE: EyeOptions = { at: [0.19, 0.17, 0.28], r: 0.095, look: [0.5, 0.05, 0.86], white: 0xe8ff9a, iris: 0x9dff3a, pupilSize: 0.13, irisSize: 0.26, glow: 0.7 };

const species = (model: Species["model"], e: EyeOptions, half: Species["half"], more: Partial<Species["build"]> = {}): Species => ({
  build: { nose: 0.55, long: 1.2, waves: 0.8, stiff: 0.1, fin: [0.2, -0.08], eye: e.at, look: norm(e.look), ...more },
  half, model: (fine) => model(fine), room: 24,
});
export const PUFF_BUILD = species((fine) => puff(fine), PUFF_EYE, [0.31, 0.31, 0.46], { ball: PUFF_BALL, fin: [0.26, 0] }).build;
export const fishes: Record<string, Species> = {
  clown: species(clown, CLOWN_EYE, [0.27, 0.34, 0.54]),
  tang: species(tang, TANG_EYE, [0.18, 0.44, 0.56]),
  puff: species((fine) => puff(fine), PUFF_EYE, [0.31, 0.31, 0.46], { ball: PUFF_BALL, fin: [0.26, 0] }),
  angler: { ...species(angler, ANGLER_EYE, [0.31, 0.34, 0.5], { jaw: [-0.08, 0.04], fin: [0.25, -0.08] }), lamp: [0, 0.46, 0.66] },
};
