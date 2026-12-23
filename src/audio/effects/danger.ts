import { scatter } from "../synth/patches.ts";
import type { Recipe } from "../synth/recipe.ts";
import { bloop } from "./bubbles.ts";

export const DANGER = {
  /**
   * A shark is coming: three calls that get louder and end higher, over a rough low voice. Clear
   * from the first half second, tense, but without a sudden bang.
   */
  sharkWarning: {
    seconds: 1.05, loud: -8.5,
    draw(s) {
      [0.45, 0.7, 1].forEach((vol, i) => {
        const at = i * 0.27, up = i === 2 ? 1.19 : 1;
        s.tone({ at, from: 587 * up, to: 698 * up, len: 0.23, wave: "reed", vol: vol * 0.6, attack: 0.02, decay: 1.2, release: 0.05 })
          .tone({ at, from: 830 * up, to: 987 * up, len: 0.23, wave: "soft", vol: vol * 0.35, attack: 0.02, decay: 1.2, release: 0.05 });
      });
      s.tone({ from: 150, to: 208, len: 1, wave: "growl", vol: 0.4, attack: 0.3, decay: 0.3, shake: 0.6, shakeHz: 19, release: 0.15 });
    },
  },
  /** A place becomes dangerous: two wooden knocks and a rise. A city may bring its own, see band.ts. */
  hazardWarning: {
    seconds: 0.55, loud: -10,
    draw(s) {
      for (const at of [0, 0.13]) s.tone({ at, from: 720, to: 660, len: 0.1, wave: "hollow", vol: 0.8, attack: 0.002 });
      s.tone({ at: 0.26, from: 660, to: 990, len: 0.26, wave: "hollow", vol: 0.75, attack: 0.012, decay: 1.5, release: 0.05 });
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
    seconds: 0.72, loud: -10,
    draw(s) {
      s.tone({ from: 420, to: 120, len: 0.26, wave: "hollow", vol: 1, attack: 0.001, decay: 3.5 })
        .noise({ from: 2200, to: 380, len: 0.2, band: "low", vol: 0.8, attack: 0.001 })
        .tone({ at: 0.08, from: 620, to: 300, len: 0.36, wave: "reed", vol: 0.45, attack: 0.02, vibrato: 0.05, vibratoHz: 13, decay: 2.5 });
      scatter(6, 0.36, 61, (at, roll) => bloop(s, 0.24 + at, 380 + roll() * 500, 0.08, 0.3));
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
  /**
   * Lost, but funny: three bubbles tumble down, a rubber duck squeaks, and two friendly notes
   * look up again, as in "once more?".
   */
  lost: {
    seconds: 1.9, loud: -11,
    draw(s) {
      [[0, 523], [0.2, 440], [0.4, 349]].forEach(([at, hz]) =>
        s.tone({ at, from: hz * 1.12, to: hz * 0.84, len: 0.19, wave: "soft", vol: 0.8, attack: 0.012, decay: 1.6, vibrato: 0.03, vibratoHz: 12 }));
      s.tone({ at: 0.72, from: 700, to: 1080, len: 0.09, wave: "reed", vol: 0.5, attack: 0.008, decay: 1 })
        .tone({ at: 0.83, from: 1040, to: 620, len: 0.13, wave: "reed", vol: 0.45, attack: 0.008, decay: 1.5 });
      [[1.12, 523.3, 0.2], [1.3, 784, 0.55]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "soft", vol: 0.75, attack: 0.012, decay: 3 }).tone({ at, from: hz * 1.26, len, vol: 0.3, attack: 0.012, decay: 3 }));
    },
  },
} satisfies Record<string, Recipe>;
