/**
 * The city around the volcano: four terraces with walls of black columns, and houses with copper domes on them. Two canals carry
 * the lava from the crater to the sea, under bridges. Between them warm water falls from bath to bath, bright turquoise.
 *
 * Everything stands on circles around the crater: `at(d, a)` is the place d metres from it, a radians to the right of the front.
 */
import { BufferGeometry, Color, Float32BufferAttribute, Group, LatheGeometry, Mesh, Vector2, type Object3D } from "three";
import { clamp, mix, smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import type { Frame } from "../parts.ts";
import { between, pick, random, type Rand } from "../random.ts";
import { blend, lumps, paint, stone } from "../shapes.ts";
import type { Skyline } from "./look.ts";
import { Builder, type Lamp } from "./townBuild.ts";
import { EVENINGS, PAINT, paintTown } from "./townPaint.ts";

type Point = readonly [number, number, number];
/** In a mixed city the right half belongs to the other people. The mountain, the terraces and the baths are shared. */
export type Half = {
  /** Dark and light: the streets, the walls, the cone. */
  floor: readonly [number, number]; wall: readonly [number, number]; cone: readonly [number, number];
  /** Light at the foot of each wall, the lamps, what flows in the canal, and what grows on the edges (dark and light). */
  foot: number; lamp: number; stream: number; plants: readonly [number, number];
  /** One house: the middle of its place, and how many windows wide. `level` counts the terraces from the sea. */
  house(b: Builder, r: Rand, x: number, y: number, z: number, bays: number, level: number, lamps: Lamp[]): void;
  landmarks(b: Builder, r: Rand, lamps: Lamp[]): void;
  /** Mountains far to the right. */
  range: number;
  /** What needs a look of its own or moves. `z` is the front of the city. */
  more(): { parts: Object3D[]; update(frame: Frame, z: number, distance: number, night: number): void };
};
export const CENTER = -56;
const OVAL = 1.2;
/** The place `d` metres from the crater, `a` radians to the right of the front. */
export const at = (d: number, a: number, y: number): Point => [OVAL * d * Math.sin(a), y, CENTER + d * Math.cos(a)];
/** The ground from the sea to the crater: distance and height. Two neighbours close together are a wall. */
const GROUND: readonly (readonly [number, number])[] = [[60, -3], [54.4, -1], [53.8, 1.2], [43.2, 1.3], [42.5, 5.7], [34.8, 5.8], [34.1, 10.6], [27.4, 10.7], [26.7, 15.8], [20.6, 15.9], [20, 19.2], [15.5, 23.6], [11.4, 28.6], [8, 33.4], [6.2, 35.4], [5, 35], [3.6, 32.6]];
/** The four terraces: where their houses stand, their height, and how far away they look. */
const TERRACES = [{ d: 47.4, y: 1.25, far: 0 }, { d: 39.5, y: 5.75, far: 0.1 }, { d: 31.3, y: 10.65, far: 0.2 }, { d: 23.9, y: 15.85, far: 0.3 }] as const;
const PLASTER = [0xf6d8c0, 0xe99a7c, 0xf0b89a, 0xd8786a, 0xf4e2d0, 0xc8605c, 0xf2c08a], COPPER = [0x2f9c94, 0x4fb8a4, 0xd07a4c];

const heightAt = (d: number) => {
  for (let i = 1; i < GROUND.length; i++) if (d >= GROUND[i][0]) { const [d0, y0] = GROUND[i - 1], [d1, y1] = GROUND[i]; return mix(y0, y1, clamp((d0 - d) / (d0 - d1))); }
  return GROUND[GROUND.length - 1][1];
};
/** The canals bend a little on their way. */
const canalAt = (side: number, d: number) => side * (0.43 + 0.06 * Math.sin(d * 0.13 + side));

/** The mountain with its terraces. Walls are folded like columns, the cone has ribs of old lava. */
function mountain(b: Builder, half?: Half) {
  const SIDES = 150, FROM = -1.9, pos: number[] = [], index: number[] = [], row = SIDES + 1;
  for (const [j, [d, y]] of GROUND.entries()) for (let i = 0; i <= SIDES; i++) {
    const a = FROM + (i / SIDES) * -2 * FROM, cone = smooth(20.5, 14, d), wall = j > 1 && j < 11;
    const fold = wall ? (i % 2 ? 0.1 : -0.06) : cone * (0.9 * Math.sin(a * 9 + d * 0.2) + 0.5 * Math.sin(a * 23 + 1)), rough = cone * 0.9 * lumps(a * 9, d * 0.5, 0, 3) * (d < 7 ? 0.5 : 1);
    pos.push(...at(d + fold, a, y + rough + (wall && y > 1.4 ? 0.12 * ((i >> 1) % 3) : 0)));
  }
  for (let j = 0; j < GROUND.length - 1; j++) for (let i = 0; i < SIDES; i++) { const p = j * row + i, q = p + row; index.push(p, p + 1, q, q, p + 1, q + 1); }
  let g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  // Flat faces: columns have edges.
  g = g.toNonIndexed();
  g.computeVertexNormals();
  const n = g.attributes.normal, warm = new Color(0xff9a5c), hot = new Color(0xff5a20), foot2 = new Color(half?.foot);
  b.add(paint(g, (x, y, z, i) => {
    const d = Math.hypot(x / OVAL, z - CENTER), a = Math.atan2(x / OVAL, z - CENTER);
    // The border between two halves is no straight line.
    const right = half && x + 0.8 * Math.sin(y * 1.1 + d * 0.4) > 0 ? half : null, light = right ? foot2 : warm;
    if (right && n.getY(i) > 0.8 && d > 20.5) return blend(...right.floor, 0.5 + 0.35 * Math.sin(a * 60) * Math.sin(d * 3));
    if (n.getY(i) > 0.8 && d < 54 && d > 20.5) return blend(0x8a6468, 0xd8a48c, 0.5 + 0.35 * Math.sin(a * 60) * Math.sin(d * 3)).multiplyScalar(d < 34 ? 0.75 : 0.95);
    const c = blend(...(right ? (d > 20.5 ? right.wall : right.cone) : [0x3c2e46, 0x6e5468] as const), clamp(0.45 + 0.12 * n.getZ(i) + 0.03 * y + 0.06 * Math.sin(a * 190)));
    // Lamps at the foot of each wall, and the crater lights its own rim.
    if (d > 20.5) { const foot = [1.2, 5.7, 10.6, 15.8].filter((f) => y > f - 0.2).pop() ?? 1.2; return c.lerp(light, 0.3 * Math.exp(-(y - foot) / 1.6)); }
    return c.lerp(hot, 0.85 * smooth(30.5, 36, y) + 0.12 * Math.max(0, Math.sin(a * 14 + d * 0.5)) * smooth(18, 26, y));
  }, (x, y, z) => { const d = Math.hypot(x / OVAL, z - CENTER); return d < 5.6 ? 1 : 0.5 * smooth(30, 36, y); }));
}

/** A band that follows the ground from the crater to the sea, for lava and for falling water. `lift`: metres above the ground. */
function band(b: Builder, way: (d: number) => number, from: number, to: number, wide: number, lift: number, color: (y: number) => number, glow: number, cell: number = PAINT.white) {
  const marks = [...GROUND.map(([d]) => d), from, to].filter((d) => d <= to && d >= from).sort((p, q) => q - p);
  const steps = marks.flatMap((d, i) => { const next = marks[i + 1]; if (next === undefined) return [d]; const k = Math.max(1, Math.ceil((d - next) / 2.6)); return Array.from({ length: k }, (_, n) => mix(d, next, n / k)); });
  for (let i = 0; i < steps.length - 1; i++) {
    const [d0, d1] = [steps[i], steps[i + 1]], out = lift + 0.42, p = (d: number, s: number) => at(d + out, way(d) + (s * wide) / (d * OVAL), heightAt(d) + lift);
    b.quad([p(d0, -1), p(d0, 1), p(d1, 1), p(d1, -1)], cell, color(heightAt((d0 + d1) / 2)), glow, { lit: false });
  }
}

/** A round or six-sided shape around an upright axis. */
const turned = (outline: readonly (readonly [number, number])[], sides: number, x: number, y: number, z: number) => new LatheGeometry(outline.map(([p, q]) => new Vector2(p, q)), sides).translate(x, y, z);
const flat = (g: BufferGeometry) => { const f = g.toNonIndexed(); g.dispose(); f.computeVertexNormals(); return f; };

function dome(b: Builder, x: number, y: number, z: number, r: number, color: number) {
  b.add(paint(turned([[r, 0], [r * 0.98, r * 0.35], [r * 0.78, r * 0.75], [r * 0.4, r * 1.05], [r * 0.1, r * 1.2], [r * 0.08, r * 1.7], [0, r * 1.75]], 12, x, y, z), (_x, py) => blend(color, 0xffe0c0, 0.35 * smooth(y + r * 0.5, y + r * 1.3, py))));
}
/** A tower with six sides, windows all the way up, and a fire on top. */
function tower(b: Builder, r: Rand, x: number, y: number, z: number, wide: number, floors: number, color: number, lamps: Lamp[], fire = true) {
  const corner = (k: number, radius: number, yy: number): Point => [x + Math.sin(((k + 0.5) / 6) * 6.2832) * radius, yy, z + Math.cos(((k + 0.5) / 6) * 6.2832) * radius];
  for (let j = 0; j < floors; j++) for (const k of [4, 5, 0, 1]) {
    const lit = r() < 0.7 ? 2 + Math.floor(r() * (EVENINGS - 2)) : Math.floor(r() * 2);
    b.quad([corner(k, wide, y + j * 2.6), corner(k + 1, wide, y + j * 2.6), corner(k + 1, wide, y + j * 2.6 + 2.6), corner(k, wide, y + j * 2.6 + 2.6)], PAINT.window + EVENINGS + lit, color, between(r, 0.8, 1.1));
  }
  const top = y + floors * 2.6;
  b.add(paint(flat(turned([[wide * 1.02, 0], [wide * 1.22, 0.4], [wide * 1.22, 0.9], [wide * 0.8, 0.9], [wide * 0.8, 0.5], [0, 0.5]], 6, x, top, z).rotateY(0)), () => blend(0x5a4458, 0x9a7a80, 0.6)));
  if (!fire) return dome(b, x, top + 0.5, z, wide * 0.8, COPPER[0]);
  b.add(paint(turned([[wide * 0.66, 0], [wide * 0.6, 0.5], [wide * 0.34, 1.3], [0, 2.1]], 7, x, top + 0.6, z), (_x, py) => blend(0xff6a20, 0xffe08a, smooth(top + 2.4, top + 0.6, py)), () => 1));
  lamps.push([x, top + 1.6, z + 0.6, 3.2, 0xff8a3a, 0.62]);
}

function houses(b: Builder, lamps: Lamp[], half?: Half) {
  const r = random(23);
  for (const [level, { d, y, far }] of TERRACES.entries()) {
    b.street = y; b.far = far;
    const end = level === 0 ? 1.12 : 1.2;
    for (let a = -end; a < end;) {
      const bays = 2 + Math.floor(r() * (level > 1 ? 1.6 : 2.4)), w = bays * 2.3, turn = w / (d * OVAL * Math.max(Math.cos(a), 0.55)), mid = a + turn / 2, [x, , z] = at(d - (r() < 0.4 ? 0.7 : 0), mid, 0);
      a += turn + (r() < 0.35 ? 1.6 : 0.3) / (d * OVAL);
      // Room for the canals and for the baths in the middle.
      if ([-1, 1].some((s) => Math.abs(x - at(d, canalAt(s, d), 0)[0]) < w / 2 + 2.9) || Math.abs(x) < w / 2 + 7.6 - level * 0.7) continue;
      if (half && x > 0) { half.house(b, r, x, y, z, bays, level, lamps); continue; }
      const color = pick(r, PLASTER), kind = r();
      const base = level === 0 ? b.shop(r, x, y, z, bays, 2, color, lamps) : y - 0.2;
      const top = b.block(r, x, base, z, bays, level === 0 ? 1 + Math.floor(r() * 1.8) : 1 + Math.floor(r() * 2.6), 2, color, Math.floor(r() * 4), 0.78, r() < 0.35 ? 1 : 0);
      if (kind < 0.42) dome(b, x, top - 0.1, z, Math.min(w, 4.6) * 0.42, pick(r, COPPER));
      else if (kind < 0.72) { b.block(r, x + (r() - 0.5) * (w - 2.3), top - 0.1, z - 0.8, 1, 1, 1, pick(r, PLASTER), 1, 1); b.box(x, top - 0.1, z + 2.2, w, 0.7, 0.16, color); }
      else b.roof(x, top - 0.1, z, w, 4.6, between(r, 1.2, 1.8), COPPER[2], r() < 0.5, color);
      if (level && r() < 0.6) lamps.push([x + w / 2, y + 1.4, z + 2.8, 1.6, 0xffa850, 0.36]);
    }
  }
  b.far = 0.1;
  // Landmarks: two gate towers at the sea, a tall watch tower on the left, an observatory on the right.
  for (const s of half ? [-1] : [-1, 1]) { b.street = 1.2; tower(b, r, s * 9.6, 1.1, -6.6, 1.5, 3, 0xe8b49a, lamps); }
  b.street = 5.7;
  tower(b, r, -33.5, 5.6, -31, 2.2, 6, 0xf0c8a8, lamps);
  if (half) half.landmarks(b, r, lamps);
  else {
    b.street = 10.6;
    tower(b, r, 25.5, 10.5, -29.5, 2.7, 3, 0xf4dcc8, lamps, false);
    dome(b, 25.5, 10.5 + 8.3, -29.5, 3.1, COPPER[1]);
    lamps.push([25.5, 20.4, -26, 3.4, 0x9affe0, 0.3]);
  }
  b.street = 1.2; b.far = 0;
}

/** Rooms cut into the walls of the terraces: warm windows in the black stone. */
function caves(b: Builder) {
  const r = random(57);
  for (const [d, y] of [[43.1, 1.3], [34.7, 5.8], [27.3, 10.7]] as const) {
    for (let a = -1.2; a < 1.2; a += between(r, 2.2, 4.6) / d) {
      const wide = 0.62 / (d * OVAL), foot = y + between(r, 0.9, 1.5), high = between(r, 1.5, 2);
      if ([-1, 1].some((s) => Math.abs(a - canalAt(s, d)) * d < 2.2) || Math.abs(a) * d * OVAL < 3.4) continue;
      b.quad([at(d + 0.12, a - wide, foot), at(d + 0.12, a + wide, foot), at(d + 0.12, a + wide, foot + high), at(d + 0.12, a - wide, foot + high)], PAINT.window + EVENINGS + 2 + Math.floor(r() * (EVENINGS - 2)), 0xe8b090, 1.1);
    }
  }
}

/** Baths: a round basin of pale stone on each terrace, water that shines from inside, and a fall into the next one. */
const BATHS = [{ d: 47.6, r: 6.2, y: 1.3 }, { d: 38.4, r: 4.9, y: 5.8 }, { d: 30.6, r: 4, y: 10.7 }, { d: 23.6, r: 3.2, y: 15.9 }] as const;
function baths(b: Builder, water: Builder, lamps: Lamp[]) {
  for (const { d, r, y } of BATHS) {
    const z = CENTER + d;
    b.add(paint(turned([[r + 0.5, -0.1], [r + 0.42, 0.75], [r + 0.1, 0.9], [r - 0.35, 0.86], [r - 0.42, 0.5]], 26, 0, y, z), (_x, py) => blend(0xc8968a, 0xfff0e2, smooth(y, y + 0.8, py)), (_x, py) => 0.22 * smooth(y + 0.3, y + 0.8, py)));
    // An open hall of columns behind the water.
    for (let i = 0; i < 7; i++) { const a = mix(-1.15, 1.15, i / 6) + Math.PI, x = Math.sin(a) * (r + 1), pz = z + Math.cos(a) * (r * 0.5 + 1); b.box(x, y, pz, 0.42, 3.1, 0.42, 0xfbe6d6); }
    b.box(0, y + 3.1, z - r * 0.5 - 0.6, r * 2.1, 0.5, 1.2, 0xf6d6c4);
    water.add(paint(turned([[r - 0.4, 0], [r * 0.6, 0.02], [0, 0.03]], 26, 0, y + 0.62, z), (x, _y, pz) => blend(0xb8fff0, 0x18b8b4, smooth(r * 0.95, r * 0.1, Math.hypot(x, pz - z))), () => 0.72));
    lamps.push([0, y + 1.1, z, r * 0.95, 0x3fe8d8, 0.34], [0, y + 1.3, z - r * 0.5, 2.6, 0xffb870, 0.4]);
  }
  for (const [top, foot] of [[23.6, 34.6], [30.6, 43], [38.4, 54.2]] as const) band(water, () => 0, top + 1.6, foot, 1.7, 0.75, () => 0x7ff2e6, 0.6);
}

/** Lava between low banks. It falls over each wall and ends in the sea. */
function canals(b: Builder, lava: Builder, lamps: Lamp[], half?: Half) {
  for (const s of [-1, 1]) {
    const other = s > 0 ? half?.stream : undefined;
    band(lava, (d) => canalAt(s, d), 6.4, 59, 1.15, 0.22, (y) => other ?? blend(0xff8a2a, 0xff4a14, smooth(30, 0, y)).getHex(), 0.9);
    for (const { d, y } of TERRACES) {
      // A bridge with an arch of light below it, and banks on both sides.
      const front = d + (d > 40 ? 4.4 : 2.4), [x, , z] = at(front, canalAt(s, front), 0);
      for (const [dx, up] of [[-2.1, 0], [-1.05, 0.42], [0, 0.6], [1.05, 0.42], [2.1, 0]]) b.box(x + dx, y + 0.5 + up, z, 1.1, 0.4, 1.7, 0xe8b89c);
      for (const e of [-1, 1]) { b.box(x + e * 2.7, y, z + 0.7, 0.3, 2.3, 0.3, 0x5a4458); b.box(x + e * 2.7, y + 2.3, z + 0.7, 0.44, 0.44, 0.44, 0xffd08a, 1); lamps.push([x + e * 2.7, y + 2.5, z + 1, 1.5, 0xffb050, 0.42]); }
      const [lx, , lz] = at(d + 1, canalAt(s, d + 1), 0);
      lamps.push([lx, y + 0.8, lz + 1.4, 3.4, other ?? 0xff5a1e, 0.36]);
    }
    const [x, , z] = at(56.5, canalAt(s, 56.5), 0);
    lamps.push([x, 0.5, z + 1, 4.4, other ?? 0xff6a2a, 0.5]);
  }
}

/** Lamps along the edges of the terraces, and gardens of pink flowers that hang over the walls. */
function edges(b: Builder, small: Builder, lamps: Lamp[], half?: Half) {
  const r = random(41);
  for (const [i, d] of [53.2, 42.2, 33.8, 26.4].entries()) {
    const y = heightAt(d - 1), step = 3.5 / (d * OVAL);
    for (let a = -1.25; a < 1.25; a += step) {
      const [x, , z] = at(d, a, 0);
      if (Math.abs(x) < 7.4 - i || [-1, 1].some((s) => Math.abs(a - canalAt(s, d)) * d < 2.6)) continue;
      const right = x > 0 ? half : undefined, plants = right?.plants ?? [0x7a2450, 0xff6aa0] as const;
      small.box(x, y, z, 0.14, 1.1, 0.14, 0x4a3a4e);
      small.box(x, y + 1.1, z, 0.3, 0.3, 0.3, right?.lamp ?? 0xffdc9a, 1);
      if (r() < 0.45) lamps.push([x, y + 1.3, z + 0.3, 1.3, right?.lamp ?? 0xffb45c, 0.4]);
      if (i && r() < 0.5) small.add(paint(stone(1, i + Math.floor(a * 40), 0.3, 1).scale(between(r, 0.7, 1.3), between(r, 0.5, 0.8), 0.6).translate(x + step * d * 0.5, y - 0.1, z + 0.3), (_x, py) => blend(...plants, smooth(y - 1, y + 0.8, py))));
    }
  }
  b.street = 1.2;
}

/** Older mountains on both sides, low and hazy, one with a small fire of its own. */
function range(b: Builder, half?: Half) {
  const high = (x: number, k: number) => (Math.max(0, 20 - Math.abs(Math.abs(x) - 118 - k * 9) * 0.42) + Math.max(0, 12 - Math.abs(Math.abs(x) - 205 + k * 20) * 0.2) + 2.5 + 1.2 * Math.sin(x * 0.11 + k)) * (1 - smooth(300, 500, Math.abs(x)));
  for (const [k, z, hex, step] of [[0.4, -100, 0x7a5080, 12], [2.2, -78, 0x4c3260, 10]] as const) for (let x = -520; x < 520; x += step) {
    const grow = k > 1 ? 0.55 : 1.15;
    b.quad([[x, -2.5, z], [x + step, -2.5, z], [x + step, high(x + step, k) * grow, z - 5], [x, high(x, k) * grow, z - 5]], PAINT.white, half && x > 0 ? half.range : hex, k > 1 ? 0.1 : 0.2, { lit: false });
    if (k > 1 && Math.abs(x) > 74 && Math.abs(x) < 300 && Math.floor(x * 7.3) % 3 === 0) b.box(x, high(x, k) * 0.2 + 0.4, z + 1, 0.9, 0.7, 0.2, 0xff9a50, 1);
  }
}

export function volcanoTown(half?: Half): Skyline {
  const lamps: Lamp[] = [], group = new Group(), surface = { map: paintTown(4), mask: "glow", vertexColors: true, gloss: 0.12, rim: 0xa878d8, far: true } as const;
  const look = toy({ ...surface, glow: 1.1 });
  // Lava and water run down: bands of light that sink along them.
  const flow = toy({ ...surface, glow: 1.25, doubleSide: true, vertex: { bend: "vGlowBoost = 0.86 + 0.2 * sin(uTime * 1.7 + position.y * 1.4 - position.z * 0.9 + position.x * 0.4);" } });
  const main = new Builder(), small = new Builder(), liquid = new Builder();
  mountain(main, half);
  houses(main, lamps, half);
  caves(main);
  baths(main, liquid, lamps);
  canals(main, liquid, lamps, half);
  range(main, half);
  edges(main, small, lamps, half);
  const town = new Mesh(main.build(), look), near = new Mesh(small.build(), look), running = new Mesh(liquid.build(), flow);
  const more = half?.more();
  group.add(town, near, running, ...(more?.parts ?? []));
  for (const mesh of [town, near, running]) mesh.frustumCulled = false;
  return {
    group,
    light: [0xff7a48, 1.15],
    update(frame, distance, night) {
      const { z } = group.position, { time } = frame, shine = mix(0.35, 1, night), breath = 0.8 + 0.2 * Math.sin(time * 1.05);
      near.visible = distance < 260;
      more?.update(frame, z, distance, night);
      const skip = distance > 160 ? 3 : 1, grow = 1 + smooth(60, 300, distance) * 2.5;
      for (let i = 0; i < lamps.length; i += skip) {
        const [x, y, lz, radius, color, power = 0.6] = lamps[i];
        glows.addFar(x, y, z + lz, radius * grow, color, power * shine);
      }
      // The crater breathes, and its smoke takes the light of the fire and then of the sky.
      glows.addFar(0, 36, z + CENTER + 4, 15, 0xff5a24, 0.62 * breath);
      glows.addFar(0, 35, z + CENTER + 6, 6, 0xffb060, 0.5 * breath);
      for (let i = 0; i < 12; i++) {
        const age = (time * 0.028 + i / 12) % 1, bend = age * age;
        glows.addFar(1.5 * Math.sin(i * 2.4 + time * 0.1) + 24 * bend, 37 + 24 * age, z + CENTER, 4 + 13 * age, age < 0.3 ? 0xd8604a : 0x8a5a90, 0.3 * smooth(0, 0.1, age) * (1 - age) * (0.6 + 0.4 * breath));
      }
      // Steam over the baths and where the lava meets the sea.
      for (const [i, { d, r, y }] of BATHS.entries()) for (let k = 0; k < 2; k++) {
        const age = (time * 0.09 + k * 0.5 + i * 0.23) % 1;
        glows.addFar(Math.sin(i * 3 + k * 2.6 + time * 0.2) * r * 0.5, y + 1 + 3.4 * age, z + CENTER + d, r * (0.5 + 0.5 * age), 0xbfe8e8, 0.13 * Math.sin(age * Math.PI));
      }
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
        const age = (time * 0.12 + k * 0.25) % 1, [x, , lz] = at(56.5, canalAt(s, 56.5), 0);
        glows.addFar(x + s * age * 2 + Math.sin(k * 2.2) * 0.8, 0.6 + 6 * age, z + lz + 1.5, 1.4 + 3 * age, 0xf0b0a0, 0.26 * Math.sin(age * Math.PI));
      }
    },
  };
}
