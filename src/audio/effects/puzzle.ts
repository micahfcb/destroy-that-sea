import { scatter } from "../synth/patches.ts";
import type { Recipe } from "../synth/recipe.ts";

/** The tones of the four shells in Hz: G, C, E, A. They fit every chord of the game except for a moment. */
export const SHELL_TONES = [392, 523.3, 659.3, 880];

/** Sounds for thinking and remembering: singing shells, chains, clever tricks and goals. */
export const PUZZLE = {
  /** Four voices that no ear mixes up: a deep hooter, a plucked string, a squeaky reed, a glass bell. */
  shell0: {
    seconds: 0.75, loud: -13,
    draw(s) {
      const hz = SHELL_TONES[0];
      s.tone({ from: hz * 0.94, to: hz, len: 0.07, wave: "hollow", vol: 0.5, attack: 0.02, decay: 0.2 })
        .tone({ at: 0.05, from: hz, len: 0.66, wave: "hollow", vol: 0.8, attack: 0.03, decay: 1.4, release: 0.12 })
        .tone({ at: 0.05, from: hz / 2, len: 0.6, wave: "soft", vol: 0.5, attack: 0.03, decay: 1.6, release: 0.12 });
    },
  },
  shell1: {
    seconds: 0.75, loud: -13,
    draw(s) {
      const hz = SHELL_TONES[1];
      s.string({ hz, len: 0.74, bright: 0.8, ring: 0.997 }).string({ at: 0.018, hz: hz * 2, len: 0.5, bright: 0.6, vol: 0.35, seed: 8 });
    },
  },
  shell2: {
    seconds: 0.75, loud: -13,
    draw(s) {
      const hz = SHELL_TONES[2];
      s.tone({ from: hz, len: 0.7, wave: "reed", vol: 0.7, attack: 0.02, decay: 1.2, release: 0.1, vibrato: 0.022, vibratoHz: 7 });
    },
  },
  shell3: {
    seconds: 0.75, loud: -13,
    draw(s) {
      const hz = SHELL_TONES[3];
      s.tone({ from: hz, len: 0.72, vol: 0.7, attack: 0.001, decay: 4 })
        .tone({ from: hz * 2.76, len: 0.4, vol: 0.4, attack: 0.001 })
        .tone({ from: hz * 5.4, len: 0.12, vol: 0.2, attack: 0.001, decay: 6 });
    },
  },
  /** Laid over the shell's own voice when it was the right one. Drawn at C, moved to the shell's tone. */
  shellRight: {
    seconds: 0.6, loud: -16,
    draw(s) {
      [[0, 1046.5], [0.07, 1568], [0.14, 2093]].forEach(([at, hz]) => s.tone({ at, from: hz, len: 0.42, vol: 0.5, attack: 0.002 }));
    },
  },
  /** Oops: a soft rubber nose. */
  shellWrong: {
    seconds: 0.55, loud: -15,
    draw(s) {
      s.tone({ from: 392, to: 311, len: 0.18, wave: "soft", vol: 0.8, attack: 0.012, decay: 1 })
        .tone({ at: 0.19, from: 311, to: 208, len: 0.34, wave: "soft", vol: 0.8, attack: 0.012, decay: 1.8, vibrato: 0.05, vibratoHz: 9, release: 0.06 });
    },
  },
  /** The clam opens and finishes the little melody: up to the high C, with the chord under it. */
  clamOpen: {
    seconds: 1.75, loud: -11.5,
    draw(s) {
      s.tone({ from: 220, to: 330, len: 0.34, wave: "growl", vol: 0.35, attack: 0.04, decay: 0.6, shake: 0.8, shakeHz: 26, release: 0.05 });
      [[0.22, 784, 0.2], [0.36, 880, 0.2], [0.5, 987.8, 0.2], [0.66, 1046.5, 1]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "soft", vol: 0.65, attack: 0.006, decay: 3 }).tone({ at, from: hz * 2.76, len: len * 0.3, vol: 0.14, attack: 0.001 }));
      for (const hz of [523.3, 659.3, 784]) s.tone({ at: 0.66, from: hz, len: 1.05, wave: "soft", vol: 0.3, attack: 0.02, decay: 2.5, release: 0.1 });
      scatter(12, 0.75, 141, (at, roll) => s.tone({ at: 0.75 + at, from: 2093 * [1, 1.26, 1.5][Math.floor(roll() * 3)], len: 0.16, vol: 0.13, attack: 0.002 }));
    },
  },
  /** "Backwards!" Three quick notes, a turn like a tape that is wound back, and the same notes the other way round. Plays before a reversed song. */
  songTurns: {
    seconds: 1.2, loud: -13,
    draw(s) {
      const notes = [1046.5, 1318.5, 1568];
      notes.forEach((hz, i) => s.tone({ at: i * 0.1, from: hz, len: 0.14, wave: "soft", vol: 0.7, attack: 0.003, decay: 3, release: 0.03 }));
      s.tone({ at: 0.32, from: 500, to: 1900, len: 0.17, vol: 0.4, attack: 0.03, decay: 0.3, release: 0.02, shake: 0.7, shakeHz: 34 })
        .tone({ at: 0.49, from: 1900, to: 500, len: 0.17, vol: 0.4, attack: 0.02, decay: 0.3, release: 0.03, shake: 0.7, shakeHz: 34 });
      // Each swells and stops short, as a note does that is played from its end.
      notes.reverse().forEach((hz, i) => s.tone({ at: 0.68 + i * 0.16, from: hz, len: 0.16, wave: "soft", vol: 0.8, attack: 0.12, decay: 0.2, release: 0.02 }));
    },
  },
  /** One symbol of a key, a light, a lock or a door, on a wooden bar. Its pitch says which symbol. Drawn at C. */
  symbol: {
    seconds: 0.55, loud: -13,
    draw(s) {
      s.tone({ from: 523.3, len: 0.54, wave: "soft", vol: 0.8, attack: 0.002, decay: 4 })
        .tone({ from: 2093, len: 0.12, vol: 0.35, attack: 0.001, decay: 4 });
    },
  },
  /** One dot of a sum, a drop in the jar. The more dots are in it, the higher. Drawn at C. */
  dot: {
    seconds: 0.17, loud: -13.5,
    draw(s) {
      s.tone({ from: 380, to: 523.3, len: 0.03, wave: "soft", vol: 0.5, attack: 0.004, decay: 0.2 })
        .tone({ at: 0.025, from: 523.3, len: 0.14, wave: "soft", vol: 0.9, attack: 0.004, decay: 3, release: 0.02 });
    },
  },
  keyTake: {
    seconds: 0.5, loud: -15,
    draw(s) {
      scatter(6, 0.24, 77, (at, roll) => {
        const hz = 2300 + roll() * 1500;
        s.tone({ at, from: hz, len: 0.2, vol: 0.4, attack: 0.001, decay: 5 }).tone({ at, from: hz * 1.51, len: 0.08, vol: 0.2, attack: 0.001, decay: 5 });
      });
    },
  },
  /** Click, clack, it opens. */
  puzzleRight: {
    seconds: 1.05, loud: -12.5,
    draw(s) {
      for (const at of [0, 0.09]) s.tone({ at, from: 900, to: 420, len: 0.05, wave: "hollow", vol: 0.7, attack: 0.001, decay: 3 }).noise({ at, from: 2600, len: 0.02, vol: 0.5, attack: 0.001 });
      [[0.18, 784, 0.2], [0.28, 1046.5, 0.2], [0.38, 1318.5, 0.65]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "soft", vol: 0.65, attack: 0.004, decay: 2.5, release: 0.04 }).tone({ at, from: hz * 2, len, vol: 0.2, attack: 0.004, decay: 3, release: 0.04 }));
    },
  },
  /** A slack spring and a small hiccup. It should make a child laugh. */
  puzzleWrong: {
    seconds: 0.8, loud: -16,
    draw(s) {
      s.tone({ from: 330, to: 262, len: 0.5, wave: "soft", vol: 0.8, attack: 0.012, decay: 1.6, vibrato: 0.14, vibratoHz: 11, release: 0.06 })
        .tone({ from: 660, to: 524, len: 0.35, wave: "soft", vol: 0.25, attack: 0.012, decay: 2, vibrato: 0.14, vibratoHz: 11, release: 0.05 })
        .tone({ at: 0.58, from: 330, to: 620, len: 0.12, wave: "soft", vol: 0.7, attack: 0.012, decay: 0.8, release: 0.03 });
    },
  },
  clamShut: {
    seconds: 0.4, loud: -12.5,
    draw(s) {
      s.tone({ from: 700, to: 240, len: 0.11, wave: "hollow", vol: 1, attack: 0.001, decay: 3 })
        .noise({ from: 1700, to: 700, len: 0.07, vol: 0.8, attack: 0.001 })
        .tone({ at: 0.09, from: 260, to: 190, len: 0.26, wave: "hollow", vol: 0.5, attack: 0.002 });
    },
  },
  /** Chain pops climb a scale and stop before its last note. This is that last note. */
  chainEnd: {
    seconds: 0.95, loud: -13.5,
    draw(s) {
      [[0, 1318.5, 0.3], [0.05, 1568, 0.3], [0.1, 2093, 0.8]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "soft", vol: 0.55, attack: 0.002, decay: 4 }));
      s.tone({ at: 0.1, from: 523.3, len: 0.6, wave: "soft", vol: 0.4, attack: 0.01, decay: 3 });
    },
  },
  /** "Look what I did!" */
  clever: {
    seconds: 0.95, loud: -12,
    draw(s) {
      [[0, 784, 0.09], [0.09, 784, 0.09], [0.18, 1046.5, 0.16], [0.34, 1318.5, 0.55]].forEach(([at, hz, len]) =>
        s.tone({ at, from: hz, len, wave: "brass", vol: 0.55, attack: 0.008, decay: 1.6, release: 0.03 })
          .tone({ at, from: hz * 0.75, len, wave: "soft", vol: 0.35, attack: 0.008, decay: 1.6, release: 0.03 }));
    },
  },
  /** A small star. */
  goal: {
    seconds: 0.8, loud: -13.5,
    draw(s) {
      [[0, 1568], [0.08, 2093], [0.16, 2637]].forEach(([at, hz]) =>
        s.tone({ at, from: hz, len: 0.55, vol: 0.55, attack: 0.002, decay: 4.5 }).tone({ at, from: hz * 1.5, len: 0.2, vol: 0.12, attack: 0.002 }));
    },
  },
} satisfies Record<string, Recipe>;
