/** Sizes in the picture that more than one part needs. */
import type { Thing } from "../../../contract.ts";

/** Animals shrink a little when a bubble takes them, so that they fit inside. On a shark it looks funny. */
export const SHARK_HELD = 0.62, FISH_HELD = 0.9;
/** Half size of the bubble around a trapped animal. */
export const heldSize = (t: Thing): number => (t.kind === "shark" ? t.hz * SHARK_HELD * 1.12 : Math.max(t.hx, t.hy, 0.9) * 1.42);
