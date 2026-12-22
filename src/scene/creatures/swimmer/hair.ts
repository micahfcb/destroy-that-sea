/** Six heads of hair. Each is soft clay in large locks, with lighter strands. Tails hang on the two hair bones. */
import { Clay, tint, type Paint } from "../build/clay.ts";
import { Model, rgb, smooth, type Part, type V3 } from "../build/model.ts";
import { BONE } from "./bones.ts";
import type { Hair, Kid } from "./outfits.ts";

type Style = {
  /** Joints of the two hair bones. */
  a: V3; b: V3; chain?: boolean;
  build(clay: Clay, kid: Kid): void;
};
const { head, hairA, hairB } = BONE;
type P4 = readonly [number, number, number, number];

/** The hair on the skull with a free face. `low` is how far it comes down behind. */
function cap(clay: Clay, size = 1, low = 0.6): void {
  clay.ball([0, 0.725, -0.018], [0.186 * size, 0.182 * size, 0.186 * size], { bone: head })
    .ball([0, low + 0.04, -0.075], [0.15, 0.1, 0.11], { bone: head, k: 0.06 })
    .ball([0, 0.625, 0.17], [0.16, 0.135, 0.15], { cut: true, k: 0.035 });
}
const lock = (clay: Clay, bone: number, both: boolean, ...points: P4[]) => clay.chain(points, { bone, k: 0.028, both, bone2: bone === hairA ? hairB : bone });

const STYLES: Record<Hair, Style> = {
  tousled: {
    a: [0, 0.86, -0.04], b: [0, 0.7, -0.17],
    build(c) {
      cap(c, 1, 0.61);
      // Locks fall from the crown in all directions, the front ones across the forehead.
      lock(c, head, false, [-0.02, 0.88, 0.05, 0.05], [0.05, 0.89, 0.14, 0.045], [0.1, 0.83, 0.2, 0.012]);
      lock(c, head, false, [-0.07, 0.87, 0.06, 0.05], [-0.06, 0.875, 0.15, 0.042], [-0.02, 0.82, 0.21, 0.012]);
      lock(c, head, false, [-0.11, 0.84, 0.05, 0.045], [-0.15, 0.82, 0.12, 0.036], [-0.14, 0.75, 0.17, 0.01]);
      lock(c, head, false, [0.11, 0.85, 0.03, 0.045], [0.17, 0.82, 0.08, 0.036], [0.18, 0.74, 0.12, 0.01]);
      lock(c, hairA, false, [0.0, 0.89, -0.03, 0.055], [0.02, 0.955, -0.08, 0.04], [0.0, 0.985, -0.17, 0.01]);
      lock(c, hairA, false, [0.07, 0.87, -0.04, 0.05], [0.12, 0.92, -0.09, 0.036], [0.15, 0.92, -0.18, 0.01]);
      lock(c, hairA, false, [-0.07, 0.87, -0.05, 0.05], [-0.12, 0.91, -0.11, 0.036], [-0.13, 0.9, -0.2, 0.01]);
      lock(c, hairB, false, [0, 0.79, -0.15, 0.06], [0.03, 0.76, -0.24, 0.04], [0.02, 0.68, -0.28, 0.01]);
      for (const s of [-1, 1]) {
        lock(c, hairB, false, [s * 0.09, 0.78, -0.14, 0.055], [s * 0.15, 0.73, -0.2, 0.038], [s * 0.17, 0.64, -0.22, 0.01]);
        lock(c, hairB, false, [s * 0.05, 0.66, -0.15, 0.05], [s * 0.07, 0.59, -0.19, 0.034], [s * 0.1, 0.52, -0.19, 0.01]);
        lock(c, head, false, [s * 0.16, 0.74, -0.03, 0.04], [s * 0.19, 0.68, 0.0, 0.03], [s * 0.185, 0.61, 0.02, 0.008]);
      }
    },
  },
  ponytail: {
    a: [0, 0.8, -0.19], b: [0, 0.6, -0.33], chain: true,
    build(c, kid) {
      cap(c, 1, 0.64);
      lock(c, head, false, [0.03, 0.88, 0.06, 0.045], [-0.07, 0.855, 0.14, 0.04], [-0.155, 0.76, 0.14, 0.012]);
      lock(c, head, false, [0.05, 0.88, 0.06, 0.045], [0.11, 0.84, 0.12, 0.036], [0.165, 0.75, 0.11, 0.012]);
      for (const x of [-0.09, 0, 0.09]) lock(c, head, false, [x * 1.1, 0.88, 0.02, 0.04], [x * 1.1, 0.87, -0.09, 0.045], [x * 0.3, 0.81, -0.18, 0.03]);
      c.ring([0, 0.8, -0.2], 0.043, 0.026, { bone: hairA, color: kid.tie, edge: 0.04, k: 0.006, turn: [0.5, 0, 0] });
      c.chain([[0, 0.8, -0.22, 0.045], [0, 0.77, -0.3, 0.075], [0, 0.68, -0.35, 0.078]], { bone: hairA, k: 0.02, color: kid.hairColor, edge: 0.05 });
      c.chain([[0, 0.66, -0.355, 0.077], [0, 0.52, -0.36, 0.07], [0.01, 0.4, -0.34, 0.045], [0.03, 0.3, -0.3, 0.008]], { bone: hairB, k: 0.04, color: kid.hairColor });
      c.chain([[0.03, 0.66, -0.37, 0.05], [0.06, 0.5, -0.38, 0.04], [0.08, 0.4, -0.36, 0.008]], { bone: hairB, k: 0.02 });
    },
  },
  puffs: {
    a: [0.13, 0.85, -0.05], b: [-0.13, 0.85, -0.05],
    build(c, kid) {
      cap(c, 0.985, 0.62);
      c.ring([0.12, 0.845, -0.045], 0.05, 0.022, { both: true, bone: hairA, bone2: hairB, color: kid.tie, edge: 0.04, k: 0.006, turn: [Math.PI / 2 - 0.1, 0.75, 0] });
      const at: V3 = [0.2, 0.93, -0.065];
      c.ball(at, 0.115, { both: true, bone: hairA, bone2: hairB, color: kid.hairColor, edge: 0.05, k: 0.01 });
      // Tight curls all over the two puffs.
      for (let i = 0; i < 17; i++) {
        const h = 1 - ((i + 0.5) / 17) * 2, r = Math.sqrt(1 - h * h), t = i * 2.39996;
        c.ball([at[0] + r * Math.cos(t) * 0.098, at[1] + h * 0.098, at[2] + r * Math.sin(t) * 0.098], 0.044, { both: true, bone: hairA, bone2: hairB, k: 0.014 });
      }
      for (const x of [-0.12, -0.06, 0, 0.06, 0.12]) lock(c, head, false, [x, 0.84, 0.12, 0.022], [x * 1.05, 0.895, 0.02, 0.026], [x * 1.1, 0.87, -0.1, 0.026], [x, 0.76, -0.185, 0.02]);
    },
  },
  braids: {
    a: [0.165, 0.64, -0.06], b: [-0.165, 0.64, -0.06],
    build(c, kid) {
      cap(c, 1, 0.63);
      for (const s of [-1, 1]) {
        lock(c, head, false, [s * 0.015, 0.89, 0.06, 0.04], [s * 0.1, 0.85, 0.12, 0.042], [s * 0.17, 0.74, 0.1, 0.03], [s * 0.175, 0.65, 0.0, 0.03]);
        lock(c, head, false, [s * 0.02, 0.895, -0.02, 0.045], [s * 0.12, 0.85, -0.05, 0.05], [s * 0.18, 0.74, -0.06, 0.04], [s * 0.17, 0.65, -0.06, 0.035]);
        lock(c, head, false, [s * 0.02, 0.86, -0.1, 0.045], [s * 0.1, 0.78, -0.15, 0.05], [s * 0.15, 0.68, -0.12, 0.04]);
      }
      const beads: P4[] = [[0.178, 0.62, -0.065, 0.047], [0.2, 0.56, -0.075, 0.05], [0.205, 0.495, -0.085, 0.05], [0.215, 0.43, -0.09, 0.047], [0.22, 0.37, -0.095, 0.042]];
      beads.forEach(([x, y, z, r], i) => c.ball([x, y, z], [r, r * 0.95, r], { both: true, bone: hairA, bone2: hairB, k: 0.008, turn: [0, 0, i % 2 ? 0.5 : -0.5] }));
      c.ring([0.222, 0.325, -0.097], 0.022, 0.02, { both: true, bone: hairA, bone2: hairB, color: kid.tie, edge: 0.05, k: 0.004, turn: [Math.PI / 2, 0, 0] });
      c.chain([[0.223, 0.31, -0.098, 0.022], [0.23, 0.27, -0.1, 0.035], [0.235, 0.215, -0.105, 0.006]], { both: true, bone: hairA, bone2: hairB, k: 0.008, color: kid.hairColor, edge: 0.05 });
    },
  },
  bob: {
    a: [0, 0.68, -0.13], b: [0, 0.68, 0.0],
    build(c) {
      cap(c, 1.04, 0.62);
      // A straight fringe, and a round bell that ends at the chin.
      for (let i = -2; i <= 2; i++) lock(c, head, false, [i * 0.045, 0.885, 0.05, 0.045], [i * 0.056, 0.86, 0.15, 0.036], [i * 0.058, 0.79, 0.182 - Math.abs(i) * 0.008, 0.027]);
      for (const s of [-1, 1]) lock(c, hairB, false, [s * 0.165, 0.8, 0.03, 0.05], [s * 0.195, 0.69, 0.04, 0.048], [s * 0.185, 0.575, 0.06, 0.028], [s * 0.165, 0.555, 0.075, 0.012]);
      for (let i = 0; i < 7; i++) {
        const a = Math.PI + 0.25 + (i / 6) * (Math.PI - 0.5), x = Math.cos(a), z = Math.sin(a);
        lock(c, hairA, false, [x * 0.15, 0.8, z * 0.15 - 0.02, 0.05], [x * 0.195, 0.68, z * 0.19 - 0.02, 0.052], [x * 0.185, 0.565, z * 0.18 - 0.015, 0.03], [x * 0.16, 0.545, z * 0.155 - 0.01, 0.014]);
      }
    },
  },
  curls: {
    a: [0, 0.88, 0.02], b: [0, 0.74, -0.17],
    build(c) {
      cap(c, 0.98, 0.64);
      const curl = (bone: number, x: number, y: number, z: number, r: number, t: number) =>
        c.ring([x, y, z], r, r * 0.62, { bone, k: 0.016, turn: [t, t * 1.7, t * 0.6] });
      // A tall wild row in front, smaller curls behind.
      for (const [x, y, z, r, t] of [[-0.09, 0.9, 0.1, 0.047, 0.4], [0.0, 0.93, 0.11, 0.055, 1.1], [0.09, 0.905, 0.09, 0.048, 2.0], [-0.05, 0.95, 0.03, 0.055, 2.6], [0.055, 0.955, 0.02, 0.055, 0.8]] as const) curl(hairA, x, y, z, r, t);
      for (const [x, y, z, r, t] of [[-0.13, 0.86, 0.0, 0.047, 1.6], [0.135, 0.86, -0.01, 0.047, 0.3], [0, 0.925, -0.07, 0.052, 1.9], [-0.09, 0.89, -0.09, 0.048, 0.9], [0.09, 0.885, -0.1, 0.048, 2.4]] as const) curl(head, x, y, z, r, t);
      for (const [x, y, z, r, t] of [[0, 0.83, -0.17, 0.05, 0.5], [-0.11, 0.79, -0.15, 0.046, 2.1], [0.11, 0.78, -0.155, 0.046, 1.3], [-0.05, 0.72, -0.185, 0.045, 1.0], [0.055, 0.7, -0.185, 0.045, 2.7], [-0.13, 0.69, -0.12, 0.04, 0.2], [0.13, 0.68, -0.12, 0.04, 1.8]] as const) curl(hairB, x, y, z, r, t);
    },
  },
};

export const hairJoints = (hair: Hair) => STYLES[hair];

export function hairOf(kid: Kid, fine: number): Part {
  const clay = new Clay();
  STYLES[kid.hair].build(clay, kid);
  const color = rgb(kid.hairColor), light = rgb(kid.hairLight), tie = kid.tie === undefined ? null : rgb(kid.tie);
  const paint: Paint = (x, y, z, _nx, ny, _nz, c) => {
    // Hair ties keep their own color. Everything else gets strands that shine toward the crown.
    if (tie && Math.abs(c[0] - tie[0]) + Math.abs(c[1] - tie[1]) + Math.abs(c[2] - tie[2]) < 0.25) return;
    c[0] = color[0]; c[1] = color[1]; c[2] = color[2];
    const strand = Math.sin(Math.atan2(x, z + 0.02) * 17 + y * 14) * 0.5 + 0.5;
    tint(c, light, smooth(0.1, 0.95, strand) * smooth(-0.5, 0.9, ny) * 0.6);
  };
  return clay.skin({ cell: 0.03 * fine, paint, soft: 0.02 });
}
export const addHair = (m: Model, kid: Kid, fine: number) => m.add(hairOf(kid, fine));
