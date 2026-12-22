/** Hazards that every sea has. */
import type { HazardRules } from "./types.ts";

/**
 * A ridge of rock from the floor to the surface. A long one splits the way: choose a side in time.
 * A short one is a lone rock, good to hide behind when a shark aims. hx, hy, hz say its size. a and b are free.
 */
export const ridge: HazardRules = { size: [0.7, 5.6, 13], touch: "wall", warnAt: 2.5 };
