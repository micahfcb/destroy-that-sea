import type { BossSounds } from "./types.ts";

/** Wet and rubbery. Each arm move has its own direction in pitch: a swing sways, a slam falls, ink bubbles up. */
export const octopus: BossSounds = {
  sounds: {
    "octopus:swing": {
      seconds: 0.95, loud: -10.5,
      draw(s) {
        s.tone({ from: 330, to: 620, len: 0.44, wave: "reed", vol: 0.7, attack: 0.06, decay: 0.4, release: 0.05 })
          .tone({ at: 0.44, from: 620, to: 330, len: 0.46, wave: "reed", vol: 0.7, attack: 0.02, decay: 0.8, release: 0.08 })
          .noise({ from: 500, to: 1800, len: 0.9, q: 1.4, vol: 0.5, attack: 0.3, decay: 0.8, release: 0.1 });
      },
    },
    "octopus:slam": {
      seconds: 0.95, loud: -10.5,
      draw(s) {
        s.tone({ from: 392, to: 1180, len: 0.34, wave: "soft", vol: 0.6, attack: 0.03, decay: 0.2, release: 0.03 })
          .tone({ at: 0.36, from: 1180, to: 260, len: 0.36, wave: "soft", vol: 0.8, attack: 0.01, decay: 0.2, release: 0.02 })
          .tone({ at: 0.71, from: 330, to: 150, len: 0.22, wave: "hollow", vol: 1, attack: 0.001, decay: 3.5 });
      },
    },
    "octopus:ink": {
      seconds: 0.9, loud: -11,
      draw(s) {
        [0, 0.11, 0.21, 0.3, 0.38, 0.45].forEach((at, i) =>
          s.tone({ at, from: 230 + i * 45, to: 420 + i * 90, len: 0.09, wave: "soft", vol: 0.8, attack: 0.006, decay: 2 }));
        s.noise({ at: 0.5, from: 1300, to: 420, len: 0.38, q: 0.8, vol: 1, attack: 0.02, decay: 2, release: 0.08 });
      },
    },
    /** Snap, wrapped up. A small win. */
    "octopus:held": {
      seconds: 0.8, loud: -11.5,
      draw(s) {
        s.tone({ from: 260, to: 700, len: 0.15, wave: "soft", vol: 0.9, attack: 0.008, decay: 1.5 })
          .tone({ at: 0.13, from: 660, to: 560, len: 0.3, wave: "reed", vol: 0.45, attack: 0.01, vibrato: 0.09, vibratoHz: 15, decay: 2 });
        [784, 1174.7].forEach((hz, i) => s.tone({ at: 0.24 + i * 0.11, from: hz, len: 0.4, wave: "soft", vol: 0.6 }));
      },
    },
  },
  acts: [
    { act: /trapped|held|caught/i, beats: [["octopus:held", 1, 0]], now: true },
    { act: /slam|smash|pound/i, beats: [["octopus:slam", 1, 0]] },
    { act: /ink|cloud|squirt/i, beats: [["octopus:ink", 1, 0]] },
    { act: /swing|sweep|arm|reach|grab/i, beats: [["octopus:swing", 1, 0]] },
  ],
  hurt: [[/arm/i, "octopus:held"]],
};
