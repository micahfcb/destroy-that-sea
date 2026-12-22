/** All city looks. A new city is one import and one line in the list. */
import type { PlainCity } from "../../contract.ts";
import { beach } from "./beach.ts";
import type { CityLook } from "./look.ts";

const LOOKS: Partial<Record<PlainCity, CityLook>> = {
  beach,
};

/** A city without its own look yet borrows the beach, so every sea can be opened at any time. */
export const lookOf = (id: PlainCity): CityLook => LOOKS[id] ?? beach;
