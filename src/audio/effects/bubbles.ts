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
  /** The best moment of the game: a crack, a wet burst and a bright note that climbs with the chain. */
  pop: {
    seconds: 0.46, loud: -12,
    draw(s) {
      s.noise({ from: 3200, len: 0.018, q: 0.6, vol: 1, attack: 0.0006, decay: 4 })
        .tone({ from: 420, to: 1250, len: 0.07, vol: 0.9, attack: 0.001, decay: 2 })
        .noise({ at: 0.012, from: 1500, to: 500, len: 0.16, q: 0.8, vol: 0.5 })
        .tone({ at: 0.045, from: 1046.5, len: 0.4, vol: 0.55 })
        .tone({ at: 0.045, from: 2093, len: 0.25, vol: 0.24 })
        .tone({ at: 0.06, from: 3150, len: 0.1, vol: 0.12 });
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
