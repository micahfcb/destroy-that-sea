/** Four funny suits. The child looks out of three of them, the robot has a face of light. */
import { Clay, tint, type Line, type Paint } from "../build/clay.ts";
import { Model, add, mirrored, rgb, smooth, type Part, type Rgb, type V3 } from "../build/model.ts";
import { brick, curve, disc, dot, eye, fin, lathe, lid, ring, spike, tube } from "../build/shapes.ts";
import { face, hands, headOf } from "./body.ts";
import { ARM, BONE, otherSide } from "./bones.ts";
import type { Costume } from "./outfits.ts";

const { chest, hips, head, hairB, armL, armR, foreL, foreR, thighL, thighR, shinL, shinR } = BONE;
const Y = ARM.y, ELBOW = ARM.x + ARM.upper, WRIST = ELBOW + ARM.fore;
/** Where the tail of a suit is joined to the hips. */
export const TAIL_AT: V3 = [0, -0.03, -0.1];

type Overall = { color: number; front?: number; girth: number; puffy?: number; paint?: Paint; lines?: Line[] };
/** One soft suit from neck to wrists and ankles. `front` is the color of the belly. */
function overall(m: Model, o: Overall, fine: number): Clay {
  const g = o.girth, p = o.puffy ?? 0;
  const arm = { both: true, bone: armL, bone2: armR, k: 0.04 }, fore = { both: true, bone: foreL, bone2: foreR, k: 0.03 };
  const thigh = { both: true, bone: thighL, bone2: thighR, k: 0.05 }, shin = { both: true, bone: shinL, bone2: shinR, k: 0.03 };
  const c = new Clay()
    .ball([0, 0.33, -0.002], [0.168 * g, 0.155, 0.12 * g], { bone: chest })
    .ball([0, 0.13, 0.01], [0.15 * g, 0.18, 0.122 * g], { bone: chest, k: 0.12 })
    .ball([0, -0.03, 0], [0.156 * g, 0.1, 0.12 * g], { bone: hips, k: 0.1 })
    .limb([0, 0.42, -0.004], [0.13, Y, 0], 0.078 * g, 0.072 * g, { bone: chest, both: true, k: 0.05 })
    .limb([ARM.x - 0.02, Y, 0], [ELBOW, Y, 0], (0.072 + p) * g, (0.056 + p) * g, arm)
    .limb([ELBOW, Y, 0], [WRIST - 0.03, Y, 0], (0.056 + p) * g, 0.044 + p, fore)
    .limb([0.085, -0.06, 0], [0.096, -0.36, 0.01], (0.1 + p * 0.6) * g, (0.07 + p) * g, thigh)
    .limb([0.096, -0.36, 0.01], [0.1, -0.66, 0], (0.07 + p) * g, 0.052 + p, shin);
  const belly: Line = (x, y, z) => 0.045 - z + Math.max(Math.abs(x) - 0.09, 0) * 1.2 + Math.max(y - 0.42, 0) + Math.max(-0.12 - y, 0) * 2;
  const main = rgb(o.color), front = rgb(o.front ?? o.color);
  m.add(c.skin({
    cell: 0.044 * fine, soft: 0.03, lines: [...(o.front === undefined ? [] : [belly]), ...(o.lines ?? [])],
    paint: (x, y, z, nx, ny, nz, k) => {
      tint(k, main, 1);
      if (o.front !== undefined && belly(x, y, z) < 0) tint(k, front, 1);
      o.paint?.(x, y, z, nx, ny, nz, k);
    },
  }));
  return c;
}
const pair = (m: Model, part: Part, bone: number) => m.add(part, bone).add(mirrored(part), otherSide(bone));

const HERO = { skin: 0xd99a6c, blush: 0xe0705a, eyes: 0x3a6ad0, brow: 0x3a2418 };
/** A thick hood with a round hole for the face. */
function hood(color: number, lift = 0): Clay {
  return new Clay()
    .ball([0, 0.722 + lift, -0.01], [0.212, 0.212, 0.212], { color })
    .ball([0, 0.56, -0.03], [0.13, 0.09, 0.12], { k: 0.09, color })
    .ball([0, 0.675, 0.2], [0.138, 0.128, 0.16], { cut: true, k: 0.03 });
}
function child(m: Model, fine: number): void {
  const on = headOf(m, HERO, fine);
  face(m, { eyes: HERO.eyes, brow: HERO.brow }, on);
}
/** Teeth along the upper edge of the face hole. */
function teeth(m: Model, y: number, z: number, count: number, size: number): void {
  const white = rgb(0xfffdf2);
  for (let i = 0; i < count; i++) {
    const a = ((i + 0.5) / count - 0.5) * 2.1;
    m.add(spike([Math.sin(a) * 0.135, y + Math.cos(a) * 0.118 - 0.118, z - Math.abs(Math.sin(a)) * 0.05], [-Math.sin(a) * 0.5, -1, 0.12], size, size * 0.42, white, 5), head);
  }
}

function sharkSuit(m: Model, g: number, fine: number): void {
  const back = 0x4a86c4, belly = 0xf4faff, c = rgb(back), pale = rgb(belly), glow = rgb(0xff7a2a);
  overall(m, { color: back, front: belly, girth: g }, fine);
  child(m, fine);
  const h = hood(back).ball([0, 0.86, 0.13], [0.14, 0.075, 0.17], { k: 0.07, color: back });
  m.add(h.skin({ cell: 0.042 * fine, paint: (_x, y, z, _nx, ny, _nz, k) => tint(k, pale, smooth(-0.35, -0.6, ny) * smooth(0.02, 0.12, z) * smooth(0.6, 0.7, y)) }), head);
  teeth(m, 0.805, 0.17, 7, 0.05);
  const at: V3 = [0.115, 0.875, 0.16], look: V3 = [0.6, 0.15, 0.8];
  pair(m, eye({ at, r: 0.042, look, white: 0xffe23a, iris: 0xffc400, slit: 0.5, pupilSize: 0.24, irisSize: 0.4, detail: 12, glow: 0.4 }), head);
  pair(m, lid(at, 0.042, look, 0x1e4c7c, 0.4), head);
  m.add(fin({ front: curve([[0, 0.46, -0.07], [0, 0.35, -0.29], [0, 0.1, -0.43]]), back: curve([[0, 0.1, -0.08], [0, 0.15, -0.23], [0, 0.07, -0.42]]), across: [1, 0, 0], thick: 0.07, color: (u) => (u > 0.72 ? glow : c), u: 9 }), chest);
  // The tail swings on its own bone.
  m.add(new Clay().chain([[0, -0.02, -0.08, 0.075], [0, -0.12, -0.2, 0.055], [0, -0.24, -0.3, 0.03]], { color: back, k: 0.05 }).skin({ cell: 0.04 * fine }), hairB);
  for (const s of [-1, 1]) m.add(fin({ front: curve([[0, -0.2, -0.28], [s * 0.12, -0.27, -0.37], [s * 0.28, -0.42, -0.44]]), back: curve([[0, -0.29, -0.34], [s * 0.08, -0.35, -0.4], [s * 0.25, -0.46, -0.45]]), across: [0, 0.6, -1], thick: 0.03, color: (u) => (u > 0.7 ? glow : c), u: 7 }), hairB);
  hands(m, back, fine, 1.1);
}

function dinoSuit(m: Model, g: number, fine: number): void {
  const green = 0x3fbf4a, belly = 0xffe9a0, thorn = rgb(0xff8a2a), tip = rgb(0xffc43a), spot = rgb(0x1f8f3c);
  const body = overall(m, { color: green, front: belly, girth: g }, fine);
  child(m, fine);
  const h = hood(green).ball([0, 0.885, 0.13], [0.125, 0.082, 0.17], { k: 0.08, color: green }).ball([0.052, 0.925, 0.275], 0.026, { both: true, k: 0.02, color: green }).ball([0.1, 0.95, 0.055], 0.052, { both: true, k: 0.03, color: green });
  m.add(h.skin({ cell: 0.042 * fine }), head);
  teeth(m, 0.81, 0.18, 6, 0.036);
  pair(m, eye({ at: [0.105, 0.955, 0.075], r: 0.048, look: [0.35, 0.1, 0.95], iris: 0xff7a2a, pupilSize: 0.22, irisSize: 0.36, detail: 12 }), head);
  for (const s of [-1, 1]) m.add(dot([s * 0.045, 0.935, 0.3], [s * 0.4, 0.5, 0.8], 0.01, rgb(0x14602c), 0, 6), head);
  // A row of plates from the head to the end of the tail.
  const plate = (at: V3, out: V3, k: number, bone: number) => m.add(fin({
    front: (s) => add(add(at, [0, 0.062 * k * (1 - s * 0.9), 0]), out, s * 0.115 * k), back: (s) => add(add(at, [0, -0.062 * k * (1 - s * 0.9), 0]), out, s * 0.115 * k),
    across: [1, 0, 0], thick: 0.055 * k, color: (u) => (u > 0.55 ? tip : thorn), u: 5, v: 8,
  }), bone);
  plate([0, 0.92, -0.08], [0, 0.75, -0.65], 0.8, head); plate([0, 0.79, -0.19], [0, 0.35, -0.93], 1, head); plate([0, 0.64, -0.19], [0, 0, -1], 0.85, head);
  plate([0, 0.42, -0.105], [0, 0.1, -1], 0.95, chest); plate([0, 0.28, -0.115], [0, 0, -1], 1.15, chest); plate([0, 0.12, -0.11], [0, 0, -1], 1.05, chest);
  m.add(new Clay().chain([[0, -0.03, -0.07, 0.095], [0, -0.14, -0.2, 0.07], [0, -0.28, -0.29, 0.042], [0, -0.42, -0.31, 0.014]], { color: green, k: 0.06 }).skin({ cell: 0.042 * fine }), hairB);
  plate([0, -0.05, -0.175], [0, 0.35, -0.9], 0.85, hairB); plate([0, -0.18, -0.27], [0, 0.3, -0.95], 0.7, hairB); plate([0, -0.31, -0.33], [0, 0.05, -1], 0.5, hairB);
  for (const [x, y, r] of [[0.1, 0.34, 0.022], [0.085, 0.2, 0.028], [0.12, 0.08, 0.02]] as const) { const s = body.touch([x * 1.3, y, -0.5], [x, y, 0]); pair(m, dot(s.at, s.out, r, spot, 0, 8), chest); }
  hands(m, green, fine, 1.15);
}

function astroSuit(m: Model, g: number, fine: number): void {
  const white = 0xf4f7ff, snow = rgb(white), orange = rgb(0xff7a1f), steel = rgb(0x8fa2c4), dark = rgb(0x2a3558), cyan: readonly number[] = [...rgb(0x5ff0ff), 1];
  const suit = overall(m, { color: white, girth: g, puffy: 0.012 }, fine);
  /** The farthest skin around the middle of a limb, so that a ring lies on top on every side. */
  const reach = (mid: V3, ...ways: V3[]) => Math.max(...ways.map((way) => Math.hypot(...add(suit.touch(add(mid, way, 0.4), mid).at, mid, -1))));
  child(m, fine);
  const helmet = new Clay().ball([0, 0.72, 0.0], [0.24, 0.235, 0.24], { color: white }).ball([0, 0.695, 0.21], [0.172, 0.15, 0.17], { cut: true, k: 0.02 });
  m.add(helmet.skin({ cell: 0.044 * fine }), head);
  m.add(ring([0, 0.697, 0.15], [0, 0, 1], 0.168, 0.026, orange, 24, 7, 1), head).add(ring([0, 0.515, 0], [0, 1, 0], 0.125, 0.03, steel, 22, 7), chest);
  // Two streaks of light are all the glass that is needed.
  for (const [r, a, k] of [[0.135, 2.2, 0.009], [0.108, 2.3, 0.006]] as const) m.add(tube((t) => [Math.cos(a + t * 0.7) * r, 0.7 + Math.sin(a + t * 0.7) * r * 0.9, 0.205], (t) => k * Math.sin(Math.PI * (0.05 + t * 0.9)), rgb(0xffffff), 6, 5, 0.8), head);
  pair(m, lathe([0.225, 0.72, 0], [1, 0, 0], [[0.06, -0.02], [0.055, 0.02], [0.03, 0.035], [0, 0.035]], (i) => (i > 1 ? cyan : orange), 14), head);
  for (const [x, c, b] of [[0.27, snow, armL], [0.36, orange, armL], [0.5, snow, foreL], [0.6, orange, foreL]] as const) pair(m, ring([x, Y, 0], [1, 0, 0], reach([x, Y, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]), 0.019, c, 14, 6), b);
  for (const [y, c, b] of [[-0.2, snow, thighL], [-0.3, orange, thighL], [-0.45, snow, shinL], [-0.6, orange, shinL]] as const) pair(m, ring([0.095, y, 0.005], [0, 1, 0], reach([0.095, y, 0.005], [1, 0, 0], [0, 0, 1], [0, 0, -1]), 0.021, c, 14, 6), b);
  m.add(ring([0, 0.05, 0.004], [0, 1, 0], reach([0, 0.05, 0.004], [1, 0, 0]), 0.026, orange, 22, 6), hips);
  // The pack on the back: a white shell, a blue lamp and two jets.
  m.add(brick([0, 0.27, -0.165], [0.135, 0.17, 0.07], 0.045, snow), chest).add(brick([0, 0.37, -0.238], [0.08, 0.03, 0.012], 0.01, orange), chest);
  m.add(disc([0, 0.255, -0.235], [0, 0, -1], 0.05, 0.018, rgb(0x5ff0ff), 1, 16), chest).add(ring([0, 0.255, -0.24], [0, 0, 1], 0.054, 0.011, steel, 18, 6), chest);
  pair(m, lathe([0.075, 0.115, -0.17], [0, -1, 0], [[0.03, -0.03], [0.036, 0.0], [0.05, 0.05], [0.05, 0.05], [0.036, 0.045], [0, 0.0]], (i) => (i > 3 ? [...rgb(0xffa03a), 1] : dark), 12), chest);
  hands(m, 0xff7a1f, fine, 1.25);
}

function robotSuit(m: Model, g: number, fine: number): void {
  const shell = rgb(0xdfe8f6), blue = rgb(0x3a78e8), red = rgb(0xff4454), dark = rgb(0x28324e), cyan = rgb(0x4ff2ff), yellow = rgb(0xffc93a);
  const two = (part: Part, bone: number) => pair(m, part, bone);
  m.add(brick([0, 0.3, 0], [0.17 * g, 0.15, 0.12 * g], 0.05, shell), chest).add(brick([0, 0.11, 0], [0.105 * g, 0.06, 0.085 * g], 0.03, dark), chest).add(brick([0, -0.03, 0], [0.145 * g, 0.085, 0.112 * g], 0.045, blue), hips);
  m.add(brick([0, 0.415, 0], [0.13, 0.035, 0.1], 0.03, blue), chest).add(lathe([0, 0.44, 0], [0, 1, 0], [[0.06, 0], [0.055, 0.03], [0.055, 0.03], [0.062, 0.06], [0.05, 0.1]], () => dark, 14), chest);
  // The heart of light on its back, with four vents. It is what the player sees most.
  m.add(ring([0, 0.31, -0.128], [0, 0, 1], 0.062, 0.017, dark, 20, 7), chest).add(disc([0, 0.31, -0.122], [0, 0, -1], 0.056, 0.022, cyan, 1, 18), chest);
  for (let i = 0; i < 3; i++) m.add(brick([0, 0.215 - i * 0.024, -0.127], [0.062 - i * 0.008, 0.007, 0.008], 0.005, yellow, 0.8), chest);
  two(brick([0.105, 0.37, -0.12], [0.03, 0.045, 0.014], 0.01, red), chest);
  m.add(brick([0, 0.31, 0.125], [0.07, 0.05, 0.012], 0.01, dark), chest);
  for (const [x, c] of [[-0.035, red], [0, yellow], [0.035, cyan]] as const) m.add(disc([x, 0.31, 0.135], [0, 0, 1], 0.013, 0.008, c, 1, 8), chest);
  const joint = (at: V3, r: number, bone: number) => two(new Clay().ball(at, r, { color: 0x3a4666 }).skin({ cell: r * 0.62 }), bone);
  const pipe = (a: V3, b: V3, r0: number, r1: number, c: Rgb, bone: number) => {
    const w: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...w);
    two(lathe(a, w, [[0, 0], [r0 * 0.8, 0], [r0, l * 0.1], [r0, l * 0.1], [r1, l * 0.86], [r1, l * 0.86], [r1 * 0.75, l], [0, l]], (i) => (i > 2 && i < 5 ? c : i < 3 ? blue : red), 14), bone);
  };
  joint([ARM.x, Y, 0], 0.074, armL); joint([ELBOW, Y, 0], 0.048, foreL);
  pipe([ARM.x + 0.045, Y, 0], [ELBOW - 0.02, Y, 0], 0.056, 0.05, shell, armL); pipe([ELBOW + 0.03, Y, 0], [WRIST, Y, 0], 0.05, 0.062, shell, foreL);
  joint([0.086, -0.08, 0], 0.085, thighL); joint([0.095, -0.36, 0.01], 0.058, shinL);
  pipe([0.088, -0.13, 0], [0.094, -0.33, 0.01], 0.076, 0.066, shell, thighL); pipe([0.096, -0.39, 0.01], [0.1, -0.68, 0], 0.062, 0.068, shell, shinL);
  // Head: a rounded box with a dark window, eyes and a smile of light.
  m.add(brick([0, 0.71, 0], [0.185, 0.155, 0.165], 0.07, shell), head).add(brick([0, 0.7, 0.13], [0.15, 0.105, 0.045], 0.04, dark), head);
  two(brick([0.062, 0.72, 0.176], [0.026, 0.034, 0.006], 0.006, cyan, 1), head);
  m.add(tube((t) => [(t - 0.5) * 0.1, 0.645 + 0.022 * Math.pow((t - 0.5) * 2, 2), 0.177], () => 0.007, cyan, 8, 5, 1), head);
  two(lathe([0.185, 0.71, 0], [1, 0, 0], [[0.06, -0.01], [0.06, 0.02], [0.06, 0.02], [0.035, 0.04], [0.035, 0.04], [0, 0.045]], (i) => (i > 3 ? [...yellow, 0.9] : red), 14), head);
  m.add(tube((t) => [0, 0.85 + t * 0.09, -0.02], () => 0.011, dark, 2, 6), head).add(new Clay().ball([0, 0.955, -0.02], 0.03, { color: 0xff4454, glow: 1 }).skin({ cell: 0.018 }), head);
  m.add(brick([0, 0.72, -0.165], [0.1, 0.05, 0.012], 0.01, blue), head);
  for (const x of [-0.05, 0, 0.05]) m.add(disc([x, 0.72, -0.175], [0, 0, -1], 0.014, 0.006, cyan, 1, 8), head);
  hands(m, 0x3a4666, fine, 1.25);
}

const SUITS = { shark: sharkSuit, dino: dinoSuit, astro: astroSuit, robot: robotSuit };
export const buildSuit = (m: Model, o: Costume, fine: number): void => SUITS[o.suit](m, o.girth, fine);
