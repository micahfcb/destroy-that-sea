import type { BossSounds } from "./types.ts";

export const puffer: BossSounds = {
  sounds: {},
  acts: [
    { act: /puffUp/i, beats: [["signSwell", 1, 0], ["signSwell", 1.26, 0.62]] },
    // Its mouth is open now: shoot!
    { act: /inhale/i, beats: [["signOpen", 1, 0]], now: true },
  ],
};
