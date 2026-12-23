import type { BossSounds } from "./types.ts";

export const puffer: BossSounds = {
  sounds: {
    /** "Yoo-hoo, in here!" Sung twice by a round, open mouth. Falls where every warning rises. */
    "puffer:call": {
      seconds: 1.5, loud: -11,
      draw(s) {
        for (const at of [0, 0.74])
          for (const [after, hz, len] of [[0, 1046.5, 0.24], [0.25, 784, 0.42]])
            s.tone({ at: at + after, from: hz * 0.93, to: hz, len: 0.05, wave: "soft", vol: 0.4, attack: 0.02, decay: 0.2 })
              .tone({ at: at + after + 0.03, from: hz, len, wave: "soft", vol: 0.8, attack: 0.03, decay: 1.4, vibrato: 0.012, vibratoHz: 6, release: 0.07 })
              .tone({ at: at + after + 0.03, from: hz * 1.5, len, vol: 0.2, attack: 0.03, decay: 2, release: 0.07 });
      },
    },
  },
  acts: [
    { act: /puffUp/i, beats: [["signSwell", 1, 0], ["signSwell", 1.26, 0.62]] },
    // Its mouth is open now: shoot!
    { act: /inhale/i, beats: [["signOpen", 1, 0]], now: true },
  ],
  call: { act: /inhale/i, sound: "puffer:call", missed: 2, after: 0.6 },
};
