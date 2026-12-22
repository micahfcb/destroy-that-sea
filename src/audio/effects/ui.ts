import type { UiSound } from "../../contract.ts";
import type { Recipe } from "../synth/recipe.ts";
import { bloop } from "./bubbles.ts";

const notes = (list: readonly (readonly [number, number, number])[], seconds: number, loud: number): Recipe => ({
  seconds, loud,
  draw(s) {
    for (const [at, hz, len] of list)
      s.tone({ at, from: hz, len, wave: "soft", vol: 0.6, attack: 0.004 }).tone({ at, from: hz * 2.76, len: len * 0.35, vol: 0.16, attack: 0.001 });
  },
});

export const UI: Record<`ui.${UiSound}`, Recipe> = {
  "ui.tap": { seconds: 0.12, loud: -17, draw(s) { bloop(s, 0, 440, 0.09, 0.8); s.noise({ from: 3000, len: 0.01, vol: 0.2, attack: 0.001 }); } },
  "ui.back": { seconds: 0.15, loud: -17, draw(s) { s.tone({ from: 720, to: 380, len: 0.12, wave: "soft", vol: 0.7, decay: 3 }); } },
  "ui.buy": notes([[0, 784, 0.16], [0.08, 1046.5, 0.16], [0.16, 1318.5, 0.18], [0.26, 1568, 0.5]], 0.8, -13),
  /** A soft "not yet", without a buzzer. */
  "ui.no": notes([[0, 349.2, 0.14], [0.13, 311.1, 0.2]], 0.35, -17),
  "ui.open": { seconds: 0.4, loud: -17, draw(s) { [0, 0.07, 0.14].forEach((at, i) => bloop(s, at, 330 * 1.25 ** i, 0.14, 0.6)); } },
  "ui.win": notes([[0, 523.3, 0.2], [0.14, 659.3, 0.2], [0.28, 784, 0.2], [0.42, 1046.5, 0.3], [0.62, 880, 0.2], [0.76, 1046.5, 0.8]], 1.6, -12),
  "ui.count": { seconds: 0.09, loud: -20, draw(s) { s.tone({ from: 1318.5, len: 0.08, wave: "soft", vol: 0.6, attack: 0.001, decay: 6 }); } },
};
