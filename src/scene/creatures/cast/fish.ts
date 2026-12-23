/** Four fish that nobody mixes up: a round one, a tall one, a spiky ball and a lamp carrier from the deep. The puffer of simple shapes is a pet. */
import { Clay, tint, type Paint } from "../build/clay.ts";
import { Model, mirrored, mix, norm, rgb, smooth, type Rgb, type Rig, type V3 } from "../build/model.ts";
import { curve, eye, fin, lid, spike, type EyeOptions } from "../build/shapes.ts";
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

const PUFF_AT = { half: [0.31, 0.31, 0.46], more: { ball: PUFF_BALL, fin: [0.26, 0] } } as const;
type Eye = Pick<EyeOptions, "at" | "look">;
const body = (e: Eye, more: Partial<Species["build"]> = {}): Species["build"] => ({ nose: 0.55, long: 1.2, waves: 0.8, stiff: 0.1, fin: [0.2, -0.08], eye: e.at, look: norm(e.look), ...more });
export const PUFF_BUILD = body(PUFF_EYE, PUFF_AT.more);
/** Sculpted: art/cast/fish.py. */
const sculpted = (skin: string, e: Eye, half: Species["half"], more?: Partial<Species["build"]>): Species =>
  ({ build: body(e, more), half, room: 24, file: [`fish-${skin}`], look: { rim: 0x4f7f90 }, light: [0.16, 0.4] });
export const fishes: Record<string, Species> = {
  clown: sculpted("clown", { at: [0.128, 0.08, 0.372], look: [0.8, 0.1, 0.6] }, [0.27, 0.34, 0.54]),
  tang: sculpted("tang", { at: [0.084, 0.076, 0.318], look: [0.9, 0.08, 0.43] }, [0.18, 0.44, 0.56], { fin: [0.13, -0.07] }),
  puff: sculpted("puff", { at: [0.168, 0.12, 0.272], look: [0.7, 0.14, 0.7] }, PUFF_AT.half, PUFF_AT.more),
  angler: { ...sculpted("angler", { at: [0.18, 0.155, 0.3], look: [0.6, 0.08, 0.78] }, [0.31, 0.34, 0.5], { jaw: [-0.08, 0.04], fin: [0.25, -0.1] }), lamp: [0, 0.46, 0.63], late: true },
};
