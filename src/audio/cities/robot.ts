import type { CityMusic } from "../music/band.ts";
import { bass, grains, held } from "../synth/patches.ts";

/** Straight and tight like a machine that likes to dance: fast broken chords, a beat on every step, clipped notes. */
export const robot: CityMusic = {
  key: -5,
  tempo: 124,
  swing: 0,
  lead: {
    roots: [62, 69], seconds: 1.2,
    draw(s, hz) {
      s.tone({ from: hz, len: 1.15, wave: "hollow", vol: 0.6, attack: 0.003, decay: 1.3, release: 0.04 })
        .tone({ from: hz * 2.008, len: 0.9, wave: "hollow", vol: 0.25, attack: 0.003, decay: 2.5, release: 0.04 });
    },
  },
  chords: held([55, 62], "hollow", 0.22, 0.004),
  bass: bass([45, 52], "reed", 0.26),
  sparkle: {
    roots: [76], seconds: 0.16,
    draw(s, hz) { s.tone({ from: hz, len: 0.15, wave: "reed", vol: 0.7, attack: 0.002, decay: 4.5 }); },
  },
  high: grains(6200, 0.075),
  /** Zap. */
  low: {
    roots: [60], seconds: 0.16,
    draw(s) { s.tone({ from: 1300, to: 260, len: 0.14, wave: "hollow", vol: 0.8, attack: 0.001, decay: 3.5 }); },
  },
  groove: {
    chords: "..6...6...6...6.",
    bass: "r.r.r.o.r.r.f.o.",
    high: "5.8.5.8.5.8.5.88",
    low: "...........6..5.",
    sparkle: "8688868886888688",
    kick: "8...8...8...8...",
    clap: "....8.......8...",
  },
  /** Long notes break into even steps that jump between two octaves. */
  twist(sing, note, length) {
    sing(note, 0, Math.min(length, 3.4), 1);
    for (let at = 4; at < length; at += 2) sing(at % 4 ? note + 12 : note, at, 1.4, at % 4 ? 0.4 : 0.65);
  },
  hazards: [
    {
      name: "laser", skin: /laser|gate|beam|door/i,
      warn: {
        seconds: 0.62, loud: -10.5,
        draw(s) {
          for (const at of [0, 0.16, 0.32]) s.tone({ at, from: 988, len: 0.1, wave: "hollow", vol: 0.8, attack: 0.002, decay: 1.5 });
          s.tone({ at: 0.46, from: 1319, len: 0.15, wave: "hollow", vol: 0.8, attack: 0.002, decay: 1 });
        },
      },
      /** It switches on. Heard on every beat of the gate, so that a child can swim by ear. */
      beat: {
        seconds: 0.3, loud: -16,
        draw(s) {
          s.tone({ from: 1500, to: 420, len: 0.09, wave: "hollow", vol: 0.7, attack: 0.001, decay: 2 })
            .tone({ at: 0.05, from: 330, len: 0.24, wave: "reed", vol: 0.6, attack: 0.006, decay: 2, shake: 0.6, shakeHz: 40, release: 0.05 });
        },
      },
    },
    {
      name: "rotor", skin: /rotor|fan|propeller|blade|wheel|gear|turbine/i,
      warn: {
        seconds: 0.75, loud: -11,
        draw(s) {
          [0, 0.2, 0.36, 0.49, 0.6].forEach((at, i) =>
            s.noise({ at, from: 700 + i * 160, to: 1300 + i * 200, len: 0.12, q: 1.6, vol: 0.9, attack: 0.03, decay: 2, release: 0.03 })
              .tone({ at, from: 294 + i * 35, len: 0.1, wave: "reed", vol: 0.4, attack: 0.02, decay: 2 }));
        },
      },
      loop: {
        seconds: 1.2, loud: -21, loop: true,
        draw(s) {
          s.noise({ from: 760, len: 1.45, q: 1.2, vol: 0.9, attack: 0.001, decay: 0, release: 0.001, shake: 1, shakeHz: 5 })
            .tone({ from: 220, len: 1.45, wave: "reed", vol: 0.2, attack: 0.001, decay: 0, release: 0.001, shake: 0.7, shakeHz: 5 });
        },
      },
    },
  ],
};
