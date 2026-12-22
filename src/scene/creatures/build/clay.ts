/**
 * Clay: shapes that melt into each other. A creature is written as a few balls, limbs and boxes with a soft
 * blend between them. The result is one smooth skin with exact normals, not shapes pushed together.
 */
import { clamp, norm, rgb, smooth, type Part, type Rgb, type V3 } from "./model.ts";

type Dist = (x: number, y: number, z: number) => number;
type Lump = {
  dist: Dist;
  lo: V3; hi: V3;
  cut: boolean;
  k: number;
  color: Rgb | null;
  edge: number;
  glow: number;
  bone: number;
};
export type LumpOptions = {
  /** Width of the soft joint to the shapes before it. */
  k?: number;
  /** Without a color the lump takes the color that is already there. */
  color?: number;
  /** Softness of the color border, 0.02 crisp to 0.5 wide. */
  edge?: number;
  glow?: number;
  bone?: number;
  /** Takes away instead of adding. */
  cut?: boolean;
  /** Turn in radians around x, then y, then z. */
  turn?: V3;
  /** Also on the other side. `bone2` is the bone there. */
  both?: boolean;
  bone2?: number;
};
/** Changes the color `c` (linear r, g, b, glow) at a place on the skin. */
export type Paint = (x: number, y: number, z: number, nx: number, ny: number, nz: number, c: number[]) => void;
/** A border of paint: the color changes where this is 0. */
export type Line = (x: number, y: number, z: number) => number;
export type SkinOptions = {
  /** Distance between vertices, or one per axis. */
  cell: number | V3;
  paint?: Paint;
  /** The skin is cut along these borders, so paint has a crisp edge even with large triangles. */
  lines?: readonly Line[];
  /** How far a bone reaches into its neighbor. Needed only when lumps have bones. */
  soft?: number;
};

export class Clay {
  private lumps: Lump[] = [];

  private put(dist: Dist, lo: V3, hi: V3, o: LumpOptions): this {
    const lump: Lump = {
      dist, lo, hi, cut: o.cut ?? false, k: Math.max(o.k ?? 0.1, 1e-4), color: o.color === undefined ? null : rgb(o.color),
      edge: o.edge ?? 0.18, glow: o.glow ?? 0, bone: o.bone ?? 0,
    };
    this.lumps.push(lump);
    if (o.both) {
      this.lumps.push({
        ...lump, bone: o.bone2 ?? lump.bone, dist: (x, y, z) => dist(-x, y, z), lo: [-hi[0], lo[1], lo[2]], hi: [-lo[0], hi[1], hi[2]],
      });
    }
    return this;
  }

  ball(at: V3, size: number | V3, o: LumpOptions = {}): this {
    const [rx, ry, rz] = typeof size === "number" ? [size, size, size] : size;
    const local = turned(at, o.turn);
    const p = [0, 0, 0];
    const far = Math.max(rx, ry, rz);
    return this.put((x, y, z) => {
      local(x, y, z, p);
      const a = Math.hypot(p[0] / rx, p[1] / ry, p[2] / rz);
      const b = Math.hypot(p[0] / (rx * rx), p[1] / (ry * ry), p[2] / (rz * rz));
      return b < 1e-6 ? -Math.min(rx, ry, rz) : (a * (a - 1)) / b;
    }, o.turn ? [at[0] - far, at[1] - far, at[2] - far] : [at[0] - rx, at[1] - ry, at[2] - rz],
    o.turn ? [at[0] + far, at[1] + far, at[2] + far] : [at[0] + rx, at[1] + ry, at[2] + rz], o);
  }

  /** A round limb from a to b, with its own thickness at each end. */
  limb(a: V3, b: V3, ra: number, rb = ra, o: LumpOptions = {}): this {
    const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2];
    const l2 = bx * bx + by * by + bz * bz || 1e-9;
    const r = Math.max(ra, rb);
    return this.put((x, y, z) => {
      const px = x - a[0], py = y - a[1], pz = z - a[2];
      const t = clamp((px * bx + py * by + pz * bz) / l2);
      return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t);
    }, [Math.min(a[0], b[0]) - r, Math.min(a[1], b[1]) - r, Math.min(a[2], b[2]) - r],
    [Math.max(a[0], b[0]) + r, Math.max(a[1], b[1]) + r, Math.max(a[2], b[2]) + r], o);
  }

  /** A limb through many points. Each point is x, y, z, thickness. */
  chain(points: readonly (readonly [number, number, number, number])[], o: LumpOptions = {}): this {
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      this.limb([a[0], a[1], a[2]], [b[0], b[1], b[2]], a[3], b[3], o);
    }
    return this;
  }

  /**
   * The trunk of a fish, a shark or a whale: one smooth spindle along z. Each point is z, middle height, half width,
   * half height, from the nose to the tail. A width of 0 closes the end with a round tip.
   */
  trunk(points: readonly (readonly [number, number, number, number])[], o: LumpOptions = {}): this {
    const p = [...points].sort((a, b) => a[0] - b[0]);
    const last = p.length - 1;
    // The curve runs through the squares of the widths, because that makes a closed end round like a ball.
    const value = (i: number, a: number) => (a > 1 ? p[i][a] * p[i][a] : p[i][a]);
    const slope = (i: number, a: number) => {
      const b = Math.max(i - 1, 0), c = Math.min(i + 1, last);
      return (value(c, a) - value(b, a)) / (p[c][0] - p[b][0]);
    };
    const at = (i: number, t: number, a: number) => {
      const w = p[i + 1][0] - p[i][0], t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * value(i, a) + (t3 - 2 * t2 + t) * w * slope(i, a) + (3 * t2 - 2 * t3) * value(i + 1, a) + (t3 - t2) * w * slope(i + 1, a);
    };
    let wide = 0, low = 1e9, high = -1e9;
    for (const q of p) { wide = Math.max(wide, q[2]); low = Math.min(low, q[1] - q[3]); high = Math.max(high, q[1] + q[3]); }
    return this.put((x, y, z) => {
      const zz = clamp(z, p[0][0], p[last][0]);
      let i = 0;
      while (i < last - 1 && p[i + 1][0] < zz) i++;
      const t = (zz - p[i][0]) / (p[i + 1][0] - p[i][0]);
      const rx = Math.sqrt(Math.max(at(i, t, 2), 1e-6)), ry = Math.sqrt(Math.max(at(i, t, 3), 1e-6));
      const dy = y - at(i, t, 1);
      const a = Math.hypot(x / rx, dy / ry), b = Math.hypot(x / (rx * rx), dy / (ry * ry));
      const flat = b < 1e-6 ? -Math.min(rx, ry) : (a * (a - 1)) / b;
      const past = Math.abs(z - zz);
      return past > 0 ? Math.hypot(Math.max(flat, 0), past) : Math.max(flat, -Math.min(z - p[0][0], p[last][0] - z)) * 0.8;
    }, [-wide, low, p[0][0]], [wide, high, p[last][0]], o);
  }

  box(at: V3, half: V3, round: number, o: LumpOptions = {}): this {
    const local = turned(at, o.turn);
    const p = [0, 0, 0];
    const far = o.turn ? Math.hypot(half[0], half[1], half[2]) : 0;
    const e: V3 = o.turn ? [far, far, far] : half;
    return this.put((x, y, z) => {
      local(x, y, z, p);
      const qx = Math.abs(p[0]) - half[0] + round, qy = Math.abs(p[1]) - half[1] + round, qz = Math.abs(p[2]) - half[2] + round;
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - round;
    }, [at[0] - e[0], at[1] - e[1], at[2] - e[2]], [at[0] + e[0], at[1] + e[1], at[2] + e[2]], o);
  }

  /** A ring around the z axis before `turn`. `flat` squeezes it along x and y. */
  ring(at: V3, radius: number, thick: number, o: LumpOptions & { flat?: readonly [number, number] } = {}): this {
    const local = turned(at, o.turn);
    const p = [0, 0, 0];
    const fx = o.flat?.[0] ?? 1, fy = o.flat?.[1] ?? 1;
    const low = Math.min(fx, fy, 1);
    const far = radius * Math.max(fx, fy) + thick;
    return this.put((x, y, z) => {
      local(x, y, z, p);
      const q = (Math.hypot(p[0] / fx, p[1] / fy) - radius) * low;
      return Math.hypot(q, p[2]) - thick;
    }, [at[0] - far, at[1] - far, at[2] - far], [at[0] + far, at[1] + far, at[2] + far], o);
  }

  /** Where a line from outside toward `goal` meets the skin, to place eyes, dots and shells exactly on it. */
  touch(from: V3, goal: V3): { at: V3; out: V3 } {
    const way = norm([goal[0] - from[0], goal[1] - from[1], goal[2] - from[2]]);
    const p = [from[0], from[1], from[2]];
    for (let i = 0; i < 60; i++) {
      const d = this.at(p[0], p[1], p[2]) * 0.7;
      if (d < 1e-4) break;
      for (let a = 0; a < 3; a++) p[a] += way[a] * d;
    }
    const e = 0.01, [x, y, z] = p;
    return {
      at: [x, y, z],
      out: norm([this.at(x + e, y, z) - this.at(x - e, y, z), this.at(x, y + e, z) - this.at(x, y - e, z), this.at(x, y, z + e) - this.at(x, y, z - e)]),
    };
  }

  private at(x: number, y: number, z: number): number {
    let d = 1e3;
    for (const s of this.lumps) {
      const di = s.dist(x, y, z);
      if (s.cut) {
        const h = clamp(0.5 - (0.5 * (d + di)) / s.k);
        d = d + (-di - d) * h + s.k * h * (1 - h);
      } else {
        const h = clamp(0.5 + (0.5 * (d - di)) / s.k);
        d = d + (di - d) * h - s.k * h * (1 - h);
      }
    }
    return d;
  }

  private look(x: number, y: number, z: number, c: number[]): void {
    let d = 1e3;
    for (const s of this.lumps) {
      const di = s.dist(x, y, z);
      let h: number;
      if (s.cut) {
        h = clamp(0.5 - (0.5 * (d + di)) / s.k);
        d = d + (-di - d) * h + s.k * h * (1 - h);
      } else {
        h = clamp(0.5 + (0.5 * (d - di)) / s.k);
        d = d + (di - d) * h - s.k * h * (1 - h);
      }
      if (!s.color) continue;
      const m = smooth(0.5 - s.edge, 0.5 + s.edge, h);
      c[0] += (s.color[0] - c[0]) * m; c[1] += (s.color[1] - c[1]) * m; c[2] += (s.color[2] - c[2]) * m;
      c[3] += (s.glow - c[3]) * m;
    }
  }

  private carry(x: number, y: number, z: number, soft: number, out: number[]): void {
    const near = new Map<number, number>();
    let low = 1e3;
    for (const s of this.lumps) {
      if (s.cut) continue;
      const d = s.dist(x, y, z);
      low = Math.min(low, d);
      near.set(s.bone, Math.min(near.get(s.bone) ?? 1e3, d));
    }
    const best = [...near].map(([bone, d]) => [bone, Math.exp((low - d) / soft)] as const).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const sum = best.reduce((t, b) => t + b[1], 0);
    for (let i = 0; i < 4; i++) out.push(best[i]?.[0] ?? 0);
    for (let i = 0; i < 4; i++) out.push((best[i]?.[1] ?? 0) / sum);
  }

  /** Pulls the skin over the clay (surface nets, then every vertex slides onto the exact surface). */
  skin(o: SkinOptions): Part {
    const cell: V3 = typeof o.cell === "number" ? [o.cell, o.cell, o.cell] : o.cell;
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const s of this.lumps) {
      if (s.cut) continue;
      for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], s.lo[a]); hi[a] = Math.max(hi[a], s.hi[a]); }
    }
    // The grid is symmetric around x = 0, so that both halves of a face are the same.
    const n = [0, 0, 0], from = [0, 0, 0];
    for (let a = 0; a < 3; a++) {
      from[a] = Math.floor(lo[a] / cell[a] - 1.5) * cell[a];
      n[a] = Math.ceil((hi[a] - from[a]) / cell[a] + 2.5);
    }
    const sx = n[0] + 1, sy = n[1] + 1, sz = n[2] + 1;
    const field = this.sample(cell, from, sx, sy, sz);

    const pos: number[] = [], idx: number[] = [];
    const slot = new Int32Array(sx * sy * sz).fill(-1);
    const step = [1, sx, sx * sy];
    const corner = [0, 0, 0];
    for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
      const at = i + j * sx + k * sx * sy;
      const inside = field[at] < 0;
      let mixed = false;
      for (let c = 1; c < 8 && !mixed; c++) mixed = field[at + (c & 1) + ((c >> 1) & 1) * sx + (c >> 2) * sx * sy] < 0 !== inside;
      if (!mixed) continue;
      let hits = 0, px = 0, py = 0, pz = 0;
      for (let c = 0; c < 8; c++) for (let a = 0; a < 3; a++) {
        if (c & (1 << a)) continue;
        const p0 = at + (c & 1) + ((c >> 1) & 1) * sx + (c >> 2) * sx * sy;
        const d0 = field[p0], d1 = field[p0 + step[a]];
        if (d0 < 0 === d1 < 0) continue;
        corner[0] = c & 1; corner[1] = (c >> 1) & 1; corner[2] = c >> 2;
        corner[a] += d0 / (d0 - d1);
        px += corner[0]; py += corner[1]; pz += corner[2];
        hits++;
      }
      slot[at] = pos.length / 3;
      pos.push(from[0] + (i + px / hits) * cell[0], from[1] + (j + py / hits) * cell[1], from[2] + (k + pz / hits) * cell[2]);
    }
    for (let k = 1; k < n[2]; k++) for (let j = 1; j < n[1]; j++) for (let i = 1; i < n[0]; i++) {
      const at = i + j * sx + k * sx * sy;
      const inside = field[at] < 0;
      for (let a = 0; a < 3; a++) {
        if (inside === field[at + step[a]] < 0) continue;
        const u = step[(a + 1) % 3], v = step[(a + 2) % 3];
        const q0 = slot[at - u - v], q1 = slot[at - v], q2 = slot[at], q3 = slot[at - u];
        if (q0 < 0 || q1 < 0 || q2 < 0 || q3 < 0) continue;
        if (inside) idx.push(q0, q1, q2, q0, q2, q3);
        else idx.push(q0, q2, q1, q0, q3, q2);
      }
    }
    return this.finish(pos, idx, Math.min(cell[0], cell[1], cell[2]), o);
  }

  /** Distances on the grid. Blocks far from the skin get one value, which makes this many times faster. */
  private sample(cell: V3, from: number[], sx: number, sy: number, sz: number): Float32Array {
    const field = new Float32Array(sx * sy * sz);
    const B = 4;
    const reach = 0.5 * B * Math.hypot(cell[0], cell[1], cell[2]) * 1.6;
    for (let k = 0; k < sz; k += B) for (let j = 0; j < sy; j += B) for (let i = 0; i < sx; i += B) {
      const d = this.at(from[0] + (i + B / 2) * cell[0], from[1] + (j + B / 2) * cell[1], from[2] + (k + B / 2) * cell[2]);
      const far = Math.abs(d) > reach;
      for (let c = k; c < Math.min(k + B, sz); c++) for (let b = j; b < Math.min(j + B, sy); b++) for (let a = i; a < Math.min(i + B, sx); a++) {
        field[a + b * sx + c * sx * sy] = far ? d : this.at(from[0] + a * cell[0], from[1] + b * cell[1], from[2] + c * cell[2]);
      }
    }
    return field;
  }

  private finish(pos: number[], idx: number[], cell: number, o: SkinOptions): Part {
    const nor: number[] = [], col: number[] = [], glow: number[] = [], bone: number[] = [];
    const g = [0, 0, 0];
    const slope = (x: number, y: number, z: number, e: number) => {
      g[0] = this.at(x + e, y, z) - this.at(x - e, y, z);
      g[1] = this.at(x, y + e, z) - this.at(x, y - e, z);
      g[2] = this.at(x, y, z + e) - this.at(x, y, z - e);
      const l = Math.hypot(g[0], g[1], g[2]) || 1;
      g[0] /= l; g[1] /= l; g[2] /= l;
      return l / (2 * e);
    };
    const settle = (i: number) => {
      const steep = slope(pos[i], pos[i + 1], pos[i + 2], cell * 0.2);
      const d = clamp(this.at(pos[i], pos[i + 1], pos[i + 2]) / Math.max(steep, 0.3), -cell * 0.6, cell * 0.6);
      pos[i] -= g[0] * d; pos[i + 1] -= g[1] * d; pos[i + 2] -= g[2] * d;
    };
    for (let i = 0; i < pos.length; i += 3) { settle(i); settle(i); }
    const mesh = { pos, idx, side: new Array<number>(pos.length).fill(0) };
    for (const line of o.lines ?? []) cutAlong(mesh, line, cell, settle);
    const c = [1, 1, 1, 0];
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i], y = pos[i + 1], z = pos[i + 2];
      slope(x, y, z, cell * 0.25);
      nor.push(g[0], g[1], g[2]);
      c[0] = c[1] = c[2] = 1; c[3] = 0;
      // On a border the color is taken a little to the side that this copy of the vertex belongs to.
      const px = x + mesh.side[i], py = y + mesh.side[i + 1], pz = z + mesh.side[i + 2];
      this.look(px, py, pz, c);
      o.paint?.(px, py, pz, g[0], g[1], g[2], c);
      col.push(c[0], c[1], c[2]);
      glow.push(c[3]);
      if (o.soft) this.carry(x, y, z, o.soft, bone);
    }
    return { pos, nor, col, glow, idx: mesh.idx, bone: o.soft ? bone : undefined };
  }
}

/** Cuts a finished shape along paint borders and paints it. For shapes that were made from curves and not from clay. */
export function lined(part: Part, lines: readonly Line[], paint: Paint, cell = 0.1): Part {
  const net: Net = { pos: part.pos.slice(), nor: part.nor.slice(), idx: part.idx.slice(), side: new Array<number>(part.pos.length).fill(0) };
  for (const line of lines) cutAlong(net, line, cell, () => {});
  const col: number[] = [], glow: number[] = [], c = [1, 1, 1, 0], { pos, side } = net, nor = net.nor!;
  for (let i = 0; i < pos.length; i += 3) {
    c[0] = c[1] = c[2] = 1; c[3] = 0;
    paint(pos[i] + side[i], pos[i + 1] + side[i + 1], pos[i + 2] + side[i + 2], nor[i], nor[i + 1], nor[i + 2], c);
    col.push(c[0], c[1], c[2]);
    glow.push(c[3]);
  }
  return { pos, nor, col, glow, idx: net.idx };
}

type Net = { pos: number[]; idx: number[]; side: number[]; nor?: number[] };
/** Splits every triangle that a border crosses. Vertices on the border exist twice, once for each color. */
function cutAlong(net: Net, line: Line, cell: number, settle: (i: number) => void): void {
  const { pos, side, nor } = net;
  const e = cell * 0.05;
  const value: number[] = [], run: number[] = [];
  const measure = (i: number) => {
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    const gx = line(x + e, y, z) - line(x - e, y, z), gy = line(x, y + e, z) - line(x, y - e, z), gz = line(x, y, z + e) - line(x, y, z - e);
    const l = Math.hypot(gx, gy, gz) || 1;
    run[i * 3] = gx / l; run[i * 3 + 1] = gy / l; run[i * 3 + 2] = gz / l;
    value[i] = line(x, y, z);
    return l / (2 * e);
  };
  const pull = (i: number) => {
    const steep = measure(i);
    const d = value[i] / Math.max(steep, 1e-3);
    if (Math.abs(d) > cell * 0.7) return;
    for (let a = 0; a < 3; a++) pos[i * 3 + a] -= run[i * 3 + a] * d;
    settle(i * 3);
  };
  const n = pos.length / 3;
  for (let i = 0; i < n; i++) {
    const steep = measure(i);
    // A vertex close to the border moves onto it. That avoids needle triangles.
    if (Math.abs(value[i]) < steep * cell * (nor ? 1e-3 : 0.28)) { pull(i); pull(i); measure(i); value[i] = 0; }
  }
  const between = new Map<string, number>();
  const cross = (a: number, b: number) => {
    const key = a < b ? `${a},${b}` : `${b},${a}`;
    let i = between.get(key);
    if (i === undefined) {
      i = pos.length / 3;
      const t = value[a] / (value[a] - value[b]);
      for (let k = 0; k < 3; k++) { pos.push(pos[a * 3 + k] + (pos[b * 3 + k] - pos[a * 3 + k]) * t); side.push((side[a * 3 + k] + side[b * 3 + k]) / 2); nor?.push(nor[a * 3 + k] + (nor[b * 3 + k] - nor[a * 3 + k]) * t); }
      if (!nor) { settle(i * 3); pull(i); }
      measure(i);
      value[i] = 0;
      between.set(key, i);
    }
    return i;
  };
  const copies = new Map<string, number>();
  const on = (i: number, s: number) => {
    if (value[i] !== 0) return i;
    const key = `${i},${s}`;
    let j = copies.get(key);
    if (j === undefined) {
      j = pos.length / 3;
      for (let k = 0; k < 3; k++) { pos.push(pos[i * 3 + k]); side.push(side[i * 3 + k] + run[i * 3 + k] * s * cell * 0.04); nor?.push(nor[i * 3 + k]); }
      copies.set(key, j);
    }
    return j;
  };
  const out: number[] = [];
  const put = (a: number, b: number, c: number) => {
    const s = Math.sign(value[a] || value[b] || value[c]) || 1;
    out.push(on(a, s), on(b, s), on(c, s));
  };
  for (let t = 0; t < net.idx.length; t += 3) {
    let a = net.idx[t], b = net.idx[t + 1], c = net.idx[t + 2];
    const plus = +(value[a] > 0) + +(value[b] > 0) + +(value[c] > 0), minus = +(value[a] < 0) + +(value[b] < 0) + +(value[c] < 0);
    if (!plus || !minus) { put(a, b, c); continue; }
    if (plus + minus === 2) {
      while (value[a] !== 0) [a, b, c] = [b, c, a];
      const m = cross(b, c);
      put(a, b, m); put(a, m, c);
      continue;
    }
    // Turn until `a` is alone on its side.
    while (Math.sign(value[b]) !== Math.sign(value[c])) [a, b, c] = [b, c, a];
    const p = cross(a, b), q = cross(a, c);
    put(a, p, q); put(p, b, c); put(p, c, q);
  }
  net.idx = out;
}

/** Writes the place in the space of a turned lump to `out`. */
function turned(at: V3, turn?: V3): (x: number, y: number, z: number, out: number[]) => void {
  if (!turn) return (x, y, z, out) => { out[0] = x - at[0]; out[1] = y - at[1]; out[2] = z - at[2]; };
  const [cx, cy, cz] = turn.map(Math.cos), [sx, sy, sz] = turn.map(Math.sin);
  // The turned axes of the lump (Rz * Ry * Rx).
  const ax = [cy * cz, cy * sz, -sy];
  const ay = [sx * sy * cz - cx * sz, sx * sy * sz + cx * cz, sx * cy];
  const az = [cx * sy * cz + sx * sz, cx * sy * sz - sx * cz, cx * cy];
  return (x, y, z, out) => {
    const px = x - at[0], py = y - at[1], pz = z - at[2];
    out[0] = px * ax[0] + py * ax[1] + pz * ax[2];
    out[1] = px * ay[0] + py * ay[1] + pz * ay[2];
    out[2] = px * az[0] + py * az[1] + pz * az[2];
  };
}

/** Mixes a color into `c`. */
export function tint(c: number[], color: Rgb, t: number, glow = c[3]): void {
  c[0] += (color[0] - c[0]) * t; c[1] += (color[1] - c[1]) * t; c[2] += (color[2] - c[2]) * t; c[3] += (glow - c[3]) * t;
}
