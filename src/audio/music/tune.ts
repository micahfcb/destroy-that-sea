/**
 * The tune of the game. Written once, as steps of the scale, and worn differently by every mood.
 *
 * The dark dress moves tune and chords down two steps together: C major becomes A minor. All moods
 * therefore share the same seven notes, so one can fade into the other at any moment, and the tune
 * fits its chords in both. tests/audio-tune.test.ts proves it.
 *
 * One bar has 8 places. A number is a step of the scale, ' is an octave higher, a dot holds the
 * note, - is a rest.
 */
const HOOK = "5 . 1' 3' . . 2' 1'";
const VERSE = {
  tune: [
    HOOK, "6 . 1' 5 . . . .",
    "6 . 1' 4' . . 3' 2'", "7 . 2' 5 . . . .",
    HOOK, "6 . 1' 3' . . . .",
    "4' . 3' 2' . 1' 7 .", "1' . . 5 1' . . -",
  ],
  chords: ["1 1", "4 1", "4 4", "5 5", "1 1", "6 6", "4 5", "1 1"],
};
const BRIDGE = {
  tune: [
    "1' . . . 6 . 1' .", "5 . . . . . 3' 5",
    "6 . . . 1' . 6 .", "2' . . . . . - -",
    "3' . . . 1' . 3' .", "4' . 3' 1' . . . .",
    "2' . 2' 3' . 2' 7 .", "2' . . . 5 . . -",
  ],
  chords: ["4 4", "1 1", "4 4", "5 5", "6 6", "4 4", "5 5", "5 5"],
};

export type TuneNote = { place: number; length: number; step: number };
export type Bar = { notes: TuneNote[]; chords: [number, number] };
export const DARK = -2;

/** Steps count from middle C, which is 0. */
function readBar(tune: string, chords: string): Bar {
  const notes: TuneNote[] = [];
  let open: TuneNote | null = null;
  tune.split(" ").forEach((mark, place) => {
    if (mark === ".") { if (open) open.length++; return; }
    open = null;
    if (mark === "-") return;
    open = { place, length: 1, step: Number(mark[0]) - 1 + (mark.endsWith("'") ? 7 : 0) };
    notes.push(open);
  });
  const [a, b] = chords.split(" ").map((c) => Number(c) - 1);
  return { notes, chords: [a, b] };
}
const read = (part: typeof VERSE) => part.tune.map((bar, i) => readBar(bar, part.chords[i]));
const verse = read(VERSE), bridge = read(BRIDGE);

/** Bar by bar: verse, verse, bridge, verse. */
export const SONG: readonly Bar[] = [...verse, ...verse, ...bridge, ...verse];
/** Faster and shorter for a boss. */
export const FIGHT: readonly Bar[] = [...verse, ...bridge];

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
export function midiOf(step: number, key = 0): number {
  const octave = Math.floor(step / 7);
  return 60 + key + octave * 12 + MAJOR[step - octave * 7];
}

/** The three notes of a chord, folded into the octave that starts at `low`, so that chords move little. */
export function chordNotes(root: number, key: number, low: number, out: number[]): number[] {
  for (let i = 0; i < 3; i++) out[i] = low + ((((midiOf(root + i * 2, key) - low) % 12) + 12) % 12);
  return out;
}

/** A second voice: the nearest chord note that lies clearly under the tune. */
export function under(tune: number, chord: readonly number[]): number {
  let best = -Infinity;
  for (const c of chord) {
    const top = tune - 3, n = top - ((((top - c) % 12) + 12) % 12);
    best = Math.max(best, n);
  }
  return best;
}
