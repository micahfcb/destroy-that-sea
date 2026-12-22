/** All cities. A new city is one file and one line in this list. */
import type { PlainCity } from "../../contract.ts";
import { beach } from "./beach.ts";
import { candy } from "./candy.ts";
import { ice } from "./ice.ts";
import { pirate } from "./pirate.ts";
import { robot } from "./robot.ts";
import { ridge } from "./shared.ts";
import type { CityRules, HazardRules } from "./types.ts";
import { volcano } from "./volcano.ts";

const all: readonly CityRules[] = [
  beach, ice, pirate, volcano, robot, candy,
];

export const CITIES: Partial<Record<PlainCity, CityRules>> = Object.fromEntries(all.map((c) => [c.id, c]));
export const HAZARDS: Record<string, HazardRules> = Object.assign({ ridge }, ...all.map((c) => c.hazards));
/** Can this place be played already? */
export const hasCity = (themes: readonly PlainCity[]): boolean => themes.every((t) => t in CITIES);
