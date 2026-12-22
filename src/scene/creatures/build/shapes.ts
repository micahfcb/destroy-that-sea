/** Exact shapes made of curves: fins with a thick front edge, hulls, coins, glossy eyes, teeth. */
import { add, cross, mix, norm, rgb, type Part, type Rgb, type V3 } from "./model.ts";

/** One color, or a rule. A fourth number is self light. */
export type Skin = Rgb | ((u: number, v: number, p: V3) => readonly number[]);

type Loft = {
  /** Steps along u and around v. */
  u: number; v: number;
  at: (u: number, v: number) => V3;
  color: Skin;
  glow?: number;
  /** v runs in a circle, so its last column is the first again. */
  round?: boolean;
  /** Turns the skin inside out. */
  flip?: boolean;
};

/** A skin over a curved grid. Normals come from the curve itself, so few triangles still look smooth. */
export function loft(o: Loft): Part {
  const part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] };
  const e = 1e-3;
  for (let i = 0; i <= o.u; i++) for (let j = 0; j <= o.v; j++) {
    const u = i / o.u, v = j / o.v;
    const p = o.at(u, v);
    // At a pole the ring has no width. A small step inside gives the right direction there.
    const un = Math.min(Math.max(u, e * 3), 1 - e * 3);
    const a = o.at(un + e, v), b = o.at(un - e, v);
    const vn = o.round ? v : Math.min(Math.max(v, e), 1 - e);
    const c = o.at(un, vn + e), d = o.at(un, vn - e);
    let n = norm(cross([a[0] - b[0], a[1] - b[1], a[2] - b[2]], [c[0] - d[0], c[1] - d[1], c[2] - d[2]]));
    if (o.flip) n = [-n[0], -n[1], -n[2]];
    const color = typeof o.color === "function" ? o.color(u, v, p) : o.color;
    part.pos.push(...p); part.nor.push(...n); part.col.push(color[0], color[1], color[2]);
    part.glow.push(color[3] ?? o.glow ?? 0);
  }
  const w = o.v + 1;
  for (let i = 0; i < o.u; i++) for (let j = 0; j < o.v; j++) {
    const a = i * w + j, b = a + w;
    if (o.flip) part.idx.push(a, a + 1, b, b, a + 1, b + 1);
    else part.idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return part;
}

type Fin = {
  /** Front and back edge from the root (s = 0) to the tip (s = 1). They meet near the tip. */
  front: (s: number) => V3;
  back: (s: number) => V3;
  /** Direction across the fin, where its thickness goes. */
  across: V3;
  thick: number;
  color: Skin;
  u?: number; v?: number;
  glow?: number;
};
/** A fin or a flipper: thick and round in front, thin behind, wide where it grows out of the body. */
export function fin(o: Fin): Part {
  let n = norm(o.across);
  // The skin must face outward whatever way the outline runs.
  const a = o.front(0.2), b = o.back(0.2), c = o.front(0.7);
  const way = cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]);
  if (way[0] * n[0] + way[1] * n[1] + way[2] * n[2] > 0) n = [-n[0], -n[1], -n[2]];
  return loft({
    u: o.u ?? 8, v: o.v ?? 12, round: true, color: o.color, glow: o.glow,
    at: (s, v) => {
      // Rings move closer together at the tip, where the outline is round.
      const q = Math.sin((s * Math.PI) / 2);
      const p0 = o.front(q), p1 = o.back(q);
      const angle = v * Math.PI * 2;
      // The outline closes in a round tip, also where front and back edge do not meet.
      const t = 0.5 - 0.5 * Math.cos(angle) * Math.sqrt(1 - Math.pow(q, 9));
      const root = 1 + 1.4 * Math.exp(-q * 14);
      const h = o.thick * root * Math.sin(angle) * (1 - 0.72 * t) * Math.sqrt(Math.max(1 - q * q, 0) * 0.86 + 0.14 * (1 - s));
      return [mix(p0[0], p1[0], t) + n[0] * h, mix(p0[1], p1[1], t) + n[1] * h, mix(p0[2], p1[2], t) + n[2] * h];
    },
  });
}

/** A smooth curve through points, for outlines and paths. */
export function curve(points: readonly V3[]): (t: number) => V3 {
  const last = points.length - 1;
  return (t) => {
    const x = Math.min(Math.max(t, 0), 1) * last;
    const i = Math.min(Math.floor(x), last - 1), f = x - i;
    const p1 = points[i], p2 = points[i + 1];
    const step: V3 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
    const p0 = points[i - 1] ?? add(p1, step, -1);
    const p3 = points[i + 2] ?? add(p2, step, 1);
    const f2 = f * f, f3 = f2 * f;
    const k = (a: number) =>
      (2 * f3 - 3 * f2 + 1) * p1[a] + ((f3 - 2 * f2 + f) * (p2[a] - p0[a])) / 2 + (-2 * f3 + 3 * f2) * p2[a] + ((f3 - f2) * (p3[a] - p1[a])) / 2;
    return [k(0), k(1), k(2)];
  };
}

/** A round tube along a path with its own thickness at every place. */
export function tube(path: (t: number) => V3, radius: (t: number) => number, color: Skin, u = 10, v = 8, glow = 0): Part {
  return loft({
    u, v, round: true, color, glow,
    at: (t, a) => {
      const p = path(t), q = path(Math.min(t + 0.01, 1)), o = path(Math.max(t - 0.01, 0));
      const dir = norm([q[0] - o[0], q[1] - o[1], q[2] - o[2]]);
      const side = norm(cross(Math.abs(dir[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], dir));
      const up = cross(dir, side);
      const r = radius(t), c = Math.cos(-a * Math.PI * 2) * r, s = Math.sin(-a * Math.PI * 2) * r;
      return [p[0] + side[0] * c + up[0] * s, p[1] + side[1] * c + up[1] * s, p[2] + side[2] * c + up[2] * s];
    },
  });
}

/** Turns an outline of [radius, height] around the given axis, from the outer foot to the top. Doubled points give a hard edge. */
export function lathe(at: V3, axis: V3, outline: readonly (readonly [number, number])[], color: (i: number, turn: number) => readonly number[], sides = 20): Part {
  const w = norm(axis);
  const u = norm(cross(Math.abs(w[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], w));
  const v = cross(w, u);
  const part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] };
  const last = outline.length - 1;
  const same = (a: number, b: number) => outline[a][0] === outline[b][0] && outline[a][1] === outline[b][1];
  for (let i = 0; i <= last; i++) {
    const [r, h] = outline[i];
    const before = i > 0 && !same(i, i - 1) ? i - 1 : i, after = i < last && !same(i, i + 1) ? i + 1 : i;
    const dr = outline[after][0] - outline[before][0], dh = outline[after][1] - outline[before][1];
    const l = Math.hypot(dr, dh) || 1;
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const k = color(i, j / sides);
      for (let x = 0; x < 3; x++) {
        const out = u[x] * c + v[x] * s;
        part.pos.push(at[x] + out * r + w[x] * h);
        part.nor.push((out * dh - w[x] * dr) / l);
        part.col.push(k[x]);
      }
      part.glow.push(k[3] ?? 0);
    }
  }
  const n = sides + 1;
  for (let i = 0; i < last; i++) {
    if (same(i, i + 1)) continue;
    for (let j = 0; j < sides; j++) {
      const a = i * n + j, b = a + n;
      part.idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  return part;
}

export type EyeOptions = {
  at: V3; r: number;
  /** Where it looks. */
  look: V3;
  white?: number; iris: number; pupil?: number;
  /** Shares of the half circle that the pupil and the iris cover. */
  pupilSize?: number; irisSize?: number;
  /** Self light of the iris and the white. */
  glow?: number;
  detail?: number;
  /** A slit instead of a round pupil: its width as a share. */
  slit?: number;
};
/** One glossy eye with crisp rings and two light spots. */
export function eye(o: EyeOptions): Part {
  const w = norm(o.look), u = norm(cross([0, 1, 0], w)), v = cross(w, u);
  const white = rgb(o.white ?? 0xffffff), iris = rgb(o.iris), pupil = rgb(o.pupil ?? 0x0a0c1c);
  const deep: Rgb = [iris[0] * 0.35, iris[1] * 0.35, iris[2] * 0.35];
  const tp = (o.pupilSize ?? 0.2) * Math.PI, ti = (o.irisSize ?? 0.34) * Math.PI;
  const glow = o.glow ?? 0;
  const rings: [number, Rgb, number][] = [
    [0, pupil, 0], [tp, pupil, 0], [tp, deep, glow * 0.6], [mix(tp, ti, 0.35), iris, glow], [ti * 0.94, iris, glow], [ti, deep, glow * 0.3],
    [ti * 1.03, white, glow * 0.7], [mix(ti, Math.PI, 0.35), white, glow * 0.7], [Math.PI * 0.8, white, 0],
  ];
  const sides = o.detail ?? 16;
  const part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] };
  for (const [t, c, g] of rings) for (let j = 0; j <= sides; j++) {
    const a = (j / sides) * Math.PI * 2;
    const x = Math.sin(t) * Math.cos(a) * (o.slit !== undefined && t <= tp ? o.slit : 1), y = Math.sin(t) * Math.sin(a);
    const z = Math.sqrt(Math.max(1 - x * x - y * y, 0)) * (t > Math.PI / 2 ? -1 : 1);
    for (let k = 0; k < 3; k++) {
      const n = u[k] * x + v[k] * y + w[k] * z;
      part.nor.push(n); part.pos.push(o.at[k] + n * o.r); part.col.push(c[k]);
    }
    part.glow.push(g);
  }
  const n = sides + 1;
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < sides; j++) {
    const a = i * n + j, b = a + n;
    part.idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  spot(part, o, u, v, w, 0.36, 0.42, 0.15);
  spot(part, o, u, v, w, -0.3, -0.28, 0.075);
  return part;
}
/** A light spot a little above the eye. It is painted, so the eye shines in every light. */
function spot(part: Part, o: EyeOptions, u: V3, v: V3, w: V3, x: number, y: number, size: number): void {
  const k = Math.min((o.irisSize ?? 0.34) * 2.2, 1);
  const from = part.pos.length / 3;
  const put = (a: number, b: number) => {
    const c = Math.sqrt(Math.max(1 - a * a - b * b, 0));
    for (let i = 0; i < 3; i++) {
      const n = u[i] * a + v[i] * b + w[i] * c;
      part.nor.push(n); part.pos.push(o.at[i] + n * o.r * 1.015); part.col.push(1);
    }
    part.glow.push(0.85);
  };
  put(x * k, y * k);
  for (let j = 0; j < 8; j++) put(x * k + Math.cos((j / 8) * Math.PI * 2) * size, y * k + Math.sin((j / 8) * Math.PI * 2) * size);
  for (let j = 0; j < 8; j++) part.idx.push(from, from + 1 + j, from + 1 + ((j + 1) % 8));
}

/** The upper eyelid: a thick shell over the eye. The shader closes it by turning it around the eye. */
export function lid(at: V3, r: number, look: V3, color: number, cover = 0.4, edge = color): Part {
  const w = norm(look), u = norm(cross([0, 1, 0], w)), v = cross(w, u);
  const c = rgb(color), rim = rgb(edge);
  return loft({
    u: 6, v: 11, round: true, color: (s) => (s > 0.62 ? rim : c), flip: true,
    at: (s, a) => {
      const out = s < 0.72;
      const t = (out ? s / 0.72 : 1) * cover * Math.PI;
      const R = r * (out ? 1.14 : mix(1.14, 0.98, (s - 0.72) / 0.28));
      const x = Math.sin(t) * Math.cos(a * Math.PI * 2), z = Math.sin(t) * Math.sin(a * Math.PI * 2), y = Math.cos(t);
      return [at[0] + (u[0] * x + v[0] * y + w[0] * z) * R, at[1] + (u[1] * x + v[1] * y + w[1] * z) * R, at[2] + (u[2] * x + v[2] * y + w[2] * z) * R];
    },
  });
}

/** A tooth, a spike or a thorn: a cone with a round tip. */
export function spike(at: V3, dir: V3, length: number, radius: number, color: Rgb, sides = 6, tip: Rgb = color, glow = 0): Part {
  return lathe(at, dir, [[radius, 0], [radius * 0.72, length * 0.4], [radius * 0.2, length * 0.92], [0, length]], (i) => [...(i > 1 ? tip : color), glow], sides);
}

/** A flat round lamp, window or button. */
export function disc(at: V3, dir: V3, r: number, h: number, color: Rgb, glow = 0, sides = 14): Part {
  return lathe(at, dir, [[r, 0], [r, h * 0.6], [r * 0.86, h], [r * 0.86, h], [0, h]], () => [...color, glow], sides);
}

/** A flat dot on a skin: a freckle, a light, a button. Six triangles. */
export function dot(at: V3, out: V3, r: number, color: Rgb, glow = 0, sides = 6): Part {
  return lathe(at, out, [[r, 0], [0, r * 0.18]], () => [...color, glow], sides);
}

/** A box with round edges, cheap enough for cabins, planks and beams. */
export function brick(at: V3, half: V3, round: number, color: Skin, glow = 0, turn?: V3): Part {
  const part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] };
  const [cx, cy, cz] = (turn ?? [0, 0, 0]).map(Math.cos), [sx, sy, sz] = (turn ?? [0, 0, 0]).map(Math.sin);
  const rot = (p: V3): V3 => {
    const y = p[1] * cx - p[2] * sx, z = p[1] * sx + p[2] * cx, x = p[0] * cy + z * sy;
    return [x * cz - y * sz, x * sz + y * cz, -p[0] * sy + z * cy];
  };
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
    const b = (a + 1) % 3, c = (a + 2) % 3, from = part.pos.length / 3;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const p = [0, 0, 0], q = [0, 0, 0];
      p[a] = s * half[a];
      p[b] = [-half[b], round - half[b], half[b] - round, half[b]][i];
      p[c] = [-half[c], round - half[c], half[c] - round, half[c]][j];
      for (let k = 0; k < 3; k++) q[k] = Math.min(Math.max(p[k], round - half[k]), half[k] - round);
      const n = norm([p[0] - q[0], p[1] - q[1], p[2] - q[2]]);
      const spot: V3 = [q[0] + n[0] * round, q[1] + n[1] * round, q[2] + n[2] * round];
      const k = typeof color === "function" ? color(i / 3, j / 3, spot) : color;
      part.pos.push(...add(at, rot(spot))); part.nor.push(...rot(n)); part.col.push(k[0], k[1], k[2]); part.glow.push(k[3] ?? glow);
    }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const p = from + i * 4 + j;
      if (s > 0) part.idx.push(p, p + 4, p + 1, p + 4, p + 5, p + 1);
      else part.idx.push(p, p + 1, p + 4, p + 4, p + 1, p + 5);
    }
  }
  return part;
}

/** A closed ring, like a life ring or a chain link. `long` stretches it along `up`. */
export function ring(at: V3, axis: V3, r: number, thick: number, color: Skin, u = 16, v = 8, long = 1, glow = 0): Part {
  const w = norm(axis), a = norm(cross(Math.abs(w[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], w)), b = cross(w, a);
  return loft({
    u, v, round: true, color, glow,
    at: (s, t) => {
      const c = Math.cos(s * Math.PI * 2), d = Math.sin(s * Math.PI * 2), e = Math.cos(-t * Math.PI * 2) * thick, f = Math.sin(-t * Math.PI * 2) * thick;
      const stretch = d > 0 ? long - 1 : 1 - long;
      const p = (k: number) => at[k] + a[k] * c * (r + e) + b[k] * (d * (r + e) + stretch * r) + w[k] * f;
      return [p(0), p(1), p(2)];
    },
  });
}

/** A raised star with flat facets, for coins and chests. */
export function star(at: V3, out: V3, r: number, h: number, color: Rgb, glow = 0): Part {
  const w = norm(out), a = norm(cross(Math.abs(w[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0], w)), b = cross(w, a);
  const part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] };
  const spot = (i: number): V3 => {
    const t = (i / 10) * Math.PI * 2 + Math.PI / 2, k = i % 2 ? r * 0.5 : r;
    return [at[0] + (a[0] * Math.cos(t) + b[0] * Math.sin(t)) * k, at[1] + (a[1] * Math.cos(t) + b[1] * Math.sin(t)) * k, at[2] + (a[2] * Math.cos(t) + b[2] * Math.sin(t)) * k];
  };
  const top = add(at, w, h);
  for (let i = 0; i < 10; i++) {
    const p = spot(i), q = spot(i + 1);
    const n = norm(cross([q[0] - p[0], q[1] - p[1], q[2] - p[2]], [top[0] - p[0], top[1] - p[1], top[2] - p[2]]));
    const from = part.pos.length / 3;
    for (const x of [p, q, top]) { part.pos.push(...x); part.nor.push(...n); part.col.push(...color); part.glow.push(glow); }
    part.idx.push(from, from + 1, from + 2);
  }
  return part;
}
