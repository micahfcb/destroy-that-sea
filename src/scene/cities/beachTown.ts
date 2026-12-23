/**
 * The town at the end of the first sea, in the last light: a promenade of small shops, hotels with stepped terraces and
 * balconies, houses that climb the hills on both sides, a church on the left hill, a pier, a lighthouse and a big wheel.
 * Three layers, each paler than the one in front.
 */
import { BufferGeometry, Color, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, PlaneGeometry, TorusGeometry, Vector2, Vector3 } from "three";
import { clamp, mix, smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import { between, pick, random } from "../random.ts";
import { blend, join, lumps, paint, stone, tube } from "../shapes.ts";
import type { Skyline } from "./look.ts";
import { Builder, type Lamp } from "./townBuild.ts";
import { PAINT, paintTown } from "./townPaint.ts";

const PLASTER = [0xfbeed6, 0xf4bf9c, 0xe99a7c, 0xf6d28e, 0xf3c6c4, 0xdfe6cc, 0xfff6e8, 0xe8b27a], TILES = [0xe07a50, 0xc9583f, 0xd98a5a];
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
/** Height of the land under a house. Two hills, and a valley between them for the wheel. */
const landAt = (x: number, z: number) => 1.2 + smooth(-20, -58, z) * (1 - 0.9 * smooth(44, 92, Math.abs(x) + 7 * Math.sin(z * 0.11 + x * 0.05))) * (5 + 27 * smooth(9, 48, Math.abs(x + 3)) + 1.5 * Math.sin(x * 0.21));

function box(b: Builder, x: number, y: number, z: number, w: number, h: number, d: number, color: number, glow = 0) { b.box(x, y - h / 2, z, w, h, d, color, glow); }

function town(b: Builder, lamps: Lamp[]) {
  const r = random(52);
  // The promenade: low houses, no two alike.
  for (let x = -50; x < 52;) {
    const bays = 2 + Math.floor(r() * 3), w = bays * 2.3, cx = x + w / 2, z = -8.5 - r() * 2.2;
    x += w + (r() < 0.3 ? between(r, 1.6, 3) : 0.25);
    if (Math.abs(cx) < 6.5 || Math.abs(cx - 27) < 3) continue;
    const color = pick(r, PLASTER), floors = 1 + Math.floor(r() * 2.4), top = b.shop(r, cx, 1.2, z, bays, 2, color, lamps);
    const y = b.block(r, cx, top, z, bays, floors, 2, color, Math.floor(r() * 4), 0.7, r() < 0.4 ? 1 : 0);
    const kind = r();
    if (kind < 0.45) b.roof(cx, y, z, w, 4.6, between(r, 1.3, 2.1), pick(r, TILES), r() < 0.45, color);
    else {
      // A roof to sit on, with a rail, a parasol or a small room.
      b.box(cx, y - 0.1, z + 2.3, w, 0.8, 0.16, color);
      if (kind < 0.75) b.block(r, cx - w * 0.2, y, z - 1, Math.max(1, bays - 2), 1, 1, pick(r, PLASTER), 2, 1);
      else b.tank(cx + w * 0.2, y, z - 0.6, 0.8);
      lamps.push([cx, y + 1, z + 1.6, 1.3, 0xffc870, 0.35]);
    }
  }
  // Hotels: each a stair of terraces, so the outline is never a box.
  b.far = 0.28;
  for (const [x, z, bays, steps, style, mark] of [[-40, -20, 5, [2, 1, 1], 2, "tank"], [-29, -23, 4, [4, 2], 0, "sign"], [-17.5, -19, 4, [3, 2], 1, "dome"], [15, -20, 5, [2, 2, 2], 2, "tank"], [26, -24, 4, [4, 2, 1], 0, "dome"], [38, -20, 5, [3, 1], 2, "roof"], [48, -23, 4, [3, 1], 1, "tank"]] as const) {
    const color = pick(r, PLASTER);
    b.street = landAt(x, z);
    let y = b.street - 0.4, wide: number = bays, shift = 0;
    for (const [i, floors] of steps.entries()) {
      y = b.block(r, x + shift, y, z - i * 0.9, wide, floors, 2, color, style, 0.85, style === 2 ? 1 : 2);
      if (i < steps.length - 1) { lamps.push([x + shift, y + 0.8, z + 2 - i * 0.9, 1.7, 0xffb45a, 0.4]); wide = Math.max(1, wide - (wide > 3 ? 2 : 1)); shift += (r() - 0.5) * 2.3; }
    }
    const w = wide * 2.3, cx = x + shift, cz = z - steps.length + 1;
    if (mark === "tank") b.tank(cx, y, cz, 1.1);
    else if (mark === "roof") b.roof(cx, y, cz, w, 4.6, 2.2, TILES[1], false, color);
    else if (mark === "dome") {
      b.block(r, cx, y, cz, 1, 1, 1, color, 1, 1);
      b.add(paint(new LatheGeometry([[1.5, 0], [1.42, 0.5], [1.05, 1.1], [0.5, 1.5], [0.12, 1.75], [0.1, 2.6], [0, 2.7]].map(([p, q]) => new Vector2(p, q)), 14).translate(cx, y + 2.84, cz), (_x, py) => blend(0x1f8f92, 0x7fd8c8, smooth(y + 3, y + 5, py))));
    } else {
      for (const dx of [-2.6, 2.6]) b.box(cx + dx, y, cz + 1, 0.12, 1.2, 0.12, 0x4a3a50);
      b.quad([[cx - 3.6, y + 0.8, cz + 1.1], [cx + 3.6, y + 0.8, cz + 1.1], [cx + 3.6, y + 2.6, cz + 1.1], [cx - 3.6, y + 2.6, cz + 1.1]], PAINT.sign, 0xffffff, 1.3, { wide: 4, lit: false });
      lamps.push([cx, y + 1.7, cz + 2, 4, 0xff7a5a, 0.3]);
    }
  }
  // Houses that climb the hills.
  b.far = 0.62;
  for (let row = 0; row < 5; row++) for (let i = 0; i < 13; i++) {
    const x = -57 + i * 9.4 + (row % 2) * 4.5 + between(r, -1.6, 1.6), z = -32 - row * 6.2 + between(r, -1.5, 1.5);
    // Behind the wheel stays the sky.
    if (Math.abs(x) < 13 - row * 1.2 || r() < 0.12) continue;
    const bays = 2 + Math.floor(r() * 2), color = pick(r, PLASTER), y = (b.street = landAt(x, z)) - 0.6;
    const top = b.block(r, x, y, z, bays, 1 + Math.floor(r() * 2.5), 1, color, Math.floor(r() * 2), 0.92);
    b.roof(x, top, z, bays * 2.3, 2.6, between(r, 1.1, 1.7), pick(r, TILES), r() < 0.4, color);
    if (r() < 0.3) lamps.push([x + 2, y + 1.6, z + 2, 1.5, 0xffb45a, 0.3]);
  }
  // The church on the left hill: a tall quiet shape that the eye finds first.
  const cx = -33, cz = -57, y = (b.street = landAt(cx, cz)) - 0.5;
  b.far = 0.5;
  b.block(r, cx + 4.6, y, cz, 3, 2, 2, 0xfff2dc, 1, 0.8);
  b.roof(cx + 4.6, y + 5.4, cz, 6.9, 4.6, 2.4, TILES[1], false, 0xfff2dc);
  const top = b.block(r, cx, y, cz, 1, 4, 1, 0xfff2dc, 1, 0.5);
  b.box(cx, top, cz, 1.7, 1.9, 1.7, 0xffcf80, 0.55);
  b.box(cx, top + 1.9, cz, 2.6, 0.3, 2.6, 0xfff2dc);
  b.add(paint(new LatheGeometry([[1.25, 0], [1.1, 0.8], [0.5, 1.9], [0.08, 3.4], [0, 3.5]].map(([p, q]) => new Vector2(p, q)), 10).translate(cx, top + 2.2, cz), () => blend(0x2f8f98, 0x6d5a9c, 0.35)));
  lamps.push([cx, top + 1, cz + 1.4, 4.5, 0xffc060, 0.5]);
  b.far = 0; b.street = 1.2;
  // A string of small lights along the whole promenade, hung from posts.
  for (let i = 0; i < 26; i++) {
    const x = -50 + i * 4;
    if (Math.abs(x - 27) < 3) continue;
    b.box(x, 1.1, -4.4, 0.1, 3, 0.1, 0x3a3550);
    b.box(x, 4.1, -4.4, 0.34, 0.34, 0.34, 0xffe2a0, 1);
    for (let k = 1; k < 6; k++) { const t = k / 6; b.box(x + t * 4, 4 - 3.2 * t * (1 - t), -4.4, 0.13, 0.13, 0.13, pick(r, [0xffd27a, 0xffb0c0, 0xfff0c0]), 1); }
    if (i % 2 === 0) lamps.push([x, 4.2, -4.2, 1.9, 0xffb85c, 0.5]);
  }
}

function pier(b: Builder, lamps: Lamp[]) {
  const parts: BufferGeometry[] = [], x = -17, deck = 1.9;
  box(b, x, deck, 14, 5, 0.4, 44, 0xb98a62);
  // Boards across the pier, and a rail on both sides.
  for (let i = 0; i < 11; i++) b.quad([[x - 2.5, deck + 0.22, 36 - i * 4], [x + 2.5, deck + 0.22, 36 - i * 4], [x + 2.5, deck + 0.22, 32 - i * 4], [x - 2.5, deck + 0.22, 32 - i * 4]], PAINT.planks, 0xd8a878, 0);
  for (const side of [-1, 1]) box(b, x + side * 2.35, deck + 1.05, 14, 0.1, 0.1, 44, 0xfff4e4);
  for (let i = 0; i < 10; i++) for (const side of [-1, 1]) {
    const z = 34 - i * 4.4, px = x + side * 2.1;
    parts.push(paint(tube([v(px, deck, z), v(px + side * 0.1, -4, z), v(px + side * 0.25, -13, z)], () => 0.24, 6, 4), (_x, y) => blend(0x4f5f58, 0xa87a55, smooth(-3, 1, y))));
    parts.push(paint(tube([v(px, deck, z), v(px, deck + 1.3, z), v(px, deck + 2.6, z)], () => 0.07, 5, 2), () => blend(0xffffff, 0xffffff, 0)));
    parts.push(paint(stone(1, 1, 0, 1).scale(0.22, 0.22, 0.22).translate(px, deck + 2.6, z), () => blend(0xffe9a8, 0xffe9a8, 0), () => 1));
    lamps.push([px, deck + 2.8, z, 1.5, 0xffc061]);
    // A second row of lamps under water, so the town already shines into the sea.
    if (i % 2 === 0) lamps.push([px, -2.2, z, 2.4, 0xffa64d]);
  }
  // A round house with a pointed roof at the head of the pier: striped cloth, and open sides full of light.
  const at = (k: number, radius: number, y: number) => [x + Math.sin((k / 12) * 6.2832) * radius, deck + 0.2 + y, 31 + Math.cos((k / 12) * 6.2832) * radius] as const;
  for (let k = 0; k < 12; k++) {
    const red = k % 2 ? 0xe8564a : 0xfff4e2;
    b.quad([at(k, 2.1, 0), at(k + 1, 2.1, 0), at(k + 1, 2.1, 2.3), at(k, 2.1, 2.3)], k % 3 ? PAINT.shop + (k % 8) : PAINT.planks, k % 3 ? 0xffffff : 0xf6e4cc, k % 3 ? 1 : 0.4);
    b.quad([at(k, 3, 2.1), at(k + 1, 3, 2.1), at(k + 1, 1.4, 3.6), at(k, 1.4, 3.6)], PAINT.white, red, 0.16);
    b.quad([at(k, 1.4, 3.6), at(k + 1, 1.4, 3.6), at(k + 1, 0.05, 5.6), at(k, 0.05, 5.6)], PAINT.white, red, 0.1);
  }
  lamps.push([x, deck + 1.6, 33.6, 3, 0xffb45a, 0.4]);
  return parts;
}

function lighthouse(b: Builder, lamps: Lamp[]) {
  const x = 27, z = 4, parts: BufferGeometry[] = [paint(stone(3, 6, 0.25, 0.4).scale(5, 3.4, 4.4).translate(x, -1.2, z), (_x, y) => blend(0x3a3450, 0x8a7470, smooth(-1, 2.4, y)))];
  const rows = 28, profile = Array.from({ length: rows + 1 }, (_, i) => new Vector2(mix(1.7, 0.95, i / rows), (i / rows) * 11));
  parts.push(paint(new LatheGeometry(profile, 16).translate(x, 1.2, z), (_x, y) => (Math.floor((y - 1.2) / 2.2) % 2 ? blend(0xff4f4a, 0xff4f4a, 0) : blend(0xfffaf0, 0xfffaf0, 0))));
  box(b, x, 12.4, z, 2.7, 0.35, 2.7, 0x33415e);
  box(b, x, 13.4, z, 1.3, 1.7, 1.3, 0xfff0b0, 1);
  // Three small windows on the way up, and the keeper's house at its foot.
  for (let i = 0; i < 3; i++) box(b, x - 0.2 + i * 0.1, 4.2 + i * 2.6, z + 1.45 - i * 0.2, 0.4, 0.7, 0.2, 0xffc46a, 1);
  parts.push(paint(new LatheGeometry([[1.25, 0], [0.8, 0.7], [0, 1.2]].map(([a, b]) => new Vector2(a, b)), 14).translate(x, 14.2, z), () => blend(0xff4f4a, 0xff4f4a, 0)));
  lamps.push([x, 13.4, z, 7, 0xffe08a]);
  return parts;
}

/** The coast goes on to both sides, low and pale, until the haze takes it. A few lights of people who live out there. */
function coast(b: Builder) {
  const high = (x: number, k: number) => (2.5 + 5 * Math.pow(0.5 + 0.5 * Math.sin(x * 0.021 + k), 2) + 2 * Math.sin(x * 0.057 + k * 2) + 0.7 * Math.sin(x * 0.19)) * (1 - smooth(330, 520, Math.abs(x))) + 6 * (1 - smooth(60, 150, Math.abs(x)));
  for (const [k, z, hex, step] of [[0.4, -96, 0x7a5f9a, 14], [2.2, -74, 0x4a3f74, 11]] as const) for (let x = -528; x < 528; x += step) {
    const grow = k > 1 ? 0.72 : 1.35, y0 = Math.max(high(x, k) * grow, -1), y1 = Math.max(high(x + step, k) * grow, -1);
    b.quad([[x, -2.5, z], [x + step, -2.5, z], [x + step, y1, z - 5], [x, y0, z - 5]], PAINT.white, hex, k > 1 ? 0.1 : 0.22, { lit: false });
    if (k > 1 && Math.abs(x) > 74 && Math.abs(x) < 300 && Math.floor(x * 7.3) % 3 === 0) b.box(x, y0 * 0.45, z + 1, 0.9, 0.7, 0.2, 0xffc070, 1);
  }
}

/** Sand, a wall of stone, the promenade, and the hills. Close to the water the sand is wet and holds the light of the lamps. */
function shore() {
  const g = new PlaneGeometry(190, 84, 95, 34).rotateX(-Math.PI / 2).translate(0, 0, -34), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    // Rows lie close together at the water and far apart on the hills.
    const t = clamp((8 - p.getZ(i)) / 84), z = 8 - 84 * (0.35 * t + 0.65 * t * t), x = p.getX(i), edge = z + 1.6 * Math.sin(x * 0.12) + 0.5 * Math.sin(x * 0.5);
    p.setZ(i, z);
    p.setY(i, z < -20 ? landAt(x, z) - 0.15 + 0.5 * lumps(x * 0.3, 0, z * 0.3, 2) * smooth(-24, -34, z) : mix(-2.4, 1.15, smooth(7, -3.5, edge)) + 0.1 * lumps(x * 0.6, 0, z * 0.6, 2) * smooth(-6, -2, z));
    // The land sinks into the sea on both sides, so from far away it is an island and not a wall.
    p.setY(i, mix(p.getY(i), -2.6, smooth(66, 93, Math.abs(x) + 3 * Math.sin(z * 0.2))));
  }
  g.computeVertexNormals();
  const wet = new Color(), lamp = new Color(2.3, 1.05, 0.38);
  return paint(g, (x, y, z) => {
    if (z < -30 || (z < -14 && Math.abs(x) > 60)) return blend(0x24483c, 0x4a4078, 0.2 + 0.5 * smooth(-34, -70, z));
    blend(0xb08a78, 0xf4d6a4, smooth(0.1, 0.9, y));
    // Stripes of light run from each lamp down to the water.
    const near = Math.abs(((x + 50) % 8) - 4) / 4, stripe = Math.pow(near, 3) * 0.9 + 0.1 * Math.sin(x * 2.3) + 0.12;
    wet.setRGB(0.55, 0.36, 0.42).lerp(lamp, clamp(stripe) * 0.75);
    return blend(0xb08a78, 0xf4d6a4, smooth(0.1, 0.9, y)).lerp(wet, (1 - smooth(0.3, 0.75, y)) * 0.85);
  });
}

function palms() {
  const r = random(61), parts: BufferGeometry[] = [];
  for (const x of [-38, -30, -24, -8.5, 7.5, 13, 19.5, 36, 43]) {
    const z = between(r, -5.5, -2.5), tall = between(r, 4.6, 7), lean = between(r, -1.2, 1.2);
    parts.push(paint(tube([v(x, 0.8, z), v(x + lean * 0.3, tall * 0.5, z), v(x + lean, tall, z)], (t) => 0.26 - t * 0.12, 6, 5), (_x, y) => blend(0x7a5638, 0xc39a6b, 0.5 + 0.5 * Math.sin(y * 8))));
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785 + r() * 0.3, out = v(Math.cos(a), 0, Math.sin(a));
      const leaf = tube([v(x + lean, tall, z), v(x + lean + out.x * 1.2, tall + 0.75, z + out.z * 1.2), v(x + lean + out.x * 2.5, tall - 0.5, z + out.z * 2.5)], (t) => 0.3 * Math.sin(Math.min(1, t * 1.1 + 0.12) * 3) + 0.03, 3, 3);
      parts.push(paint(leaf, (px, _y, pz) => blend(0x2f9a58, 0x8fdc5f, Math.hypot(px - x - lean, pz - z) / 2.6)));
    }
  }
  return parts;
}

function umbrellas() {
  const r = random(70), parts: BufferGeometry[] = [];
  for (let i = 0; i < 13; i++) {
    const x = -11 + i * 3.1 + between(r, -0.7, 0.7), z = between(r, -2.5, 1.2), color = pick(r, [0xff5f57, 0xffc53d, 0x3fc3e8, 0xff7ac0]);
    if (Math.abs(x - 27) < 6) continue;
    const top = new LatheGeometry([[1.25, 0], [0.8, 0.42], [0, 0.66]].map(([a, b]) => new Vector2(a, b)), 12).translate(x, 2, z);
    parts.push(paint(top, (px, _y, pz) => (Math.sin(Math.atan2(pz - z, px - x) * 6 + 0.26) > 0 ? blend(color, color, 0) : blend(0xffffff, 0xffffff, 0))));
    parts.push(paint(tube([v(x, 0.4, z), v(x, 1.3, z), v(x, 2.5, z)], () => 0.05, 4, 1), () => blend(0xffffff, 0xffffff, 0)));
  }
  return parts;
}

const WHEEL = { x: 0, y: 11.6, z: -13, r: 8.6, cabins: 12 };

function wheel() {
  const parts: BufferGeometry[] = [];
  for (const z of [-0.8, 0.8]) for (const [radius, thick] of [[WHEEL.r, 0.17], [WHEEL.r * 0.55, 0.1]]) parts.push(paint(new TorusGeometry(radius, thick, 6, 44).translate(0, 0, z), () => blend(0xffffff, 0xffffff, 0), () => 0.25));
  for (let i = 0; i < WHEEL.cabins; i++) {
    const a = (i / WHEEL.cabins) * 6.283, x = Math.cos(a) * WHEEL.r, y = Math.sin(a) * WHEEL.r;
    for (const z of [-0.8, 0.8]) parts.push(paint(tube([v(0, 0, z), v(x / 2, y / 2, z), v(x, y, z)], () => 0.075, 4, 1), () => blend(0xff8fb8, 0xff8fb8, 0), () => 0.35));
  }
  parts.push(paint(stone(2, 1, 0, 1).scale(0.9, 0.9, 1.3).translate(0, -0.9, 0), () => blend(0xffd34d, 0xffd34d, 0), () => 0.7));
  return join(parts);
}
function wheelFeet() {
  return [-1, 1].flatMap((side) => [-1.4, 1.4].map((z) => paint(tube([v(WHEEL.x, WHEEL.y, WHEEL.z + z), v(side * 2.4, WHEEL.y / 2, WHEEL.z + z * 1.2), v(side * 4.8, 0.6, WHEEL.z + z * 1.5)], () => 0.26, 6, 2), () => blend(0xf4f8ff, 0xf4f8ff, 0))));
}

/** Shapes without pictures look at the white one. */
function white(g: BufferGeometry) {
  const b = new Builder();
  b.add(g);
  return b.build();
}

export function beachTown(): Skyline {
  const lamps: Lamp[] = [], group = new Group(), map = paintTown(4), look = toy({ map, mask: "glow", vertexColors: true, glow: 1.1, gloss: 0.12, rim: 0x7d8cff, far: true });
  const main = new Builder(), small = new Builder();
  town(main, lamps);
  coast(main);
  for (const g of [shore(), ...lighthouse(main, lamps), ...wheelFeet()]) main.add(g);
  for (const g of [...pier(small, lamps), ...palms(), ...umbrellas()]) small.add(g);
  const houses = new Mesh(main.build(), look);
  /** Too small to see from far away. */
  const near = new Mesh(small.build(), look);
  const ring = new Mesh(white(wheel()), look);
  ring.position.set(WHEEL.x, WHEEL.y, WHEEL.z);
  const cabins = new InstancedMesh(white(paint(stone(1, 1, 0, 1).scale(0.85, 0.8, 0.75).translate(0, -1.7, 0), (_x, y) => blend(0xffffff, 0xd8e4ff, smooth(0, -0.6, y)), (_x, y) => (y > -1.05 && y < -0.65 ? 1 : 0.1))), look, WHEEL.cabins);
  const colors = [0xff5f57, 0xffc53d, 0x3fc3e8, 0xff7ac0];
  for (let i = 0; i < WHEEL.cabins; i++) cabins.setColorAt(i, new Color(colors[i % 4]));
  group.add(houses, near, ring, cabins);
  for (const mesh of [houses, near, ring, cabins]) mesh.frustumCulled = false;
  const m = new Matrix4();
  return {
    group,
    light: [0xffa050, 1.1],
    update(frame, distance, night) {
      const spin = frame.time * 0.16, { z } = group.position, shine = mix(0.25, 1, night);
      ring.rotation.z = spin;
      for (let i = 0; i < WHEEL.cabins; i++) {
        const a = spin + (i / WHEEL.cabins) * 6.283, x = WHEEL.x + Math.cos(a) * WHEEL.r, y = WHEEL.y + Math.sin(a) * WHEEL.r;
        cabins.setMatrixAt(i, m.makeTranslation(x, y, WHEEL.z));
        glows.addFar(x, y, z + WHEEL.z + 1, 1.7, i % 2 ? 0xff6fb8 : 0xffd36a, 0.75 * shine);
      }
      near.visible = distance < 260;
      cabins.instanceMatrix.needsUpdate = true;
      // Far away the lamps melt into one shine, so fewer and larger ones are enough.
      const skip = distance > 160 ? 3 : 1, grow = 1 + smooth(60, 300, distance) * 2.5;
      for (let i = 0; i < lamps.length; i += skip) {
        const [x, y, lz, radius, color, power = 0.6] = lamps[i];
        glows.addFar(x, y, z + lz, radius * grow, color, (y < 0 ? 0.4 : power) * shine);
      }
    },
  };
}
