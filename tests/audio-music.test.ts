import assert from "node:assert/strict";
import { test } from "node:test";
import type { BossId, PlainCity } from "../src/contract.ts";
import { MOODS, longestSilence, perform, steepest } from "../dev/audio-measure.ts";
import { CITIES } from "../src/audio/cities/index.ts";
import { BAR, compose } from "../src/audio/music/composer.ts";
import { CHASES } from "../src/audio/music/chase.ts";
import { Conductor } from "../src/audio/music/conductor.ts";
import { SONG, midiOf } from "../src/audio/music/tune.ts";
import { EFFECTS } from "../src/audio/sounds.ts";
import { loudness } from "../src/audio/synth/loudness.ts";
import { RATE } from "../src/audio/synth/strip.ts";

/** The volume of the music on the desk, in dB. See MUSIC in mixer.ts. */
const DESK = 20 * Math.log10(0.26);
const loudOf = (id: keyof typeof EFFECTS) => EFFECTS[id].loud;
const cities = Object.keys(CITIES) as PlainCity[];

for (const city of cities)
  for (const [mood, feel] of Object.entries(MOODS))
    test(`${city}, ${mood}: 30 s without a hole, under the effects, and the tune is heard`, () => {
      const { out } = perform(feel, 30, city), loud = loudness(out) + DESK;
      assert.ok(longestSilence(out) < 0.4, "a hole in the music");
      assert.ok(loud > -34 && loud < -19, `music at ${loud.toFixed(1)} dB`);
      for (const id of ["pop", "coin", "trap", "heart", "chest"] as const) assert.ok(loudOf(id) > loud + 4, `${id} drowns`);
      for (const id of ["sharkWarning", "hazardWarning", "charge"] as const) assert.ok(loudOf(id) > loud + 9, `${id} drowns`);
      if (mood === "after a loss") return;
      const singers = /lead|mallet|horns/, tune = perform(feel, 30, city, city, (id) => singers.test(id)).out;
      const rest = perform(feel, 30, city, city, (id) => !singers.test(id)).out;
      assert.ok(loudness(tune) > loudness(rest) - (feel.dress === "boss" || feel.dress === "intro" ? 4 : 1),
        `tune ${loudness(tune).toFixed(1)} dB, the others ${loudness(rest).toFixed(1)} dB`);
    });

const mixes: [string, PlainCity, PlainCity][] = [
  ["fireice", "ice", "volcano"], ["fireice, other half", "volcano", "ice"],
  ["candypirate", "candy", "pirate"], ["candypirate, other half", "pirate", "candy"],
  ["robovolcano", "robot", "volcano"], ["robovolcano, other half", "volcano", "robot"],
  // A crazy sea of three cities goes round: each sings once while the next one plays.
  ["crazy 1", "beach", "robot"], ["crazy 2", "robot", "ice"], ["crazy 3", "ice", "beach"],
];
for (const [name, tune, groove] of mixes)
  test(`${name}: both cities play, and the tune is heard`, () => {
    for (const mood of ["beach", "deep", "boss stage 3", "city"]) {
      const singers = /lead|mallet|horns/, { out, notes } = perform(MOODS[mood], 30, tune, groove), loud = loudness(out) + DESK;
      assert.ok(longestSilence(out) < 0.4 && loud > -34 && loud < -19, `${mood} at ${loud.toFixed(1)} dB`);
      const lead = loudness(perform(MOODS[mood], 30, tune, groove, (id) => singers.test(id)).out);
      const rest = loudness(perform(MOODS[mood], 30, tune, groove, (id) => !singers.test(id)).out);
      assert.ok(lead > rest - (mood.startsWith("boss") ? 4 : 1.5), `${mood}: tune ${lead.toFixed(1)}, others ${rest.toFixed(1)}`);
      if (mood === "beach") for (const city of [tune, groove]) assert.ok(notes.some((n) => n.id.startsWith(`${city}.`)), `${city} is silent`);
    }
  });

test("a city may decorate the tune, but every note of it stays", () => {
  for (const [name, city] of Object.entries(CITIES)) {
    const sung = new Set<string>(), feel = MOODS.beach;
    for (let at = 0; at < BAR * SONG.length; at++)
      compose(at, feel, { tune: city, groove: city }, (who, midi, _length, volume, _side, late) => {
        if (who === "lead" && volume > 0.8 && late < 2) sung.add(`${at}:${midi}`);
      });
    SONG.forEach((bar, b) => bar.notes.forEach((n) => assert.ok(sung.has(`${b * BAR + n.place * 2}:${midiOf(n.step, city.key)}`), `${name}, bar ${b + 1}`)));
  }
});

test("the song repeats without a gap or a jump in loudness", () => {
  const seconds = 75, { out } = perform(MOODS.beach, seconds), end = Math.round(((BAR / 4) * SONG.length * 60 / CITIES.beach.tempo + 0.05) * RATE);
  assert.ok(longestSilence(out) < 0.1);
  const before = loudness(out.subarray(end - RATE, end)), after = loudness(out.subarray(end, end + RATE));
  assert.ok(Math.abs(before - after) < 5, `${before.toFixed(1)} dB, then ${after.toFixed(1)} dB`);
  const start = out.subarray(Math.round(0.05 * RATE), Math.round(0.05 * RATE) + RATE);
  assert.ok(Math.abs(loudness(start) - after) < 1.5, "it starts again as it began");
  assert.ok(steepest(out.subarray(end - 200, end + 200)) <= steepest(out), "no click");
});

/** A desk that only writes down when notes start. */
function listen() {
  let now = 0;
  const notes: { id: string; at: number }[] = [];
  const desk = { get now() { return now; }, has: () => true, note: (id: string, _s: boolean, at: number) => void notes.push({ id, at }) };
  const conductor = new Conductor();
  return { conductor, notes, run(seconds: number) { for (const end = now + seconds; now < end; now += 0.05) conductor.tick(desk); }, skip(s: number) { now += s; } };
}

test("a boss starts within one beat, on the beat", () => {
  const { conductor, notes, run } = listen();
  Object.assign(conductor.wish, { dress: "sun" });
  run(5.3);
  const asked = 5.3;
  conductor.wish.dress = "boss";
  run(3);
  const first = notes.find((n) => n.at >= asked && n.id.startsWith("mallet"))!;
  assert.ok(first.at - asked < 0.28 + 60 / 104 + 0.06, `after ${(first.at - asked).toFixed(2)} s`);
  const kicks = notes.filter((n) => n.id.startsWith("kick")).map((n) => n.at), beat = (kicks.at(-1)! - kicks.at(-2)!) / 2;
  const beats = (first.at - kicks.at(-1)!) / beat;
  assert.ok(Math.abs(beats - Math.round(beats)) < 0.03, "on the beat");
});

test("sun turns to dark only at the end of a phrase", () => {
  const { conductor, notes, run } = listen();
  conductor.wish.dress = "sun";
  run(6);
  conductor.wish.dress = "deep";
  conductor.wish.gloom = 0.6;
  run(12);
  const firstSun = notes.find((n) => n.id.includes("lead"))!.at, dark = notes.find((n) => n.id.startsWith("mallet"))!.at;
  assert.equal(conductor.feel.dress, "deep");
  assert.ok(dark - firstSun > 60 / 116 * BAR / 4 * 3, "the phrase was finished");
});

test("all bosses bring their own motif to a shared city and stay within each chase chord", () => {
  const band = { tune: CITIES.pirate, groove: CITIES.candy };
  const key = band.tune.key, patterns = new Set<string>();
  const chordPitches = [[0, 4, 7], [5, 9, 0], [7, 11, 2], [0, 4, 7]];
  for (const boss of Object.keys(CHASES) as BossId[]) {
    const pattern: string[] = [];
    for (let at = 0; at < BAR * 4; at++)
      compose(at, { ...MOODS["boss stage 3"], boss }, band, (who, midi, length) => {
        const pitch = (midi - key + 120) % 12;
        if (!["kick", "tick", "high"].includes(who)) {
          assert.ok(chordPitches[Math.floor(at / BAR)].includes(pitch), `${boss}: ${who} at ${at} plays ${midi} outside its chord`);
          assert.ok(at % BAR + length <= BAR, `${boss}: ${who} sustains across a chord change`);
        }
        if (who === CHASES[boss].player) pattern.push(`${at}:${midi}`);
      });
    assert.ok(pattern.length > 0);
    patterns.add(pattern.join(","));
  }
  assert.equal(patterns.size, Object.keys(CHASES).length);

  const { conductor, notes, run } = listen();
  conductor.play("pirate", "candy");
  Object.assign(conductor.wish, { dress: "boss", boss: "roboshark" });
  run(2);
  assert.equal(conductor.feel.boss, "roboshark");
  assert.ok(notes.some((n) => n.id.startsWith("pirate.lead@")));
});

test("after a pause the music goes on without a burst", () => {
  const { conductor, notes, run, skip } = listen();
  run(4);
  const before = notes.length;
  skip(120);
  run(1);
  assert.ok(notes.length - before < 40, `${notes.length - before} notes in one second`);
});
