import type { BossSounds } from "./types.ts";
import { scatter } from "../synth/patches.ts";

/** Huge, soft and silly. The swallow is large but round, and the way out is a burp. */
export const gummywhale: BossSounds = {
  sounds: {
    "gummywhale:swallow": {
      seconds: 1.45, loud: -10.5,
      draw(s) {
        s.noise({ from: 380, to: 2100, len: 0.85, q: 1.7, vol: 1, attack: 0.5, decay: 0.1, release: 0.05 })
          .tone({ from: 247, to: 440, len: 0.85, wave: "reed", vol: 0.5, attack: 0.4, decay: 0.1, release: 0.05 })
          .tone({ at: 0.9, from: 520, to: 175, len: 0.24, wave: "soft", vol: 1, attack: 0.01, decay: 1 })
          .tone({ at: 1.13, from: 210, to: 390, len: 0.26, wave: "soft", vol: 0.8, attack: 0.02, decay: 2.5 });
      },
    },
    "gummywhale:heartbeat": {
      seconds: 1, loud: -15, loop: true,
      draw(s) {
        for (const [at, vol] of [[0.3, 1], [0.52, 0.7]])
          s.tone({ at, from: 230, to: 165, len: 0.2, wave: "reed", vol, attack: 0.012, decay: 3, release: 0.04 })
            .tone({ at, from: 460, to: 330, len: 0.14, wave: "soft", vol: vol * 0.5, attack: 0.012, decay: 3 });
      },
    },
    "gummywhale:squirt": {
      seconds: 0.7, loud: -10.5,
      draw(s) {
        s.tone({ from: 350, to: 780, len: 0.26, wave: "reed", vol: 0.7, attack: 0.02, decay: 0.3, release: 0.02, vibrato: 0.06, vibratoHz: 21 })
          .noise({ at: 0.27, from: 2300, to: 900, len: 0.4, q: 0.9, vol: 1, attack: 0.008, decay: 2.2, release: 0.08 });
      },
    },
    "gummywhale:heartpop": {
      seconds: 1.1, loud: -11,
      draw(s) {
        s.noise({ from: 2900, len: 0.02, q: 0.6, vol: 1, attack: 0.0008 })
          .tone({ from: 330, to: 1100, len: 0.09, vol: 0.9, attack: 0.001, decay: 1.5 })
          .tone({ at: 0.03, from: 300, to: 140, len: 0.26, wave: "hollow", vol: 0.7, attack: 0.002 });
        [523.3, 784, 1046.5, 1318.5, 1568].forEach((hz, i) => s.tone({ at: 0.12 + i * 0.08, from: hz, len: 0.45, wave: "soft", vol: 0.5 }));
      },
    },
    "gummywhale:burp": {
      seconds: 1.15, loud: -10.5,
      draw(s) {
        s.tone({ from: 165, to: 262, len: 0.62, wave: "growl", vol: 0.9, attack: 0.03, decay: 0.5, shake: 0.85, shakeHz: 29, release: 0.06 })
          .tone({ at: 0.62, from: 262, to: 185, len: 0.18, wave: "growl", vol: 0.8, attack: 0.01, decay: 1, shake: 0.85, shakeHz: 24, release: 0.04 });
        scatter(9, 0.36, 131, (at, roll) => {
          const hz = 380 + roll() * 700;
          s.tone({ at: 0.72 + at, from: hz, to: hz * 2, len: 0.07, vol: 0.5, attack: 0.004 });
        });
      },
    },
  },
  acts: [
    { act: /burp|spit|cough|release/i, beats: [["gummywhale:burp", 1, 0]], now: true },
    { act: /pop|burst/i, beats: [["gummywhale:heartpop", 1, 0]], now: true },
    { act: /swallow|gulp|inhale|suck/i, beats: [["gummywhale:swallow", 1, 0]] },
    { act: /squirt|spray|juice|acid|jet/i, beats: [["gummywhale:squirt", 1, 0]] },
  ],
  hurt: [[/heart/i, "gummywhale:heartpop"]],
  hum: [{
    act: /inside|belly|stomach|heart/i, sound: "gummywhale:heartbeat",
    // It beats faster as the heart gets weaker.
    play: (_near, boss) => ({ gain: 1, rate: 1.1 + 0.6 * (1 - boss.left) }),
  }],
};
