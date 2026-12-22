import assert from "node:assert/strict";
import { test } from "node:test";
import { DARK, FIGHT, SONG, chordNotes, midiOf, under } from "../src/audio/music/tune.ts";

const songs = { SONG, FIGHT };

for (const shift of [0, DARK])
  test(`every long or strong note belongs to its chord, moved by ${shift}`, () => {
    let checked = 0;
    for (const [name, song] of Object.entries(songs))
      song.forEach((bar, b) => {
        for (const n of bar.notes) {
          // A note is judged by the chord that sounds for most of it.
          const root = bar.chords[Math.floor(n.place + n.length / 2) >= 4 ? 1 : 0] + shift;
          const chord = chordNotes(root, 0, 0, []), midi = midiOf(n.step + shift);
          if (chord.includes(midi % 12)) { checked++; continue; }
          assert.ok(n.length <= 2 && n.place % 4 !== 0, `${name} bar ${b + 1} place ${n.place}: a long or strong note outside the chord`);
          // A passing note may only move by one step to one of its neighbours.
          const i = bar.notes.indexOf(n), near = [bar.notes[i - 1], bar.notes[i + 1]].filter(Boolean);
          assert.ok(near.some((m) => Math.abs(m.step - n.step) <= 1), `${name} bar ${b + 1} place ${n.place}: leaps to a strange note`);
        }
      });
    assert.ok(checked > 120);
  });

test("every bar is full and a child can sing the range", () => {
  const steps = SONG.flatMap((bar) => bar.notes.map((n) => midiOf(n.step)));
  assert.ok(Math.max(...steps) - Math.min(...steps) <= 12, "at most one octave");
  for (const bar of [...SONG, ...FIGHT])
    assert.ok(bar.notes.every((n, i) => n.place + n.length <= (bar.notes[i + 1]?.place ?? 8)));
});

test("the second voice stays in the chord, clearly under the tune", () => {
  for (const bar of SONG)
    for (const n of bar.notes) {
      const chord = chordNotes(bar.chords[n.place >> 2], 0, 60, []), midi = midiOf(n.step), low = under(midi, chord);
      assert.ok(midi - low >= 3 && midi - low <= 9);
      assert.ok(chord.some((c) => (c - low) % 12 === 0));
    }
});
