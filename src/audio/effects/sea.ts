import { scatter } from "../synth/patches.ts";
import type { Recipe } from "../synth/recipe.ts";
import { bloop } from "./bubbles.ts";

/** The swimmer, the water, treasure and the other people of the sea. */
export const SEA = {
  splash: {
    seconds: 1.3, loud: -12,
    draw(s) {
      s.noise({ from: 2600, to: 600, len: 0.7, q: 0.5, vol: 1, attack: 0.004, decay: 4 })
        .noise({ at: 0.09, from: 5200, to: 2200, len: 0.8, q: 0.6, vol: 0.4, attack: 0.05, seed: 5 })
        .tone({ from: 380, to: 130, len: 0.2, wave: "soft", vol: 0.7, attack: 0.002 });
      scatter(14, 0.95, 11, (at, roll) => bloop(s, 0.25 + at, 300 + roll() * 800, 0.07 + roll() * 0.05, 0.3 * (1.1 - at)));
    },
  },
  /** The head breaks through the surface. */
  surface: {
    seconds: 0.5, loud: -21,
    draw(s) { s.noise({ from: 1100, to: 3000, len: 0.48, q: 0.6, vol: 0.7, attack: 0.09, decay: 3, release: 0.12 }); },
  },
  stroke: {
    seconds: 0.36, loud: -30,
    draw(s) { s.noise({ from: 520, to: 1150, len: 0.34, q: 0.9, vol: 0.7, attack: 0.1, decay: 2.5, release: 0.12, seed: 3 }); },
  },
  kick: {
    seconds: 0.26, loud: -32,
    draw(s) {
      s.noise({ from: 900, to: 480, len: 0.1, q: 1, vol: 0.5, attack: 0.02 })
        .noise({ at: 0.11, from: 1000, to: 520, len: 0.12, q: 1, vol: 0.4, attack: 0.02, seed: 4 });
      bloop(s, 0.05, 620, 0.06, 0.14);
    },
  },
  /** A small golden bell. It climbs one step of the scale for every coin in a row. */
  coin: {
    seconds: 0.42, loud: -15,
    draw(s) {
      s.tone({ from: 1046.5, len: 0.4, vol: 0.6, attack: 0.002 })
        .tone({ from: 1046.5 * 2.76, len: 0.22, vol: 0.32, attack: 0.001, decay: 6 })
        .tone({ from: 1046.5 * 1.5, len: 0.26, vol: 0.2, attack: 0.012 })
        .noise({ from: 6500, len: 0.012, vol: 0.3, attack: 0.0006 });
    },
  },
  chest: {
    seconds: 1.35, loud: -11.5,
    draw(s) {
      s.tone({ from: 240, to: 390, len: 0.24, wave: "growl", vol: 0.35, attack: 0.03, shake: 0.9, shakeHz: 34, decay: 1.5 })
        .tone({ at: 0.24, from: 300, to: 170, len: 0.13, wave: "hollow", vol: 0.7, attack: 0.001 });
      [523.3, 659.3, 784, 1046.5, 1318.5].forEach((hz, i) => {
        s.tone({ at: 0.27 + i * 0.075, from: hz, len: 0.62, wave: "soft", vol: 0.5 })
          .tone({ at: 0.27 + i * 0.075, from: hz * 2.76, len: 0.2, vol: 0.14 });
      });
      scatter(10, 0.55, 21, (at, roll) => s.tone({ at: 0.6 + at, from: 2100 + roll() * 1900, len: 0.14, vol: 0.16 }));
    },
  },
  heart: {
    seconds: 0.9, loud: -13,
    draw(s) {
      [[0, 523.3, 0.2], [0.15, 659.3, 0.2], [0.32, 1046.5, 0.5]].forEach(([at, hz, len]) => {
        s.tone({ at, from: hz * 0.97, to: hz, len, wave: "soft", vol: 0.7, attack: 0.02, decay: 3 })
          .tone({ at, from: hz * 2, len, vol: 0.25, attack: 0.03, decay: 3 });
      });
    },
  },
  near: {
    seconds: 0.42, loud: -16,
    draw(s) {
      s.noise({ from: 600, to: 2900, len: 0.24, q: 1.6, vol: 0.9, attack: 0.09, decay: 1.5, release: 0.08 })
        .tone({ at: 0.17, from: 880, to: 1320, len: 0.2, vol: 0.3, attack: 0.01 });
    },
  },
  horn: {
    seconds: 1.05, loud: -12,
    draw(s) {
      s.tone({ from: 250, to: 261.63, len: 1, wave: "brass", vol: 0.5, attack: 0.05, decay: 0.4, release: 0.16 })
        .tone({ from: 321, to: 329.63, len: 1, wave: "brass", vol: 0.45, attack: 0.06, decay: 0.4, release: 0.16 });
    },
  },
  motor: {
    seconds: 1.5, loud: -20, loop: true,
    draw(s) {
      s.tone({ from: 110, len: 1.75, wave: "growl", vol: 0.5, attack: 0.001, decay: 0, release: 0.001, shake: 0.6, shakeHz: 22 })
        .noise({ from: 700, len: 1.75, q: 0.7, vol: 0.3, attack: 0.001, decay: 0, release: 0.001, shake: 0.8, shakeHz: 22 });
    },
  },
  /** Slow, wide and kind. A whale is a danger because it is huge, not because it is angry. */
  whale: {
    seconds: 2.7, loud: -15,
    draw(s) {
      s.tone({ from: 260, to: 410, len: 1.05, wave: "soft", vol: 0.6, attack: 0.25, decay: 0.6, release: 0.3, vibrato: 0.012, vibratoHz: 4 })
        .tone({ at: 0.85, from: 415, to: 235, len: 1.3, wave: "soft", vol: 0.6, attack: 0.2, decay: 1, release: 0.4, vibrato: 0.018, vibratoHz: 5 })
        .tone({ at: 0.85, from: 832, to: 473, len: 0.9, vol: 0.2, attack: 0.2, decay: 1.6, release: 0.3 })
        .echo(0.37, 0.34);
    },
  },
  /** Always there: the low murmur of the water, with a bubble now and then. */
  murmur: {
    seconds: 3.6, loud: -37, loop: true,
    draw(s) {
      s.noise({ from: 420, len: 3.85, q: 0.6, vol: 0.6, attack: 0.001, decay: 0, release: 0.001, shake: 0.5, shakeHz: 1 / 1.8 });
      scatter(7, 3, 31, (at, roll) => bloop(s, 0.35 + at, 280 + roll() * 420, 0.08, 0.13));
    },
  },
  /** Wind and small waves, only near the surface. */
  waves: {
    seconds: 3.6, loud: -31, loop: true,
    draw(s) { s.noise({ from: 1700, len: 3.85, q: 0.4, vol: 0.6, attack: 0.001, decay: 0, release: 0.001, shake: 0.75, shakeHz: 1 / 1.8, seed: 9 }); },
  },
  /** Coins rain for two seconds after a boss. */
  shower: {
    seconds: 2.5, loud: -13,
    draw(s) {
      const scale = [1046.5, 1174.7, 1318.5, 1568, 1760, 2093];
      scatter(34, 2.1, 41, (at, roll) => {
        const hz = scale[Math.floor(roll() * 6)], vol = (0.25 + roll() * 0.3) * (1.15 - at / 2.6);
        s.tone({ at, from: hz, len: 0.26, vol, attack: 0.002 }).tone({ at, from: hz * 2.76, len: 0.1, vol: vol * 0.35, attack: 0.001 });
      });
    },
  },
  /** Plays as the camera rises and first shows the skyline. The cheer comes at the dock. */
  cityReveal: {
    seconds: 1.43, loud: -13,
    draw(s) {
      s.noise({ from: 880, to: 2450, len: 0.32, q: 0.8, vol: 0.24, attack: 0.06, decay: 2.7 });
      [[0.12, 392, 0.24], [0.27, 523.3, 0.28], [0.43, 659.3, 0.24], [0.60, 784, 0.8]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "brass", vol: 0.60, attack: 0.027, decay: 2.1 })
          .tone({ at, from: hz * 2, len: len * 0.7, vol: 0.28, attack: 0.013, decay: 3.1 }));
      s.tone({ at: 0.60, from: 523.3, len: 0.78, wave: "soft", vol: 0.45, attack: 0.04, decay: 2.6 });
    },
  },
  /** The city cheers: clapping hands and many small voices that go "yay". */
  crowd: {
    seconds: 3.4, loud: -14,
    draw(s) {
      s.noise({ from: 950, to: 1250, len: 3.3, q: 0.9, vol: 0.35, attack: 0.35, decay: 1.1, release: 0.9 });
      scatter(18, 2.1, 51, (at, roll) => {
        const hz = 300 + roll() * 330;
        s.tone({ at, from: hz, to: hz * (1.2 + roll() * 0.3), len: 0.5 + roll() * 0.4, wave: "reed", vol: 0.12, attack: 0.07, decay: 1.5, release: 0.2, vibrato: 0.02, vibratoHz: 6 });
      });
      scatter(44, 2.9, 52, (at, roll, i) => s.noise({ at, from: 1300 + roll() * 900, len: 0.035, q: 1.4, vol: 0.45 * (1.1 - at / 3), attack: 0.001, seed: i }));
    },
  },
} satisfies Record<string, Recipe>;
