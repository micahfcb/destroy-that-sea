import { scatter } from "../synth/patches.ts";
import type { Recipe } from "../synth/recipe.ts";
import type { Strip } from "../synth/strip.ts";

/** One bubble: a round tone that slides up as the bubble shrinks. */
export function bloop(s: Strip, at: number, hz: number, len: number, vol: number): void {
  s.tone({ at, from: hz, to: hz * 2.1, len, vol, attack: 0.006, decay: 3.5, release: 0.02 });
}

/** Heard hundreds of times in a swim, so it is short, soft and round, in four shapes. */
const shot = (hz: number, len: number, breath: number, seed: number): Recipe => ({
  seconds: 0.15, loud: -17.5,
  draw(s) {
    bloop(s, 0, hz, len, 0.7);
    bloop(s, len * 0.45, hz * 1.5, len * 0.6, 0.22);
    s.noise({ from: breath, to: breath * 0.5, len: 0.07, q: 0.7, vol: 0.28, attack: 0.008, seed });
  },
});

/** Vary the burst independently of the chain's tuned bell. */
const burst = (seed: number, pinch: number): Recipe => ({
  seconds: 0.22, loud: -14,
  draw(s) {
    s.noise({ from: 2900 * pinch, len: 0.019, q: 0.7, vol: 0.86, attack: 0.001, decay: 4, seed })
      .tone({ from: 380 * pinch, to: 980 * pinch, len: 0.085, vol: 0.64, attack: 0.002, decay: 2.7 })
      .noise({ at: 0.018, from: 1550 * pinch, to: 610, len: 0.16, q: 0.9, vol: 0.48, seed: seed + 9 });
  },
});

export const BUBBLES = {
  shot0: shot(330, 0.1, 1300, 1),
  shot1: shot(365, 0.11, 1100, 2),
  shot2: shot(300, 0.12, 1500, 3),
  shot3: shot(345, 0.09, 1700, 4),
  empty: {
    seconds: 0.3, loud: -18,
    draw(s) {
      s.noise({ from: 900, to: 420, len: 0.24, q: 0.9, vol: 0.6, attack: 0.02, decay: 3 })
        .tone({ from: 330, to: 205, len: 0.13, wave: "soft", vol: 0.45, attack: 0.01 })
        .tone({ at: 0.13, from: 290, to: 180, len: 0.15, wave: "soft", vol: 0.4, attack: 0.01 });
    },
  },
  bounce: {
    seconds: 0.26, loud: -18,
    draw(s) {
      s.tone({ from: 620, to: 390, len: 0.24, wave: "hollow", vol: 0.6, attack: 0.002, shake: 0.6, shakeHz: 24 })
        .tone({ from: 1900, len: 0.06, vol: 0.25, attack: 0.001, decay: 7 });
    },
  },
  slow: {
    seconds: 0.2, loud: -18,
    draw(s) {
      s.tone({ from: 260, to: 420, len: 0.18, wave: "soft", vol: 0.7, shake: 0.5, shakeHz: 18 });
      bloop(s, 0.04, 520, 0.1, 0.35);
    },
  },
  /** The bubble closes round the animal: a gulp, then a glassy ring that hangs in the air. */
  trap: {
    seconds: 0.62, loud: -15,
    draw(s) {
      s.tone({ from: 250, to: 640, len: 0.17, wave: "soft", vol: 0.9, attack: 0.012, decay: 2 })
        .tone({ at: 0.13, from: 784, len: 0.48, vol: 0.5, vibrato: 0.025, vibratoHz: 9, decay: 3.5 })
        .tone({ at: 0.15, from: 1176, len: 0.42, vol: 0.28, vibrato: 0.025, vibratoHz: 9, decay: 4 })
        .noise({ from: 700, to: 2400, len: 0.18, q: 1.5, vol: 0.3, attack: 0.03 });
    },
  },
  /** The bubble will not hold much longer. */
  wobble: {
    seconds: 0.44, loud: -18,
    draw(s) {
      s.tone({ from: 430, to: 560, len: 0.42, wave: "soft", vol: 0.7, attack: 0.03, decay: 1.4, release: 0.08, vibrato: 0.09, vibratoHz: 11 });
    },
  },
  escape: {
    seconds: 0.5, loud: -14.5,
    draw(s) {
      s.noise({ from: 2600, to: 700, len: 0.09, vol: 0.8, attack: 0.001 })
        .tone({ at: 0.03, from: 190, to: 330, len: 0.42, wave: "growl", vol: 0.6, attack: 0.03, decay: 2.2, shake: 0.7, shakeHz: 27, release: 0.08 })
        .tone({ at: 0.02, from: 880, to: 420, len: 0.2, vol: 0.4 });
    },
  },
  pop: burst(11, 1),
  pop1: burst(15, 0.94),
  pop2: burst(18, 1.08),
  popNote: {
    seconds: 0.34, loud: -16,
    draw(s) {
      s.tone({ from: 1046.5, len: 0.33, vol: 0.65, attack: 0.009, decay: 3 })
        .tone({ from: 2093, len: 0.19, vol: 0.2, attack: 0.004, decay: 4 });
    },
  },
  /** Laid under the pop of something large. */
  popBig: {
    seconds: 0.6, loud: -14,
    draw(s) {
      s.tone({ from: 300, to: 110, len: 0.3, wave: "hollow", vol: 0.9, attack: 0.002, decay: 4 })
        .noise({ from: 1400, to: 260, len: 0.36, band: "low", vol: 0.9, attack: 0.002 });
      scatter(8, 0.42, 5, (at, roll) => bloop(s, 0.1 + at, 420 + roll() * 700, 0.07, 0.25));
    },
  },
} satisfies Record<string, Recipe>;
