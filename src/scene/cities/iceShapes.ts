/** Clear ice built from few large facets. Used for the hazards of the ice sea and for its scenery. */
import { BufferGeometry, Float32BufferAttribute } from "three";
import type { Part } from "../creatures/build/model.ts";

type P = [number, number, number];
/** Always the same number for the same place, so that corners of neighbours meet. */
const hash = (x: number, y: number, z: number, seed: number) => { const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + seed * 9.13) * 43758.5453; return n - Math.floor(n); };
const lin = (hex: number): P => [16, 8, 0].map((k) => Math.pow(((hex >> k) & 255) / 255, 2.2)) as P;
const SNOW = lin(0xdcecf8), PALE = lin(0x8cc8e6), CLEAR = lin(0x3c8cc8), BLUE = lin(0x144a94);
const mix3 = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (t: number) => Math.min(1, Math.max(0, t));

export type Ice = {
  /** Half sizes in metres, and how many facets along each side. */
  half: P; parts: P; seed: number;
  /** How far a corner may be cut inward, as a share of the half size. It never grows outward: the box is what hurts. */
  rough?: number;
  /** Bends a finished corner. The numbers run from -1 to 1. */
  shape?(p: P): P;
  /** Extra light at a place, 0 to 1: thin ice and cracks. */
  light?(p: P): number;
  /** 1 for ice that hurts: white with frost, so that it stands out before the blue ice behind it. */
  frost?: number;
  /** Snow on what looks up, 0 to 1. */
  snow?: number;
};

export function ice({ half, parts, seed, rough = 0.16, shape, light, snow = 1, frost = 0 }: Ice): Part {
  const out: Part = { pos: [], nor: [], col: [], glow: [], idx: [] };
  const corner = (u: number, v: number, w: number): P => {
    const cut = (k: number, n: number) => (Math.abs(n) > 0.999 ? n * (1 - rough * hash(u, v, w, seed + k)) : n + (hash(u, v, w, seed + k) - 0.5) * rough * 0.9);
    const p: P = [cut(1, u), cut(2, v), cut(3, w)], q = shape ? shape(p) : p;
    return [q[0] * half[0], q[1] * half[1], q[2] * half[2]];
  };
  const tri = (a: P, b: P, c: P, id: number, lit: number) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let n: P = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const l = Math.hypot(...n) || 1;
    n = [n[0] / l, n[1] / l, n[2] / l];
    const tone = hash(id, a[0], b[1], seed);
    // Worn by the water: the light rolls a little over each facet, so it is not a paper model.
    const soft = (p: P): P => { const q: P = [p[0] / half[0] ** 1.5, (p[1] / half[1] ** 1.5) * 0.6, p[2] / half[2] ** 1.5], d = Math.hypot(...q) || 1, m: P = [n[0] + (q[0] / d) * 0.55, n[1] + (q[1] / d) * 0.55, n[2] + (q[2] / d) * 0.55], e = Math.hypot(...m) || 1; return [m[0] / e, m[1] / e, m[2] / e]; };
    for (const p of [a, b, c]) {
      const up = p[1] / half[1] * 0.5 + 0.5, bump = hash(p[0], p[1], p[2], seed + 5), body = mix3(mix3(BLUE, CLEAR, clamp(up * 0.7 + tone * 0.2 + bump * 0.3)), PALE, clamp(bump * 0.6 + tone * 0.2 + up * 0.35 - 0.35)), white = clamp((n[1] - 0.55) * 3) * snow;
      const pale = mix3(body, SNOW, frost * clamp(0.35 + 0.65 * bump));
      const at = light?.([p[0] / half[0], p[1] / half[1], p[2] / half[2]]) ?? 0, c3 = mix3(mix3(pale, SNOW, white), PALE, at * 0.6);
      out.idx.push(out.pos.length / 3);
      out.pos.push(...p); out.nor.push(...soft(p)); out.col.push(...c3); out.glow.push(clamp(lit * (1 - white) + at));
    }
  };
  let id = 0;
  // Six sides. `f` turns two numbers of a side into a corner, always counter-clockwise seen from outside.
  const side = (nu: number, nv: number, f: (u: number, v: number) => P) => {
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u0 = (i / nu) * 2 - 1, u1 = ((i + 1) / nu) * 2 - 1, v0 = (j / nv) * 2 - 1, v1 = ((j + 1) / nv) * 2 - 1;
      const a = f(u0, v0), b = f(u1, v0), c = f(u1, v1), d = f(u0, v1), lit = 0.05 + 0.22 * Math.pow(hash(id, 3, 7, seed), 4);
      id++;
      if (hash(id, 1, 2, seed) < 0.5) { tri(a, b, c, id, lit); tri(a, c, d, id + 0.5, lit); } else { tri(a, b, d, id, lit); tri(b, c, d, id + 0.5, lit); }
    }
  };
  const [x, y, z] = parts;
  side(x, y, (u, v) => corner(u, v, 1)); side(x, y, (u, v) => corner(-u, v, -1));
  side(z, y, (u, v) => corner(1, v, -u)); side(z, y, (u, v) => corner(-1, v, u));
  side(x, z, (u, v) => corner(u, 1, -v)); side(x, z, (u, v) => corner(u, -1, v));
  return out;
}

export function iceGeometry(...list: Part[]): BufferGeometry {
  const g = new BufferGeometry(), all = (k: "pos" | "nor" | "col" | "glow") => new Float32BufferAttribute(list.flatMap((p) => p[k]), k === "glow" ? 1 : 3);
  g.setAttribute("position", all("pos"));
  g.setAttribute("normal", all("nor"));
  g.setAttribute("color", all("col"));
  g.setAttribute("aGlow", all("glow"));
  let from = 0;
  const index: number[] = [];
  for (const p of list) { for (const i of p.idx) index.push(from + i); from += p.pos.length / 3; }
  g.setIndex(index);
  return g;
}
/** Moves a finished part. */
export const shifted = (p: Part, x: number, y: number, z: number): Part => ({ ...p, pos: p.pos.map((n, i) => n + [x, y, z][i % 3]) });
