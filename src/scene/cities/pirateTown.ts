/**
 * The pirate harbor: a rock with a skull that is a gate, and around it proud ships that became houses. The rock with its
 * bridges, piers and sails comes from art/pirate/harbor.py, the ships are those of the sea, so they cost no download.
 */
import { Color, Euler, Group, InstancedMesh, Matrix4, Quaternion, Vector3, type BufferGeometry, type ShaderMaterial } from "three";
import { mix, smooth } from "../ease.ts";
import { glows, sea, toy } from "../kit.ts";
import { loadModel } from "../models.ts";
import type { Skyline } from "./look.ts";
import { FLUTTER } from "./pirateShips.ts";

/** One ship: place, turn, size, and how much of the evening haze lies on it, 0 to 1. `pitch` lifts its nose. */
type Berth = { x: number; y: number; z: number; yaw: number; size: number; pitch?: number; far?: number };
const at = (x: number, y: number, z: number, yaw: number, size = 1, far = 0, pitch = 0): Berth => ({ x, y, z, yaw, size, far, pitch });

/** Below, middle and top row of the harbor. The sterns look to the water: their windows are the lights of the town. */
const FLEET: Record<string, Berth[]> = {
  galleon: [
    at(-18, 1.6, -12, 0.32, 1.05), at(18.6, 1.6, -12.5, -0.34, 1.1), at(-31.5, 1.2, -13, 0.5, 1.2), at(32.5, 1.2, -13.5, -0.55, 1.12),
    at(-15.5, 7.4, -25, 0.12, 0.92, 0.3), at(27, 7.2, -25, -0.3, 1, 0.3), at(-27.5, 7, -26, 0.36, 1.05, 0.3), at(-12, 13.6, -37, 0.1, 0.85, 0.5), at(24, 13.4, -38, -0.2, 0.95, 0.5),
  ],
  bow: [
    // One ship stands upright: its bow is the lighthouse of the harbor.
    at(14.6, 12.6, -24, -0.4, 1.15, 0.2, -1.42), at(-41, 0.4, -12, -0.7, 1.1), at(43, 0.2, -12, 0.75, 1), at(-24, 13.6, -37, 0.8, 0.95, 0.5),
  ],
  mast: [at(-9.7, 0.6, -4.6, 0.2, 0.95), at(9.9, 0.6, -4.6, -0.25, 0.98), at(-27, 0.5, -6.2, 0.4, 0.8), at(27.4, 0.5, -6.2, -0.4, 0.82), at(-38, 5, -22, 0.3, 0.95, 0.3), at(38, 5, -23, -0.4, 1, 0.3), at(-20.5, 12, -32, 0.1, 1, 0.5), at(9, 13, -34, -0.2, 0.9, 0.5)],
  hoard: [at(-10, 2.2, -5.4, 0.4, 1.1), at(24.4, 2.2, -4.8, 1.2, 1.2), at(-22, 2.2, -4.6, 2, 1.1), at(10.4, 2.2, -4.4, 2.6, 1)],
  crates: [at(-13.6, 1.8, 13, 0.4), at(12.4, 1.8, 9.6, 2), at(15, 2.2, -5, 1.1, 1.2), at(-30, 2.1, -5, 0.2, 1.2)],
  // The quay is the side of a ship, piece after piece.
  bulwark: [-38, -31.5, -25, -18.5, -12, 12, 18.5, 25, 31.5, 38].map((x, i) => at(x, -9.5, -1.6, Math.PI / 2 + (i % 2) * Math.PI, 1)),
};
FLEET.sail = FLEET.mast;

/** The lanterns of the rock: x, y, z. Printed by `art/pirate/build.py --lamps`. */
const LANTERNS: readonly (readonly [number, number, number])[] = [
  [-15.4, 4.3, 16.7], [-15.4, 4.3, 10.3], [-15.4, 4.3, 3.9], [-15.4, 4.3, -2.5], [-11.6, 4.3, 16.7], [-11.6, 4.3, 10.3], [-11.6, 4.3, 3.9], [-11.6, 4.3, -2.5], [10.6, 4.3, 12.7], [10.6, 4.3, 6.3], [10.6, 4.3, -0.1], [14.4, 4.3, 12.7], [14.4, 4.3, 6.3], [14.4, 4.3, -0.1], [-1.6, 3.9, -6.3], [-1.6, 3.9, -12.7], [-1.6, 3.9, -19.1], [-1.6, 3.9, -25.5], [1.6, 3.9, -6.3], [1.6, 3.9, -12.7], [1.6, 3.9, -19.1], [1.6, 3.9, -25.5], [-10.5, 4.1, -6.6], [-25.5, 4.1, -5.6], [-34.5, 4, -7], [10.8, 4.1, -6.8], [21.2, 4.1, -5.6], [36.5, 3.8, -7.6], [-13.5, 9.7, -19.1], [14.2, 9.7, -19.2], [-20, 16, -30.6], [18.5, 16, -31], [-9.3, 12.1, -13], [-12.1, 11.4, -13.5], [-14.9, 11.5, -14.1], [9, 12.2, -14.5], [11.7, 11.6, -15.2], [14.5, 11.9, -15.9], [-8, 20.3, -24.1], [-12.4, 18.7, -25.8], [-16.8, 18.4, -27.5], [7.8, 20.5, -25.2], [12.8, 19.2, -26.3], [17.8, 19.3, -27.5], [-24.6, 10, -17.3], [-27.8, 9.1, -17.6], [-30.9, 9, -17.9], [26.5, 9.8, -18.7], [29.7, 8.9, -18.9], [32.8, 8.8, -19], [-7.8, 10.4, -4.5], [-6.1, 9.7, -4.5], [-4.3, 9.2, -4.5], [-2.5, 8.9, -4.5], [-0.8, 8.7, -4.5], [1, 8.7, -4.5], [2.7, 8.9, -4.5], [4.5, 9.3, -4.5], [6.3, 9.8, -4.5], [8, 10.5, -4.5], [-11.8, 9.6, -4.7], [-13.9, 8.7, -4.9], [-16.1, 8.1, -5.1], [-18.3, 7.8, -5.2], [-20.5, 7.7, -5.4], [-22.6, 7.9, -5.6], [-24.8, 8.4, -5.8], [12, 9.7, -4.7], [14.2, 8.8, -4.9], [16.4, 8.2, -5.1], [18.6, 7.9, -5.2], [20.9, 7.9, -5.4], [23.1, 8.1, -5.6], [25.3, 8.6, -5.8], [-29.1, 7.4, -6], [-31.3, 6.3, -6], [-33.4, 5.4, -6], [-35.6, 4.8, -6], [-37.7, 4.5, -6], [-39.9, 4.4, -6], [29.7, 7.4, -6.1], [31.9, 6.3, -6.3], [34.1, 5.4, -6.4], [36.4, 4.8, -6.6], [38.6, 4.5, -6.7], [40.8, 4.4, -6.9],
];
const FLAME = 0xff9c3a, EYES = 0xff6a1c;
const evening = new Color(0x6a4f8c);

export function pirateTown(): Skyline {
  const group = new Group(), near = new Group(), low = new Group(), far = new Group();
  group.add(near, low, far);
  // The lights burn at once. The shapes follow as soon as the file is here: in a swim it always is.
  void loadModel("pirate-world").then((file) => {
    const base = { ...file.part("harbor").maps, vertexColors: true, mask: "glow", glow: 1.5, gloss: 0.3, rim: 0x201840, far: true } as const;
    const wood = toy(base), cloth = toy({ ...base, doubleSide: true, through: 0.4, vertex: FLUTTER });
    const add = (to: Group, g: BufferGeometry, look: ShaderMaterial, berths: readonly Berth[]) => {
      const mesh = new InstancedMesh(g, look, berths.length), m = new Matrix4(), q = new Quaternion(), tone = new Color();
      berths.forEach(({ x, y, z, yaw, size, pitch = 0, far: haze = 0 }, i) => {
        mesh.setMatrixAt(i, m.compose(new Vector3(x, y, z), q.setFromEuler(new Euler(pitch, yaw, 0, "YXZ")), new Vector3(size, size, size)));
        mesh.setColorAt(i, tone.setRGB(1, 1, 1).lerp(evening, haze));
      });
      mesh.frustumCulled = false;
      to.add(mesh);
    };
    for (const [name, berths] of Object.entries({ harbor: [at(0, 0, 0, 0)], ...FLEET })) {
      const part = file.part(name), look = name === "sail" ? cloth : wood;
      // The back rows are small in the picture, so they keep their light shape.
      const front = berths.filter((b) => !b.far), back = berths.filter((b) => b.far);
      if (front.length) add(near, part.near, look, front);
      if (back.length) add(near, part.far, look, back);
      // The skull and sail silhouettes lead the arrival. The fleet sits behind them.
      if (name === "harbor") add(low, part.near, look, berths);
      else if (name === "sail") {
        if (front.length) add(low, part.near, look, front);
        if (back.length) add(low, part.far, look, back);
      } else add(low, part.far, look, berths);
      if (name !== "crates" && name !== "hoard") add(far, part.far, look, berths);
    }
  }).catch((error) => console.warn("pirate harbor:", error));
  const spot = new Vector3(), q = new Quaternion();
  /** The great lantern of each stern. */
  const sterns = FLEET.galleon.map((b) => ({ ...b, lamp: spot.set(0, 10.5 * b.size, 5.8 * b.size).applyQuaternion(q.setFromEuler(new Euler(0, b.yaw, 0))).add(new Vector3(b.x, b.y, b.z)).toArray(), windows: spot.set(0, 5.2 * b.size, 5.4 * b.size).applyQuaternion(q).add(new Vector3(b.x, b.y, b.z)).toArray() }));
  return {
    group,
    light: [0xff9440, 1.2],
    update(frame, distance, night) {
      const { z } = group.position, shine = mix(0.3, 1, night), grow = 1 + smooth(60, 300, distance) * 2.2, close = distance < 170;
      const arrivingOnLow = frame.swim.phase === "arrival" && !frame.show && sea.rich.value === 0;
      near.visible = close && !arrivingOnLow;
      low.visible = close && arrivingOnLow;
      far.visible = !close;
      const beat = 0.86 + 0.09 * Math.sin(frame.time * 6.1) + 0.05 * Math.sin(frame.time * 13.7);
      // The skull looks at everyone who comes.
      for (const side of [-1, 1]) {
        glows.addFar(side * 3.75, 11.4, z - 11, 3.4 * grow, EYES, 0.95 * shine * beat);
        glows.addFar(side * 3.75, 11.4, z - 10.6, 1.4 * grow, 0xffc860, 0.8 * shine * beat);
      }
      glows.addFar(0, 2.6, z - 12, 6 * grow, FLAME, 0.75 * shine * beat);
      for (const { lamp, windows, size, far: haze = 0 } of sterns) {
        glows.addFar(lamp[0], lamp[1], z + lamp[2], 2.2 * size * grow, FLAME, 0.7 * shine * (1 - haze * 0.5));
        glows.addFar(windows[0], windows[1], z + windows[2], 4.6 * size * grow, FLAME, 0.3 * shine * (1 - haze * 0.5));
      }
      // The light on the upright bow turns like that of a lighthouse.
      glows.addFar(14.4, 27.6, z - 22, (3.4 + 1.6 * Math.max(0, Math.sin(frame.time * 1.4)) ** 4) * grow, 0xffd070, shine);
      for (let i = 0; i < LANTERNS.length; i += close ? 1 : 3) {
        const [x, y, lz] = LANTERNS[i];
        glows.addFar(x, y, z + lz, 1.15 * grow, FLAME, 0.6 * shine * (0.9 + 0.1 * Math.sin(frame.time * 5 + i * 2.1)));
      }
    },
  };
}
