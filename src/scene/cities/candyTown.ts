/**
 * The city at the end of the candy sea, in the last light: a cathedral of cake with windows of colored sugar and a crown of
 * burnt meringue. Around it stand towers with waffle roofs and stacks of macarons, on both sides gingerbread houses climb
 * hills of layer cake, and balloons hang over the roofs.
 */
import { BufferGeometry, Color, Euler, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, PlaneGeometry, Quaternion, Vector2, Vector3, LatheGeometry } from "three";
import { clamp, mix, smooth } from "../ease.ts";
import { glows, sea, toy } from "../kit.ts";
import { between, pick, random, type Rand } from "../random.ts";
import { blend, join, lumps, paint, tube } from "../shapes.ts";
import type { Skyline } from "./look.ts";
import { paintPastry } from "./candyPaint.ts";
import { Builder, type Lamp } from "./townBuild.ts";
import { EVENINGS, PAINT } from "./townPaint.ts";

const DOUGH = [0xf0b070, 0xd88a50, 0xf6c9a0, 0xc06a44, 0xffe2c0, 0xf2a8a0], ICING = [0xfff4e6, 0xff8aa4, 0x8ff0c8, 0xffcf7a], WAFFLE = [0xffc27a, 0xf0a860, 0xe08a54], FRUIT = [0xff3a5c, 0xffa02c, 0x3fe0a0, 0xb06ae8, 0xffd840];
const { sin, cos, PI } = Math, TURN = PI * 2;
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
type Place = readonly [number, number, number];

const lathe = (outline: readonly (readonly [number, number])[], x: number, y: number, z: number, sides: number) => new LatheGeometry(outline.map(([p, q]) => new Vector2(p, q)), sides).translate(x, y, z);
/** Small decoration goes into its own mesh, which is only drawn when the city is close. */
class Town extends Builder { readonly fine = new Builder(); }
/** A round wall of `n` pictures, seen from the front half. `cell` picks each picture. */
function round(b: Town, [x, y, z]: Place, low: number, high: number, tall: number, n: number, cell: (k: number) => number, hex: number, glow: number, repeat = 1, lit = true) {
  const at = (k: number, r: number, h: number): Place => [x + sin((k / n) * TURN) * r, y + h, z + cos((k / n) * TURN) * r];
  for (let k = -Math.ceil(n * 0.3); k < Math.ceil(n * 0.3); k++) b.quad([at(k, low, 0), at(k + 1, low, 0), at(k + 1, high, tall), at(k, high, tall)], cell(k), hex, glow, { repeat, lit });
}
/** Icing on the edge of something round: a soft lip on top, and tongues of different length that ran down. */
function icing(b: Town, r: Rand, [x, y, z]: Place, wide: number, long: number, hex: number, squash = 1) {
  const n = Math.max(12, Math.round(wide * 3.2)), low = Array.from({ length: n }, (_, k) => -long * (k % 2 ? between(r, 0.12, 0.3) : between(r, 0.45, 1))), pos: number[] = [], index: number[] = [];
  for (let k = 0; k <= n; k++) for (const [out, h] of [[0.02, 0.24], [0.17, 0.12], [0.2, -0.1], [0.12, low[k % n]], [-0.05, low[k % n] - 0.08]]) { const a = (k / n) * TURN; pos.push(x + sin(a) * (wide + out), y + h, z + cos(a) * (wide * squash + out)); }
  for (let k = 0; k < n; k++) for (let i = 0; i < 4; i++) { const p = k * 5 + i, q = p + 5; index.push(p, p + 1, q, q, p + 1, q + 1); }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setIndex(index); g.computeVertexNormals();
  b.fine.add(paint(g, (_x, py) => blend(0xb06a80, hex, smooth(y - long, y, py)), () => 0.12));
}
/** Piped cream that winds up to a point, burnt on its ribs. */
function meringue(b: Town, [x, y, z]: Place, wide: number, tall: number, seed = 0, tint = 0xfff6ea) {
  const rows = wide > 2 ? 26 : 12, sides = wide > 2 ? 24 : 12, g = new PlaneGeometry(1, 1, sides, rows), p = g.attributes.position, burn = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const a = (p.getX(i) + 0.5) * TURN, t = p.getY(i) + 0.5, rope = cos(TURN * 3.2 * t - a + seed), rib = cos(a * 8 + t * 10), r = wide * (Math.pow(1 - t, 0.78) * 0.96 + 0.02) * (1 + 0.16 * rope * (1 - t * 0.5) + 0.05 * rib * (1 - t));
    burn[i] = smooth(0.35, 1, rope) * (0.35 + 0.65 * t) + 0.35 * smooth(0.85, 1, t);
    p.setXYZ(i, x + sin(a) * r + 0.10 * wide * t * t, y + t * tall - 0.05 * tall * rope * (1 - t), z + cos(a) * r);
  }
  g.computeVertexNormals();
  const warm = new Color(0xc87a34);
  let i = 0;
  (wide > 1.7 ? b : b.fine).add(paint(g, () => blend(tint, tint, 0).lerp(warm, 0.72 * burn[i++]), () => 0.2));
}
/** Three to five macarons, one on the other, each of its own taste. */
function macarons(b: Town, r: Rand, [x, y, z]: Place, wide: number, count: number) {
  for (let i = 0; i < count; i++) {
    const w = wide * (1 - i * 0.12), h = w * 0.62, tone = pick(r, FRUIT), px = x + between(r, -0.08, 0.08) * wide, pale = 0xfff0dc;
    (wide > 2 ? b : b.fine).add(paint(lathe([[w * 0.9, 0], [w * 1.02, h * 0.16], [w * 1.0, h * 0.36], [w * 0.88, h * 0.4], [w * 0.88, h * 0.56], [w * 1.0, h * 0.6], [w * 1.02, h * 0.74], [w * 0.86, h * 0.94], [0, h * 1.04]], px, y, z, 14), (_x, py) => { const q = (py - y) / h; return q > 0.38 && q < 0.58 ? blend(pale, pale, 0) : blend(tone, 0xffffff, 0.12 + 0.2 * smooth(0.5, 1, q)); }, (_x, py) => { const q = (py - y) / h; return q > 0.38 && q < 0.58 ? 0.6 : 0.14; }));
    y += h * 1.02;
  }
  return y;
}
function cherry(b: Town, lamps: Lamp[], [x, y, z]: Place, size: number, hex = 0xff2a48) {
  b.fine.add(paint(lathe([[0, 0], [size * 0.75, size * 0.2], [size, size * 0.85], [size * 0.78, size * 1.5], [0, size * 1.75]], x, y, z, 12), () => blend(hex, 0xffffff, 0.08), () => 0.9));
  lamps.push([x, y + size, z + size, size * 3.4, hex, 0.5]);
}
/** A candy cane, striped by its rings. */
function cane(b: Town, [x, y, z]: Place, tall: number, side: number, thick: number, hex = 0xe0203c) {
  const hook = tall * 0.17, points = [v(x, y, z), v(x, y + tall * 0.4, z), v(x, y + tall * 0.8, z), v(x + side * hook * 0.5, y + tall * 0.99, z), v(x + side * hook * 1.4, y + tall * 0.97, z), v(x + side * hook * 1.9, y + tall * 0.8, z)];
  b.fine.add(paint(tube(points, () => thick, 6, thick > 0.3 ? 24 : 14), (px, py) => (sin((py + px * side * 0.6) * (6 / (thick * 8))) > 0 ? blend(hex, hex, 0) : blend(0xfff8f0, 0xfff8f0, 0)), () => 0.16));
}
/** A tower with a waffle cone or meringue on it. */
function tower(b: Town, r: Rand, lamps: Lamp[], [x, y, z]: Place, wide: number, floors: number, roof: "cone" | "cream" | "macaron", hex: number, style: number) {
  const n = Math.max(8, Math.round((wide * TURN) / 2.3));
  icing(b, r, [x, y + 0.6, z], wide + 0.3, 0.6, pick(r, ICING));
  for (let j = 0; j < floors; j++) round(b, [x, y + j * 2.7, z], wide, wide, 2.7, n, () => PAINT.window + style * EVENINGS + (r() < 0.8 ? 2 + Math.floor(r() * 6) : 0), hex, 1.15);
  const top = y + floors * 2.7;
  if (roof === "macaron") cherry(b, lamps, [x, macarons(b, r, [x, top, z], wide * 1.12, 3), z], wide * 0.26);
  else if (roof === "cream") { icing(b, r, [x, top, z], wide, 1.1, 0xfff4e6); meringue(b, [x, top, z], wide * 1.12, wide * 2.6, r() * 6); }
  else {
    const tall = wide * 3.1;
    round(b, [x, top - 0.1, z], wide * 1.24, 0.06, tall, 12, () => PAINT.roof, pick(r, WAFFLE), 0.35, 1);
    icing(b, r, [x, top, z], wide * 1.2, 0.8, pick(r, ICING));
    cherry(b, lamps, [x, top + tall - 0.35, z], wide * 0.2, 0xffc23a);
  }
}

/** A waffle roof with its gable to the water, and beads of icing along the edge. */
function gable(b: Town, x: number, y: number, z: number, w: number, d: number, h: number, hex: number, wall: number, edge: number) {
  const l = x - w / 2 - 0.4, q = x + w / 2 + 0.4, f = z + d / 2 + 0.4, k = z - d / 2, t = y + h, wide = Math.min(1, w / 5);
  b.quad([[q, y, f], [q, y, k], [x, t, k], [x, t, f]], PAINT.roof, hex, 1.7, { lit: false });
  b.quad([[l, y, k], [l, y, f], [x, t, f], [x, t, k]], PAINT.roof, hex, 1.7, { lit: false });
  b.quad([[l + 0.3, y, f - 0.3], [q - 0.3, y, f - 0.3], [x, t - 0.1, f - 0.3], [x, t - 0.1, f - 0.3]], PAINT.plaster, wall, 2, { lit: false });
  const n = Math.ceil(Math.hypot(w / 2, h) / 0.62);
  for (const s of [-1, 1]) for (let i = 0; i <= n; i++) {
    const c = i / n, size = 0.34 + 0.1 * (i % 2);
    b.fine.add(paint(lathe([[0, -size], [size, 0], [0, size]], x + s * (w / 2 + 0.4) * (1 - c), y + h * c + 0.05, f, 6), () => blend(edge, 0xffffff, 0.3), () => 0.3));
  }
  if (w > 3) { const r = 0.24 * wide + 0.3; b.fine.add(paint(lathe([[0, -0.1], [r, -0.1], [0, 0]], 0, 0, 0, 12).rotateX(PI / 2).translate(x, y + h * 0.4, f - 0.2), () => blend(0xffd27a, 0xffd27a, 0), () => 1)); }
}

/** Colored sugar in the front of the cathedral: two rings of petals and a lamp behind them. */
function rose(b: Town, lamps: Lamp[], x: number, y: number, z: number, size: number) {
  const at = (r: number, a: number, dz = 0): Place => [x + cos(a) * r * size, y + sin(a) * r * size, z + dz], n = 12;
  for (let k = 0; k < 24; k++) { const a = (k / 24) * TURN, c = ((k + 1) / 24) * TURN; b.quad([at(1.16, a, -0.1), at(1.16, c, -0.1), at(0.97, c, 0.25), at(0.97, a, 0.25)], PAINT.white, 0xfff6ea, 0.35, { lit: false }); b.quad([at(0.98, a, -0.02), at(0.98, c, -0.02), at(0, c, -0.02), at(0, a, -0.02)], PAINT.white, 0x5a1c34, 0.1, { lit: false }); }
  for (let k = 0; k < n; k++) {
    const a = (k / n) * TURN, w = (TURN / n) * 0.43, tone = [0xff2a5c, 0xffb02c, 0x3fe8b0][k % 3], inner = [0xffe07a, 0xb070ff, 0xff7a3c][k % 3];
    b.quad([at(0.58, a - w * 0.8), at(0.93, a - w), at(0.93, a + w), at(0.58, a + w * 0.8)], PAINT.white, tone, 1.35, { lit: false });
    b.quad([at(0.22, a - w * 0.7), at(0.53, a - w), at(0.53, a + w), at(0.22, a + w * 0.7)], PAINT.white, inner, 1.35, { lit: false });
  }
  for (let k = 0; k < 10; k++) b.quad([at(0.18, (k / 10) * TURN, 0.02), at(0.18, ((k + 1) / 10) * TURN, 0.02), at(0, 0, 0.02), at(0, 0, 0.02)], PAINT.white, 0xfff0b0, 1.6, { lit: false });
  lamps.push([x, y, z + 1.5, size * 2.6, 0xffa050, 0.55]);
}

function cathedral(b: Town, r: Rand, lamps: Lamp[]) {
  const z = -27, windows = (style: number) => () => PAINT.window + style * EVENINGS + 2 + Math.floor(r() * 6);
  let y = 3.4;
  b.far = 0.12;
  b.street = y;
  // Four rounds of cake, each with its own dough, its windows, and icing on the edge.
  for (const [wide, floors, style, hex, top, next] of [[11.4, 2, 1, 0xe89a5c, 0xfff4e6, 8.6], [8.4, 2, 2, 0xf6cfa4, 0xff8aa4, 5.8], [5.6, 2, 1, 0xd07a4c, 0xfff4e6, 3.4], [3.3, 1, 0, 0xffe2c0, 0x8ff0c8, 0]] as const) {
    const n = Math.round((wide * TURN) / 2.5), tall = 3;
    for (let j = 0; j < floors; j++) round(b, [0, y + j * tall, z], wide, wide, tall, n, windows(j ? 0 : style), hex, 1.2);
    y += floors * tall;
    b.add(paint(lathe([[wide + 0.02, 0], [next, 0.25], [0, 0.26]], 0, y, z, 28), () => blend(top, 0xffffff, 0.2), () => 0.12));
    icing(b, r, [0, y, z], wide, 1.7, top);
    // Dollops with a light on each stand around the edge.
    if (next) for (let k = -3; k <= 3; k++) { const a = k * 0.42, m = (wide + next) / 2; meringue(b, [sin(a) * m, y + 0.2, z + cos(a) * m], 0.85, 1.9, k, k % 2 ? 0xffd8dc : 0xfff6ea); cherry(b, lamps, [sin(a) * m, y + 1.7, z + cos(a) * m], 0.3, pick(r, FRUIT)); }
  }
  meringue(b, [0, y - 0.2, z], 4.3, 10.5, 1);
  cherry(b, lamps, [0.4, y + 9.7, z], 0.75);
  lamps.push([0, y + 4, z + 5, 11, 0xffb070, 0.3]);
  // The front: a gable of gingerbread with the great window, a door full of light, and two canes.
  const f = z + 12.6;
  b.far = 0; b.street = 1.2;
  b.quad([[-5.4, 1.2, f], [5.4, 1.2, f], [5.4, 10, f], [-5.4, 10, f]], PAINT.plaster, 0xd88a50, 0.5);
  b.quad([[-5.4, 10, f], [5.4, 10, f], [0.02, 17.4, f], [-0.02, 17.4, f]], PAINT.plaster, 0xd88a50, 0.5);
  for (const s of [-1, 1]) {
    b.box(s * 5.6, 1.2, f - 0.4, 1, 9.4, 1.6, 0xfff0e0);
    // Icing along both slopes of the gable.
    for (let k = 0; k < 11; k++) { const t = (k + 0.5) / 11; b.fine.add(paint(lathe([[0, -0.6], [0.62, -0.3], [0.7, 0.1], [0.4, 0.5], [0, 0.62]], s * mix(5.7, 0.1, t), mix(10.2, 17.6, t), f + 0.1, 9), () => blend(0xfff6ea, k % 2 ? 0xff9ab0 : 0xfff6ea, 0.8), () => 0.25)); }
    cane(b, [s * 7.2, 1, f + 1.6], 12.5, -s, 0.46);
    lamps.push([s * 5, 11.6, f + 2, 2.6, 0xffd08a, 0.5]);
  }
  cherry(b, lamps, [0, 17.7, f + 0.1], 0.6);
  rose(b, lamps, 0, 9.4, f + 0.2, 3.5);
  b.quad([[-1.7, 1.2, f + 0.15], [1.7, 1.2, f + 0.15], [1.7, 4.6, f + 0.15], [-1.7, 4.6, f + 0.15]], PAINT.shop + 2, 0xffffff, 1.4);
  lamps.push([0, 2.6, f + 2.4, 3.6, 0xffb45a, 0.55]);
  for (const [x, dz, wide, floors, roof, hex, style] of [[-9.6, 7, 1.9, 4, "cone", 0xf6cfa4, 1], [9.6, 7, 1.9, 4, "cone", 0xf6cfa4, 1], [-14.2, 1, 2.3, 5, "cream", 0xe89a5c, 3], [14.4, 1, 2.3, 5, "cone", 0xf2a8a0, 3], [-18.6, -5, 2, 6, "cone", 0xffe2c0, 1], [19, -5, 2.2, 6, "cream", 0xd88a50, 1]] as const) tower(b, r, lamps, [x, 1, z + dz], wide, floors, roof, hex, style);
}

/** Hills of layer cake. Each step says: middle, height of its top, half width. */
const HILLS = [[-38, 4.6, 21, -30], [-41, 9.4, 15.5, -36], [-44, 14.2, 10, -42], [40, 4.4, 22, -30], [43, 9, 16.5, -36], [41, 13.4, 11.5, -42], [45, 17.6, 6.5, -47]] as const;
function hills(b: Town, r: Rand, lamps: Lamp[]) {
  for (const [i, [x, top, wide, z]] of HILLS.entries()) {
    const sponge = [0x8a4a2a, 0xd8904c, 0x6a2c1c][i % 3], cream = pick(r, [0xffe2c4, 0xff8aa4, 0xffd89a]), low = -2, tall = top - low;
    b.far = 0.15 + 0.1 * (i % 3);
    // Sponge, cream, sponge: bands that follow the height.
    const g = lathe([[wide * 1.02, 0], [wide * 1.02, tall * 0.42], [wide * 1.01, tall * 0.42], [wide * 1.01, tall * 0.56], [wide, tall * 0.56], [wide, tall], [0, tall]], 0, 0, 0, 48).scale(1, 1, 0.5).translate(x, low, z);
    b.add(paint(g, (px, py) => { const q = (py - low) / tall; return q > 0.415 && q < 0.565 ? blend(cream, 0xffffff, 0.1) : blend(sponge, 0x3a1410, 0.35 * lumps(px * 0.6, py * 0.9, 0, 2) + 0.15); }, (_x, py) => { const q = (py - low) / tall; return q > 0.415 && q < 0.565 ? 0.16 : 0.03; }));
    icing(b, r, [x, top, z], wide, 1.9, pick(r, ICING), 0.5);
    // Houses along the front edge.
    for (let k = -4; k <= 4; k++) {
      const a = (k + between(r, -0.2, 0.2)) * 0.3, hx = x + sin(a) * wide * 0.82, hz = z + cos(a) * wide * 0.41 - 1.4, bays = 1 + Math.floor(r() * 2.3), color = pick(r, DOUGH);
      if (Math.abs(hx) < 21 || r() < 0.14) continue;
      b.street = top;
      if (r() < 0.24) { tower(b, r, lamps, [hx, top - 0.2, hz], between(r, 1.2, 1.7), 2 + Math.floor(r() * 2), pick(r, ["cone", "cream", "macaron"] as const), color, pick(r, [1, 3])); continue; }
      const up = b.block(r, hx, top - 0.2, hz, bays, 1 + Math.floor(r() * 2.4), 1, color, Math.floor(r() * 4), 0.95);
      gable(b, hx, up, hz, bays * 2.3, 2.6, between(r, 1.8, 2.8), pick(r, WAFFLE), color, pick(r, ICING));
      if (r() < 0.4) lamps.push([hx, top + 1.4, hz + 2, 1.7, 0xffb45a, 0.35]);
    }
  }
  b.far = 0.1; b.street = 17.6;
  macarons(b, r, [45, 17.6, -46], 3.4, 4);
  tower(b, r, lamps, [-44, 14, -41], 2.6, 4, "cream", 0xffe2c0, 1);
}

/** The front row: sweet shops with striped awnings, and canes with lamps along the water. */
function promenade(b: Town, r: Rand, lamps: Lamp[]) {
  b.far = 0; b.street = 1.2;
  for (let x = -52; x < 53;) {
    const bays = 2 + Math.floor(r() * 2.4), w = bays * 2.3, cx = x + w / 2, z = -9.4 - r() * 2;
    x += w + (r() < 0.35 ? between(r, 1.4, 3) : 0.3);
    if (Math.abs(cx) < 9.5) continue;
    const color = pick(r, DOUGH), floors = 1 + Math.floor(r() * 2.3), top = b.shop(r, cx, 1.2, z, bays, 2, color, lamps), y = b.block(r, cx, top, z, bays, floors, 2, color, Math.floor(r() * 4), 0.85, r() < 0.4 ? 1 : 0), kind = r();
    if (kind < 0.5) { const h = between(r, 2.4, 3.4); gable(b, cx, y, z, w, 4.6, h, pick(r, WAFFLE), color, pick(r, ICING)); cherry(b, lamps, [cx, y + h - 0.1, z + 2.6], 0.36, pick(r, FRUIT)); }
    else if (kind < 0.75) for (let k = 0; k < bays; k++) meringue(b, [cx - w / 2 + (k + 0.5) * 2.3, y - 0.1, z], 1.25, between(r, 2, 3), k * 2, k % 2 ? 0xffd0d8 : 0xfff6ea);
    else macarons(b, r, [cx, y, z], Math.min(w * 0.42, 2.4), 2 + Math.floor(r() * 2));
  }
  for (let i = 0; i < 18; i++) {
    const x = -51 + i * 6;
    if (Math.abs(x) < 5) continue;
    const side = i % 2 ? 1 : -1, tone = [0xffd08a, 0xff8aa4, 0x9affd8][i % 3];
    cane(b, [x, 0.9, -4.2], 4.4, side, 0.16, i % 3 === 2 ? 0x18a070 : 0xe0203c);
    b.fine.add(paint(lathe([[0, -0.5], [0.34, -0.3], [0.4, 0.05], [0.2, 0.36], [0, 0.4]], x + side * 1.42, 3.9, -4.2, 8), () => blend(tone, 0xffffff, 0.4), () => 1));
    lamps.push([x + side * 1.42, 3.9, -3.9, 1.9, tone, 0.5]);
  }
}

/** A jetty of wafer on sticks of rock candy. Its lamps also shine under water. */
function jetty(b: Town, lamps: Lamp[]) {
  const deck = 1.7;
  b.far = 0; b.street = 1.2;
  for (let i = 0; i < 9; i++) {
    const z = 30 - i * 4;
    b.fine.quad([[-2.6, deck, z + 4], [2.6, deck, z + 4], [2.6, deck, z], [-2.6, deck, z]], PAINT.planks, 0xffe0b8, 0.2);
    for (const s of [-1, 1]) {
      b.fine.box(s * 2.55, deck - 0.5, z + 2, 0.2, 0.55, 4, 0xfff0dc);
      b.fine.add(paint(tube([v(s * 2.3, deck, z), v(s * 2.35, -4, z), v(s * 2.5, -13, z)], () => 0.26, 6, 12), (_x, y) => (sin(y * 3) > 0 ? blend(0xe0203c, 0x6a1a3a, smooth(0, -9, y)) : blend(0xfff4e8, 0x8a5a7a, smooth(0, -9, y)))));
      cane(b, [s * 2.4, deck, z], 2.9, -s, 0.1, i % 2 ? 0x18a070 : 0xe0203c);
      lamps.push([s * 1.7, deck + 2.3, z, 1.5, i % 2 ? 0xff9ab0 : 0xffc061, 0.3]);
      if (i % 2 === 0) lamps.push([s * 2.4, -2.2, z, 2.4, 0xffa050]);
    }
  }
}

/** The coast goes on to both sides, low and pale, until the haze takes it. */
function coast(b: Town) {
  const high = (x: number, k: number) => (2.5 + 5 * Math.pow(0.5 + 0.5 * sin(x * 0.021 + k), 2) + 2 * Math.abs(sin(x * 0.057 + k * 2)) + 0.7 * sin(x * 0.19)) * (1 - smooth(330, 520, Math.abs(x))) + 6 * (1 - smooth(60, 150, Math.abs(x)));
  for (const [k, z, hex, step] of [[0.4, -96, 0xa86a94, 14], [2.2, -74, 0x6a3058, 11]] as const) for (let x = -528; x < 528; x += step) {
    const grow = k > 1 ? 0.72 : 1.35, y0 = Math.max(high(x, k) * grow, -1), y1 = Math.max(high(x + step, k) * grow, -1);
    b.quad([[x, -2.5, z], [x + step, -2.5, z], [x + step, y1, z - 5], [x, y0, z - 5]], PAINT.white, hex, k > 1 ? 0.1 : 0.22, { lit: false });
    if (k > 1 && Math.abs(x) > 74 && Math.abs(x) < 300 && Math.floor(x * 7.3) % 3 === 0) b.box(x, y0 * 0.45, z + 1, 0.9, 0.7, 0.2, 0xffc070, 1);
  }
}
/** Beach and streets of sugar. At the water it is wet and holds the light of the lamps. */
function shore() {
  const g = new PlaneGeometry(190, 70, 80, 24).rotateX(-PI / 2).translate(0, 0, -27), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = clamp((8 - p.getZ(i)) / 70), z = 8 - 70 * (0.35 * t + 0.65 * t * t), x = p.getX(i), edge = z + 1.6 * sin(x * 0.12) + 0.5 * sin(x * 0.5);
    p.setZ(i, z);
    p.setY(i, mix(mix(-2.4, 1.15, smooth(7, -3.5, edge)) + 0.1 * lumps(x * 0.6, 0, z * 0.6, 2) * smooth(-6, -2, z), -2.6, smooth(66, 93, Math.abs(x) + 3 * sin(z * 0.2))));
  }
  g.computeVertexNormals();
  const wet = new Color(), lamp = new Color(2.3, 1.0, 0.5);
  return paint(g, (x, y) => {
    const near = Math.abs(((x + 51) % 6) - 3) / 3, stripe = Math.pow(near, 3) * 0.9 + 0.1 * sin(x * 2.3) + 0.12;
    wet.setRGB(0.55, 0.28, 0.38).lerp(lamp, clamp(stripe) * 0.75);
    return blend(0xc08a88, 0xffe4cc, smooth(0.1, 0.9, y)).lerp(wet, (1 - smooth(0.3, 0.75, y)) * 0.85);
  });
}

/** Balloons: a round gum in a net of icing, with a basket of wafer. */
const BALLOONS = [[-27, 25, -26, 1.5], [-15.5, 33, -36, 1.05], [22, 30, -30, 1.3], [32, 38, -42, 0.9], [-52, 27, -40, 1.1], [54, 24, -30, 1.35], [12.5, 41, -40, 0.75]] as const;
function balloon() {
  const parts = [paint(lathe([[0.35, -2.3], [1.0, -1.5], [1.75, -0.4], [2.0, 0.6], [1.7, 1.6], [0.95, 2.25], [0, 2.45]], 0, 0, 0, 20), (x, y, z) => { const k = Math.floor(((Math.atan2(z, x) / TURN + 1) % 1) * 10 + 0.02) % 2; return blend(0xffffff, 0xffe8d8, k ? 0.05 : 1).multiplyScalar(k ? 1 : 0.62 + 0.1 * y); }, (_x, y) => 0.85 - 0.12 * y)];
  parts.push(paint(lathe([[0, -4.1], [0.55, -4.1], [0.62, -3.3], [0.5, -3.3], [0.5, -3.4], [0, -3.4]], 0, 0, 0, 10), () => blend(0xb8743c, 0xe8b070, 0.4), () => 0.3));
  for (const [x, z] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) parts.push(paint(tube([v(x * 0.55, -3.4, z * 0.55), v(x * 0.7, -2.5, z * 0.7), v(x * 1.0, -1.5, z * 1.0)], () => 0.035, 3, 3), () => blend(0xfff0dc, 0xfff0dc, 0)));
  const b = new Builder();
  b.add(join(parts));
  return b.build();
}

/** Keep every triangle that faces any point in the range of the arrival camera. */
const EYE_X = 12, EYE_Y = 16, EYE_Z = 35;
function fromWater(shape: BufferGeometry) {
  const p = shape.attributes.position, indices = shape.index!, a = new Vector3(), b = new Vector3(), c = new Vector3(), visible: number[] = [];
  for (let i = 0; i < indices.count; i += 3) {
    const first = indices.getX(i), second = indices.getX(i + 1), third = indices.getX(i + 2);
    a.fromBufferAttribute(p, first);
    const { x, y, z } = b.fromBufferAttribute(p, second).sub(a).cross(c.fromBufferAttribute(p, third).sub(a));
    // For a face pointing back, the nearest z and the best x and y maximize its facing dot product.
    if (z > 0 || EYE_X * Math.abs(x) + EYE_Y * Math.abs(y) + (EYE_Z - a.z) * z > x * a.x + y * a.y) {
      visible.push(first, second, third);
    }
  }
  const front = new BufferGeometry().setIndex(visible);
  for (const [name, attribute] of Object.entries(shape.attributes)) front.setAttribute(name, attribute);
  return front;
}

export function candyTown(trim?: (g: BufferGeometry) => void): Skyline {
  const lamps: Lamp[] = [], r = random(41), group = new Group(), look = toy({ map: paintPastry(4), mask: "glow", vertexColors: true, glow: 1.1, gloss: 0.3, rim: 0xff9ac0, far: true });
  const main = new Town();
  cathedral(main, r, lamps);
  hills(main, r, lamps);
  promenade(main, r, lamps);
  coast(main);
  main.add(shore());
  jetty(main, lamps);
  const buildings = main.build(), details = main.fine.build();
  trim?.(buildings); trim?.(details);
  const frontBuildings = fromWater(buildings), frontDetails = fromWater(details);
  const houses = new Mesh(buildings, look), near = new Mesh(details, look), balloons = new InstancedMesh(balloon(), look, BALLOONS.length), tones = [0xff4a6a, 0xffa83c, 0x4fe8b0, 0xc08aff];
  BALLOONS.forEach((_, i) => balloons.setColorAt(i, new Color(tones[i % 4])));
  group.add(houses, near, balloons);
  for (const mesh of [houses, near, balloons]) mesh.frustumCulled = false;
  const m = new Matrix4(), at = new Vector3(), q = new Quaternion(), e = new Euler(), s = new Vector3();
  return {
    group,
    light: [0xff9a68, 1.1],
    update(frame, distance, night) {
      const { time } = frame, { z } = group.position, shine = mix(0.25, 1, night), eye = frame.camera.position;
      const arrivingOnLow = frame.swim.phase === "arrival" && !frame.show && sea.rich.value === 0;
      const front = arrivingOnLow && eye.z - z >= EYE_Z && Math.abs(eye.x) <= EYE_X && Math.abs(eye.y) <= EYE_Y;
      BALLOONS.forEach(([x, y, bz, size], i) => {
        at.set(x + 1.2 * sin(time * 0.11 + i * 2), y + 0.9 * sin(time * 0.37 + i * 1.7), bz);
        balloons.setMatrixAt(i, m.compose(at, q.setFromEuler(e.set(0, time * 0.1 + i, 0.05 * sin(time * 0.5 + i))), s.setScalar(size)));
        // The flame in it breathes.
        glows.addFar(at.x, at.y - size, z + bz + 2 * size, 3.6 * size, tones[i % 4], (0.42 + 0.14 * sin(time * 1.3 + i * 2.1)) * shine);
      });
      balloons.instanceMatrix.needsUpdate = true;
      near.visible = distance < 260;
      houses.geometry = front ? frontBuildings : buildings;
      near.geometry = front ? frontDetails : details;
      // Far away the lamps melt into one shine, so fewer and larger ones are enough.
      const skip = distance > 160 ? 3 : 1, grow = 1 + smooth(60, 300, distance) * 2.5;
      for (let i = 0; i < lamps.length; i += skip) {
        const [x, y, lz, radius, color, power = 0.6] = lamps[i];
        glows.addFar(x, y, z + lz, radius * grow, color, (y < 0 ? 0.4 : power) * shine);
      }
    },
  };
}
