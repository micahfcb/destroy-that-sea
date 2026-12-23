/** Three boats that are clear from below by their hull and from above by their deck. The bow points to +z, water is at y = 0. */
import { Model, mix, rgb, smooth, type Part, type Rgb, type Rig, type V3 } from "../build/model.ts";
import { brick, curve, disc, fin, lathe, loft, ring, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

type Hull = {
  /** Half length, half width, depth under water, height of the rail in the middle and at the bow. */
  long: number; wide: number; deep: number; rail: number; bow: number;
  /** 0 round belly, 1 sharp V. */
  sharp: number;
  /** Share of the width at the stern. */
  stern: number;
};
/** Half width, rail height and depth at a place from the stern (0) to the bow (1). */
function section(h: Hull, u: number) {
  const nose = Math.pow(Math.max(1 - Math.pow(u, 3.2), 0), 0.62);
  const w = h.wide * nose * mix(h.stern, 1, smooth(0, 0.45, u));
  const rail = h.rail + (h.bow - h.rail) * u * u + 0.12 * (1 - u) * (1 - u);
  const deep = h.deep * Math.pow(Math.max(1 - Math.pow(u, 5), 0), 0.7) * mix(0.72, 1, smooth(0, 0.3, u));
  return { w, rail, deep, z: mix(-h.long, h.long, u) + 0.12 * u };
}
/** A point of the hull. `turn` runs from the right rail (0) under the keel to the left rail (half a circle). */
function around(h: Hull, u: number, turn: number): V3 {
  const s = section(h, u), c = Math.cos(turn), n = Math.sin(turn);
  return [Math.sign(c) * Math.pow(Math.abs(c), mix(0.62, 1.15, h.sharp)) * s.w, s.rail - (s.rail + s.deep) * Math.pow(Math.max(n, 0), mix(0.8, 1.05, h.sharp)), s.z];
}
/** The turn at which the right side has this height. */
function turnAt(h: Hull, u: number, y: number): number {
  const s = section(h, u), t = Math.min(Math.max((s.rail - y) / Math.max(s.rail + s.deep, 0.01), 0), 1);
  return Math.asin(Math.pow(t, 1 / mix(0.8, 1.05, h.sharp)));
}
/** A stripe of the hull between two heights. Without a lower height it runs through under the keel. */
function band(h: Hull, top: (rail: number) => number, low: number | null, color: Rgb, glow = 0): Part[] {
  if (low === null) return [loft({ u: 16, v: 14, color, glow, at: (u, v) => { const a = turnAt(h, u, top(section(h, u).rail)); return around(h, u, mix(a, Math.PI - a, v)); } })];
  return [0, 1].map((side) => loft({
    u: 16, v: 3, color, glow, flip: side === 1,
    at: (u, v) => { const a = mix(turnAt(h, u, top(section(h, u).rail)), turnAt(h, u, low), v); return around(h, u, side ? Math.PI - a : a); },
  }));
}
function hull(m: Model, h: Hull, c: { under: number; line: number; side: number; edge: number; deck: number }): void {
  const [under, line, side, edge, deck] = [c.under, c.line, c.side, c.edge, c.deck].map(rgb);
  for (const p of [...band(h, () => 0.05, null, under), ...band(h, () => 0.24, 0.05, line), ...band(h, (r) => r, 0.24, side)]) m.add(p);
  m.both(tube((t) => { const s = section(h, t * 0.998); return [Math.max(s.w - 0.02, 0), s.rail, s.z]; }, () => 0.075, edge, 18, 6));
  m.add(loft({ u: 14, v: 2, color: (u) => (Math.floor(u * 14) % 2 ? deck : [deck[0] * 0.86, deck[1] * 0.84, deck[2] * 0.8]), at: (u, v) => { const s = section(h, u); return [mix(-s.w, s.w, v), s.rail - 0.2, s.z]; } }));
  // From below a boat is mostly this: a bright keel and two rails that run to the bow.
  m.add(tube((t) => around(h, 0.02 + t * 0.95, Math.PI / 2), () => 0.07, side, 16, 6));
  m.both(tube((t) => around(h, 0.02 + t * 0.9, turnAt(h, 0.02 + t * 0.9, -h.deep * 0.45)), () => 0.045, line, 16, 5));
  // The flat stern has the same three stripes, each with its own clean edge.
  const { deep, rail } = section(h, 0);
  for (const [low, top, color] of [[-deep, 0.05, under], [0.05, 0.24, line], [0.24, rail, side]] as const)
    m.add(loft({ u: 5, v: 2, color, at: (u, v) => { const y = mix(low, top, u), p = around(h, 0, turnAt(h, 0, y)); return [p[0] * (v * 2 - 1), y, p[2]]; } }));
}

const SPIN: Rig = [0, 0, 0, 1];
/** Three brass blades and a hub around (0, y). */
function screw(m: Model, y: number, z: number, r: number): void {
  const brass = rgb(0xffc65a), dark = rgb(0xb87a24);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const p = (far: number, side: number, dz: number): V3 => [c * far - s * side, y + s * far + c * side, z + dz];
    m.add(fin({
      front: curve([p(0.04, -0.09 * r, 0.05), p(r * 0.6, -0.36 * r, 0.12), p(r, -0.12 * r, 0.08)]),
      back: curve([p(0.04, 0.09 * r, -0.05), p(r * 0.6, 0.3 * r, -0.12), p(r, 0.12 * r, -0.04)]),
      across: [0.2 * s, -0.2 * c, 1], thick: 0.035, color: brass, u: 5, v: 8,
    }), SPIN);
  }
  m.add(lathe([0, y, z - 0.16], [0, 0, -1], [[r * 0.17, -0.3], [r * 0.17, 0], [r * 0.1, 0.12], [0, 0.16]], () => dark, 10), SPIN);
}

const FISHER: Hull = { long: 4.4, wide: 1.65, deep: 1.35, rail: 0.85, bow: 1.7, sharp: 0.15, stern: 0.78 };
function fisher(): Model {
  const m = new Model();
  hull(m, FISHER, { under: 0xd6362f, line: 0xfff4e0, side: 0x1f8f8a, edge: 0xffb62e, deck: 0xc98a4e });
  const cream = rgb(0xfff4e0), red = rgb(0xe2443a), wood = rgb(0x8a5630), glass = rgb(0x1d3f6e), warm = rgb(0xffd98a), steel = rgb(0x51606e);
  m.add(brick([0, 1.3, -0.9], [0.85, 0.75, 1.0], 0.14, cream));
  m.add(brick([0, 2.12, -0.85], [1.05, 0.1, 1.25], 0.09, red));
  for (const x of [-0.42, 0.42]) m.add(brick([x, 1.52, 0.1], [0.3, 0.28, 0.06], 0.05, warm, 0.8));
  m.both(brick([0.84, 1.5, -0.6], [0.05, 0.26, 0.3], 0.04, warm, 0.8)).both(brick([0.84, 1.5, -1.35], [0.05, 0.26, 0.26], 0.04, glass));
  m.add(tube((t) => [0, 2.1 + t * 0.95, -1.5], () => 0.17, steel, 2, 10)).add(tube((t) => [0, 2.75 + t * 0.2, -1.5], () => 0.2, red, 2, 10));
  m.add(tube((t) => [0, 1 + t * 2.4, 1.5], (t) => 0.09 - t * 0.03, wood, 3, 8)).add(tube((t) => [0, 1.9 + t * 1.2, 1.5 + t * 2.2], () => 0.05, wood, 3, 6));
  m.add(disc([0, 3.4, 1.5], [0, 1, 0], 0.14, 0.2, warm, 1));
  for (const z of [-2.4, -0.6, 1.2]) m.both(ring([section(FISHER, (z / FISHER.long + 1) / 2).w + 0.06, 0.5, z], [1, 0, 0], 0.26, 0.1, rgb(0x2c3440), 14, 7));
  m.add(ring([0, 1.35, -1.98], [0, 0, 1], 0.32, 0.1, (u) => (Math.floor(u * 8 + 0.01) % 2 ? red : cream), 16, 8));
  for (const [x, z, c] of [[-0.6, -3.2, 0xffb62e], [0.35, -3.0, 0xe2443a], [0.1, -3.6, 0x3a8fd0]] as const) m.add(brick([x, 1.02, z], [0.3, 0.24, 0.26], 0.07, rgb(c)));
  m.add(fin({ front: (s) => [0, -0.9 - s * 0.55, 3.2 - s * 0.7], back: (s) => [0, -0.7 - s * 0.75, -3.4 + s * 0.1], across: [1, 0, 0], thick: 0.1, color: rgb(0xb02824), u: 4, v: 10 }));
  m.add(fin({ front: (s) => [0, -0.05 - s * 1.4, -4.5], back: (s) => [0, -0.05 - s * 1.4, -4.95 - s * 0.1], across: [1, 0, 0], thick: 0.06, color: wood, u: 4, v: 8 }));
  screw(m, -0.85, -4.2, 0.52);
  return m;
}

const SAIL: Hull = { long: 4.4, wide: 1.3, deep: 0.75, rail: 0.7, bow: 1.05, sharp: 0.35, stern: 0.6 };
function sail(): Model {
  const m = new Model();
  hull(m, SAIL, { under: 0x23408e, line: 0xffc53a, side: 0xffffff, edge: 0xc98a4e, deck: 0xd9a15e });
  const cream = rgb(0xfffaf0), pink = rgb(0xff5a86), wood = rgb(0xa8683a), warm = rgb(0xffd98a);
  m.add(brick([0, 0.85, 0.5], [0.6, 0.3, 1.1], 0.18, cream));
  m.both(brick([0.6, 0.9, 0.5], [0.04, 0.12, 0.7], 0.035, warm, 0.7));
  m.add(tube((t) => [0, 0.6 + t * 6.6, 0.7], (t) => 0.1 - t * 0.04, wood, 4, 8)).add(tube((t) => [0, 1.55, 0.7 - t * 3.6], () => 0.07, wood, 3, 7));
  // Both sails are full of wind, with broad stripes sewn across.
  const cloth = (foot: number, far: number, high: number, belly: number) => (face: number) => loft({
    u: 14, v: 7, flip: face < 0, color: (u) => (Math.floor(u * 7 + 0.01) % 3 === 1 ? pink : cream),
    at: (u, v) => { const w = (1 - u) * v; return [Math.sin(Math.PI * Math.min(v * 0.9 + 0.05, 1)) * (1 - u) * belly + face * 0.012, 1.65 + u * high, foot + w * far]; },
  });
  for (const face of [-1, 1]) { m.add(cloth(0.58, -3.4, 5.4, 0.55)(face)); m.add(cloth(0.95, 3.2, 4.3, 0.45)(face)); }
  m.add(fin({ front: (s) => [0, -0.5 - s * 1.6, 0.9 - s * 0.5], back: (s) => [0, -0.5 - s * 1.6, -1.0 + s * 0.1], across: [1, 0, 0], thick: 0.13, color: rgb(0x1a2f6c), u: 6, v: 12 }));
  m.add(tube((t) => [0, -2.12, 0.9 - t * 2.1], (t) => 0.24 * Math.sin(Math.PI * (0.06 + t * 0.9)), rgb(0xffc53a), 8, 10));
  m.add(fin({ front: (s) => [0, -0.1 - s * 1.15, -3.7], back: (s) => [0, -0.1 - s * 1.15, -4.25], across: [1, 0, 0], thick: 0.07, color: rgb(0x1a2f6c), u: 5, v: 8 }));
  return m;
}

const SPEED: Hull = { long: 4.3, wide: 1.55, deep: 0.8, rail: 0.75, bow: 1.15, sharp: 0.9, stern: 0.95 };
function speed(): Model {
  const m = new Model();
  hull(m, SPEED, { under: 0x3448c8, line: 0xff4f7e, side: 0xffc21f, edge: 0xffffff, deck: 0xf4ead8 });
  const white = rgb(0xffffff), dark = rgb(0x262b48), pink = rgb(0xff4f7e), glass = rgb(0x5fc8e8), warm = rgb(0xffe9a8);
  m.add(loft({ u: 8, v: 8, color: (_u, v) => (Math.abs(v - 0.5) < 0.2 ? pink : white), at: (u, v) => {
    const s = section(SPEED, 0.5 + u * 0.49), x = (v - 0.5) * 2;
    return [x * s.w * 0.96, s.rail - 0.05 + (1 - x * x) * 0.38 * (1 - u * 0.8), s.z];
  } }));
  for (const f of [-1, 1]) m.add(loft({ u: 4, v: 10, color: glass, glow: 0.15, flip: f > 0, at: (u, v) => { const a = (v - 0.5) * 2.5; return [Math.sin(a) * (1.1 - u * 0.18), 0.95 + u * 0.6, -0.35 + Math.cos(a) * 0.95 - u * 0.5 - f * 0.02]; } }));
  for (const x of [-0.6, 0.6]) m.add(brick([x, 0.85, -0.9], [0.38, 0.16, 0.36], 0.12, pink)).add(brick([x, 1.2, -1.28], [0.38, 0.36, 0.11], 0.1, pink));
  m.add(brick([0, 0.82, -2.3], [1.15, 0.2, 0.4], 0.14, white));
  m.both(disc([0.5, 0.92, 3.3], [0.1, 0.25, 1], 0.17, 0.12, warm, 1, 12));
  for (const x of [-0.5, 0.5]) {
    m.add(brick([x, 0.85, -4.55], [0.3, 0.42, 0.34], 0.16, dark)).add(brick([x, 1.2, -4.55], [0.27, 0.09, 0.3], 0.08, pink));
    m.add(fin({ front: (s) => [x, 0.5 - s * 1.55, -4.4], back: (s) => [x, 0.5 - s * 1.55, -4.8], across: [1, 0, 0], thick: 0.09, color: dark, u: 5, v: 8 }));
  }
  screw(m, -0.72, -4.95, 0.42);
  return m;
}

// Made by art/cast/boats.py. Their maps say what shines: windows, lamps and the cold light under the speedboat. The shapes above stand in until the file is here.
const species = (name: string, model: () => Model, half: Species["half"], hub: readonly [number, number]): Species => ({
  build: { nose: 4.5, long: 9, waves: 0, hub }, half, model, file: [`boat-${name}`], late: true, light: [1, 1],
  look: { mask: "glow", glow: 1.8, gloss: 0.6, rim: 0x4f9fb8 }, room: 4,
});
export const boats: Record<string, Species> = {
  fisher: species("fisher", fisher, [1.7, 1.5, 4.5], [0, -0.85]),
  sail: species("sail", sail, [1.4, 1.5, 4.5], [0, 0]),
  speed: species("speed", speed, [1.6, 1.5, 4.5], [0, -0.72]),
};
