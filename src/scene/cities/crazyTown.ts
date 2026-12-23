/**
 * The city of the crazy sea: a fair where all worlds have put up their houses side by side. From left to right ice, sweets,
 * the great wheel, machines, and a small volcano over beach houses. Striped tents and strings of colored lamps hold it together.
 */
import { Color, CylinderGeometry, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, PlaneGeometry, SphereGeometry, TorusGeometry, Vector2, Vector3, type BufferGeometry } from "three";
import { smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import { random, type Rand } from "../random.ts";
import { blend, join, lumps, paint, tube } from "../shapes.ts";
import { RAINBOW, rainbow, whirl } from "./crazyWhirl.ts";
import { aurora, igloo, spire } from "./iceTown.ts";
import type { Skyline } from "./look.ts";
import { Builder as Metal, dome, tower } from "./robotCity.ts";
import { paintRobotCity } from "./robotPaint.ts";
import { Builder, type Lamp } from "./townBuild.ts";
import { paintTown } from "./townPaint.ts";

const { sin, cos, PI } = Math, TURN = PI * 2, CREAM = 0xfff4ea;
const lathe = (outline: readonly (readonly [number, number])[], x: number, y: number, z: number, sides: number) => new LatheGeometry(outline.map(([r, h]) => new Vector2(r, h)), sides).translate(x, y, z);
const even = (hex: number) => () => blend(hex, hex, 0);

/** The great wheel: middle, radius, cabins, turns per second. */
const WHEEL = { y: 16.6, z: -15, wide: 12.6, cabins: 12, speed: 0.022 };

/** A tent of the fair: striped walls, a pointed striped roof, and a ball on its tip. */
function tent(b: Builder, lamps: Lamp[], x: number, z: number, wide: number, hex: number) {
  const n = 16, y = 1, wall = wide * 0.75, tip = wide * 1.25;
  const stripes = (glow: number) => [(px: number, _y: number, pz: number) => (Math.floor(((Math.atan2(px - x, pz - z) / TURN + 1) % 1) * n + 0.01) % 2 ? blend(hex, hex, 0) : blend(CREAM, CREAM, 0)), () => glow] as const;
  // Four corners for each stripe, so that the border between two colors stays sharp.
  const cone = (outline: readonly (readonly [number, number])[], glow: number) => { const g = lathe(outline, x, y, z, n * 4); b.add(paint(g, ...stripes(glow))); };
  cone([[wide, 0], [wide * 0.96, wall]], 0.3);
  cone([[wide * 1.16, wall - 0.35], [wide * 0.55, wall + tip * 0.42], [wide * 0.2, wall + tip * 0.75], [0.02, wall + tip]], 0.2);
  b.add(paint(new SphereGeometry(wide * 0.09, 10, 8).translate(x, y + wall + tip, z), even(0xffd860), () => 0.9));
  lamps.push([x, y + wall + tip, z, 1.5, 0xffd070, 0.7], [x, y + wall * 0.6, z + wide + 0.8, wide * 0.9, 0xffb060, 0.4]);
  for (let i = -3; i <= 3; i++) lamps.push([x + sin(i * 0.42) * wide * 1.18, y + wall - 0.4, z + cos(i * 0.42) * wide * 1.18, 0.8, RAINBOW[(i + 9) % 6], 0.6]);
}

/** Houses of sweets: whirls on sticks, muffins with cream, and canes. */
function sweets(b: Builder, small: Builder, r: Rand, lamps: Lamp[]) {
  for (const [x, z, wide, high] of [[-13.5, -10.5, 2.3, 11], [-19.5, -19, 3.3, 18], [-24.5, -11.5, 2, 9.5], [-12.4, -23, 2.8, 22]] as const) {
    b.add(paint(new CylinderGeometry(0.22, 0.26, high, 8, 12).translate(x, high / 2, z), (_x, y) => (sin(y * 2.4) > 0 ? blend(0xff4a6a, 0, 0) : blend(CREAM, 0, 0)), () => 0.2));
    b.add(whirl(4, 8).rotateZ(r() * 6).scale(wide, wide, wide * 1.4).translate(x, high + wide * 0.8, z));
    lamps.push([x, high + wide * 0.8, z + 1, wide * 1.7, 0xff9ad0, 0.36]);
  }
  for (const [x, z, s, cake, cream] of [[-17, -11, 2.6, 0xc8783c, 0xff8ab0], [-22.4, -14.5, 3.1, 0x8a4a2a, CREAM], [-16.6, -26, 4.2, 0xe0a060, 0x9af0d0]] as const) {
    b.add(paint(lathe([[s * 0.72, 0], [s, s * 1.5], [s * 1.06, s * 1.5]], x, 1, z, 28), (px, y, pz) => blend(cake, 0x3a1810, 0.3 + 0.3 * sin(Math.atan2(px - x, pz - z) * 14)).lerp(blend(0xffd090, 0, 0), 0.25 * smooth(s, 1, y)), () => 0.1));
    b.add(paint(lathe([[s * 1.1, 0], [s * 1.24, s * 0.3], [s * 0.96, s * 0.6], [s * 1.0, s * 0.74], [s * 0.62, s * 1.12], [s * 0.64, s * 1.24], [s * 0.2, s * 1.75], [0, s * 1.9]], x, 1 + s * 1.45, z, 24), (_x, y) => blend(0xb86a80, cream, smooth(s * 1.6, s * 2.6, y)), () => 0.22));
    b.add(paint(new SphereGeometry(s * 0.26, 12, 10).translate(x, 1 + s * 3.4, z), even(0xff2a48), () => 0.8));
    // Round windows all around the paper.
    for (let k = -2; k <= 2; k++) { const a = k * 0.5; small.add(paint(new SphereGeometry(s * 0.13, 8, 6).translate(x + sin(a) * s * 0.93, 1 + s * 0.85, z + cos(a) * s * 0.93), even(0xffd070), () => 1.1)); }
    lamps.push([x, 1 + s * 3.4, z + 0.4, s * 0.7, 0xff5a70, 0.6], [x, 1 + s * 0.9, z + s + 0.6, s, 0xffb050, 0.3]);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const x = s * (3.6 + i * 0.4), z = 18 - i * 6;
    small.add(paint(tube([new Vector3(x, 1, z), new Vector3(x, 3.4, z), new Vector3(x - s * 0.5, 4.2, z), new Vector3(x - s * 1.2, 4, z), new Vector3(x - s * 1.4, 3.4, z)], () => 0.17, 6, 16), (px, y) => (sin((y + px * s) * 6) > 0 ? blend(0xe4183c, 0, 0) : blend(CREAM, 0, 0)), () => 0.2));
    lamps.push([x - s * 1.4, 3.2, z, 1.4, RAINBOW[(i * 2 + (s > 0 ? 1 : 0)) % 6], 0.6]);
  }
}

/** Towers of ice behind a row of igloos. */
function frost(b: Builder, small: Builder, r: Rand, lamps: Lamp[]) {
  for (const [x, z, wide, high] of [[-40, -24, 3.2, 26], [-33.5, -26, 2.3, 19], [-46, -20, 2.2, 15], [-30, -17, 1.6, 12], [-51, -26, 1.8, 11]] as const) {
    spire(b, x, 0.6, z, wide, high, Math.round(x * 3));
    lamps.push([x, high * 0.25, z + wide + 0.6, wide * 1.6, 0xffb868, 0.32], [x, high - 0.6, z, 1.9, 0x9ff4ff, 0.6]);
  }
  for (const [x, z, s] of [[-31, -8, 2], [-36.5, -9, 2.7], [-43, -8.5, 2.2], [-49, -9.5, 2.6]] as const) igloo(small, r, x, 1, z, s, lamps);
}

const PEAK = { x: 43, z: -40, high: 27 };
/** A small volcano with glowing cracks, and in front of it beach houses under tiled roofs. */
function shore(b: Builder, small: Builder, r: Rand, lamps: Lamp[]) {
  const { x, z, high } = PEAK;
  const side = [[23, -1], [15, high * 0.3], [8.4, high * 0.68], [4.4, high * 0.95], [3.6, high], [2.6, high * 0.93], [0, high * 0.9]] as const, fine: [number, number][] = [];
  for (let i = 0; i + 1 < side.length; i++) for (let k = 0; k < (i < 3 ? 7 : 1); k++) { const t = k / (i < 3 ? 7 : 1); fine.push([side[i][0] + (side[i + 1][0] - side[i][0]) * t, side[i][1] + (side[i + 1][1] - side[i][1]) * t]); }
  /** Where a stream of lava runs down, 0 to 1. Each one winds, and the lower it is, the thinner. */
  const lava = (px: number, y: number, pz: number) => y > high * 0.97 ? 1 : smooth(0.8 + 0.16 * (1 - y / high), 1, cos(Math.atan2(px - x, pz - z) * 6 + 0.9 * sin(y * 0.42) + 0.5)) * smooth(high * 0.12, high * 0.5, y);
  b.add(paint(lathe([...fine, side[side.length - 1]], x, 0, z, 96), (px, y, pz) => blend(0x3a2456, 0x6a3c70, 0.5 + 0.5 * lumps(px * 0.5, y * 0.5, pz * 0.5, 1)).lerp(blend(0xff4a14, 0xffb030, y / high), lava(px, y, pz)), (px, y, pz) => 0.04 + 1.2 * lava(px, y, pz)));
  lamps.push([x, high + 1, z, 7, 0xff6a2a, 0.45], [x, high, z + 2, 4, 0xffc050, 0.7]);
  for (const [hx, hz, bays, floors, hex, roof] of [[29, -9, 2, 2, 0xffd9a8, 0xe0583c], [35, -10, 2, 3, 0x8ae0d0, 0xf0a040], [41, -9, 3, 2, 0xffa8a0, 0x4a8ad0], [48.5, -10.5, 2, 2, 0xfff0c0, 0xe0583c], [31.5, -18, 3, 3, 0xf0b0d0, 0x5ac0a0]] as const) {
    const top = b.block(r, hx, 1, hz, bays, floors, 2, hex, Math.floor(r() * 4), 0.9, r() < 0.5 ? 1 : 0);
    b.roof(hx, top, hz, bays * 2.3, 4.6, 2.2, roof, true, hex);
    lamps.push([hx, 2.4, hz + 3.4, 2, 0xffb45a, 0.4]);
  }
  // Palms between the houses.
  for (const [px, pz, tall] of [[25.6, -5, 7], [38, -5.4, 8.4], [45, -5, 6.4], [52, -7, 7.6]] as const) {
    small.add(paint(tube([new Vector3(px, 0.8, pz), new Vector3(px + 0.4, tall * 0.5, pz), new Vector3(px + 1.3, tall, pz)], (t) => 0.3 - 0.12 * t, 6, 8), (_x, y) => blend(0x6a4038, 0xc08858, 0.5 + 0.5 * sin(y * 5))));
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785 + px, leaf = new PlaneGeometry(0.9, 3.4, 2, 5), p = leaf.attributes.position;
      for (let k = 0; k < p.count; k++) { const t = p.getY(k) / 3.4 + 0.5, w = p.getX(k) * sin(Math.min(1, t * 1.2 + 0.12) * PI), d = t * 3.3; p.setXYZ(k, px + 1.3 + sin(a) * d + cos(a) * w, tall + 0.9 * t - 2.6 * t * t - Math.abs(w) * 0.5, pz + cos(a) * d - sin(a) * w); }
      leaf.computeVertexNormals();
      small.add(paint(leaf, (_x, y) => blend(0x1c6a58, 0x7ae08a, smooth(tall - 2, tall + 0.4, y)), () => 0.12));
    }
  }
}

/** The machines: towers that beat with light and a dome with a garden. */
function machines(w: Metal, lamps: Lamp[]) {
  for (const [x, z, wide, high, kind, light] of [[13, -12, 1.9, 13, 1, 0x4fe4ff], [17.5, -21, 3, 26, 2, 0xff5fd0], [23.6, -24, 2.8, 20, 0, 0x4fe4ff], [12.4, -26, 2.6, 21, 3, 0x9a7cff], [29, -30, 2.6, 24, 2, 0x4fe4ff]] as const) tower(w, x, z, wide, high, kind, 0xd6e2ee, light, lamps, 16);
  dome(w, 19.6, -11.5, 3.6, 0xff9ae0, lamps);
}

/** The ground of the fair, the jetty that leads to the wheel, its legs, and pale hills behind all of it. */
function ground(b: Builder, lamps: Lamp[]) {
  const g = new PlaneGeometry(190, 60, 60, 16).rotateX(-PI / 2).translate(0, 0, -23), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), edge = z + 1.6 * sin(x * 0.12) + 0.5 * sin(x * 0.5); p.setY(i, (-2.4 + 3.5 * smooth(6, -3.5, edge)) * (1 - smooth(66, 93, Math.abs(x))) - 2.6 * smooth(66, 93, Math.abs(x))); }
  g.computeVertexNormals();
  b.add(paint(g, (x, y) => blend(0x8a6aa8, 0xf4d4d8, smooth(0.1, 0.9, y)).lerp(rainbow(x / 60), 0.22 * (1 - smooth(0.5, 1, y)))));
  for (let i = 0; i < 9; i++) b.box(0, 0.62, 20 - i * 4 + 2, 5.2, 0.32, 3.85, i % 2 ? 0xa06a78 : 0xb87a84, 0.12);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) b.box(s * 2.5, -9, 21.6 - i * 5.6, 0.34, 10.9, 0.34, 0xc88a98, 0.12);
  for (const s of [-1, 1]) for (const dz of [-2.4, 2.4]) b.add(paint(tube([new Vector3(s * 8.4, 0.6, WHEEL.z + dz * 1.6), new Vector3(0, WHEEL.y, WHEEL.z + dz)], () => 0.42, 8, 24), (_x, y) => (sin(y * 1.7) > 0 ? blend(0xff4a6a, 0, 0) : blend(CREAM, 0, 0)), () => 0.24));
  for (const [z, hex, tall, seed] of [[-92, 0x9a78b8, 1.5, 0.4], [-74, 0x5a3a80, 1, 2.2]] as const) for (let x = -528; x < 528; x += 12) {
    const high = (q: number) => Math.max(-1, tall * (3 + 5 * Math.pow(0.5 + 0.5 * sin(q * 0.021 + seed), 2) + 2 * Math.abs(sin(q * 0.057 + seed * 2))) * (1 - smooth(330, 520, Math.abs(q))));
    b.quad([[x, -2.5, z], [x + 12, -2.5, z], [x + 12, high(x + 12), z - 5], [x, high(x), z - 5]], 0, hex, 0.14, { lit: false });
  }
  lamps.push([0, 2.4, 2, 3.4, 0xffb060, 0.4]);
}

/** What turns: the rim in all colors, spokes, and the whirl in the middle. */
function wheel(): BufferGeometry {
  const { wide } = WHEEL, parts = [whirl(5, 12).scale(5, 5, 5)], around = (x: number, y: number) => rainbow(Math.atan2(y, x) / TURN);
  for (const dz of [-1.1, 1.1]) parts.push(paint(new TorusGeometry(wide, 0.3, 6, 72).translate(0, 0, dz), around, () => 0.75), paint(new TorusGeometry(wide * 0.72, 0.13, 5, 60).translate(0, 0, dz), even(CREAM), () => 0.4));
  for (let i = 0; i < WHEEL.cabins; i++) for (const dz of [-1.1, 1.1]) parts.push(paint(new CylinderGeometry(0.1, 0.13, wide, 5).translate(0, wide / 2, dz).rotateZ((i / WHEEL.cabins) * TURN), even(CREAM), () => 0.3));
  return join(parts);
}
/** A cabin that hangs below its axis: white below the windows, its own color above. */
const cabin = () => join([
  paint(lathe([[0.1, -2.5], [0.95, -2.2], [1.12, -1.5]], 0, 0, 0, 12), even(0xffffff), () => 0.3), paint(lathe([[1.08, -1.5], [1.02, -0.8]], 0, 0, 0, 12), even(0xffe0a0), () => 1.3),
  paint(lathe([[1.24, -0.8], [0.7, -0.3], [0.06, 0]], 0, 0, 0, 12), even(0xffffff), () => 0.4),
]);

export function crazyTown(): Skyline {
  const lamps: Lamp[] = [], r = random(77), group = new Group(), b = new Builder(), small = new Builder(), metal = new Metal();
  ground(b, lamps); frost(b, small, r, lamps); sweets(b, small, r, lamps); shore(b, small, r, lamps); machines(metal, lamps);
  for (const [x, z, wide, hex] of [[-26.5, -4.5, 2.5, 0x3a8ae8], [-8.8, -6, 2.9, 0xe83a5a], [9, -6, 2.7, 0x9a4ae0], [24.4, -4.6, 2.2, 0xf08a2c], [-54, -7, 2.8, 0xe83a8a]] as const) tent(small, lamps, x, z, wide, hex);
  const look = { mask: "glow", vertexColors: true, glow: 1.15, gloss: 0.4, rim: 0x8a5ad8, far: true } as const;
  const walls = toy({ ...look, map: paintTown(4) }), houses = new Mesh(b.build(), walls), near = new Mesh(small.build(), walls), steel = new Mesh(metal.build(), toy({ ...look, map: paintRobotCity(4), gloss: 0.16 })), bright = toy({ vertexColors: true, glow: 1, gloss: 0.7, rim: 0xff9af0, far: true });
  const spin = new Mesh(wheel(), bright), cabins = new InstancedMesh(cabin(), bright, WHEEL.cabins), sky = aurora(), m = new Matrix4();
  spin.position.set(0, WHEEL.y, WHEEL.z);
  for (let i = 0; i < WHEEL.cabins; i++) cabins.setColorAt(i, new Color(RAINBOW[i % 6]));
  group.add(houses, near, steel, spin, cabins, sky.mesh);
  for (const mesh of [houses, near, steel, spin, cabins, sky.mesh]) mesh.frustumCulled = false;
  return {
    group,
    light: [0xff8ac8, 1.1],
    update(frame, distance, night) {
      const { z } = group.position, { time } = frame, shine = 0.25 + 0.75 * night, grow = 1 + smooth(60, 300, distance) * 2.4, turn = time * WHEEL.speed * TURN;
      // Small things are only drawn at the arrival and on the map. During the swim the city is far away.
      near.visible = cabins.visible = distance < 160;
      spin.rotation.z = turn;
      for (let i = 0; i < WHEEL.cabins; i++) {
        const a = turn + (i / WHEEL.cabins) * TURN, x = cos(a) * WHEEL.wide, y = WHEEL.y + sin(a) * WHEEL.wide;
        cabins.setMatrixAt(i, m.makeRotationZ(0.08 * sin(time * 1.1 + i)).setPosition(x, y, WHEEL.z));
        glows.addFar(x, y - 1.2, z + WHEEL.z + 1.4, 2 * grow, RAINBOW[i % 6], 0.55 * shine);
        // Lamps run along the rim, against its turn.
        const run = -time * 0.5 + (i / WHEEL.cabins) * TURN;
        glows.addFar(cos(run) * WHEEL.wide, WHEEL.y + sin(run) * WHEEL.wide, z + WHEEL.z + 1.6, 0.9 * grow, 0xfff0d0, 0.8 * shine);
      }
      cabins.instanceMatrix.needsUpdate = true;
      sky.power.value = 0.1 * smooth(0.1, 0.5, night) * (frame.camera.position.y > 0 ? 1 : 0.3);
      const skip = distance > 160 ? 3 : 1;
      for (let i = 0; i < lamps.length; i += skip) { const [x, y, lz, radius, color, power = 0.6] = lamps[i]; glows.addFar(x, y, z + lz, radius * grow, color, power * shine); }
    },
  };
}
