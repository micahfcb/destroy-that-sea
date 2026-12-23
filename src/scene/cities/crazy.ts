/**
 * The crazy sea: two or three worlds in a new order each time. Each world keeps its own look, and a turning whirl on both
 * sides of the way says where the next one begins. A few things of the next world have already wandered in.
 */
import type { PlainCity } from "../../contract.ts";
import { between, type Rand } from "../random.ts";
import { beach } from "./beach.ts";
import { crazyTown } from "./crazyTown.ts";
import { own } from "./crazyWhirl.ts";
import type { CityLook, Mix, Put } from "./look.ts";

/** What each world sends ahead: a kind that is known at once, and a small one beside it. */
const VISITORS: Record<PlainCity, readonly [large: string, small: string, size: number]> = {
  beach: ["table", "tubes", 1.2], ice: ["crystals", "urchin", 1.2], pirate: ["lantern", "hoard", 1], volcano: ["columns", "boulder", 0.45], robot: ["lamps", "cable", 1.1], candy: ["cane", "drops", 1.25],
};

function visit(put: Put, r: Rand, from: PlainCity, x: number, z: number) {
  const [large, small, size] = VISITORS[from], side = Math.sign(x);
  for (let i = 0; i < 3; i++) put(large, x + side * (i % 2) * 1.8, z + i * 2.2, { size: size * between(r, 0.8, 1.15), yaw: side > 0 ? Math.PI + between(r, -0.4, 0.4) : between(r, -0.4, 0.4), up: -0.1 });
  put(small, x + side * 0.6, z - 1.8, { size: between(r, 0.7, 1), yaw: r() * 6.28, up: -0.05, rank: 1 });
}

const guests: Mix["guests"] = (spot, r, put, _here, side, other) => {
  const { z, long, share } = spot, chunk = Math.round(z / long), whirls = put("own");
  if (z < 30) return;
  if (side) {
    // At the bosses the place is long: there one whirl after the other changes sides.
    if (share < 0.97) { if (chunk % 2) for (const s of [-1, 1]) whirls("whirl", s * 11, z + 8, { size: 1, yaw: -s * 0.35, up: -0.1 }); }
    else if (chunk % 3 === 0) whirls("whirl", (chunk % 2 ? 1 : -1) * 11.4, z + 8, { size: 1.05, yaw: chunk % 2 ? -0.4 : 0.4, up: -0.1 });
    return;
  }
  if (chunk % 2 === 0) visit(put(other), r, other, (chunk % 4 ? 1 : -1) * between(r, 10.8, 11.8), z + between(r, 3, 8));
};

export const crazy: CityLook = {
  ...beach,
  water: {
    ...beach.water,
    // The evening over the fair: turquoise in the height, magenta above the roofs.
    dusk: {
      top: [0x5ab8d8, 0.55], mid: [0x5a3a9a, 0.6], low: [0x2c1a60, 0.6], sun: [0xffa0c8, 0.45],
      skyTop: [0x10246e, 0.9], skyLow: [0xff6aa0, 0.85],
      above: [0xa090e8, 0.4], below: [0x4a3490, 0.3], key: [0xf4c0e0, 0.9],
      grade: { ...beach.water.dusk.grade },
    },
  },
  mix: { keep: 0, guests, own },
  skyline: crazyTown,
};
