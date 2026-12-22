import type { PlainCity } from "../../../contract.ts";
import { boats } from "./boats.ts";
import { fishes } from "./fish.ts";
import { hazards } from "./hazards.ts";
import { pets } from "./pets.ts";
import { reef } from "./reef.ts";
import { sharks } from "./shark.ts";
import { song } from "./song.ts";
import type { Species } from "./species.ts";
import { treasure } from "./treasure.ts";
import { whales } from "./whale.ts";

/** Every species by kind and skin. A new animal is one line in its own file. */
export const CAST: Record<string, Record<string, Species>> = {
  fish: fishes, shark: sharks, whale: whales, boat: boats, hazard: { ...hazards, ...reef }, pet: pets, ...treasure, ...song,
};

export const lives = (species: Species, seas: readonly PlainCity[]): boolean => !species.seas || species.seas.some((s) => seas.includes(s));
