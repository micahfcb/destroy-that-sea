/** Reef, plants and stones of the beach sea. In the sun they are bright toys, in the deep the same kinds glow. */
import { BufferGeometry, Color, Float32BufferAttribute, LatheGeometry, Vector2, Vector3 } from "three";
import { between, pick, random, type Rand } from "../random.ts";
import { smooth } from "../ease.ts";
import { blade, blend, gray, join, lumps, paint, stone, tube } from "../shapes.ts";
import type { Placed, Prop, Spot } from "./look.ts";

const SUNNY = [0xff7f6b, 0xffb347, 0xf56fa8, 0xb682f0, 0xffd45e, 0xff9478];
const NIGHT = [0x2fe0ff, 0xff5fd2, 0x8f7bff, 0x3dffc0, 0x4aa8ff];
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** Beside the way: more things close to it, fewer far out. */
function beside(out: Placed, r: Rand, spot: Spot, near: number, far: number) {
  const side = r() < 0.5 ? -1 : 1;
  out.x = side * (near + (far - near) * Math.pow(r(), 1.5));
  out.z = spot.z + r() * spot.long;
  out.y = spot.floorAt(out.x, out.z);
}
/** Under the way, low enough to stay out of it. */
function below(out: Placed, r: Rand, spot: Spot) {
  out.x = between(r, -10, 10);
  out.z = spot.z + r() * spot.long;
  out.y = spot.floorAt(out.x, out.z);
}
/** The bottom of the gap stays empty and dark. Its steps carry the first glowing corals. */
const inGap = (out: Placed) => out.y < -25 && Math.abs(out.x) < 14;
const colorFor = (r: Rand, spot: Spot) => pick(r, spot.deep > 0.45 + r() * 0.1 ? NIGHT : SUNNY);

// ---------- shapes ----------

/** Staghorn: arms that split and split again, pale at the tips. */
function branches(detail: number): BufferGeometry {
  const r = random(4), parts: BufferGeometry[] = [], sides = 4 + detail, deepest = 2;
  const grow = (from: Vector3, way: Vector3, long: number, thick: number, level: number) => {
    const end = from.clone().addScaledVector(way, long), middle = from.clone().lerp(end, 0.5).add(v(between(r, -0.06, 0.06), 0.03, between(r, -0.06, 0.06)));
    const g = tube([from, middle, end], (t) => thick * (1 - 0.28 * t), sides, 1 + Math.min(detail, 1));
    const start = (deepest - level) / (deepest + 1);
    paint(g, (_x, y) => gray(0.55 + 0.45 * smooth(0.1, 1.7, y)), (x, y, z) => smooth(0.35, 1, start + 0.45 * Math.hypot(x - from.x, y - from.y, z - from.z) / long));
    parts.push(g);
    if (!level) return;
    const n = level === deepest ? 4 : 2 + Math.floor(r() * 1.6);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + r() * 1.2, lean = between(r, 0.5, 0.85);
      grow(end.clone().addScaledVector(way, -thick * 0.6), v(way.x * 0.5 + Math.cos(a) * lean, 0.8, way.z * 0.5 + Math.sin(a) * lean).normalize(), long * between(r, 0.72, 0.95), thick * 0.72, level - 1);
    }
  };
  grow(v(0, -0.15, 0), v(0, 1, 0), 0.55, 0.17, deepest);
  return join(parts);
}

/** Three brain corals grown together, with soft winding folds. */
function domes(detail: number) {
  const one = (x: number, z: number, size: number, seed: number, fine: number) => {
    const g = stone(fine, seed, 0.07, 0.3);
    const groove = (a: number, b: number, c: number) => Math.sin(a * 3.4 + 1.6 * Math.sin(c * 2.6 + seed) + Math.sin(b * 3));
    paint(g, (a, b, c) => gray(0.5 + 0.5 * smooth(-0.7, 0.5, groove(a, b, c))), (a, b, c) => 0.3 + 0.45 * (1 - smooth(-0.9, 0.7, groove(a, b, c))));
    return g.scale(size, size * 0.85, size).translate(x, -0.1, z);
  };
  return join([one(0, 0, 0.95, 2, detail ? 3 : 2), one(0.95, 0.35, 0.6, 5, 2), one(-0.5, 0.85, 0.5, 7, 1)]);
}

/** Organ pipes: open tubes of different height with a light inside. */
function pipes(detail: number) {
  const r = random(12), parts: BufferGeometry[] = [];
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05, away = i ? between(r, 0.32, 0.5) : 0, tall = i ? between(r, 0.8, 1.7) : 2.1, w = between(r, 0.17, 0.25);
    const g = new LatheGeometry([[w * 0.7, 0], [w * 0.85, tall * 0.5], [w * 1.15, tall * 0.93], [w * 1.12, tall], [w * 0.8, tall], [w * 0.6, tall * 0.8], [0, tall * 0.7]].map(([x, y]) => new Vector2(x, y)), 7 + detail);
    paint(g, (_x, y) => gray(0.5 + 0.5 * smooth(0, tall, y)), (x, y, z) => (y > tall * 0.68 && Math.hypot(x, z) < w * 1.05 ? 1 : 0.55 * smooth(tall * 0.55, tall, y)));
    g.rotateZ(-Math.cos(a) * away * 0.5).rotateX(Math.sin(a) * away * 0.5).translate(Math.cos(a) * away, -0.1, Math.sin(a) * away);
    parts.push(g);
  }
  return join(parts);
}

/** Sea fan: flat lace of thin arms. */
function fan() {
  const r = random(23), parts: BufferGeometry[] = [];
  const grow = (x: number, y: number, a: number, long: number, thick: number, level: number) => {
    const ex = x + Math.sin(a) * long, ey = y + Math.cos(a) * long, z = Math.sin(ex * 2) * 0.09;
    const g = tube([v(x, y, Math.sin(x * 2) * 0.09), v((x + ex) / 2 + 0.03, (y + ey) / 2, z), v(ex, ey, z)], (t) => thick * (1 - 0.3 * t), 3, 1);
    parts.push(paint(g, (px, py) => gray(0.6 + 0.4 * smooth(0.2, 2.2, Math.hypot(px, py))), (px, py) => smooth(0.7, 2.3, Math.hypot(px, py))));
    if (!level) return;
    for (const turn of level > 3 ? [-0.5, 0, 0.5] : [-0.34, 0.3]) grow(ex, ey, a + turn * between(r, 0.75, 1.2), long * between(r, 0.76, 0.9), thick * 0.74, level - 1);
  };
  grow(0, -0.1, 0, 0.55, 0.085, 3);
  return join(parts);
}

/** Kelp: a rope from the ground toward the light, with leaves and small floats that turn into lanterns. */
function kelp(detail: number) {
  const parts: BufferGeometry[] = [], tall = 7, steps = 8 + detail;
  parts.push(paint(tube([v(0, -0.2, 0), v(0.12, tall * 0.4, 0.05), v(-0.05, tall * 0.75, 0.1), v(0.05, tall, 0)], (t) => 0.06 * (1 - t * 0.6), 4, 7), () => blend(0x3f7a35, 0x3f7a35, 0)));
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.7) / steps, a = i * 2.4, y = t * tall, long = 1.5 - t * 0.6;
    const leaf = blade(v(0, y, 0), v(Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95), long, 0.17, 3, a + 1.571);
    parts.push(paint(leaf, (_x, py) => blend(0x2f7f3f, 0xa6d84a, (py - y) / long * 0.9 + 0.1), (_x, py) => 0.22 * smooth(y, y + long, py)));
    if (i % 2 === 0) {
      const g = stone(detail > 1 ? 1 : 0, i, 0, 1).scale(0.13, 0.17, 0.13).translate(Math.cos(a) * 0.16, y - 0.1, Math.sin(a) * 0.16);
      parts.push(paint(g, () => blend(0xd8f07a, 0xd8f07a, 0), () => 1));
    }
  }
  return join(parts);
}

/** Meadow: one clump of sea grass. */
function grass(detail: number) {
  const r = random(9), parts: BufferGeometry[] = [];
  for (let i = 0; i < 9 + detail * 4; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * 0.6, long = between(r, 0.7, 1.7);
    const g = blade(v(Math.cos(a) * d, -0.1, Math.sin(a) * d), v(Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35), long, 0.055, 3, r() * 3.1);
    parts.push(paint(g, (_x, y) => gray(0.4 + 0.6 * smooth(0, 1.3, y)), (_x, y) => smooth(0.5, 1.6, y) * 0.8));
  }
  return join(parts);
}

/** Anemone: a soft crown of fingers. */
function anemone(detail: number) {
  const r = random(15), n = 13 + detail * 3, parts: BufferGeometry[] = [];
  parts.push(paint(stone(2, 3, 0.08, 0.2).scale(0.42, 0.42, 0.42), () => gray(0.45)));
  for (let i = 0; i < n; i++) {
    const a = i * 2.4, d = Math.sqrt(i / n) * 0.34, out = 0.25 + d * 1.7, tall = between(r, 0.65, 0.95) * (1.1 - d);
    const x = Math.cos(a), z = Math.sin(a);
    const g = tube([v(x * d, 0.3, z * d), v(x * (d + out * 0.35), 0.3 + tall * 0.55, z * (d + out * 0.35)), v(x * (d + out * 0.6), 0.3 + tall, z * (d + out * 0.6))], (t) => 0.06 + 0.035 * smooth(0.75, 1, t) - 0.015 * t, 4, 2);
    parts.push(paint(g, (_x, y) => gray(0.6 + 0.4 * smooth(0.5, 1, y)), (_x, y) => smooth(0.65, 1.1, y)));
  }
  return join(parts);
}

/** Worn stones. In the deep, living dust sits on their upper side. */
function boulder() {
  const g = stone(3, 6, 0.3, 0.3), n = g.attributes.normal;
  return paint(g, (x, y, z, i) => gray(0.45 + 0.4 * smooth(0.05, 1.1, y) + 0.22 * lumps(x * 4, y * 4, z * 4, 3) * (0.4 + 0.6 * n.getY(i))), (_x, _y, _z, i) => smooth(-0.35, 0.55, n.getY(i)));
}

/** A tower of rock with ledges, about 1 m wide and 1 m tall before scaling. Rings follow the ledges, so few faces give a clean outline. */
function tower(detail: number) {
  const around = 12 + detail * 2, levels = [0, 0.13, 0.17, 0.2, 0.33, 0.38, 0.41, 0.56, 0.61, 0.64, 0.78, 0.83, 0.9, 0.96, 1], pos: number[] = [], index: number[] = [];
  for (const [j, y] of levels.entries()) for (let i = 0; i < around; i++) {
    const a = (i / around) * 6.283, x = Math.cos(a), z = Math.sin(a), ledge = [2, 5, 8, 11].includes(j) ? 0.84 : [3, 6, 9].includes(j) ? 0.8 : 1;
    const r = (1.2 - 0.72 * Math.pow(y, 0.8)) * ledge * (1 + 0.3 * lumps(x * 1.4, y * 2.2, z * 1.4, 5)) * (y > 0.93 ? (1.02 - y) * 9 : 1);
    pos.push(x * r + Math.sin(y * 3) * 0.2, y, z * r);
    if (j) { const k = (i + 1) % around, p = (j - 1) * around, q = j * around; index.push(p + i, q + i, p + k, q + i, q + k, p + k); }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  return paint(g, (_x, y, _z, i) => gray(0.36 + 0.34 * y + 0.3 * smooth(0.0, 0.8, n.getY(i))), (_x, _y, _z, i) => 0.25 + 0.75 * smooth(0, 0.6, n.getY(i)));
}

/** A gate of rock over the whole way. Its feet stand outside the way and its top is above the water. */
function gate(detail: number) {
  const g = tube([v(-17, -17, 0), v(-15.5, -9, 0.6), v(-13.6, -2, 0), v(-9, 5.2, -0.6), v(0, 7.6, 0), v(9.5, 5.4, 0.5), v(14, -2, 0), v(15.4, -9, -0.5), v(18, -17, 0)],
    (t) => 2.5 + 2.4 * Math.pow(Math.abs(t * 2 - 1), 3), 12 + detail * 2, 34 + detail * 8);
  const p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = 0.75 * lumps(x * 0.5, y * 0.5, z * 0.5, 3) + 0.35 * Math.sin(y * 1.9 + lumps(x * 0.4, y * 0.3, z * 0.6, 7) * 3);
    p.setXYZ(i, x + n.getX(i) * d, y + n.getY(i) * d, z + n.getZ(i) * d);
  }
  g.computeVertexNormals();
  const green = new Color(0x9fd06a);
  return paint(g, (x, y, z, i) => {
    const up = g.attributes.normal.getY(i);
    const c = gray(0.5 + 0.3 * smooth(-0.3, 0.8, up) + 0.16 * Math.sin(y * 1.9 + lumps(x * 0.4, y * 0.3, z * 0.6, 7) * 3));
    return y > 1 ? c.lerp(green, 0.75 * smooth(0.35, 0.75, up)) : c;
  }, (x, y, z) => (y < -0.5 ? 0.4 + 0.6 * smooth(-0.2, 0.5, lumps(x * 0.6, y * 0.6, z * 0.6, 5)) : 0));
}

/** Small finds on the sand: a sea star, a shell and pebbles. */
function finds() {
  const star = stone(3, 1, 0, 0.4), p = star.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), arm = 0.4 + 0.6 * Math.pow(Math.abs(Math.cos(a * 2.5)), 1.6);
    p.setXYZ(i, x * arm * 0.55, p.getY(i) * 0.13 * (0.5 + arm), z * arm * 0.55);
  }
  star.computeVertexNormals();
  const parts = [paint(star, () => blend(0xff7a45, 0xff7a45, 0), () => 0.12)];
  const shell = stone(1, 2, 0, 0.1).scale(0.3, 0.17, 0.26).translate(0.95, 0, 0.35);
  parts.push(paint(shell, (x, _y, z) => blend(0xfff2df, 0xf2a68c, 0.5 + 0.5 * Math.sin(Math.atan2(z - 0.6, x - 0.95) * 14)), () => 0.08));
  for (const [x, z, s, seed] of [[-0.7, 0.6, 0.18, 3], [-0.95, 0.35, 0.11, 4], [0.5, -0.75, 0.15, 5]]) parts.push(paint(stone(0, seed, 0.1, 0.3).scale(s, s * 0.7, s).translate(x, 0, z), () => blend(0xcfc4c0, 0x9c8fa6, seed / 5 - 0.5)));
  return join(parts);
}

// ---------- where they stand ----------

const coral = { vertexColors: true, gloss: 0.55, glow: 1, wakes: true, rim: 0x59c8ff };

export const beachProps: Prop[] = [
  {
    name: "stones", shape: boulder, look: { ...coral, gloss: 0.35, glow: 0.8, rim: 0x2f62e0, grain: 0.8 }, count: { low: 3, mid: 4, high: 5 },
    place(out, r, spot, i) {
      if (i < 1) { below(out, r, spot); out.size = between(r, 0.4, 0.8); out.tall = out.size * 0.45; }
      else { beside(out, r, spot, 10.5, 34); out.size = between(r, 1.2, 3.8); out.tall = out.size * between(r, 0.6, 1); }
      out.y -= 0.15;
      out.color = spot.deep > 0.45 ? pick(r, [0x3d4a9a, 0x4a3f96, 0x2f5a9c]) : pick(r, [0xb79a94, 0xa98fa3, 0xc4a78e]);
      return spot.z > 14 && !inGap(out);
    },
  },
  {
    name: "towers", shape: tower, look: { ...coral, gloss: 0.3, glow: 0.9, rim: 0x2f62e0, grain: 0.9 }, count: { low: 2, mid: 2, high: 3 },
    place(out, r, spot, i) {
      const side = i % 2 ? 1 : -1;
      out.x = side * between(r, 17, 44); out.z = spot.z + r() * spot.long; out.y = Math.min(spot.floorAt(out.x, out.z), -9) - 1;
      const deep = spot.deep > 0.3;
      out.size = deep ? between(r, 2.4, 5) : between(r, 2, 3.6);
      // In the deep they rise from far below. None of them reaches the surface, so the sky stays open.
      out.tall = Math.min(-2.5 - out.y, deep ? between(r, 11, 24) : between(r, 5, 8.5));
      out.color = deep ? pick(r, [0x35459c, 0x4a3aa0, 0x2c5aa6]) : pick(r, [0xb08f9c, 0x9f8fb4, 0xbd9c8c]);
      return spot.z > 30 && r() < (deep ? 0.95 : 0.55);
    },
  },
  {
    name: "gate", shape: gate, look: { ...coral, gloss: 0.25, rim: 0x4a90ff, grain: 1, dissolve: true }, count: { low: 1, mid: 1, high: 1 },
    place(out, r, spot) {
      Object.assign(out, { x: 0, y: 0, z: spot.z + 8, yaw: between(r, -0.12, 0.12) + (r() < 0.5 ? Math.PI : 0) });
      out.color = spot.deep > 0.45 ? 0x4450a8 : 0xc2a294;
      return Math.round(spot.z / spot.long) % 11 === 5 && spot.share < 0.94;
    },
  },
  {
    name: "branches", shape: branches, look: coral, count: { low: 3, mid: 4, high: 4 }, halo: { up: 1.3, radius: 1.7, strength: 0.32 },
    place(out, r, spot, i) {
      if (i < 1) { below(out, r, spot); out.size = 0.45; } else { beside(out, r, spot, 9.8, 28); out.size = between(r, 0.9, 2.1); }
      out.tall = out.size; out.color = colorFor(r, spot);
      if (i < 1 && out.y > -10.9) return false;
      return spot.z > 34 && !inGap(out);
    },
  },
  {
    name: "domes", shape: domes, look: { ...coral, gloss: 0.7 }, count: { low: 2, mid: 2, high: 3 },
    place(out, r, spot) {
      beside(out, r, spot, 9.8, 26);
      out.size = between(r, 0.8, 2.2); out.tall = out.size; out.color = colorFor(r, spot);
      return spot.z > 30 && !inGap(out);
    },
  },
  {
    name: "pipes", shape: pipes, look: coral, count: { low: 2, mid: 3, high: 3 }, halo: { up: 1.6, radius: 1.7, strength: 0.34 },
    place(out, r, spot) {
      beside(out, r, spot, 9.8, 25);
      out.size = between(r, 0.9, 1.8); out.tall = out.size * between(r, 0.9, 1.4); out.color = colorFor(r, spot);
      return spot.z > 34 && !inGap(out);
    },
  },
  {
    name: "fans", shape: fan, look: coral, count: { low: 1, mid: 2, high: 3 },
    place(out, r, spot) {
      beside(out, r, spot, 10, 24);
      out.yaw = between(r, -0.6, 0.6); out.size = between(r, 1.1, 2.2); out.tall = out.size; out.color = colorFor(r, spot);
      return spot.z > 34 && !inGap(out);
    },
  },
  {
    name: "kelp", shape: kelp, look: { ...coral, sway: 0.34, doubleSide: true, gloss: 0.4 }, count: { low: 2, mid: 3, high: 3 }, halo: { up: 4.4, radius: 2, strength: 0.18 },
    place(out, r, spot, i) {
      // They stand in groups: every third chunk is a small forest.
      const forest = Math.round(spot.z / spot.long) % 3 === 0;
      beside(out, r, spot, 11.5, 24);
      out.size = between(r, 1, 1.5); out.tall = Math.min(between(r, 0.7, 1.15), (-1.2 - out.y) / 7.2);
      out.color = spot.deep > 0.45 ? pick(r, [0x5fd8ff, 0x7dffd0]) : 0xffffff;
      return spot.z > 40 && !inGap(out) && (forest || i < 1) && out.tall > 0.3;
    },
  },
  {
    name: "grass", shape: grass, look: { ...coral, sway: 0.3, doubleSide: true, gloss: 0.3 }, count: { low: 4, mid: 6, high: 8 },
    place(out, r, spot, i) {
      if (i % 3 === 0) { below(out, r, spot); out.size = 0.7; out.tall = 0.42; } else { beside(out, r, spot, 9, 22); out.size = between(r, 0.9, 1.7); out.tall = out.size; }
      out.color = spot.deep > 0.45 ? pick(r, [0x3ad0ff, 0x9a80ff, 0x3dffc0]) : pick(r, [0x7ccf5a, 0x58b86a, 0xa8d850]);
      return spot.z > 24 && !inGap(out);
    },
  },
  {
    name: "anemones", shape: anemone, look: { ...coral, sway: 0.5 }, count: { low: 1, mid: 2, high: 2 }, halo: { up: 0.9, radius: 1.5, strength: 0.42 },
    place(out, r, spot) {
      beside(out, r, spot, 9.6, 15);
      out.size = between(r, 1, 1.7); out.tall = out.size; out.color = colorFor(r, spot);
      return spot.z > 34 && !inGap(out);
    },
  },
  {
    name: "finds", shape: finds, look: { ...coral, gloss: 0.6 }, count: { low: 0, mid: 1, high: 1 },
    place(out, r, spot) {
      below(out, r, spot);
      out.size = between(r, 0.7, 1.1); out.tall = out.size;
      return !inGap(out);
    },
  },
];
