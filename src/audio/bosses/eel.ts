import type { BossSounds } from "./types.ts";

/** Speed and electricity. Its rumble tells how close it is behind you, without a look back. */
export const eel: BossSounds = {
  sounds: {
    "eel:rumble": {
      seconds: 1.5, loud: -15, loop: true,
      draw(s) {
        s.tone({ from: 160, len: 1.75, wave: "growl", vol: 0.6, attack: 0.001, decay: 0, release: 0.001, shake: 0.7, shakeHz: 12 })
          .noise({ from: 520, len: 1.75, q: 1.1, vol: 0.6, attack: 0.001, decay: 0, release: 0.001, shake: 0.6, shakeHz: 6 });
      },
    },
    "eel:chase": {
      seconds: 1, loud: -10.5,
      draw(s) {
        [0, 0.22, 0.42, 0.6, 0.76].forEach((at, i) =>
          s.tone({ at, from: 247 * 1.1 ** i, to: 220 * 1.1 ** i, len: 0.17, wave: "growl", vol: 0.55 + i * 0.1, attack: 0.01, decay: 1.2, release: 0.03 })
            .noise({ at, from: 2400, len: 0.05, q: 1.2, vol: 0.4, attack: 0.001, seed: i + 1 }));
      },
    },
    /** Jaws open, wait, snap. */
    "eel:bite": {
      seconds: 0.85, loud: -10.5,
      draw(s) {
        s.tone({ from: 370, to: 990, len: 0.5, wave: "reed", vol: 0.7, attack: 0.03, decay: 0.1, release: 0.03, shake: 0.5, shakeHz: 32 });
        for (const at of [0.62, 0.7])
          s.tone({ at, from: 1250, to: 500, len: 0.08, wave: "hollow", vol: 1, attack: 0.001, decay: 4 })
            .noise({ at, from: 2600, len: 0.03, vol: 0.7, attack: 0.001 });
      },
    },
    "eel:rocks": {
      seconds: 1.05, loud: -11,
      draw(s) {
        [0, 0.13, 0.22, 0.36, 0.5, 0.58, 0.74].forEach((at, i) =>
          s.tone({ at, from: 420 - i * 28, to: 210 - i * 9, len: 0.15, wave: "hollow", vol: 0.8, attack: 0.001 })
            .noise({ at, from: 1300, to: 480, len: 0.13, q: 0.8, vol: 0.7, attack: 0.001, seed: i + 2 }));
      },
    },
  },
  acts: [
    { act: /rock|fall|collapse|crumble/i, beats: [["eel:rocks", 1, 0]], now: true },
    { act: /bite|snap|lunge|strike/i, beats: [["eel:bite", 1, 0]] },
    { act: /chase|hunt|follow|rush/i, beats: [["eel:chase", 1, 0]] },
  ],
  hurt: [[/rock|crack/i, "eel:rocks"]],
  hum: [{
    act: /chase|hunt|follow|tunnel|bite|lunge/i, sound: "eel:rumble",
    play: (near) => ({ gain: 0.25 + 0.75 * near, rate: 0.8 + 0.7 * near }),
  }],
};
