import type { BossSounds } from "./types.ts";

/** Heavy and grumpy: everything sits low and rough, and the ice answers high and hard. */
export const walrus: BossSounds = {
  sounds: {
    "walrus:roar": {
      seconds: 1.15, loud: -10.5,
      draw(s) {
        for (const [at, hz, len] of [[0, 175, 0.42], [0.45, 210, 0.66]])
          s.tone({ at, from: hz, to: hz * 1.2, len, wave: "growl", vol: 0.8, attack: 0.05, decay: 0.8, shake: 0.8, shakeHz: 21, release: 0.08 })
            .noise({ at, from: 620, to: 480, len, q: 1.2, vol: 0.5, attack: 0.06, decay: 1, release: 0.08 });
      },
    },
    /** Tusks scrape, then it pushes off. */
    "walrus:charge": {
      seconds: 1.1, loud: -10.5,
      draw(s) {
        for (const at of [0, 0.26]) s.noise({ at, from: 2600, to: 1500, len: 0.18, q: 2.4, vol: 0.9, attack: 0.02, decay: 1.5, release: 0.03 });
        s.tone({ at: 0.5, from: 150, to: 330, len: 0.58, wave: "growl", vol: 0.8, attack: 0.08, decay: 0.3, shake: 0.5, shakeHz: 25, release: 0.05 });
      },
    },
    "walrus:crash": {
      seconds: 1.2, loud: -10.5,
      draw(s) {
        s.tone({ from: 320, to: 110, len: 0.36, wave: "hollow", vol: 1, attack: 0.001, decay: 4 })
          .noise({ from: 3400, to: 700, len: 0.5, q: 0.6, vol: 0.8, attack: 0.001, decay: 4 });
        [2093, 1760, 2637, 1480, 2349, 1245].forEach((hz, i) =>
          s.tone({ at: 0.09 + i * 0.13, from: hz, len: 0.28, vol: 0.35, attack: 0.001 }));
      },
    },
    /** The reward for a good lure: a dry crack, and a bright "look, it breaks". */
    "walrus:crack": {
      seconds: 0.85, loud: -11,
      draw(s) {
        for (const at of [0, 0.08, 0.13]) s.noise({ at, from: 1900, to: 900, len: 0.06, q: 1.6, vol: 1, attack: 0.0008 });
        s.tone({ from: 760, to: 300, len: 0.14, wave: "hollow", vol: 0.7, attack: 0.001 });
        [659.3, 987.8, 1318.5].forEach((hz, i) => s.tone({ at: 0.22 + i * 0.09, from: hz, len: 0.4, wave: "soft", vol: 0.5 }));
      },
    },
  },
  acts: [
    { act: /crash|wall|iceberg|shatter/i, beats: [["walrus:crash", 1, 0]], now: true },
    { act: /crack|break|armor/i, beats: [["walrus:crack", 1, 0]], now: true },
    { act: /charge|rush|aim|dash/i, beats: [["walrus:charge", 1, 0]] },
    { act: /roar|bellow|call/i, beats: [["walrus:roar", 1, 0]], now: true },
  ],
  hurt: [[/armor|shell|plate/i, "walrus:crack"]],
};
