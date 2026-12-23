/**
 * Fire and Ice, one designed place: lava runs on under the ice, crystals grow at its cracks and burn amber beside it, and where
 * the two seas meet fire fills one side of the way and ice the other, with steam between them. The city shares one mountain.
 */
import { glows } from "../kit.ts";
import { between, type Rand } from "../random.ts";
import { ice, iceGeometry, shifted } from "./iceShapes.ts";
import { aurora, igloo, snowRoof, snowfall, spire, WALLS } from "./iceTown.ts";
import type { CityLook, Mix, Put } from "./look.ts";
import { smooth } from "../ease.ts";
import { volcano } from "./volcano.ts";
import { emberAt, steamAt } from "./volcanoBasalt.ts";
import { at, volcanoTown, type Half } from "./volcanoTown.ts";

/** Crystals that the lava lights from inside, and those that stay cold in the middle of the fire. Their own light is blue, so amber needs a deep red. */
const AMBER = [0xff4a14, 0xff6a20, 0xff3418], COLD = [0x7fe8ff, 0xa8d8ff, 0x9affe8];
/** Basalt with frost on it. */
const FROSTED = 0xa8d0ff;

function crystals(put: Put, r: Rand, x: number, z: number, many: number, colors: readonly number[]) {
  for (let i = 0; i < many; i++) put("crystals", x + (i % 2 ? 1 : -1) * i * 0.75, z + (i * 1.9) % 3.1, { size: between(r, 0.55, 0.95) * (1.25 - i * 0.12), yaw: r() * 6.28, color: colors[i % colors.length], rank: (i > 2 ? 1 : 0) as 0 });
}

const guests: Mix["guests"] = (spot, r, put, here, side) => {
  const { z, long, floorAt } = spot, chunk = Math.round(z / long), fire = put("volcano"), cold = put("ice");
  if (z < 30) return;
  if (side) {
    // Steam along the border of the two, and one gate post from each world. The boss place is long: there it rises only now and then.
    if (spot.share < 0.97 || chunk % 3 === 0) for (const [x, dz] of [[side * 9.6, 3], [-side * 9.4, 11]] as const) steamAt(x, floorAt(x, z + dz) + 0.3, z + dz, between(r, 1.1, 1.6));
    const icy = here === "ice" ? -side : side;
    crystals(cold, r, icy * 10.4, z + 6, 4, AMBER);
    if (chunk % 2 === 0) emberAt(icy * 10.8, floorAt(icy * 10.8, z + 7) + 0.8, z + 7.4, 0.9);
    if (chunk % 2) fire("columns", -icy * 11.4, z + 9, { size: 0.55, tall: 0.5, yaw: r() * 6.28, color: FROSTED, up: -0.3 });
    return;
  }
  const where = chunk % 2 ? 1 : -1, x = where * between(r, 10.6, 12.2), dz = z + between(r, 4, 12);
  if (here === "ice") {
    // The lava has broken through: a small step of basalt, amber crystals around it, and steam.
    // On the slope of the other side only its light shows, from below on the hanging ice.
    if (chunk % 2) emberAt(-where * 15.5, floorAt(-where * 15.5, dz) + 1, dz, 1.7);
    if (chunk % 3 === 2) return;
    fire("columns", x + where, dz, { size: 0.5, tall: 0.42, yaw: r() * 6.28, up: -0.3 });
    fire("boulder", x - where * 0.9, dz - 2, { size: 0.55, yaw: r() * 6.28, up: 0.1 });
    crystals(cold, r, x - where * 0.4, dz - 3.4, 4, AMBER);
    emberAt(x, floorAt(x, dz - 2) + 0.9, dz - 2.4, 1);
    if (chunk % 3 === 0) steamAt(x, floorAt(x, dz) + 1.8, dz - 1, 1.1);
  } else {
    crystals(cold, r, x, dz, chunk % 3 ? 3 : 5, COLD);
    if (chunk % 3 === 1) cold("berg", -where * between(r, 19, 24), dz, { size: between(r, 1.4, 2), tall: between(r, 1, 1.3), y: -2.6, yaw: r() * 6.28 });
  }
};

/** The right half: snow on the terraces, melt water in the canal, houses with white roofs, and a small palace of ice. */
const frozen: Half = {
  floor: [0xb8d4ee, 0xf2f8ff], wall: [0x3a6ea8, 0x9cc8ec], cone: [0x5a86c0, 0xf4faff], foot: 0x7fd8ff, lamp: 0xffd8a0, stream: 0x8ff0ff, plants: [0x9cc4ea, 0xf6fbff], range: 0x86a8d8,
  house(b, r, x, y, z, bays, level, lamps) {
    const w = bays * 2.3, color = WALLS[Math.floor(r() * WALLS.length)];
    if (r() < 0.2) { spire(b, x, y - 1, z, between(r, 1.3, 1.9), between(r, 9, 13), Math.floor(x * 7)); lamps.push([x, y + 9, z, 1.6, 0x9ff4ff, 0.45]); return; }
    snowRoof(b, r, x, b.block(r, x, y - 0.2, z, bays, 1 + Math.floor(r() * (level ? 1.8 : 1.4)), 2, color, Math.floor(r() * 4), 0.86), z, w, 4.6, 1.4 + w * between(r, 0.35, 0.55), color);
    if (r() < 0.6) lamps.push([x, y + 1.4, z + 3.2, 1.8, 0xffb45a, 0.4]);
  },
  landmarks(b, r, lamps) {
    for (const [x, y, z, w, h] of [[9.8, 0.4, -6.8, 1.5, 13], [25.5, 9.6, -30, 3.1, 30], [20.6, 14.8, -34, 2.2, 21], [30.6, 9.6, -31.5, 2.2, 20], [35.5, 4.8, -27, 1.8, 16]] as const) {
      spire(b, x, y, z, w, h, Math.round(x * 3));
      lamps.push([x, y + h * 0.25, z + w + 0.6, w * 1.6, 0xffb868, 0.34], [x, y + h - 1, z, 1.6 + w * 0.3, 0x9ff4ff, 0.55]);
    }
    for (let a = 0.22; a < 1.1; a += between(r, 0.075, 0.12)) { const [x, , z] = at(51.4, a, 0); igloo(b, r, x, 1.15, z, between(r, 1.1, 1.7), lamps); }
    for (const [x, z, w, h, seed] of [[56, -62, 15, 32, 114], [78, -56, 13, 20, 115], [40, -72, 12, 34, 116]] as const) b.add(iceGeometry(shifted(ice({
      half: [w, h / 2, w * 0.7], parts: [5, 6, 4], seed, rough: 0.2, frost: 0.35,
      shape: ([u, v, s]) => { const k = 1 - 0.86 * Math.pow((v + 1) / 2, 0.8); return [u * k + 0.1 * v, v, s * k]; },
      light: ([, v]) => 0.08 + 0.12 * smooth(-0.2, 1, v),
    }), x, h / 2 - 2, z)));
  },
  more() {
    const sky = aurora(), snow = snowfall();
    sky.mesh.frustumCulled = false;
    return {
      parts: [sky.mesh, snow],
      update(frame, z, _distance, night) {
        const above = frame.camera.position.y > 0;
        snow.visible = above;
        sky.power.value = 0.32 * smooth(0.1, 0.5, night) * (above ? 1 : 0.4);
        // Snow that comes near the crater turns to steam.
        for (let i = 0; i < 5; i++) { const age = (frame.time * 0.06 + i / 5) % 1; glows.addFar(5 + 5 * i * 0.4 + 6 * age, 27 + 9 * age, z - 48, 3 + 6 * age, 0xd8ecff, 0.2 * Math.sin(age * Math.PI)); }
      },
    };
  },
};

const { dusk } = volcano.water;
export const fireice: CityLook = {
  ...volcano,
  // One evening for both: the coral of the fire low over the sea, the blue of the ice above it.
  water: { ...volcano.water, dusk: { ...dusk, top: [0x7a86d0, 0.58], mid: [0x35427e, 0.62], low: [0x3c2a5c, 0.6], skyTop: [0x141e66, 0.85], skyLow: [0xf08a86, 0.85], sun: [0xffa890, 0.5], above: [0x90a4e8, 0.42], key: [0xf4d0d0, 0.85] } },
  ceiling: [0, 0, 0, 0.26],
  mix: { keep: 0.1, lava: 0.9, guests },
  skyline: () => volcanoTown(frozen),
};
