import type { CityMusic } from "../music/band.ts";
import { bass, bell, grains, scatter, skin } from "../synth/patches.ts";

/** Glass bells in a wide, cold hall. Slow steps in snow, and every long note answers from an ice wall. */
export const ice: CityMusic = {
  key: 4,
  tempo: 100,
  swing: 0,
  air: 0.4,
  lead: {
    roots: [70, 77], seconds: 1.7,
    draw(s, hz) {
      s.tone({ from: hz, len: 1.65, vol: 0.7, attack: 0.002, decay: 3 })
        .tone({ from: hz * 1.004, len: 1.6, wave: "hollow", vol: 0.24, attack: 0.08, decay: 1.4, release: 0.3 })
        .tone({ from: hz * 3.02, len: 0.8, vol: 0.34, attack: 0.001 })
        .tone({ from: hz * 5.43, len: 0.25, vol: 0.18, attack: 0.001, decay: 6 });
    },
  },
  chords: bell([62, 69], 1.3, 3.02),
  bass: bass([45, 52], "reed", 1.1),
  sparkle: bell([83], 0.9, 2.4),
  high: grains(3800, 0.13, 0.03),
  low: skin(1150, 0.12, 0.2),
  groove: {
    chords: "7.......5...6...",
    bass: "r.........f.....",
    high: "7...5...7...5.4.",
    low: "......5......4..",
    sparkle: "....6.....5...7.",
    kick: "6...............",
    clap: "................",
  },
  twist(sing, note, length) {
    sing(note, 0, length, 1);
    if (length >= 4) sing(note + 12, 3, 5, 0.3);
  },
  hazards: [
    {
      name: "crack", skin: /crack|gap|narrow|split/i,
      warn: {
        seconds: 0.75, loud: -10.5,
        draw(s) {
          for (const [at, hz] of [[0, 1500], [0.07, 1150], [0.2, 1750], [0.31, 900]])
            s.noise({ at, from: hz, to: hz * 0.6, len: 0.07, q: 2.5, vol: 1, attack: 0.0008, seed: 3 })
              .tone({ at, from: hz * 0.8, to: hz * 0.42, len: 0.1, wave: "hollow", vol: 0.5, attack: 0.001 });
          s.tone({ at: 0.3, from: 520, to: 250, len: 0.42, wave: "hollow", vol: 0.6, attack: 0.01, decay: 2.5, release: 0.08 });
        },
      },
    },
    {
      name: "current", skin: /current|flow|drift/i,
      loop: {
        seconds: 2.4, loud: -23, loop: true,
        draw(s) {
          s.noise({ from: 620, len: 2.65, q: 1.6, vol: 0.8, attack: 0.001, decay: 0, release: 0.001, shake: 0.6, shakeHz: 1 / 1.2 })
            .noise({ from: 1500, len: 2.65, q: 2, vol: 0.3, attack: 0.001, decay: 0, release: 0.001, shake: 0.9, shakeHz: 1 / 0.8, seed: 5 });
        },
      },
      touch: {
        seconds: 0.55, loud: -17,
        draw(s) { s.noise({ from: 480, to: 1900, len: 0.52, q: 1.5, vol: 0.9, attack: 0.12, decay: 1.6, release: 0.14 }); },
      },
    },
    {
      name: "iceberg", skin: /ice|berg|icicle/i,
      /** Ice groans before you are close. */
      warn: {
        seconds: 0.7, loud: -11,
        draw(s) {
          s.tone({ from: 1320, len: 0.5, vol: 0.6, attack: 0.001 })
            .tone({ from: 1320 * 1.47, len: 0.4, vol: 0.4, attack: 0.001 })
            .tone({ at: 0.14, from: 330, to: 262, len: 0.5, wave: "reed", vol: 0.5, attack: 0.05, decay: 1.5, release: 0.1, shake: 0.5, shakeHz: 17 });
          scatter(5, 0.3, 81, (at, roll) => s.tone({ at: 0.1 + at, from: 2200 + roll() * 1500, len: 0.09, vol: 0.2, attack: 0.001 }));
        },
      },
    },
  ],
};
