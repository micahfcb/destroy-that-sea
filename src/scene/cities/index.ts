/** All city looks. A new city is one import and one line in the list. */
import type { CityId } from "../../contract.ts";
import { beach } from "./beach.ts";
import { candy } from "./candy.ts";
import { pirate } from "./pirate.ts";
import { ice } from "./ice.ts";
import type { CityLook } from "./look.ts";
import { robot } from "./robot.ts";
import { volcano } from "./volcano.ts";

const LOOKS: Partial<Record<CityId, CityLook>> = {
  beach,
  pirate,
  ice,
  robot,
  volcano,
  candy,
};

/** A city without its own look yet borrows the beach, so every sea can be opened at any time. */
export const lookOf = (id: CityId): CityLook => LOOKS[id] ?? beach;
/** False for a city that borrows. */
export const hasLook = (id: CityId) => id in LOOKS;
