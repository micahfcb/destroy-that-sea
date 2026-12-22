import type { CityMusic } from "../music/band.ts";
import { bass, bell, grains, skin, steelPan, strings } from "../synth/patches.ts";

/** Steel pan, small guitar on the offbeat, hand drum and a shaker full of sand. */
export const beach: CityMusic = {
  key: 0,
  tempo: 116,
  swing: 0.16,
  lead: steelPan([67, 74]),
  chords: strings([60, 67], 0.55, 0.6),
  bass: bass([45, 52], "hollow", 0.6),
  sparkle: bell([79], 0.7),
  high: grains(5200, 0.09, 0.02),
  low: skin(330, 0.16),
  groove: {
    chords: "..7...8...7...86",
    bass: "r.....r.f...o...",
    high: "8.4.7.4.8.4.7.44",
    low: "...6..7....6..75",
    sparkle: "......5.......46",
  },
  hazards: [
    {
      name: "buoy", skin: /buoy/i,
      /** The bell on top of it. */
      warn: {
        seconds: 0.85, loud: -10.5,
        draw(s) {
          for (const at of [0, 0.3])
            s.tone({ at, from: 830, len: 0.5, wave: "soft", vol: 0.7, attack: 0.001 })
              .tone({ at, from: 830 * 1.51, len: 0.32, vol: 0.4, attack: 0.001 })
              .tone({ at, from: 830 * 2.4, len: 0.16, vol: 0.3, attack: 0.001 });
        },
      },
    },
  ],
};
