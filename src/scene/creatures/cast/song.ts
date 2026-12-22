/**
 * The shell puzzle. Each tone has its own outline, so that nobody needs the colors: a round fan, a tall drop, a heart
 * and a star. A shell sings with its mouth, which is its front half. The giant clam keeps the pearl.
 */
import { Clay } from "../build/clay.ts";
import { Model, mix, mixRgb, mirrored, rgb, smooth, type Rgb, type Rig, type V3 } from "../build/model.ts";
import { dot, eye, lid, loft, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

const { sin, cos, abs, PI } = Math;
const TURN = PI * 2;
const FRONT: Rig = [1, 0, 0, 0];

type Outline = (angle: number) => readonly [number, number];
type Shell = { outline: Outline; bottom: number; color: number; light: number; inside: number; /** Bright where above 0. */ marks: (angle: number, far: number) => number; eyesAt: readonly [number, number] };

const shells: Shell[] = [
  {
    outline: (a) => { const r = 0.76 * (1 + 0.05 * abs(cos(a * 5.5))) * (1 - 0.3 * Math.exp(-Math.pow((a - PI * 1.5) / 0.55, 2))); return [cos(a) * r * 1.08, sin(a) * r]; },
    bottom: -0.56, color: 0xf0344e, light: 0xffb0a0, inside: 0xff8a7a, marks: (a) => sin(a * 11), eyesAt: [0.25, 0.4],
  },
  {
    outline: (a) => [0.62 * cos(a) * (1 - 0.62 * smooth(-0.3, 1, sin(a))), sin(a) > 0 ? 1.02 * sin(a) : 0.7 * sin(a)],
    bottom: -0.7, color: 0xffb400, light: 0xfff0a0, inside: 0xffe070, marks: (_a, far) => sin(far * 19), eyesAt: [0.17, 0.3],
  },
  {
    outline: (a) => {
      const t = PI / 2 - a, s = sin(t);
      return [0.86 * s * s * s, 0.053 * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) + 0.08];
    },
    bottom: -0.82, color: 0x18b878, light: 0xb8ffd0, inside: 0x80ffc0, marks: (a, far) => (far > 0.62 && far < 0.8 ? 1 : 0) - (sin(a * 9) > 0.7 ? 2 : 0), eyesAt: [0.3, 0.3],
  },
  {
    outline: (a) => { const r = 0.66 + 0.23 * cos(5 * (a - PI / 2)); return [cos(a) * r, sin(a) * r]; },
    bottom: -0.6, color: 0x2a68ff, light: 0xb0d8ff, inside: 0x8ac0ff, marks: (a) => cos(5 * (a - PI / 2)) - 0.72, eyesAt: [0.2, 0.36],
  },
];

/** One half of a shell: a bowl with a bright inside. `way` is 1 for the front half and -1 for the back. */
function valve(m: Model, s: Shell, k: number, way: 1 | -1, deep: number, fine: number, how: Rig): void {
  const color = rgb(s.color), light = rgb(s.light), inside = rgb(s.inside);
  const v = Math.round(44 / fine), u = Math.max(4, Math.round(8 / fine));
  const at = (far: number, turn: number, lift: number): V3 => {
    const [x, y] = s.outline(turn * TURN), rib = 1 + 0.07 * sin(turn * TURN * 11) * far * far;
    return [x * k * far, y * k * far + s.bottom * (1 - k), way * (0.03 + deep * Math.sqrt(Math.max(1 - far * far, 0)) * rib - lift)];
  };
  const skin = (far: number, turn: number): readonly number[] => {
    const t = s.marks(turn * TURN, far) > 0 ? 0.85 : 0, c = mixRgb(color, light, Math.max(t, smooth(0.9, 1, far) * 0.9));
    return [...c, 0.22 + 0.25 * t];
  };
  m.add(loft({ u, v, round: true, flip: way < 0, color: skin, at: (a, b) => at(a, b, 0) }), how);
  m.add(loft({ u: Math.max(3, u - 3), v, round: true, flip: way > 0, color: (far) => [...mixRgb(inside, light, 1 - far), 1], at: (a, b) => at(a * 0.985, b, 0.045) }), how);
}
function tone(i: number, fine: number): Model {
  const s = shells[i], m = new Model();
  valve(m, s, 1, -1, 0.26, fine, [0, 0, 0, 0]);
  valve(m, s, 0.76, 1, 0.24, fine, FRONT);
  m.add(new Clay().ball([0, -0.12, 0.02], [0.2, 0.2, 0.13], { color: 0xffffff, glow: 1 }).skin({ cell: 0.06 * fine }));
  const [x, y] = s.eyesAt, at: V3 = [x, y, 0.06], look: V3 = [0.12, 0.06, 1];
  m.both(eye({ at, r: 0.13, look, iris: 0x3a2a6a, pupilSize: 0.26, irisSize: 0.33, detail: 12 }), [0, 0, 1, 0]);
  const top = lid(at, 0.13, look, s.color, 0.3);
  m.add(top, [0, 0, 2, 0]).add(mirrored(top), [0, 0, 2, 0]);
  return m;
}

const LIP = 7;
/** The edge of the clam waves up and down, and the upper half fits into the lower one. */
const wave = (a: number) => 0.2 * cos(a * LIP) * smooth(-0.95, -0.4, sin(a));
const edge = (a: number, y = 0, k = 1): V3 => [cos(a) * 2 * k * (1 + 0.03 * cos(a * LIP)), y + wave(a), (sin(a) * 1.5 + 0.05) * k];
const HINGE = [-0.05, -1.35] as const;
const CLAM_EYE = { at: [0.5, 0.8, 0.86] as V3, look: [0.18, 0.2, 1] as V3, r: 0.25 };

function clam(fine: number): Model {
  const m = new Model();
  const shell = rgb(0x8a7ad8), band = rgb(0xd8c8ff), crust = rgb(0x5fd0c8), milk = rgb(0xffd8ee), glow = rgb(0xff8ad8), mantle = rgb(0x3a5aff), spotted = rgb(0x5ff4ff);
  const v = Math.round(70 / fine), u = Math.round(9 / fine);
  for (const way of [-1, 1] as const) {
    const how: Rig = way > 0 ? FRONT : [0, 0, 0, 0];
    const at = (far: number, turn: number, lift: number): V3 => {
      const a = turn * TURN, e = edge(a), rib = 1 + 0.06 * cos(a * LIP * 2) * far;
      return [e[0] * far, e[1] * far * far * far + way * ((way > 0 ? 0.92 : 1.02) * Math.pow(Math.max(1 - far * far, 0), 0.62) * rib - lift), e[2] * far];
    };
    m.add(loft({
      u, v, round: true, flip: way > 0, at: (a, b) => at(a, b, 0),
      color: (far, turn) => {
        const rings = sin(far * 23 + 0.4 * cos(turn * TURN * LIP)) > 0.35 ? 0.65 : 0;
        const c = mixRgb(mixRgb(shell, band, rings), crust, way > 0 ? 0.75 * smooth(0.5, 0.15, far) : 0.4);
        return [...mixRgb(c, band, smooth(0.93, 1, far)), 0.12 + rings * 0.12];
      },
    }), how);
    m.add(loft({ u: Math.max(3, u - 4), v, round: true, flip: way < 0, at: (a, b) => at(a * 0.97, b, 0.09), color: (far) => [...mixRgb(glow, milk, smooth(0.9, 0.2, far)), 0.5 - 0.2 * far] }), how);
    // The soft lip with its spots of light.
    m.add(loft({
      u: v, v: 6, round: true, at: (t, b) => {
        const a = -0.52 + t * (PI + 1.04), e = edge(a, way * 0.02, 0.965), r = 0.13 * Math.min(1, 9 * t, 9 * (1 - t)) + 0.01, w = b * TURN;
        return [e[0] + cos(a) * cos(w) * r * 1.3, e[1] + sin(w) * r * 0.7, e[2] + sin(a) * cos(w) * r * 1.3];
      },
      flip: true,
      color: (t) => { const on = sin(t * 95) > 0.35; return [...(on ? spotted : mantle), on ? 1 : 0.35]; },
    }), how);
  }
  // A bed for the pearl.
  m.add(new Clay().ball([0, -0.35, 0.1], [1.15, 0.34, 0.8], { color: 0xff9ae0, glow: 0.4 }).ball([0, 0.02, 0.1], [0.42, 0.24, 0.4], { cut: true, k: 0.12, color: 0xffd0f0 }).skin({ cell: 0.2 * fine }));
  m.both(eye({ ...CLAM_EYE, iris: 0x7a4ae0, pupilSize: 0.24, irisSize: 0.36, detail: 16, glow: 0.2 }), [1, 0, 1, 0]);
  const top = lid(CLAM_EYE.at, CLAM_EYE.r, CLAM_EYE.look, 0x6f5fc4, 0.34);
  m.add(top, [1, 0, 2, 0]).add(mirrored(top), [1, 0, 2, 0]);
  // Coral grows on its back, and it stands on two stones.
  for (const [x, z, h, c] of [[-1.05, -0.3, 0.5, 0xff7a5a], [-0.75, -0.6, 0.36, 0xffb03a], [1.1, -0.35, 0.42, 0xff62b8]] as const) {
    for (let i = 0; i < 3; i++) { const l = (i - 1) * 0.34; m.add(tube((t) => [x + l * t * h * 1.6, 0.68 + t * h * (1 - 0.2 * abs(i - 1)), z + 0.1 * sin(t * 4 + i)], (t) => 0.075 * (1 - t * 0.45), rgb(c), 4, 6, 0.4), FRONT); }
  }
  return m;
}
function pearl(fine: number): Model {
  const m = new Model(), white = rgb(0xfff4ea), pink = rgb(0xffc0e8), sky = rgb(0xb8e8ff);
  const paint = (x: number, y: number, c: number[]) => { const t = 0.5 + 0.5 * sin(x * 5 + y * 7), k = mixRgb(mixRgb(white, pink, smooth(0.5, 1, t)), sky, smooth(0.5, 0, t)); for (let i = 0; i < 3; i++) c[i] = k[i]; };
  m.add(new Clay().ball([0, 0, 0], 0.46, { color: 0xfff4ea, glow: 0.5 }).skin({ cell: 0.13 * fine, paint: (x, y, _z, _a, _b, _c, c) => paint(x, y, c) }));
  m.add(dot([-0.2, 0.26, 0.34], [-0.42, 0.55, 0.72], 0.085, rgb(0xffffff), 1, 10));
  return m;
}

const still = { nose: 1, long: 2, waves: 0 };
const shellSpecies = (i: number): Species => {
  const s = shells[i];
  return {
    build: { ...still, jaw: [s.bottom, 0.02], eye: [s.eyesAt[0], s.eyesAt[1], 0.06], look: [0.12, 0.06, 1] }, half: [0.75, 0.75, 0.5],
    model: (fine) => tone(i, fine), look: { gloss: 0.9, rim: s.light }, room: 6,
  };
};
export const song: Record<string, Record<string, Species>> = {
  shell: { tone0: shellSpecies(0), tone1: shellSpecies(1), tone2: shellSpecies(2), tone3: shellSpecies(3) },
  clam: { clam: { build: { ...still, jaw: HINGE, eye: CLAM_EYE.at, look: CLAM_EYE.look }, half: [2, 1.1, 1.6], model: clam, look: { gloss: 0.85, rim: 0xc8a0ff }, room: 3 } },
  prop: { pearl: { build: still, half: [0.46, 0.46, 0.46], model: pearl, look: { gloss: 1, rim: 0xffe8ff }, room: 3 } },
};
