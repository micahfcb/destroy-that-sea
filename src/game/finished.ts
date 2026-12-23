/**
 * The plain cities whose rules, picture and boss are all finished. The map shows the others as "Soon!".
 * The mixed cities open together, when `MIXES` is on and each of their themes is in this list.
 */
import type { PlainCity } from "../contract.ts";
import { hasCity } from "../sim/index.ts";

const FINISHED: readonly PlainCity[] = ["beach", "ice", "pirate", "volcano", "robot", "candy"];
const MIXES = false;

export const canSwim = (themes: readonly PlainCity[]): boolean =>
  hasCity(themes) && (MIXES || themes.length === 1) && themes.every((theme) => FINISHED.includes(theme));
