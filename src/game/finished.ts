/**
 * The plain cities whose rules, picture and boss are all finished. The map shows the others as "Soon!".
 * A mixed city opens by itself when each of its themes is in this list.
 */
import type { PlainCity } from "../contract.ts";
import { hasCity } from "../sim/index.ts";

const FINISHED: readonly PlainCity[] = ["beach", "ice"];

export const canSwim = (themes: readonly PlainCity[]): boolean =>
  hasCity(themes) && themes.every((theme) => FINISHED.includes(theme));
