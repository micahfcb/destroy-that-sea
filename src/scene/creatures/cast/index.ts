import type { PlainCity } from "../../../contract.ts";
import { boats } from "./boats.ts";
import { fishes } from "./fish.ts";
import { hazards } from "./hazards.ts";
import { pets } from "./pets.ts";
import { reef } from "./reef.ts";
import { sharks } from "./shark.ts";
import { song } from "./song.ts";
import type { Species } from "./species.ts";
import { iceThings } from "./things-ice.ts";
import { pirateThings } from "./things-pirate.ts";
import { volcanoThings } from "./things-volcano.ts";
import { robotThings } from "./things-robot.ts";
import { candyThings } from "./things-candy.ts";
import { treasure } from "./treasure.ts";
import { whales } from "./whale.ts";

const LATER_SEAS = [iceThings, pirateThings, volcanoThings, robotThings, candyThings];

/** Every species by kind and skin. A new animal is one line in its own file. */
export const CAST: Record<string, Record<string, Species>> = {
  fish: fishes, shark: sharks, whale: whales, boat: boats, hazard: { ...hazards, ...reef }, pet: pets, ...treasure, ...song,
};
for (const things of LATER_SEAS) for (const [kind, skins] of Object.entries(things)) CAST[kind] = { ...CAST[kind], ...skins };

export const lives = (species: Species, seas: readonly PlainCity[]): boolean => !species.seas || species.seas.some((s) => seas.includes(s));
