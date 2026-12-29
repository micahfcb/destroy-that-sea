import type { BossId, PlainCity } from "../../contract.ts";
import type { Band, Play } from "./composer.ts";
import { chordNotes, midiOf } from "./tune.ts";

type Note = readonly [place: number, degree: number, length: number];
type Chase = { call: readonly Note[]; answer: readonly Note[]; player: "mallet" | "lead" | "horns"; tempo: number };

/** Each call has its own timing. The answers reuse the same major chords as the rest of the game. */
export const CHASES: Record<BossId, Chase> = {
  // Two hiccups and a long bounce.
  puffer: { call: [[0, 0, 2], [3, 0, 1], [5, 2, 2], [8, 4, 5], [14, 2, 2]],
    answer: [[0, 4, 3], [5, 2, 2], [8, 0, 5], [14, 0, 2]], player: "mallet", tempo: 120 },
  // A parade march that misses a step, then walks it off.
  walrus: { call: [[0, 0, 4], [4, 4, 3], [8, 2, 3], [13, 0, 3]],
    answer: [[0, 2, 3], [4, 2, 2], [10, 4, 2], [12, 0, 4]], player: "horns", tempo: 112 },
  // Three reaching arms and one that arrives late.
  octopus: { call: [[0, 0, 3], [3, 2, 3], [6, 4, 2], [10, 7, 4], [14, 4, 2]],
    answer: [[0, 7, 3], [3, 4, 3], [6, 2, 4], [12, 0, 4]], player: "lead", tempo: 118 },
  // The eel darts up, freezes, then does a double take.
  eel: { call: [[0, 0, 2], [2, 2, 2], [4, 4, 4], [10, 4, 1], [12, 7, 4]],
    answer: [[0, 7, 5], [6, 7, 1], [8, 4, 3], [12, 0, 4]], player: "mallet", tempo: 126 },
  // A machine repeats itself and gets an octave wrong.
  roboshark: { call: [[0, 0, 2], [4, 0, 2], [8, 0, 2], [10, 0, 2], [12, 7, 3]],
    answer: [[0, 4, 3], [4, 4, 2], [7, 4, 2], [11, 2, 2], [14, 0, 2]], player: "lead", tempo: 124 },
  // A high squeak followed by a low burp.
  gummywhale: { call: [[0, 4, 5], [6, 7, 2], [9, 2, 2], [12, 0, 4]],
    answer: [[0, 0, 3], [4, 4, 3], [8, 7, 5], [14, 0, 2]], player: "horns", tempo: 116 },
};

export const HOME_BOSS: Record<PlainCity, BossId> = {
  beach: "puffer", ice: "walrus", pirate: "octopus", volcano: "eel", robot: "roboshark", candy: "gummywhale",
};

const ROOTS = [0, 3, 4, 0]; // I–IV–V–I, with the final bar answering back
const DRUM = 60;

export function chase(id: BossId, bar: number, place: number, stage: number, intro: boolean, band: Band, play: Play): void {
  const theme = CHASES[id], phrase = bar % ROOTS.length, key = band.tune.key;
  const root = intro ? 0 : ROOTS[phrase], riff = !intro && phrase % 2 ? theme.answer : theme.call;
  for (const [start, degree, length] of riff) {
    if (place !== start) continue;
    const midi = midiOf(7 + root + degree, key);
    const late = place % 4 === 2 ? (band.tune.sway ?? 0) : 0;
    play(theme.player, midi, length, intro ? 0.9 : 0.94, -0.12, late);
    // An octave of bright brass makes the last stage sound like a parade.
    if (stage === 2 && length >= 3) play("horns", midi - 12, length, 0.34, 0.25, late);
  }
  if (place === 0 || place === 8 || (!intro && place === 14)) {
    const midi = midiOf(root + (place === 8 ? -3 : -7), key);
    play("bass", midi, place === 14 ? 2 : 4, intro ? 0.33 : 0.43, 0, 0);
  }
  if (place === 0 || (!intro && place === 8)) play("kick", DRUM, 3, intro ? 0.23 : 0.35, 0, 0);
  if (place === 4 || place === 12) play("high", DRUM, 2, 0.32, -0.36, 0);
  if (stage >= 1 && place % 4 === 2) play("tick", DRUM, 1, 0.23, 0.3, 0);
  if (stage === 2 && (place === 0 || place === 8)) {
    for (const midi of chordNotes(root, key, 62, [])) play("chords", midi, 3, 0.2, 0.34, 0.1);
  }
  if (place === 0) for (const midi of chordNotes(root, key, 55, [])) play("pad", midi, 15, 0.24, 0, 0);
}
