/** Things of the beach that are in the way. Their skins and free numbers are described in src/sim/cities/beach.ts. */
import { random } from "../../random.ts";
import { Clay, lined, tint, type Paint } from "../build/clay.ts";
import { Model, mix, rgb, smooth, type Rgb, type V3 } from "../build/model.ts";
import { brick, curve, disc, dot, fin, lathe, loft, ring, spike, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

/** Two broad stripes that meet in a point at the nose. */
const chevron = (x: number, _y: number, z: number) => Math.abs(Math.abs(x) * 1.5 + z - 0.75) - 0.17;
const pinline = (x: number) => Math.abs(x) - 0.055;
const nose = (x: number, _y: number, z: number) => z + Math.abs(x) * 1.5 - 1.42;
function surfboard(fine: number): Model {
  const m = new Model();
  const coral = rgb(0xff4d4d), cream = rgb(0xfff3dc), teal = rgb(0x12b5b0), sun = rgb(0xffc22e);
  const paint: Paint = (x, y, z, _nx, _ny, _nz, c) => {
    tint(c, coral, 1);
    if (chevron(x, y, z) < 0) tint(c, cream, 1);
    if (nose(x, y, z) > 0) tint(c, sun, 1);
    if (pinline(x) < 0) tint(c, z > 0.3 ? cream : teal, 1);
  };
  // Widest a little behind the middle, a round nose that lifts, a squared tail.
  const board = loft({
    u: fine > 1 ? 14 : 20, v: 14, round: true, flip: true, color: coral,
    at: (u, v) => {
      const s = Math.cos(u * Math.PI), a = v * Math.PI * 2, z = -s * 2 + 0.0;
      const w = 0.72 * Math.pow(Math.max(1 - Math.pow(Math.abs(s), s > 0 ? 5 : 2.3), 0), 0.55), c = Math.cos(a), n = Math.sin(a);
      return [Math.sign(c) * Math.pow(Math.abs(c), 0.75) * w, Math.sign(n) * Math.pow(Math.abs(n), 0.9) * 0.12 * Math.min(1, w * 3) + 0.3 * Math.pow(Math.max(z / 2, 0), 3), z];
    },
  });
  m.add(lined(board, [chevron, pinline, nose], paint));
  for (const [x, z, k] of [[0, -1.55, 1.15], [0.34, -1.15, 0.85], [-0.34, -1.15, 0.85]] as const) {
    m.add(fin({
      front: curve([[x, -0.06, z + 0.22 * k], [x, -0.26 * k, z + 0.08 * k], [x * 1.1, -0.46 * k, z - 0.2 * k]]),
      back: curve([[x, -0.06, z - 0.14 * k], [x, -0.22 * k, z - 0.13 * k], [x * 1.1, -0.45 * k, z - 0.27 * k]]),
      across: [1, 0, 0], thick: 0.035, color: teal, u: 6, v: 8,
    }));
  }
  m.add(tube(curve([[0, 0.12, -1.6], [0.25, 0.2, -1.9], [0.1, 0.05, -2.3], [0.3, -0.1, -2.7], [0.2, -0.05, -3.0]]), () => 0.03, rgb(0x2b3350), 12, 5));
  return m;
}

function beachball(): Model {
  const m = new Model();
  const colors = [0xff4a5a, 0xfff6e4, 0xffc22e, 0xfff6e4, 0x18b8d8, 0xfff6e4].map(rgb);
  const R = 1.25;
  for (let i = 0; i < 6; i++) {
    m.add(loft({
      u: 14, v: 5, color: colors[i],
      at: (u, v) => {
        const t = mix(0.17, Math.PI - 0.17, u), a = ((i + v) / 6) * Math.PI * 2;
        // A shallow seam between two colors.
        const r = R * (1 - 0.018 * Math.pow(Math.abs(v - 0.5) * 2, 8));
        return [Math.sin(t) * Math.cos(-a) * r, Math.cos(t) * r, Math.sin(t) * Math.sin(-a) * r];
      },
    }));
  }
  for (const s of [-1, 1]) m.add(lathe([0, s * R * 0.94, 0], [0, s, 0], [[R * 0.2, 0], [R * 0.18, 0.06], [R * 0.07, 0.09], [R * 0.05, 0.13], [0, 0.14]], () => rgb(0x18b8d8), 14));
  return m;
}

/** The buoy floats at y = 5 in its own metres, the chain ends at the floor. */
function buoy(): Model {
  const m = new Model();
  const red = rgb(0xf0403a), white = rgb(0xfff6ea), steel = rgb(0x5d6e84), dark = rgb(0x36445c), lamp = rgb(0xffe23a), weed = rgb(0x2f9e6a);
  const T = 4.55;
  const cup: [number, number][] = [[0, -0.85], [0.5, -0.8], [0.86, -0.45], [0.92, 0], [0.92, 0], [0.86, 0.22], [0.86, 0.22], [0.74, 0.34], [0.5, 0.42], [0.4, 0.5]];
  m.add(lathe([0, T, 0], [0, 1, 0], cup, (i) => (i < 4 ? red : i < 6 ? white : red), 22));
  const tower: [number, number][] = [[0.44, 0.44], [0.36, 0.85], [0.36, 0.85], [0.28, 1.25], [0.28, 1.25], [0.2, 1.65], [0.3, 1.68], [0.3, 1.78], [0.12, 1.8]];
  m.add(lathe([0, T, 0], [0, 1, 0], tower, (i) => (i === 2 || i === 3 ? white : i > 5 ? dark : red), 16));
  m.add(lathe([0, T + 1.78, 0], [0, 1, 0], [[0.17, 0], [0.19, 0.16], [0.13, 0.32], [0, 0.38]], () => [...lamp, 1], 14));
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; m.add(ring([Math.cos(a) * 0.93, T + 0.05, Math.sin(a) * 0.93], [-Math.sin(a), 0, Math.cos(a)], 0.12, 0.035, steel, 8, 5)); }
  // Every second link is turned by a quarter.
  for (let i = 0; i < 17; i++) m.add(ring([0, T - 0.95 - i * 0.49, 0], i % 2 ? [1, 0, 0] : [0, 0, 1], 0.12, 0.05, steel, 9, 5, 1.95));
  for (const [y, a] of [[1.6, 0.4], [-0.6, 2.4], [-2.6, 4.4]] as const) {
    m.add(tube(curve([[0, y, 0], [Math.cos(a) * 0.3, y - 0.2, Math.sin(a) * 0.3], [Math.cos(a + 0.5) * 0.42, y - 0.7, Math.sin(a + 0.5) * 0.42], [Math.cos(a) * 0.3, y - 1.2, Math.sin(a) * 0.3]]), (t) => 0.055 * (1 - t * 0.8), weed, 7, 5));
  }
  m.add(brick([0, -4.8, 0], [0.7, 0.35, 0.7], 0.16, dark));
  return m;
}

/**
 * One half of a sandbank. Its end stands at x = 0 beside the gap, the sand runs away along +x. Two of them, one turned
 * around, make the gate. A wooden post with a lantern marks each side of the gap.
 */
function sandbank(fine: number): Model {
  const m = new Model();
  const sand = rgb(0xf2cf8a), light = rgb(0xffe9b8), wet = rgb(0xb98a52);
  const wave = (x: number, y: number) => Math.sin(y * 3.4 + Math.sin(x * 0.7) * 1.4);
  const hill = new Clay()
    .limb([2.6, -4.6, 0], [15, -4.6, 0], 2.7, 2.7)
    .limb([1.9, -2.2, 0], [15, -2.2, 0.1], 1.75, 1.8, { k: 1.4 })
    .limb([1.75, 0.6, 0.05], [15, 1.4, 0], 1.4, 1.45, { k: 1.4 })
    .limb([1.5, 2.9, 0], [6, 3.7, 0.1], 1.15, 1.2, { k: 1.4 })
    .limb([6, 3.7, 0.1], [15, 3.2, 0], 1.2, 1.35, { k: 1.4 })
    .ball([1.4, 4.0, 0], [1.1, 0.75, 0.95], { k: 0.8 });
  for (let i = 0; i < 6; i++) hill.limb([0.6, -3.4 + i * 1.35, 1.75 - i * 0.12], [15, -3 + i * 1.35 + Math.sin(i * 2) * 0.4, 1.78 - i * 0.12], 0.16, 0.2, { k: 0.5 });
  m.add(hill.skin({
    cell: [0.85 * fine, 0.42 * fine, 0.55 * fine],
    paint: (x, y, _z, _nx, ny, _nz, c) => { tint(c, sand, 1); tint(c, wet, smooth(-0.5, -5, y) * 0.75); tint(c, light, smooth(0.1, 0.9, ny) * 0.8); tint(c, light, smooth(0.5, 1, wave(x, y)) * 0.35); },
  }));
  const r = random(3), pink = rgb(0xff8fa0), star = rgb(0xff6a4a), grass = rgb(0x2fa86c), tip = rgb(0x9ff0a0);
  for (let i = 0; i < 7; i++) {
    const x = 1.2 + r() * 11, y = -3 + r() * 5.5;
    const s = hill.touch([x, y, 6], [x, y, 0]);
    if (i % 2) for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + i; m.add(spike(s.at, [Math.cos(a), Math.sin(a), 0.12], 0.34, 0.11, star, 5)); }
    else m.add(lathe(s.at, s.out, [[0.22, -0.04], [0.2, 0.08], [0.1, 0.17], [0, 0.19]], (_k, a) => (Math.floor(a * 10) % 2 ? pink : light), 10));
  }
  for (let i = 0; i < 9; i++) {
    const x = 0.9 + i * 1.5 + r(), s = hill.touch([x, 9, 0.3], [x, 0, 0.3]);
    const lean = r() - 0.5;
    m.add(tube(curve([s.at, [x + lean * 0.3, s.at[1] + 0.35, 0.3], [x + lean, s.at[1] + 0.75, 0.35 + lean * 0.3]]), (t) => 0.06 * (1 - t * 0.85), (u) => (u > 0.6 ? tip : grass), 5, 5));
  }
  const wood = rgb(0xa86a3a), rope = rgb(0xf6e2b0), flag = rgb(0xff4d4d), lamp = rgb(0xffd05a);
  const post: V3 = [0.42, 0, 0.35];
  m.add(tube((t) => [post[0] + Math.sin(t * 3) * 0.05, -4.8 + t * 10.4, post[2]], (t) => 0.2 - t * 0.04, (u) => (Math.floor(u * 10 + 0.01) % 5 === 2 ? rope : wood), 10, 9));
  m.add(lathe([post[0], 5.6, post[2]], [0, 1, 0], [[0.23, -0.1], [0.23, 0.02], [0.12, 0.1], [0, 0.12]], () => wood, 10));
  m.add(disc([post[0] - 0.02, 3.2, post[2] + 0.32], [0, 0, 1], 0.2, 0.2, lamp, 1, 12));
  m.add(disc([post[0] - 0.02, -0.6, post[2] + 0.32], [0, 0, 1], 0.2, 0.2, lamp, 1, 12));
  for (const f of [-1, 1]) m.add(loft({ u: 6, v: 3, color: flag, flip: f < 0, at: (u, v) => [post[0] + 0.1 + u * 1.1, 5.35 - v * 0.7 * (1 - u * 0.75) - u * 0.26, post[2] + Math.sin(u * 5) * 0.09 + f * 0.012] }));
  m.add(dot([post[0], 5.72, post[2]], [0, 1, 0], 0.1, lamp as Rgb, 1));
  return m;
}

const still = { nose: 1, long: 2, waves: 0 };
export const hazards: Record<string, Species> = {
  surfboard: { build: still, half: [0.75, 0.3, 2], model: surfboard, look: { gloss: 0.95 }, room: 12 },
  beachball: { build: still, half: [1.25, 1.25, 1.25], model: beachball, look: { gloss: 0.9 }, room: 8 },
  buoy: { build: still, half: [0.9, 5, 0.9], model: buoy, look: { gloss: 0.8, rim: 0xff9a7a }, room: 8, lamp: [0, 6.5, 0] },
  sandbank: { build: { ...still, sink: 13 }, half: [10, 5, 1.3], model: sandbank, look: { gloss: 0.15, rim: 0xffd9a0 }, room: 6 },
};
