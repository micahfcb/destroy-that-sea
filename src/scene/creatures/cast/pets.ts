/** Three small friends beside the swimmer. */
import type { PetId } from "../../../contract.ts";
import { norm } from "../build/model.ts";
import { PUFF_BUILD } from "./fish.ts";
import type { Species } from "./species.ts";

export const pets: Record<PetId, Species & { file: NonNullable<Species["file"]> }> = {
  turtle: {
    build: { nose: 0.7, long: 1.3, waves: 0.4, vertical: true, stiff: 0.6, fin: [0.24, 0], eye: [0.112, 0.108, 0.612], look: norm([0.72, 0.12, 0.69]) },
    half: [0.5, 0.3, 0.6], file: ["pet-turtle"], light: [0.16, 0.4], look: { gloss: 0.8 }, room: 1,
  },
  dolphin: {
    build: { nose: 0.7, long: 1.5, waves: 0.7, vertical: true, stiff: 0.12, fin: [0.13, -0.08], eye: [0.158, 0.042, 0.42], look: norm([0.84, 0.10, 0.53]) },
    half: [0.25, 0.25, 0.7], file: ["pet-dolphin"], light: [0.16, 0.4], look: { gloss: 0.95 }, room: 1,
  },
  puffer: {
    build: { ...PUFF_BUILD, eye: [0.168, 0.12, 0.272], look: norm([0.7, 0.14, 0.7]) },
    half: [0.31, 0.31, 0.46], file: ["pet-puffer"], light: [0.16, 0.4], room: 1,
  },
};
