import type { CityMusic } from "../music/band.ts";
import { bell, scatter } from "../synth/patches.ts";

/** Rubber bands, bubbles and soda. Every note hops, and the shaker is a glass of fizz. */
export const candy: CityMusic = {
  key: 5,
  tempo: 122,
  swing: 0.28,
  lead: {
    roots: [72, 79], seconds: 1,
    draw(s, hz) {
      s.string({ hz, len: 0.8, bright: 0.75, ring: 0.994, vol: 0.8 })
        .tone({ from: hz, len: 0.95, wave: "soft", vol: 0.4, attack: 0.012, decay: 2.2, release: 0.1 })
        .tone({ from: hz * 0.5, to: hz * 1.4, len: 0.05, vol: 0.3, attack: 0.004 });
    },
  },
  chords: {
    roots: [65, 72], seconds: 0.24,
    draw(s, hz) {
      s.tone({ from: hz * 0.94, to: hz, len: 0.05, wave: "soft", vol: 0.5, attack: 0.002, decay: 1 })
        .tone({ at: 0.03, from: hz, len: 0.2, wave: "soft", vol: 0.7, attack: 0.006, decay: 5 });
    },
  },
  /** A rubber band: it starts low and jumps up into the note. */
  bass: {
    roots: [45, 52], seconds: 0.42,
    draw(s, hz) {
      s.tone({ from: hz * 0.9, to: hz, len: 0.05, wave: "reed", vol: 0.5, attack: 0.003, decay: 0.5 })
        .tone({ at: 0.03, from: hz, len: 0.38, wave: "reed", vol: 0.6, attack: 0.008, decay: 4 })
        .tone({ at: 0.03, from: hz * 2, len: 0.36, vol: 0.5, attack: 0.008, decay: 3.5, shake: 0.4, shakeHz: 13 });
    },
  },
  sparkle: bell([84], 0.35, 2),
  high: {
    roots: [60], seconds: 0.15,
    draw(s) { scatter(9, 0.12, 101, (at, roll) => s.noise({ at, from: 4200 + roll() * 5000, len: 0.035, q: 1, vol: 1 - at * 5, attack: 0.001, seed: 9 + at * 900 })); },
  },
  /** Boing. */
  low: {
    roots: [60], seconds: 0.24,
    draw(s) { s.tone({ from: 240, to: 560, len: 0.22, wave: "soft", vol: 0.8, attack: 0.003, decay: 3.5 }); },
  },
  groove: {
    chords: "..8..5..8..5..8.",
    bass: "r..o..r...f..o..",
    high: "6.8.6.8.6.8.6.88",
    low: "......7.......75",
    sparkle: "5..5..5...5..5..",
    kick: "8.......8..5....",
    clap: "....8.......8...",
  },
  twist(sing, note, length, under) {
    sing(note, 0, length, 1);
    if (length >= 4) sing(note + 12, 2, 1.4, 0.4);
    if (length >= 8) sing(under + 12, 5, 1.4, 0.35);
  },
  hazards: [
    {
      name: "jelly", skin: /jelly|gum|bounc|pudding|trampoline/i,
      touch: {
        seconds: 0.55, loud: -13,
        draw(s) {
          s.tone({ from: 190, to: 520, len: 0.14, wave: "soft", vol: 0.9, attack: 0.003, decay: 1 })
            .tone({ at: 0.11, from: 500, to: 390, len: 0.42, wave: "soft", vol: 0.8, attack: 0.01, decay: 3, vibrato: 0.16, vibratoHz: 11, release: 0.05 });
        },
      },
    },
    {
      name: "syrup", skin: /syrup|stick|honey|caramel|goo|toffee/i,
      /** Slow and thick: a low bubble that hardly gets through. */
      touch: {
        seconds: 0.75, loud: -15,
        draw(s) {
          for (const [at, hz] of [[0, 300], [0.2, 250], [0.43, 215]])
            s.tone({ at, from: hz * 1.3, to: hz * 0.8, len: 0.2, wave: "soft", vol: 0.8, attack: 0.03, decay: 1.5, release: 0.05 })
              .tone({ at: at + 0.13, from: hz * 1.2, to: hz * 2.3, len: 0.07, vol: 0.5, attack: 0.008, decay: 2 });
        },
      },
    },
    {
      name: "fizz", skin: /fizz|fountain|soda|spray/i,
      warn: {
        seconds: 0.8, loud: -11,
        draw(s) {
          scatter(12, 0.5, 111, (at, roll) => s.tone({ at, from: 420 + at * 900 + roll() * 150, to: 800 + at * 1500, len: 0.06, vol: 0.4 + at, attack: 0.004 }));
          s.noise({ at: 0.3, from: 1500, to: 4200, len: 0.48, q: 0.9, vol: 0.7, attack: 0.2, decay: 1, release: 0.1 });
        },
      },
      loop: {
        seconds: 1.6, loud: -23, loop: true,
        draw(s) {
          s.noise({ from: 3600, len: 1.85, q: 0.6, vol: 0.4, attack: 0.001, decay: 0, release: 0.001, shake: 0.4, shakeHz: 5 });
          scatter(34, 1.75, 121, (at, roll) => {
            const hz = 600 + roll() * 1100;
            s.tone({ at, from: hz, to: hz * 1.8, len: 0.045, vol: 0.4, attack: 0.003 });
          });
        },
      },
    },
  ],
};
