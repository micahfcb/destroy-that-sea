/** Huge, calm and beautiful. A field of stars on its back wakes up in the dark. */
import { random } from "../../random.ts";
import { Clay, tint, type Paint } from "../build/clay.ts";
import { Model, mirrored, norm, rgb, smooth, type V3 } from "../build/model.ts";
import { curve, dot, eye, fin, lid, spike, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

const EYE_AT: V3 = [1.62, -0.12, 2.75], LOOK = norm([0.88, 0.02, 0.48]);
const FIN: readonly [number, number] = [1.45, -0.75];
/** The pale throat ends in a long wave from the mouth to the tail. */
const throat = (_x: number, y: number, z: number) => y + 0.42 - 0.2 * Math.sin(z * 0.75 - 0.6) + Math.max(-z - 1.5, 0) * 0.06;

function hump(fine: number): Model {
  const m = new Model();
  const night = rgb(0x1b2f86), blue = rgb(0x3565cf), pale = rgb(0xeaf6ff), shade = rgb(0xa9c8ee), starlight = rgb(0x8ff4ff);
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    tint(c, blue, 1);
    tint(c, night, smooth(0.2, 1.5, y + ny * 0.5));
    if (throat(x, y, z) < 0) { tint(c, pale, 1); tint(c, shade, smooth(-1.0, -1.9, y) * 0.5); }
  };
  const body = new Clay()
    .trunk([[5.7, 0.05, 0, 0], [4.9, 0.05, 1.05, 0.62], [3.2, 0.05, 1.7, 1.3], [0.8, 0.1, 1.78, 1.62], [-1.8, 0.15, 1.12, 1.2], [-4.2, 0.2, 0.42, 0.5], [-5.6, 0.2, 0.16, 0.2], [-6.1, 0.2, 0, 0]])
    .ball([0, -0.72, 2.7], [1.52, 0.98, 2.95], { k: 0.5 })
    .ball([0, 0.92, 3.9], [0.6, 0.35, 1.3], { k: 0.6 })
    .ball([0, 1.45, -1.9], [0.22, 0.42, 0.7], { k: 0.4, turn: [-0.35, 0, 0] })
    .ball([1.5, 0.12, 2.75], [0.3, 0.32, 0.5], { k: 0.35, both: true });
  m.add(body.skin({ cell: [0.36 * fine, 0.34 * fine, 0.42 * fine], paint, lines: [throat] }));

  // Folds of the throat and the long calm smile lie exactly on the skin.
  const on = (x: number, y: number, z: number): V3 => body.touch([x * 4, y * 4 + (y < 0 ? 0 : 0), z], [0, -0.1, z]).at;
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + 0.16 + i * 0.24;
    m.both(tube((t) => on(Math.cos(a), Math.sin(a), 5.0 - i * 0.12 - t * (4.6 - i * 0.35)), (t) => 0.045 * Math.sin(Math.PI * (0.08 + t * 0.84)), shade, 9, 5));
  }
  const smile = curve([[0, -0.2, 5.62], [0.62, -0.26, 5.25], [1.1, -0.34, 4.5], [1.45, -0.36, 3.6], [1.6, -0.5, 2.9], [1.62, -0.72, 2.5]]);
  m.both(tube((t) => { const p = smile(t); return body.touch([p[0] * 3 + 0.01, p[1], p[2] + (1 - t) * (t < 0.2 ? 1 : 0)], [0, p[1], Math.min(p[2], 4.6)]).at; }, (t) => 0.06 * Math.sin(Math.PI * (0.12 + t * 0.8)), night, 16, 6));

  const r = random(7);
  for (let i = 0; i < 44; i++) {
    const z = 4.6 - r() * 9, a = 0.05 + r() * 1.35, big = r();
    const s = body.touch([Math.cos(a) * 4, 0.1 + Math.sin(a) * 4, z], [0, 0.1, z]);
    if (s.at[1] < throat(...s.at) + s.at[1] && throat(...s.at) < 0.12) continue;
    m.both(dot(s.at, s.out, 0.035 + big * big * 0.085, starlight, 0.9));
  }
  const shell = rgb(0xf3e6cf), shellTop = rgb(0xffb6a0);
  for (const [x, y, z, k] of [[0.5, 0.6, 5.3, 1], [0.2, 0.75, 5.2, 0.7], [0.85, 0.35, 5.05, 0.8], [0.6, -0.9, 5.2, 0.9], [0.3, -1.1, 4.9, 0.7]] as const) {
    const s = body.touch([x * 3, y * 3, z + 1], [0, 0, z - 1.2]);
    m.both(spike([s.at[0] - s.out[0] * 0.05, s.at[1] - s.out[1] * 0.05, s.at[2] - s.out[2] * 0.05], s.out, 0.19 * k, 0.16 * k, shell, 7, shellTop));
  }

  m.both(fin({
    front: curve([[1.3, -0.75, 2.5], [2.5, -1.15, 2.05], [3.7, -1.55, 1.2], [4.75, -1.8, -0.2]]),
    back: curve([[1.25, -0.8, 1.0], [2.1, -1.12, 0.75], [3.4, -1.5, 0.05], [4.65, -1.82, -0.55]]),
    across: [0.3, 1, 0], thick: 0.2, u: 11, v: 12, color: (u, v) => (v < 0.5 ? (u > 0.85 ? pale : blue) : pale),
  }), (x) => [0, smooth(1.4, 4.6, Math.abs(x)), 0, 0]);
  m.both(fin({
    front: curve([[0.0, 0.2, -5.3], [0.9, 0.24, -5.55], [1.9, 0.3, -6.3], [2.55, 0.36, -7.2]]),
    back: curve([[0.0, 0.2, -6.5], [0.7, 0.22, -6.62], [1.6, 0.28, -6.8], [2.5, 0.35, -7.35]]),
    across: [0, 1, 0], thick: 0.15, u: 9, v: 12, color: (_u, v) => (v < 0.5 ? night : pale),
  }));

  m.both(eye({ at: EYE_AT, r: 0.34, look: LOOK, white: 0xf4fbff, iris: 0x2b56c8, pupilSize: 0.25, irisSize: 0.38, glow: 0.35, detail: 16 }), [0, 0, 1, 0]);
  const top = lid(EYE_AT, 0.34, LOOK, 0x2a4fb4, 0.38, 0x1b2f86);
  m.add(top, [0, 0, 2, 0]).add(mirrored(top), [0, 0, 2, 0]);
  return m;
}

export const whales: Record<string, Species> = {
  // Made by art/cast/whale.py. Its map says what shines: cold stars on the back. The shape above stands in until the file is here.
  hump: {
    build: { nose: 5.7, long: 12.6, waves: 0.55, vertical: true, stiff: 0.1, fin: FIN, eye: [1.53, -0.1, 2.8], look: norm([0.9, 0.02, 0.42]) },
    half: [1.9, 1.75, 6.4],
    model: hump,
    file: ["whale-hump"], late: true, light: [1, 1],
    look: { mask: "glow", glow: 1.8, gloss: 0.48, rim: 0x3f86a8 },
    room: 4,
  },
};
