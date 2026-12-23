/**
 * Cities that nobody has seen yet: only their outline in the evening mist, with one or two lights. The map shows them
 * for locked cities and for cities that have no look of their own. Cheap on purpose: one mesh for each.
 */
import { BufferGeometry, ConeGeometry, CylinderGeometry, Group, Mesh, SphereGeometry, TorusGeometry, Vector3 } from "three";
import type { CityId } from "../../contract.ts";
import { smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import { between, random, type Rand } from "../random.ts";
import { blend, join, lumps, paint, stone, tube } from "../shapes.ts";
import type { Skyline } from "./look.ts";

const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
type Light = [x: number, y: number, z: number, radius: number, color: number];
type Build = (r: Rand, lights: Light[]) => BufferGeometry[];

const cone = (x: number, y: number, z: number, wide: number, tall: number, sides = 12) => new ConeGeometry(wide, tall, sides, 4).translate(x, y + tall / 2, z);
const post = (x: number, y: number, z: number, low: number, high: number, tall: number, sides = 14) => new CylinderGeometry(high, low, tall, sides, 3).translate(x, y + tall / 2, z);
/** Rock that carries a city. */
const island = (wide: number, tall: number, seed: number) => stone(4, seed, 0.3, 0.3).scale(wide, tall, wide * 0.4).translate(0, -tall * 0.25, -8);

const ice: Build = (r, lights) => {
  const parts = [island(30, 5, 2)];
  for (let i = 0; i < 17; i++) {
    const x = (i - 8) * 3.6 + between(r, -1, 1), tall = between(r, 6, 13) + 17 * Math.exp(-((x / 11) ** 2)), wide = between(r, 1.4, 2.6);
    // Six sides and a sharp point: towers that grew like crystals.
    parts.push(post(x, 0, -8 - r() * 7, wide, wide * 0.72, tall, 6), cone(x, tall, -8 - r() * 7, wide * 0.72, tall * 0.35, 6));
  }
  lights.push([0, 22, -6, 7, 0x9fe8ff], [-13, 10, -5, 4, 0x7fc8ff], [15, 9, -5, 4, 0xbfaaff]);
  return parts;
};
const pirate: Build = (r, lights) => {
  const parts = [island(27, 9, 5)];
  // A town of ships: hulls lie on the rock, masts stand against the sky.
  for (const [x, y, size] of [[-17, 1, 1], [2, 6, 1.5], [20, 0.5, 1.1]]) {
    parts.push(stone(3, 3, 0.05, 1).scale(8 * size, 2.6 * size, 3).translate(x, y - 1, -7));
    for (const [side, tall] of [[-4, 11], [0.5, 15], [4.5, 10]]) {
      const mx = x + side * size, top = y + tall * size;
      parts.push(post(mx, y, -7, 0.32 * size, 0.16 * size, tall * size, 6));
      for (const [up, wide] of [[0.5, 3.4], [0.78, 2.3]]) {
        // A sail full of wind: wider below, hollow at the sides.
        const yard = y + tall * (up + 0.12) * size, sail = new CylinderGeometry(wide * 0.82 * size, wide * size, tall * 0.24 * size, 12, 3, false, -1.3, 2.6).scale(1, 1, 0.35).translate(mx, yard - tall * 0.13 * size, -7);
        parts.push(sail, tube([v(mx - wide * size, yard, -7), v(mx, yard, -7), v(mx + wide * size, yard, -7)], () => 0.14 * size, 5, 3));
      }
      lights.push([mx, top, -6, 1.6, 0xffb04d]);
    }
  }
  return parts;
};
const volcano: Build = (_r, lights) => {
  const g = new CylinderGeometry(4.6, 33, 27, 48, 16, true).translate(0, 12, -14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = (y + 1.5) / 27, pull = 1 - 0.36 * Math.sin(t * 3.14), d = lumps(x * 0.22, y * 0.3, z * 0.22, 4) * 2.2 * (1 - t * 0.6);
    p.setXYZ(i, x * pull + d, y + d * 0.4, (z + 14) * pull - 14);
  }
  g.computeVertexNormals();
  const parts: BufferGeometry[] = [g];
  for (const x of [-26, -20, 19, 25, 31]) parts.push(post(x, 0, -4, 1.8, 1.2, 7 + (x % 3), 10), new SphereGeometry(1.9, 12, 8).scale(1, 0.8, 1).translate(x, 7 + (x % 3), -4));
  lights.push([0, 26, -14, 13, 0xff5a24], [0, 31, -14, 8, 0xff8a3c], [-20, 5, -3, 3, 0xff8a4a], [25, 5, -3, 3, 0xff8a4a]);
  return parts;
};
const robot: Build = (r, lights) => {
  const parts: BufferGeometry[] = [];
  for (let i = 0; i < 15; i++) {
    const x = (i - 7) * 4.4 + between(r, -0.8, 0.8), tall = between(r, 8, 15) + 12 * Math.exp(-(((x + 6) / 12) ** 2)), wide = between(r, 1.5, 2.4);
    parts.push(post(x, 0, -9, wide, wide * 0.92, tall, 8), post(x, tall, -9, wide * 0.6, wide * 0.5, 1.6, 8), post(x, tall + 1.4, -9, 0.12, 0.06, 4.5, 5));
    if (i % 3 === 1) parts.push(new TorusGeometry(wide * 1.9, 0.34, 8, 26).rotateX(1.45).translate(x, tall * 0.72, -9));
    if (i % 2) lights.push([x, tall + 5.6, -8, 1.8, i % 4 === 1 ? 0xff5566 : 0x55e0ff]);
  }
  return parts;
};
const candy: Build = (r, lights) => {
  const parts = [island(29, 4, 7)];
  for (let i = 0; i < 11; i++) {
    const x = (i - 5) * 5.4 + between(r, -1, 1), tall = between(r, 6, 11) + 9 * Math.exp(-((x / 12) ** 2)), wide = between(r, 1.6, 2.6);
    parts.push(post(x, 0, -8, wide * 0.62, wide * 0.5, tall, 12));
    if (i % 2) parts.push(new SphereGeometry(wide * 1.25, 16, 12).scale(1, 0.78, 1).translate(x, tall, -8), cone(x, tall + wide * 0.8, -8, wide * 0.4, wide * 1.4));
    else parts.push(new TorusGeometry(wide * 1.2, wide * 0.42, 10, 22).translate(x, tall + wide, -8), new SphereGeometry(wide * 0.8, 12, 10).scale(1, 1, 0.4).translate(x, tall + wide, -8));
    lights.push([x, tall, -6, 2.6, i % 2 ? 0xff8ad8 : 0xffe08a]);
  }
  return parts;
};

/** What stands in the mist. A mixed sea shows one of its cities, the endless one a storm of towers. */
const BUILD: Record<Exclude<CityId, "beach">, Build> = { ice, pirate, volcano, robot, candy, fireice: volcano, candypirate: pirate, robovolcano: robot, crazy: (r, lights) => [...candy(r, []), ...ice(r, lights)] };

export function shadowCity(id: CityId): Skyline {
  const lights: Light[] = [], group = new Group(), build = id === "beach" ? candy : BUILD[id];
  const g = paint(join(build(random(id.length * 31 + id.charCodeAt(0)), lights)), (_x, y) => blend(0x35406a, 0x5a5f92, smooth(-2, 24, y)));
  const mesh = new Mesh(g, toy({ vertexColors: true, gloss: 0.1, far: true }));
  mesh.frustumCulled = false;
  group.add(mesh);
  return {
    group,
    light: [lights[0]?.[4] ?? 0xffa050, 0.35],
    update(frame) {
      const { z } = group.position;
      lights.forEach(([x, y, lz, radius, color], i) => glows.addFar(x, y, z + lz, radius, color, 0.42 + 0.14 * Math.sin(frame.time * (0.7 + i * 0.13) + i * 2)));
    },
  };
}
