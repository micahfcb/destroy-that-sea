/** Bought things that show: flippers in four steps and the bubble maker in four steps. */
import { Clay } from "../build/clay.ts";
import { Model, mirrored, mixRgb, rgb, type Rgb, type V3 } from "../build/model.ts";
import { brick, disc, dot, lathe, loft, ring, tube } from "../build/shapes.ts";
import { ARM, BONE, otherSide } from "./bones.ts";

const { chest, footL, tipL, handR, foreR } = BONE;

/** A foot pocket and a blade that bends at its own bone. Each step is longer and brighter. */
export function flippers(m: Model, level: number, color: number, fine: number): void {
  const long = [0.27, 0.36, 0.43, 0.5][level], wide = [0.082, 0.1, 0.115, 0.13][level];
  const main = rgb(color), dark: Rgb = [main[0] * 0.45, main[1] * 0.45, main[2] * 0.5], glow = rgb(level === 3 ? 0xff9a3c : 0x7dfff0);
  const x = 0.1, top = -0.72;
  const pocket = new Clay()
    .limb([x, -0.69, 0], [x, -0.8, 0.012], 0.056, 0.052, { color })
    .ball([x, -0.83, 0.008], [0.06, 0.05, 0.036], { k: 0.04 })
    .ring([x, -0.672, 0], 0.046, 0.013, { k: 0.008, turn: [Math.PI / 2, 0, 0] });
  const blade = (s: number, v: number): V3 => {
    // Across the blade: thick rails on both edges, a thin sheet between them.
    const a = v * Math.PI * 2, c = Math.cos(a), n = Math.sin(a);
    const w = wide * (0.52 + 0.48 * Math.sin(Math.min(s * 1.25, 1) * Math.PI * 0.5)) * Math.sqrt(Math.max(1 - Math.pow(s, 12), 0));
    const split = level >= 2 ? 0.13 * Math.pow(s, 3) * Math.max(1 - Math.abs(c) * 1.6, 0) : 0;
    const h = (0.0095 + 0.0125 * Math.pow(Math.abs(c), 6)) * (1 - s * 0.45);
    return [x + c * w, top - 0.06 - (long + 0.04) * s + split, n * h + 0.01];
  };
  const rail = (v: number) => Math.abs(Math.cos(v * Math.PI * 2)) > 0.86;
  const sheet = loft({
    u: 12, v: 22, round: true,
    color: (s, v) => {
      if (rail(v)) return level >= 2 ? [...glow, 0.9] : [...dark, 0];
      const rib = Math.abs(Math.cos(v * Math.PI * 2));
      return [...(rib > 0.35 && rib < 0.55 ? mixRgb(main, dark, 0.5) : mixRgb(main, [1, 1, 1], s * 0.25)), 0];
    },
    at: blade,
  });
  const bend = (part: ReturnType<typeof loft>): ReturnType<typeof loft> => ({
    ...part,
    bone: part.pos.flatMap((_p, i) => {
      if (i % 3) return [];
      const t = Math.min(Math.max((-part.pos[i + 1] - 0.82) / (long * 0.75), 0), 1);
      return [footL, tipL, 0, 0, 1 - t, t, 0, 0];
    }),
  });
  const parts = [bend(pocket.skin({ cell: 0.03 * Math.min(fine, 1.2) })), bend(sheet)];
  for (const p of parts) m.add(p).add(mirrored(p, otherSide));
  if (level === 3) for (const s of [-1, 1]) {
    // Small jets at the heels.
    m.add(lathe([s * x, -0.73, -0.075], [0, -1, 0], [[0.02, -0.07], [0.034, -0.04], [0.034, 0.03], [0.026, 0.05], [0.026, 0.05], [0, 0.03]], (i) => (i > 3 ? [...glow, 1] : [...rgb(0xe8eef8), 0]), 10), s > 0 ? footL : otherSide(footL));
  }
}
/** Bubble maker: a wand ring in the right hand, then a wrist blaster, then one and two glowing tanks on the back. */
export function bubbleGear(m: Model, level: number): void {
  const wrist = -(ARM.x + ARM.upper + ARM.fore), y = ARM.y;
  const teal = rgb(0x22c8e0), white = rgb(0xf6fbff), gold = rgb(0xffc414), foam: readonly number[] = [...rgb(0x9ff4ff), 0.8], dark = rgb(0x2a3a5e);
  if (level === 0) {
    m.add(ring([wrist + 0.028, y, 0], [1, 0, 0], 0.042, 0.012, gold, 14, 6), foreR);
    return;
  }
  const k = 1 + (level - 1) * 0.14;
  // On the back of the forearm, its mouth points past the fingers.
  const up = 0.062 * k;
  m.add(ring([wrist + 0.045, y, 0], [1, 0, 0], 0.045, 0.016, dark, 14, 6), foreR).add(ring([wrist + 0.13, y, 0], [1, 0, 0], 0.052, 0.014, dark, 14, 6), foreR);
  m.add(lathe([wrist + 0.16, y + up, 0], [-1, 0, 0], [[0, -0.02], [0.03 * k, -0.01], [0.042 * k, 0.03], [0.042 * k, 0.14], [0.042 * k, 0.14], [0.034 * k, 0.16], [0.05 * k, 0.21], [0.05 * k, 0.21], [0.036 * k, 0.212], [0, 0.17]],
    (i) => (i < 4 ? white : i < 7 ? teal : foam), 14), foreR);
  m.add(ring([wrist - 0.05, y + up, 0], [1, 0, 0], 0.044 * k, 0.011, gold, 14, 6), foreR);
  m.add(dot([wrist + 0.09, y + up + 0.042 * k, 0], [0, 1, 0], 0.018, rgb(0x7dfff0), 0.9, 8), foreR);
  if (level === 1) return;
  const tanks = level === 2 ? [0] : [-0.062, 0.062];
  for (const x of tanks) {
    const r = level === 2 ? 0.062 : 0.054;
    m.add(lathe([x, 0.12, -0.165], [0, 1, 0], [[0, -0.02], [r * 0.7, -0.01], [r, 0.03], [r, 0.06], [r, 0.06], [r, 0.2], [r, 0.2], [r, 0.23], [r * 0.7, 0.275], [r * 0.3, 0.29], [r * 0.3, 0.32], [0, 0.325]],
      (i) => (i < 4 || i > 5 ? (i > 8 ? gold : white) : foam), 14), chest);
    for (const [dx, dy, b] of [[0.02, 0.1, 0.013], [-0.018, 0.15, 0.017], [0.012, 0.17, 0.01]] as const) m.add(disc([x + dx, 0.12 + dy, -0.165 - r * 0.93], [dx * 4, 0, -1], b, 0.008, white, 0.7, 8), chest);
  }
  m.add(brick([0, 0.27, -0.115], [0.075, 0.03, 0.025], 0.015, dark), chest);
  m.add(tube((t) => [-0.05 - t * 0.1, 0.42 + Math.sin(t * Math.PI) * 0.035, -0.16 + t * 0.09], () => 0.013, teal, 7, 6), chest);
}
