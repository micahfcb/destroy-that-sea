/** Everything good is warm and gold, and turns slowly. Nothing dangerous in the sea looks like that. Sculpted: art/cast/treasure.py. */
import type { Species } from "./species.ts";

const still = { nose: 1, long: 2, waves: 0 };
const chest = { ...still, jaw: [0.05, -0.54] } as const;
const make = (part: string, half: Species["half"], room: number, rim: number, build: Species["build"] = still): Record<string, Species> =>
  ({ [part]: { build, half, room, file: ["treasure", part], look: { rim, fade: true }, light: [part === "coin" ? 1 : 0.1, 1] } });
export const treasure: Record<string, Record<string, Species>> = {
  coin: make("coin", [0.4, 0.4, 0.15], 64, 0x6a4a1c),
  // The body in the rules is large, so that it is easy to take. In the picture that would hide the swimmer.
  chest: {
    ...make("chest", [1.33, 1.08, 1], 5, 0x6a4a1c, chest),
    big: {
      build: chest, half: [0.82, 0.65, 0.56], room: 4, file: ["chest-big"],
      look: { rim: 0x8d5b22, fade: true }, light: [0.24, 1],
    },
  },
  heart: make("heart", [0.5, 0.5, 0.3], 4, 0x7a3048),
};
