/**
 * The harbor of the candy pirates: the skull rock of the pirates, iced like a cake, with two crossed canes behind it. The town of
 * pastry rises over it, and the ships in front are of gingerbread. All shapes are those of the two seas, so it costs no download.
 */
import { Color, Euler, Group, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3, type BufferGeometry, type ShaderMaterial } from "three";
import { smooth } from "../ease.ts";
import { glows, sea, toy } from "../kit.ts";
import { loadModel } from "../models.ts";
import { blend, join, paint, tube } from "../shapes.ts";
import { candyTown } from "./candyTown.ts";
import { gingerbread } from "./candypirateShips.ts";
import { iced, type Pour } from "./icing.ts";
import type { Skyline } from "./look.ts";
import { FLUTTER } from "./pirateShips.ts";

type Tint = readonly [number, number, number];
type Berth = { x: number; y: number; z: number; yaw: number; size: number; pitch: number; color?: Tint };
const at = (x: number, y: number, z: number, yaw: number, size = 1, pitch = 0): Berth => ({ x, y, z, yaw, size, pitch });

/** The sterns look to the water: their windows are the lights of the harbor. */
const FLEET: Record<string, Berth[]> = {
  galleon: [at(-18, 1.6, -12, 0.32, 1.05), at(18.6, 1.6, -12.5, -0.34, 1.1), at(-31.5, 1.2, -13, 0.5, 1.2), at(32.5, 1.2, -13.5, -0.55, 1.12)],
  // Two ships stand upright beside the skull, striped like sticks of sugar.
  bow: [at(14.6, 12.6, -24, -0.4, 1.15, -1.42), at(-41, 0.4, -12, -0.7, 1.1), at(43, 0.2, -12, 0.75)],
  mast: [at(-9.7, 0.6, -4.6, 0.2, 0.95), at(9.9, 0.6, -4.6, -0.25, 0.98), at(-27, 0.5, -6.2, 0.4, 0.8), at(27.4, 0.5, -6.2, -0.4, 0.82)],
  hoard: [at(-10, 2.2, -5.4, 0.4, 1.1), at(24.4, 2.2, -4.8, 1.2, 1.2), at(-22, 2.2, -4.6, 2, 1.1), at(10.4, 2.2, -4.4, 2.6)],
  bulwark: [-38, -31.5, -25, -18.5, -12, 12, 18.5, 25, 31.5, 38].map((x, i) => at(x, -9.5, -1.6, Math.PI / 2 + (i % 2) * Math.PI)),
};
FLEET.sail = FLEET.mast;
// Strawberry, mint, vanilla and blueberry.
for (const [i, color] of ([[1.5, 0.85, 1.15], [0.75, 1.5, 1.35], [1.5, 1.4, 1.1], [1, 1, 1.9]] as const).entries()) FLEET.galleon[i].color = color;

const plain = (): Tint => [1, 1, 1];
const TINT: Record<string, (x: number, y: number, z: number) => Tint> = {
  harbor: (x, y) => { const k = smooth(27, 20, Math.abs(x)) * smooth(2, 6, y); return [1 - 0.12 * k, 1 - 0.45 * k, 1 - 0.2 * k]; },
  galleon: gingerbread,
  bow: (_x, _y, z) => (Math.sin(z * 2.2) > 0 ? [2.6, 0.7, 0.9] : [2.6, 2.4, 3]),
  sail: (x) => (Math.sin(x * 3.4) > 0 ? [1.4, 0.3, 0.6] : [1.6, 2, 3]),
  mast: () => [1.5, 1.1, 1.1], bulwark: () => [1.2, 0.8, 0.8],
};
const CREAM = 0xfff2e6;
const POUR: Record<string, Pour> = {
  harbor: { cell: 0.9, from: 15.4, thick: 0.55, drip: 3, color: CREAM, box: [-24, 24, -38, -3] },
  galleon: { cell: 0.5, from: 3, thick: 0.22, drip: 1.5, color: CREAM },
};
const FLAME = 0xff9c3a, EYES = 0x3affb8;

/** How far the town of pastry stands behind the rock. */
const BEHIND = 14;
/** Farther away than this only the rock and the roofs are drawn. During the swim the city is never closer. */
const CLOSE = 160, LARGE = "harbor";

/** Takes out the middle of the town, which nobody sees behind the rock. That is 11,500 triangles. */
function hollow(mesh: Mesh) {
  const g = mesh.geometry, p = g.attributes.position, all = g.index ? Array.from(g.index.array) : Array.from({ length: p.count }, (_, i) => i), seen: number[] = [];
  for (let i = 0; i < all.length; i += 3) {
    const x = Math.abs(p.getX(all[i])), y = p.getY(all[i]), z = p.getZ(all[i]);
    if (z > -13 || y < 1.3 || x > 9.5 || y > 27) seen.push(all[i], all[i + 1], all[i + 2]);
  }
  g.setIndex(seen);
}

/** Two canes crossed behind the skull, instead of bones, and the cherry on its icing. */
function crossed(): BufferGeometry {
  const canes = [-1, 1].map((s) => {
    const points = ([[-13, -1], [-3, 10], [16, 30.6], [19.4, 33.4], [23, 33.2], [24.8, 30], [23.8, 27]] as const).map(([x, y]) => new Vector3(s * x, y, -21 - s * 0.9));
    return paint(tube(points, () => 1.2, 7, 100), (x, y) => (Math.sin((y + s * x * 0.86) * 1.15 + (y - s * x) * 0.35) > 0 ? blend(0xe4183c, 0xe4183c, 0) : blend(0xfff6ee, 0xfff6ee, 0)), () => 0.22);
  });
  return join(canes);
}

export function candyPirateTown(): Skyline {
  const group = new Group(), full = new Group(), light = new Group(), small = new Group(), cake = candyTown(), [houses, sweets, balloons] = cake.group.children as Mesh[];
  cake.group.position.z = -BEHIND;
  hollow(houses); hollow(sweets);
  const canes = new Mesh(crossed(), toy({ vertexColors: true, glow: 1, gloss: 0.9, rim: 0xff9ac0, far: true }));
  canes.frustumCulled = false;
  group.add(cake.group, full, light, canes);
  light.add(small);
  void loadModel("pirate-world").then((file) => {
    const base = { ...file.part("harbor").maps, vertexColors: true, mask: "glow", glow: 1.5, gloss: 0.4, rim: 0x401840, far: true } as const;
    const wood = toy(base), cloth = toy({ ...base, doubleSide: true, through: 0.4, vertex: FLUTTER });
    const add = (to: Group, g: BufferGeometry, look: ShaderMaterial, berths: readonly Berth[]) => {
      const mesh = new InstancedMesh(g, look, berths.length), m = new Matrix4(), q = new Quaternion();
      berths.forEach(({ x, y, z, yaw, size, pitch, color }, i) => {
        mesh.setMatrixAt(i, m.compose(new Vector3(x, y, z), q.setFromEuler(new Euler(pitch, yaw, 0, "YXZ")), new Vector3(size, size, size)));
        if (color) mesh.setColorAt(i, new Color(...color));
      });
      mesh.frustumCulled = false;
      to.add(mesh);
    };
    for (const [name, berths] of Object.entries({ harbor: [at(0, 0, 0, 0)], ...FLEET })) {
      const part = file.part(name), look = name === "sail" ? cloth : wood, shape = (far: boolean) => iced(part, far, POUR[name] ?? null, TINT[name] ?? plain);
      add(full, shape(false), look, berths);
      // The stripes of the sails are finer than the light shape.
      add(name === LARGE ? light : small, shape(name !== "sail"), look, berths);
    }
  }).catch((error) => console.warn("candy harbor:", error));
  return {
    group,
    light: [0xff9a68, 1.2],
    update(frame, distance, night) {
      const { z } = group.position, shine = 0.3 + 0.7 * night, grow = 1 + smooth(60, 300, distance) * 2.2;
      // Its lamps count from where its group stands in the world.
      cake.group.position.z = z - BEHIND;
      cake.update(frame, distance + BEHIND, night);
      cake.group.position.z = -BEHIND;
      // While the camera is still in the water, the sea itself is in the picture too.
      const close = distance < CLOSE && frame.camera.position.y > -0.1;
      full.visible = close && sea.rich.value > 0;
      light.visible = !full.visible;
      small.visible = sweets.visible = balloons.visible = close;
      const beat = 0.86 + 0.09 * Math.sin(frame.time * 6.1) + 0.05 * Math.sin(frame.time * 13.7);
      for (const side of [-1, 1]) {
        glows.addFar(side * 3.75, 11.4, z - 11, 2.7 * grow, EYES, 0.9 * shine * beat);
        glows.addFar(side * 3.75, 11.4, z - 10.6, 1.2 * grow, 0xe0fff0, 0.8 * shine * beat);
      }
      glows.addFar(0, 2.6, z - 12, 5 * grow, FLAME, 0.3 * shine * beat);
      for (const { x, y, z: bz, yaw, size } of FLEET.galleon) {
        glows.addFar(x + Math.sin(yaw) * 5.8 * size, y + 10.5 * size, z + bz + Math.cos(yaw) * 5.8 * size, 2.2 * size * grow, FLAME, 0.7 * shine);
        glows.addFar(x + Math.sin(yaw) * 5.4 * size, y + 5.2 * size, z + bz + Math.cos(yaw) * 5.4 * size, 4.6 * size * grow, FLAME, 0.3 * shine);
      }
    },
  };
}
