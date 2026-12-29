import { scatter } from "../synth/patches.ts";
import type { Recipe } from "../synth/recipe.ts";
import { bloop } from "./bubbles.ts";

export const DANGER = {
  /**
   * A shark is coming: two short calls and a higher third, with a breath of water under each.
   */
  sharkWarning: {
    seconds: 0.95, loud: -9.5,
    draw(s) {
      [523.3, 523.3, 784].forEach((hz, i) => {
        const at = i * 0.25, vol = 0.57 + 0.2 * i;
        s.tone({ at, from: hz * 0.92, to: hz, len: 0.25, wave: "reed", vol, attack: 0.014, decay: 3, release: 0.045 })
          .tone({ at, from: hz * 2, len: 0.14, vol: vol * 0.24, attack: 0.014, decay: 3 });
        s.noise({ at, from: 720, to: 1280, len: 0.16, q: 0.8, vol: 0.2, attack: 0.04, seed: 70 + i });
      });
    },
  },
  /** A place becomes dangerous: two wooden knocks and a rise. A city may bring its own, see band.ts. */
  hazardWarning: {
    seconds: 0.55, loud: -10,
    draw(s) {
      for (const at of [0, 0.13]) s.tone({ at, from: 590, to: 523.3, len: 0.1, wave: "hollow", vol: 0.8, attack: 0.002 });
      s.tone({ at: 0.26, from: 523.3, to: 784, len: 0.26, wave: "hollow", vol: 0.75, attack: 0.012, decay: 1.5, release: 0.05 });
    },
  },
  /** The side of an armored shark is open. Soft, slow and warm, so that nobody takes it for the shark warning. */
  sharkOpen: {
    seconds: 0.62, loud: -16,
    draw(s) {
      [[0, 523.3, 0.3], [0.2, 784, 0.4]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, vol: 0.7, attack: 0.05, decay: 1.8, release: 0.12 })
          .tone({ at, from: hz * 2, len, vol: 0.2, attack: 0.05, decay: 2.5, release: 0.12 }));
    },
  },
  /** A hot fish: it sizzles, and a dull double knock says "not this one". */
  emberWarning: {
    seconds: 0.6, loud: -11,
    draw(s) {
      s.noise({ from: 3400, to: 2300, len: 0.56, q: 1.2, vol: 0.6, attack: 0.05, decay: 1.2, shake: 0.9, shakeHz: 31, release: 0.08 });
      for (const at of [0.05, 0.25]) s.tone({ at, from: 466, to: 392, len: 0.17, wave: "reed", vol: 0.7, attack: 0.006, decay: 2, release: 0.03 });
    },
  },
  /** It was shot: a hot crack, a falling hiss and three sparks that fly out. No bright note, because it is no reward. */
  emberBurst: {
    seconds: 0.95, loud: -10.5,
    draw(s) {
      s.noise({ from: 2400, len: 0.03, q: 0.7, vol: 1, attack: 0.0008 })
        .tone({ from: 520, to: 160, len: 0.24, wave: "hollow", vol: 0.9, attack: 0.001, decay: 3 })
        .noise({ at: 0.02, from: 3800, to: 900, len: 0.6, q: 0.8, vol: 0.6, attack: 0.004, decay: 3 });
      [0.16, 0.27, 0.38].forEach((at, i) =>
        s.tone({ at, from: 1500 - i * 170, to: 620 - i * 60, len: 0.3, wave: "reed", vol: 0.45, attack: 0.01, decay: 2, shake: 0.6, shakeHz: 37, release: 0.05 }));
    },
  },
  charge: {
    seconds: 0.95, loud: -10,
    draw(s) {
      s.noise({ from: 420, to: 2300, len: 0.9, q: 1.1, vol: 0.9, attack: 0.35, decay: 1, release: 0.18 })
        .tone({ from: 170, to: 330, len: 0.85, wave: "growl", vol: 0.55, attack: 0.18, decay: 0.8, shake: 0.5, shakeHz: 31, release: 0.15 });
    },
  },
  /** A rubbery bump with stars, so that it is clear and not cruel. */
  hit: {
    seconds: 0.53, loud: -12,
    draw(s) {
      s.noise({ from: 1700, to: 670, len: 0.09, vol: 0.45, attack: 0.004 })
        .tone({ from: 500, to: 290, len: 0.16, wave: "hollow", vol: 0.75, attack: 0.005, vibrato: 0.11, vibratoHz: 22, decay: 3.5 })
        .tone({ at: 0.12, from: 515, to: 660, len: 0.18, wave: "reed", vol: 0.43, attack: 0.014, decay: 3 });
      scatter(3, 0.19, 61, (at, roll) => bloop(s, 0.25 + at, 410 + roll() * 430, 0.065, 0.22));
    },
  },
  /** The puffer pet swells and the danger bounces off. */
  saved: {
    seconds: 0.95, loud: -11,
    draw(s) {
      s.tone({ from: 230, to: 700, len: 0.2, wave: "reed", vol: 0.6, attack: 0.01, decay: 1.5 })
        .tone({ at: 0.18, from: 520, to: 260, len: 0.3, wave: "hollow", vol: 0.8, attack: 0.002, shake: 0.7, shakeHz: 21 });
      [784, 1046.5, 1568].forEach((hz, i) => s.tone({ at: 0.36 + i * 0.09, from: hz, len: 0.38, wave: "soft", vol: 0.45 }));
    },
  },
  /** Three falling plucks turn into a small upward invitation. */
  lost: {
    seconds: 1.43, loud: -14,
    draw(s) {
      [[0, 1046.5, 0.18], [0.17, 784, 0.16], [0.32, 659.3, 0.24], [0.63, 523.3, 0.25], [0.79, 784, 0.61]].forEach(([at, hz, len]) => {
        s.tone({ at, from: hz, len, wave: "soft", vol: 0.7, attack: 0.008, decay: 2.7 })
          .tone({ at, from: hz * 2, len: len * 0.48, vol: 0.16, attack: 0.006, decay: 4 });
      });
      bloop(s, 0.49, 385, 0.09, 0.14);
    },
  },
} satisfies Record<string, Recipe>;
