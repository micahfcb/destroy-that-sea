import { scatter } from "../synth/patches.ts";
import type { Recipe } from "../synth/recipe.ts";
import { bloop } from "./bubbles.ts";

/**
 * Boss sounds. The `sign...` sounds are building blocks: bosses/index.ts turns them into one clear
 * signal for every act by choosing a block, a pitch and a rhythm.
 */
export const BOSS = {
  arrive: {
    seconds: 2.5, loud: -10,
    draw(s) {
      s.tone({ from: 92, to: 165, len: 1.5, wave: "growl", vol: 0.7, attack: 0.7, decay: 0.3, shake: 0.4, shakeHz: 14, release: 0.3 })
        .noise({ from: 260, to: 1300, len: 1.6, q: 0.8, vol: 0.5, attack: 0.9, decay: 0.5, release: 0.3 });
      // An open fifth and a dark step on top: large, but not a scream.
      for (const [hz, vol] of [[220, 0.5], [330, 0.4], [440, 0.4], [523.3, 0.3]])
        s.tone({ at: 1.35, from: hz * 0.98, to: hz, len: 1.1, wave: "brass", vol, attack: 0.03, decay: 2, release: 0.25 });
      s.tone({ at: 1.35, from: 300, to: 90, len: 0.4, wave: "hollow", vol: 0.8, attack: 0.002 });
    },
  },
  /** Swelling, with a rubber squeak. */
  signSwell: {
    seconds: 0.72, loud: -10,
    draw(s) {
      s.tone({ from: 300, to: 880, len: 0.68, wave: "reed", vol: 0.7, attack: 0.05, decay: 0.2, release: 0.06, vibrato: 0.05, vibratoHz: 16 })
        .noise({ from: 700, to: 2300, len: 0.66, q: 1.4, vol: 0.25, attack: 0.1, decay: 0.2, release: 0.06 });
    },
  },
  /** Breathing in. */
  signInhale: {
    seconds: 0.95, loud: -10,
    draw(s) {
      s.noise({ from: 380, to: 2700, len: 0.9, q: 2.2, vol: 0.9, attack: 0.55, decay: 0.1, release: 0.05 })
        .tone({ from: 262, to: 524, len: 0.9, wave: "soft", vol: 0.4, attack: 0.5, decay: 0.1, release: 0.05 });
    },
  },
  /** Revving up for a rush. */
  signRush: {
    seconds: 0.9, loud: -10,
    draw(s) {
      [0, 0.24, 0.44, 0.6, 0.73].forEach((at, i) =>
        s.tone({ at, from: 196 * 1.12 ** i, to: 294 * 1.12 ** i, len: 0.15, wave: "growl", vol: 0.5 + i * 0.12, attack: 0.012, decay: 1.5, release: 0.03 }));
    },
  },
  /** Something is about to be thrown: ticks that hurry. */
  signShot: {
    seconds: 0.72, loud: -12.5,
    draw(s) {
      [0, 0.19, 0.34, 0.46, 0.55].forEach((at, i) =>
        s.tone({ at, from: 880 * 1.09 ** i, len: 0.09, wave: "hollow", vol: 0.75, attack: 0.001, decay: 4 })
          .noise({ at, from: 3200, len: 0.012, vol: 0.4, attack: 0.001 }));
    },
  },
  /** Turning round and round. */
  signSpin: {
    seconds: 0.85, loud: -10,
    draw(s) {
      s.tone({ from: 440, to: 660, len: 0.82, wave: "hollow", vol: 0.7, attack: 0.05, decay: 0.3, release: 0.08, vibrato: 0.2, vibratoHz: 7 });
    },
  },
  /** Falling from above. */
  signDrop: {
    seconds: 0.85, loud: -10,
    draw(s) {
      s.tone({ from: 1480, to: 370, len: 0.68, wave: "soft", vol: 0.75, attack: 0.02, decay: 0.3, release: 0.05 })
        .tone({ at: 0.66, from: 330, to: 170, len: 0.18, wave: "hollow", vol: 0.8, attack: 0.002 });
    },
  },
  /** A deep call. */
  signRoar: {
    seconds: 0.95, loud: -10,
    draw(s) {
      s.tone({ from: 165, to: 220, len: 0.5, wave: "growl", vol: 0.8, attack: 0.07, decay: 0.2, shake: 0.7, shakeHz: 23, release: 0.03 })
        .tone({ at: 0.45, from: 225, to: 140, len: 0.46, wave: "growl", vol: 0.8, attack: 0.02, decay: 1, shake: 0.7, shakeHz: 19, release: 0.12 })
        .noise({ from: 800, to: 500, len: 0.9, q: 1, vol: 0.4, attack: 0.08, decay: 1, release: 0.1 });
    },
  },
  /** The boss can be hurt now: an inviting call upward, never mixed up with a warning. */
  signOpen: {
    seconds: 0.62, loud: -11,
    draw(s) {
      [659.3, 880, 1318.5].forEach((hz, i) =>
        s.tone({ at: i * 0.1, from: hz, len: 0.38, wave: "soft", vol: 0.65, attack: 0.006 }).tone({ at: i * 0.1, from: hz * 2, len: 0.2, vol: 0.22 }));
    },
  },
  /** The act itself, after its warning. */
  act: {
    seconds: 0.55, loud: -13,
    draw(s) {
      s.noise({ from: 500, to: 2000, len: 0.5, q: 0.9, vol: 0.8, attack: 0.06, decay: 3, release: 0.1 })
        .tone({ from: 260, to: 170, len: 0.3, wave: "growl", vol: 0.5, attack: 0.01 });
    },
  },
  hurt: {
    seconds: 0.6, loud: -11,
    draw(s) {
      s.tone({ from: 240, to: 520, len: 0.12, wave: "hollow", vol: 0.9, attack: 0.002, decay: 2 })
        .noise({ from: 2800, to: 900, len: 0.12, vol: 0.6, attack: 0.001 })
        .tone({ at: 0.09, from: 720, to: 430, len: 0.3, wave: "reed", vol: 0.55, attack: 0.015, vibrato: 0.06, vibratoHz: 14, decay: 2.2 })
        .tone({ at: 0.05, from: 1318.5, len: 0.4, vol: 0.4 });
    },
  },
  stage: {
    seconds: 1.3, loud: -10,
    draw(s) {
      s.tone({ from: 340, to: 95, len: 0.45, wave: "hollow", vol: 0.9, attack: 0.001, decay: 3.5 })
        .noise({ from: 3200, to: 320, len: 0.5, band: "low", vol: 0.7, attack: 0.001 });
      [440, 523.3, 659.3, 880].forEach((hz, i) =>
        s.tone({ at: 0.28 + i * 0.09, from: hz, len: i === 3 ? 0.65 : 0.16, wave: "brass", vol: 0.5, attack: 0.012, decay: 2.5 }));
    },
  },
  /** The boss flies off like a balloon that lost its knot, and a fanfare follows. */
  leave: {
    seconds: 2.9, loud: -10,
    draw(s) {
      s.tone({ from: 540, to: 1150, len: 0.45, wave: "reed", vol: 0.5, attack: 0.02, decay: 0.2, vibrato: 0.1, vibratoHz: 13, release: 0.03 })
        .tone({ at: 0.43, from: 1150, to: 330, len: 0.85, wave: "reed", vol: 0.5, attack: 0.02, decay: 0.8, vibrato: 0.12, vibratoHz: 17, release: 0.06 })
        .noise({ from: 1600, to: 600, len: 1.25, q: 0.9, vol: 0.35, attack: 0.03, decay: 1, shake: 0.7, shakeHz: 29, release: 0.1 });
      scatter(6, 0.4, 71, (at, roll) => bloop(s, 1.25 + at, 300 + roll() * 500, 0.08, 0.35));
      // The first five notes of the tune.
      [[1.45, 392, 0.2], [1.63, 523.3, 0.12], [1.72, 659.3, 0.3], [2, 587.3, 0.1], [2.09, 784, 0.75]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "brass", vol: 0.55, attack: 0.012, decay: 1.8, release: 0.06 })
          .tone({ at, from: hz * 2, len, vol: 0.2, attack: 0.012, decay: 2 }));
    },
  },
} satisfies Record<string, Recipe>;
