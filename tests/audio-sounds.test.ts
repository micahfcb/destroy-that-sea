import assert from "node:assert/strict";
import { test } from "node:test";
import type { BossId, PlainCity } from "../src/contract.ts";
import { bands, drawSet, longestSilence, outOfTune, steepest } from "../dev/audio-measure.ts";
import { BOSS_SOUNDS } from "../src/audio/bosses/index.ts";
import { CITIES } from "../src/audio/cities/index.ts";
import { CITY_PLAYERS } from "../src/audio/music/band.ts";
import { type SoundSet, cityPlayer, jobsFor, noteId } from "../src/audio/sounds.ts";
import { loudness, peak } from "../src/audio/synth/loudness.ts";
import { SHARED } from "../src/audio/synth/patches.ts";
import { hertz } from "../src/audio/synth/recipe.ts";
import { RATE } from "../src/audio/synth/strip.ts";

const cities = Object.keys(CITIES) as PlainCity[];
const sets: SoundSet[] = ["shared", ...cities, ...(Object.keys(BOSS_SOUNDS) as BossId[])];

for (const set of sets)
  test(`${set}: every sound is clean, level and made for a small speaker`, () => {
    const drawn = drawSet(set);
    for (const [id, recipe] of jobsFor(set)) {
      const data = drawn.get(id)!;
      assert.ok(data.every(Number.isFinite), `${id} has broken numbers`);
      assert.ok(peak(data) <= 0.96, `${id} clips`);
      assert.ok(Math.abs(loudness(data) - recipe.loud) < 1.2, `${id} is ${loudness(data).toFixed(1)} dB, wanted ${recipe.loud}`);
      assert.ok(bands(data)[0] < 0.75, `${id} is too low for a tablet`);
      if (recipe.loop) {
        const seam = Math.abs(data[0] - data[data.length - 1]);
        assert.ok(seam <= steepest(data), `${id} clicks where it repeats`);
      } else {
        assert.ok(Math.abs(data[0]) < 0.005 && Math.abs(data[data.length - 1]) < 0.005, `${id} clicks at an end`);
        assert.ok(longestSilence(data) < 0.35 || /lock|heartbeat/.test(id), `${id} has a hole`);
      }
    }
  });

test("sounds of a set stay small", () => {
  for (const set of sets) {
    const drawn = drawSet(set), seconds = jobsFor(set).reduce((sum, [id]) => sum + drawn.get(id)!.length / RATE, 0);
    assert.ok(seconds < (set === "shared" ? 84 : 15), `${set} has ${seconds.toFixed(1)} s`);
  }
});

test("every instrument is in tune", () => {
  const check = (name: string, roots: readonly number[]) => {
    for (const root of roots) {
      const cents = outOfTune(drawSet("shared").get(noteId(name, root))!, hertz(root));
      assert.ok(Math.abs(cents) <= 10, `${name} at ${root} is ${cents} cents off`);
    }
  };
  for (const name of ["pad", "mallet", "pulse", "horns"] as const) check(name, SHARED[name].roots);
  for (const [city, music] of Object.entries(CITIES)) {
    drawSet(city as SoundSet);
    for (const player of ["lead", "chords", "bass", "sparkle"] as const) check(cityPlayer(city as PlainCity, player), music[player].roots);
  }
});

test("a city is complete and its grooves are one bar long", () => {
  for (const [name, city] of Object.entries(CITIES)) {
    for (const player of CITY_PLAYERS) assert.ok(city[player].roots.length > 0, `${name} has no ${player}`);
    for (const [part, groove] of Object.entries(city.groove))
      assert.match(groove, part === "bass" ? /^[rfo.]{16}$/ : /^[1-9.]{16}$/, `${name} ${part}`);
    assert.ok(city.tempo >= 100 && city.tempo <= 126 && Math.abs(city.key) <= 5 && city.swing >= 0 && city.swing <= 0.34, name);
  }
});
