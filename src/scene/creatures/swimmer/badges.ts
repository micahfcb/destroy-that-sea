/** Signs on the back of a shirt. Each is below 0 inside its shape, in a square from -1 to 1. */
import { lined } from "../build/clay.ts";
import type { Part, Rgb, V3 } from "../build/model.ts";
import { loft } from "../build/shapes.ts";
import type { Badge } from "./outfits.ts";

type Shape = (x: number, y: number) => number;
const spokes = (x: number, y: number, n: number, deep: number, r: number) => {
  const a = Math.atan2(x, y), t = Math.abs((((a / (Math.PI * 2)) * n + 100.5) % 1) - 0.5) * 2;
  return Math.hypot(x, y) - r * (1 - deep * (1 - t));
};
const slab = (x: number, y: number, x0: number, y0: number, x1: number, y1: number, w: number) => {
  const dx = x1 - x0, dy = y1 - y0, t = Math.min(Math.max(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy), 0), 1);
  return Math.hypot(x - x0 - dx * t, y - y0 - dy * t) - w;
};

export const BADGES: Record<Badge, Shape> = {
  star: (x, y) => spokes(x, y, 5, 0.52, 1.05),
  sun: (x, y) => { const r = Math.hypot(x, y); return Math.min(r - 0.52, Math.max(spokes(x, y, 8, 0.45, 1.1), 0.68 - r)); },
  heart: (x, y) => { const q = Math.abs(x) * 1.05, h = y * 1.05 + 0.15 - 0.62 * Math.sqrt(Math.max(q, 0.001)); return Math.hypot(q, h) - 0.82; },
  bolt: (x, y) => Math.min(slab(x, y, 0.35, 0.95, -0.28, 0.05, 0.21), slab(x, y, -0.25, 0.06, 0.28, -0.02, 0.17), slab(x, y, 0.28, 0.0, -0.32, -0.98, 0.17)),
  drop: (x, y) => (y > 0 ? Math.abs(x) - 0.62 * Math.pow(Math.max(1 - y / 1.0, 0), 0.8) : Math.hypot(x, y) - 0.62),
  // A breaking wave: a big curl over a small one.
  wave: (x, y) => Math.min(
    Math.max(Math.hypot(x + 0.05, y - 0.05) - 0.78, 0.46 - Math.hypot(x - 0.2, y + 0.02), -y - 0.5),
    Math.max(Math.abs(y + 0.62 - 0.12 * Math.sin(x * 5)) - 0.17, Math.abs(x) - 1),
  ),
};

/** Cuts a sign out of a small net that lies on the cloth. `on` gives the place for a point of the square. */
export function patch(on: (x: number, y: number) => V3, shape: Shape, color: Rgb): Part {
  const net = loft({ u: 15, v: 15, color, flip: true, at: (u, v) => on(u * 2.3 - 1.15, v * 2.3 - 1.15) });
  // The cut happens on the flat square, then the sign is laid on the cloth.
  const flat: Part = { ...net, pos: net.pos.map((_p, i) => { const k = Math.floor(i / 3), u = Math.floor(k / 16) / 15, v = (k % 16) / 15; return i % 3 === 0 ? u * 2.3 - 1.15 : i % 3 === 1 ? v * 2.3 - 1.15 : 0; }) };
  const cut = lined(flat, [(x, y) => shape(x, y)], (x, y, _z, _nx, _ny, _nz, c) => { c[0] = shape(x, y) < 0 ? 1 : 0; });
  const idx: number[] = [];
  for (let i = 0; i < cut.idx.length; i += 3) if (cut.col[cut.idx[i] * 3] + cut.col[cut.idx[i + 1] * 3] + cut.col[cut.idx[i + 2] * 3] > 1.5) idx.push(cut.idx[i], cut.idx[i + 1], cut.idx[i + 2]);
  const pos: number[] = [], col: number[] = [];
  for (let i = 0; i < cut.pos.length; i += 3) { pos.push(...on(cut.pos[i], cut.pos[i + 1])); col.push(...color); }
  return { pos, nor: cut.nor, col, glow: cut.glow.map(() => 0.25), idx };
}
