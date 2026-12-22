/** The few things that the parts of the creatures tell each other within one frame. */
import { Vector3 } from "three";
import { Crumbs } from "./effects/crumbs.ts";

export type Shared = {
  crumbs: Crumbs;
  /** Where the swimmer's hands and feet are in this frame, in the picture. Left, right, left foot, right foot. */
  limbs: readonly [Vector3, Vector3, Vector3, Vector3];
  /** How strongly each hand pulls through the water now, 0 to 1. */
  pull: [number, number];
};
export const createShared = (): Shared => ({
  crumbs: new Crumbs(420), limbs: [new Vector3(), new Vector3(), new Vector3(), new Vector3()], pull: [0, 0],
});
