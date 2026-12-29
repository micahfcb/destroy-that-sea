import type { BossSounds } from "./types.ts";

/** A machine: exact beeps and clean steps. Only the overload loses its rhythm. */
export const roboshark: BossSounds = {
  sounds: {
    /** Repeats faster and faster while it takes aim. */
    "roboshark:lock": {
      seconds: 0.5, loud: -13, loop: true,
      draw(s) { s.tone({ at: 0.27, from: 1175, len: 0.12, wave: "hollow", vol: 0.8, attack: 0.003, decay: 1, release: 0.02 }); },
    },
    "roboshark:aim": {
      seconds: 0.6, loud: -11,
      draw(s) {
        [523.3, 659.3, 784].forEach((hz, i) => s.tone({ at: i * 0.17, from: hz, len: 0.13, wave: "hollow", vol: 0.8, attack: 0.002, decay: 1.2, release: 0.02 }));
      },
    },
    "roboshark:rocket": {
      seconds: 0.95, loud: -10.5,
      draw(s) {
        s.tone({ from: 1320, to: 440, len: 0.1, wave: "hollow", vol: 0.8, attack: 0.001, decay: 1.5 })
          .noise({ at: 0.07, from: 520, to: 2800, len: 0.84, q: 1, vol: 1, attack: 0.07, decay: 1.4, release: 0.2 })
          .tone({ at: 0.07, from: 220, to: 620, len: 0.8, wave: "growl", vol: 0.5, attack: 0.05, decay: 1.2, release: 0.15 });
      },
    },
    /** Turned round: the launch upside down, then a cheer of three notes. */
    "roboshark:back": {
      seconds: 0.95, loud: -11,
      draw(s) {
        s.noise({ from: 2800, to: 600, len: 0.32, q: 1.3, vol: 0.9, attack: 0.04, decay: 1, release: 0.06 })
          .tone({ from: 330, to: 990, len: 0.3, wave: "soft", vol: 0.6, attack: 0.02, decay: 0.6 });
        [784, 1046.5, 1568].forEach((hz, i) => s.tone({ at: 0.32 + i * 0.1, from: hz, len: 0.38, wave: "soft", vol: 0.6 }));
      },
    },
    "roboshark:overload": {
      seconds: 1.4, loud: -10.5,
      draw(s) {
        s.tone({ from: 330, to: 1400, len: 0.85, wave: "reed", vol: 0.6, attack: 0.05, decay: 0.1, vibrato: 0.12, vibratoHz: 19, release: 0.03 });
        for (const at of [0.1, 0.31, 0.45, 0.62, 0.7, 0.79]) s.noise({ at, from: 3000, len: 0.04, q: 1, vol: 0.9, attack: 0.001, seed: 3 + at * 100 });
        s.tone({ at: 0.88, from: 700, to: 165, len: 0.48, wave: "hollow", vol: 0.9, attack: 0.004, decay: 1.4, release: 0.08 });
      },
    },
  },
  acts: [
    { act: /overload|short|spark|reboot|broken/i, beats: [["roboshark:overload", 1, 0]], now: true },
    { act: /back|return|reflect/i, beats: [["roboshark:back", 1, 0]], now: true },
    { act: /lock|aim|target|scan/i, beats: [["roboshark:aim", 1, 0]] },
    { act: /rocket|launch|missile|fire/i, beats: [["roboshark:rocket", 1, 0]], now: true },
  ],
  hurt: [[/rocket/i, "roboshark:back"]],
  hum: [{
    act: /lock|aim|target|scan/i, sound: "roboshark:lock",
    play: (_near, boss) => ({ gain: 1, rate: 1 + 1.4 * Math.min(1, boss.actT / (boss.actLong || 1)) }),
  }],
};
