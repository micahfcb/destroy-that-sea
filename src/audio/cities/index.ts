import type { PlainCity } from "../../contract.ts";
import type { CityMusic } from "../music/band.ts";
import { beach } from "./beach.ts";
import { candy } from "./candy.ts";
import { ice } from "./ice.ts";
import { pirate } from "./pirate.ts";
import { robot } from "./robot.ts";
import { volcano } from "./volcano.ts";

/** A new city is one file here and one line in this list. See README.md. */
export const CITIES: Record<PlainCity, CityMusic> = { beach, ice, pirate, volcano, robot, candy };
