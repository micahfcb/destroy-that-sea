/**
 * Candy Pirates, one designed place: a fleet that robbed a sweet shop and went down with it. Its ships lie in the sugar with
 * icing on their decks, sweets spill over the sand of the graveyard, and canes stand where masts stood.
 */
import { between, pick, type Rand } from "../random.ts";
import { candy } from "./candy.ts";
import { own } from "./candypirateShips.ts";
import { candyPirateTown } from "./candypirateTown.ts";
import type { CityLook, Mix, Put } from "./look.ts";
import { pirate } from "./pirate.ts";

const turn = (r: Rand) => r() * 6.28, SUGAR = [0xffffff, 0xffe0a8, 0xffc8dc], TASTES = [0xfff0d8, 0xe8285c, 0x2cc896, 0xfff0d8];

/** What rolled out of a hull: gums as large as cannonballs, gold between them. */
function cargo(sweet: Put, ship: Put, r: Rand, x: number, z: number, many: number, gold: boolean) {
  const side = Math.sign(x);
  if (gold) ship("hoard", x + side * 0.6, z + 1, { size: between(r, 1, 1.3), yaw: turn(r), up: -0.05, rank: 1 });
  for (let i = 0; i < many; i++) {
    const a = i * 2.4 + r(), d = 0.6 + Math.sqrt(i) * 0.85;
    sweet(i % 2 ? "mints" : "drops", x + Math.cos(a) * d, z + Math.sin(a) * d * 1.3, { size: between(r, 0.7, 1.15), yaw: turn(r), up: -0.04, rank: (i % 3) as 0 | 1 | 2 });
  }
}

const guests: Mix["guests"] = (spot, r, put, here, side) => {
  const { z, long } = spot, chunk = Math.round(z / long), sweet = put("candy"), ship = put("pirate"), mine = put("own");
  if (z < 30) return;
  const where = chunk % 2 ? 1 : -1, middle = z + long / 2;
  if (side) {
    // Where they meet, canes stand on the side of the wrecks like the masts of a sweeter ship.
    const wrecks = here === "pirate" ? -side : side;
    for (const dz of [3, 11]) sweet("cane", wrecks * 10.6, z + dz, { size: 1.3, yaw: wrecks > 0 ? Math.PI : 0 });
    if (chunk % 2) mine("ship", -wrecks * 15.6, middle, { size: 1, yaw: wrecks * between(r, 0.3, 0.6), tilt: between(r, -0.05, 0.03), up: -0.5 });
    return;
  }
  if (here === "candy") {
    if (chunk % 3 === 1) {
      mine("ship", where * 15.5, middle + 2, { size: 1.04, yaw: -where * between(r, 0.4, 0.7), tilt: between(r, -0.06, 0.03), up: -0.6 });
      cargo(sweet, ship, r, where * 11, middle - 5, 5, true);
    } else if (chunk % 3 === 2) ship("hoard", where * 10.8, z + between(r, 3, 12), { size: 1.2, yaw: turn(r), up: -0.05, rank: 1 });
    return;
  }
  // Icing was poured on the sand of the graveyard too.
  for (let i = 0; i < 3; i++) sweet("icing", between(r, -8, 8), z + (i + r()) * 5, { size: between(r, 0.8, 1.9), yaw: turn(r), color: pick(r, TASTES), up: 0.05, rank: i ? 1 : 0 });
  if (chunk % 3 === 1) {
    mine("ship", where * 15.6, middle + 1, { size: 1, yaw: -where * between(r, 0.35, 0.6), tilt: between(r, -0.05, 0.03), up: -0.5 });
    cargo(sweet, ship, r, where * 11, middle - 5, 5, false);
  } else {
    cargo(sweet, ship, r, where * between(r, 10.6, 11.8), middle, 6, false);
    for (const dz of [2, 9]) sweet("cane", -where * 10.8, z + dz, { size: between(r, 1.1, 1.4), yaw: where < 0 ? Math.PI : 0 });
    sweet("crystals", -where * 12, z + 6, { size: 1.3, yaw: turn(r), color: pick(r, SUGAR), rank: 1 });
  }
};

/** Both seas a step nearer to each other, so that mint never lies over gold: peach over the ships, and a warmer light over the sweets. */
const seas: Mix["seas"] = {
  candy: { ...candy, water: { ...candy.water, sunny: { ...candy.water.sunny, top: [0x9af0cc, 0.8], skyTop: [0x2ab4a8, 1], skyLow: [0xffb88c, 0.95], above: [0xd8f0e0, 0.5], key: [0xffe8c4, 1.8] } } },
  pirate: { ...pirate, water: { ...pirate.water, sunny: { ...pirate.water.sunny, top: [0xffbc86, 0.82], mid: [0x8a6a9c, 0.7], low: [0x5a4a94, 0.62], skyTop: [0x4a62b4, 0.95], skyLow: [0xffa078, 1], above: [0xecd4c8, 0.5] } } },
};

export const candypirate: CityLook = {
  ...pirate,
  water: {
    ...pirate.water,
    // The evening of both: raspberry on the water, an apricot glow behind the roofs, and the violet night of the pirates above.
    dusk: {
      top: [0xff9478, 0.55], mid: [0x8a3868, 0.58], low: [0x3a1a54, 0.6], sun: [0xffb088, 0.5],
      skyTop: [0x3c2684, 0.85], skyLow: [0xff8c62, 0.92],
      above: [0xe098b8, 0.35], below: [0x643080, 0.3], key: [0xffc4a0, 0.95],
      grade: { ...pirate.water.dusk.grade, haze: 0.0165 },
    },
  },
  mix: { keep: 0.14, guests, own, seas },
  skyline: candyPirateTown,
};
