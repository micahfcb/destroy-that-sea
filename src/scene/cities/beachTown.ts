/** The town at the end of the first sea: hotels with lit windows, a pier with lamps, a lighthouse, palms and a big wheel. */
import { BoxGeometry, BufferGeometry, Color, Float32BufferAttribute, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, PlaneGeometry, TorusGeometry, Vector2, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mix, smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import { between, pick, random } from "../random.ts";
import { blade, blend, join, lumps, paint, stone, tube } from "../shapes.ts";
import type { Skyline } from "./look.ts";

const WALLS = [0xff9a86, 0xffe3b0, 0x9fe6d6, 0x9ecbff, 0xffc46b, 0xf6b3d6, 0xfff4e2];
const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
/** Lamps that shine as soft sprites: x, y, z, radius, color. */
type Lamp = [number, number, number, number, number];

function box(x: number, y: number, z: number, w: number, h: number, d: number, round: number, color: number, glow = 0) {
  const g = (round ? new RoundedBoxGeometry(w, h, d, 1, round) : new BoxGeometry(w, h, d)).translate(x, y, z);
  const dark = new Color(color).multiplyScalar(0.62);
  return paint(g, (_x, py) => blend(color, color, 0).lerp(dark, 1 - smooth(y - h / 2, y + h / 2, py)), () => glow);
}

/** Many small flat panes in one geometry. */
function panes(list: [x: number, y: number, z: number, w: number, h: number, color: number, glow: number][]) {
  const pos: number[] = [], normal: number[] = [], color: number[] = [], glow: number[] = [], index: number[] = [];
  for (const [x, y, z, w, h, c, shine] of list) {
    const k = pos.length / 3;
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      pos.push(x + i * w / 2, y + j * h / 2, z); normal.push(0, 0, 1);
      blend(c, c, 0).toArray(color, color.length); glow.push(shine);
    }
    index.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  const g = new BufferGeometry();
  for (const [name, data, size] of [["position", pos, 3], ["normal", normal, 3], ["color", color, 3], ["aGlow", glow, 1]] as const) g.setAttribute(name, new Float32BufferAttribute(data, size));
  g.setIndex(index);
  return g;
}

function houses(lamps: Lamp[]) {
  const r = random(52), parts: BufferGeometry[] = [], windows: Parameters<typeof panes>[0] = [];
  const house = (x: number, z: number, w: number, h: number, d: number, color: number, base = 1.2) => {
    parts.push(box(x, base + h / 2, z, w, h, d, Math.min(w, h) * 0.16, color));
    parts.push(box(x, base + h + 0.12, z, w * 0.9, 0.5, d * 0.9, 0, pick(r, [0xff6f61, 0xffffff, 0x3fb8c9])));
    const across = Math.max(2, Math.round(w / 1.25)), up = Math.max(1, Math.round((h - 1.4) / 1.35));
    for (let j = 0; j < up; j++) for (let i = 0; i < across; i++) {
      const lit = r() < 0.72;
      windows.push([x - w / 2 + (i + 0.5) * (w / across), base + 1.7 + j * 1.35, z + d / 2 + 0.03, (w / across) * 0.56, 0.8, lit ? pick(r, [0xffcf6a, 0xffb84d, 0xffe6a3]) : 0x4a86b8, lit ? between(r, 0.6, 1) : 0.05]);
    }
    if (h < 7) {
      // Shops at the promenade have a striped awning and a bright front.
      for (let i = 0; i < 6; i++) windows.push([x - w / 2 + (i + 0.5) * (w / 6), base + 1.75, z + d / 2 + 0.5, w / 6, 0.55, i % 2 ? 0xffffff : 0xff5f57, 0.12]);
      lamps.push([x, base + 1.2, z + d / 2 + 0.7, 2.2, 0xffb04d]);
    }
  };
  for (let i = 0; i < 12; i++) { const x = -47 + i * 8.6 + between(r, -1, 1); if (Math.abs(x) > 5) house(x, -9 - r() * 2, between(r, 4.6, 6.6), between(r, 3.6, 5.8), 4.5, pick(r, WALLS)); }
  for (let i = 0; i < 11; i++) { const x = -50 + i * 10 + between(r, -1.5, 1.5); if (Math.abs(x) > 9) house(x, -20 - r() * 4, between(r, 5.5, 8.5), between(r, 10, 21) * (1 - Math.abs(x) / 130), 6, pick(r, WALLS), 1.6); }
  // The middle stays open, so that the wheel stands against the sky.
  for (let i = 0; i < 9; i++) if (i !== 4) house(-54 + i * 13.5 + between(r, -2, 2), -34, between(r, 6, 9), between(r, 14, 27) * (1 - Math.abs(i - 4) / 9), 6, pick(r, [0x8fa8e0, 0xb7a0e0, 0xe0a8c0]), 3);
  parts.push(panes(windows));
  return parts;
}

function pier(lamps: Lamp[]) {
  const parts: BufferGeometry[] = [], x = -17, deck = 1.9;
  parts.push(box(x, deck, 14, 5, 0.4, 44, 0, 0xc99a6b));
  for (let i = 0; i < 10; i++) for (const side of [-1, 1]) {
    const z = 34 - i * 4.4, px = x + side * 2.1;
    parts.push(paint(tube([v(px, deck, z), v(px + side * 0.1, -4, z), v(px + side * 0.25, -13, z)], () => 0.24, 6, 4), (_x, y) => blend(0x4f5f58, 0xa87a55, smooth(-3, 1, y))));
    parts.push(paint(tube([v(px, deck, z), v(px, deck + 1.3, z), v(px, deck + 2.6, z)], () => 0.07, 5, 2), () => blend(0xffffff, 0xffffff, 0)));
    parts.push(paint(stone(1, 1, 0, 1).scale(0.22, 0.22, 0.22).translate(px, deck + 2.6, z), () => blend(0xffe9a8, 0xffe9a8, 0), () => 1));
    lamps.push([px, deck + 2.8, z, 1.5, 0xffc061]);
    // A second row of lamps under water, so the town already shines into the sea.
    if (i % 2 === 0) lamps.push([px, -2.2, z, 2.4, 0xffa64d]);
  }
  // A round house with a pointed roof at the head of the pier.
  parts.push(paint(new LatheGeometry([[2.1, 0], [2.1, 2.2], [2.9, 2.3], [1.5, 3.5], [0.25, 4.6], [0, 5.2]].map(([a, b]) => new Vector2(a, b)), 16).translate(x, deck + 0.2, 31), (px, y, z) => {
    if (y < deck + 2.3) return blend(0xfff1d8, 0xfff1d8, 0);
    return Math.sin(Math.atan2(z - 31, px - x) * 8) > 0 ? blend(0xff5f57, 0xff5f57, 0) : blend(0xffffff, 0xffffff, 0);
  }));
  return parts;
}

function lighthouse(lamps: Lamp[]) {
  const x = 27, z = 4, parts: BufferGeometry[] = [paint(stone(3, 6, 0.25, 0.4).scale(5, 3.4, 4.4).translate(x, -1.2, z), (_x, y) => blend(0x5a5672, 0xb7a6a0, smooth(-1, 2.4, y)))];
  const rows = 28, profile = Array.from({ length: rows + 1 }, (_, i) => new Vector2(mix(1.7, 0.95, i / rows), (i / rows) * 11));
  parts.push(paint(new LatheGeometry(profile, 16).translate(x, 1.2, z), (_x, y) => (Math.floor((y - 1.2) / 2.2) % 2 ? blend(0xff4f4a, 0xff4f4a, 0) : blend(0xfffaf0, 0xfffaf0, 0))));
  parts.push(box(x, 12.4, z, 2.7, 0.35, 2.7, 0.15, 0x33415e), box(x, 13.4, z, 1.3, 1.7, 1.3, 0.5, 0xfff0b0, 1));
  parts.push(paint(new LatheGeometry([[1.25, 0], [0.8, 0.7], [0, 1.2]].map(([a, b]) => new Vector2(a, b)), 14).translate(x, 14.2, z), () => blend(0xff4f4a, 0xff4f4a, 0)));
  lamps.push([x, 13.4, z, 7, 0xffe08a]);
  return parts;
}

function shore() {
  const g = new PlaneGeometry(170, 62, 44, 18).rotateX(-Math.PI / 2).translate(0, 0, -23), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i) + 1.6 * Math.sin(x * 0.12);
    const hill = smooth(-38, -54, z) * (6 + 5 * Math.sin(x * 0.07 + 1)) ;
    p.setY(i, mix(-2.4, 1.15, smooth(8, -4, z)) + hill + 0.12 * lumps(x * 0.6, 0, z * 0.6, 2));
  }
  g.computeVertexNormals();
  return paint(g, (_x, y, z) => (z < -39 ? blend(0x5fae6a, 0x3f8a72, smooth(3, 9, y)) : blend(0xd9b983, 0xffe9b8, smooth(-0.6, 0.8, y))));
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

export function beachTown(): Skyline {
  const lamps: Lamp[] = [], group = new Group(), look = toy({ vertexColors: true, glow: 0.85, gloss: 0.35, rim: 0x7d8cff, far: true });
  const town = new Mesh(join([shore(), ...houses(lamps), ...lighthouse(lamps), ...wheelFeet()]), look);
  /** Too small to see from far away. */
  const near = new Mesh(join([...pier(lamps), ...palms(), ...umbrellas()]), look);
  const ring = new Mesh(wheel(), look);
  ring.position.set(WHEEL.x, WHEEL.y, WHEEL.z);
  const cabins = new InstancedMesh(paint(stone(1, 1, 0, 1).scale(0.85, 0.8, 0.75).translate(0, -1.7, 0), (_x, y) => blend(0xffffff, 0xd8e4ff, smooth(0, -0.6, y)), (_x, y) => (y > -1.05 && y < -0.65 ? 1 : 0.1)), look, WHEEL.cabins);
  const colors = [0xff5f57, 0xffc53d, 0x3fc3e8, 0xff7ac0];
  for (let i = 0; i < WHEEL.cabins; i++) cabins.setColorAt(i, new Color(colors[i % 4]));
  group.add(town, near, ring, cabins);
  for (const mesh of [town, near, ring, cabins]) mesh.frustumCulled = false;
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
        const [x, y, lz, radius, color] = lamps[i];
        glows.addFar(x, y, z + lz, radius * grow, color, (y < 0 ? 0.4 : 0.6) * shine);
      }
    },
  };
}
