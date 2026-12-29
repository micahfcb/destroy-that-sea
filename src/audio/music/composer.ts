import type { SharedPlayer } from "../synth/patches.ts";
import type { CityMusic, CityPlayer } from "./band.ts";
import type { Feel } from "./feel.ts";
import { chase } from "./chase.ts";
import { type Bar, SONG, chordNotes, midiOf, under } from "./tune.ts";

/** Two cities may share the stage: one sings the tune, the other brings chords and drums. */
export type Band = { tune: CityMusic; groove: CityMusic };
export type Player = CityPlayer | SharedPlayer;
/** `length` in sixteenths, `late` as a share of a sixteenth, `side` from -1 left to 1 right. */
export type Play = (player: Player, midi: number, length: number, volume: number, side: number, late: number) => void;

export const BAR = 16;
const GLASS = [0, 2, 1, 2]; // the order in which sparkle climbs through the chord

const strength = (groove: string, place: number) => (groove[place] === "." ? 0 : Number(groove[place]) / 9);
const DRUM = 60;
const chord = [0, 0, 0], high = [0, 0, 0];

/**
 * Plays one sixteenth. `at` counts sixteenths from the start of the song. Without state or chance:
 * the same place in the same mood gives the same notes, so the tests can read the whole song.
 */
export function compose(at: number, feel: Feel, band: Band, play: Play): void {
  const place = at % BAR, bar = Math.floor(at / BAR);
  const sway = swayed(place, band.tune.sway ?? 0);
  const roll: Play = sway ? (who, midi, length, volume, side, late) => play(who, midi, length, volume, side, late + sway) : play;
  switch (feel.dress) {
    case "deep": return deep(bar, place, feel, band, roll);
    case "intro": return chase(feel.boss ?? "puffer", bar, place, 0, true, band, play);
    case "boss": return chase(feel.boss ?? "puffer", bar, place, feel.stage, false, band, play);
    case "city": return city(bar, place, band, roll);
    case "rest": return rest(bar, place, band, play);
    default: return sunny(bar, place, feel, band, roll);
  }
}

/** The first half of each beat gets longer and the second one shorter. */
function swayed(place: number, sway: number): number {
  const p = place % 4;
  return sway * (p < 2 ? p : 4 - p);
}

/** The lead sings a note in the manner of its city. */
function lead(city: CityMusic, midi: number, length: number, below: number, volume: number, side: number, play: Play): void {
  if (!city.twist) return play("lead", midi, length, volume, side, 0);
  city.twist((note, after, long, share) => play("lead", note, long, volume * share, side, after), midi, length, below);
}

function sunny(bar: number, place: number, feel: Feel, band: Band, play: Play): void {
  const now = SONG[bar % SONG.length], key = band.tune.key, menu = feel.dress === "menu";
  const sun = 1 - feel.gloom, drums = menu ? 0.45 : sun;
  tune(now, place, key, (midi, length, root) => {
    lead(band.tune, midi, length, under(midi, chordNotes(root, key, 60, chord)), 0.95, 0, play);
    // The second verse and the bridge get a second singer.
    if (!menu && bar % SONG.length >= 8 && length >= 4)
      play("lead", under(midi, chordNotes(root, key, 60, chord)), length, 0.42, -0.35, 0);
  });
  grooves(now, place, band, play, { chords: menu ? 0.4 : 0.3 + 0.2 * sun, bass: 0.62, drums, sparkle: (menu ? 0.2 : 0.26) * sun });
  const air = Math.max(band.tune.air ?? 0, menu ? 0.2 : 0.4 * feel.gloom);
  if (air > 0.06) pad(now, place, key, air, play);
  if (feel.danger > 0.3) heartbeat(now, place, key, feel.danger * 0.6, play);
}

/** The city carries its tune into the deep, with shorter phrases and a soft offbeat pulse. */
function deep(bar: number, place: number, feel: Feel, band: Band, play: Play): void {
  const now = SONG[bar % SONG.length], key = band.tune.key, hurry = feel.danger;
  tune(now, place, key, (midi, length) => {
    play("mallet", midi, Math.min(length, 3), 0.8, -0.15, 0);
    if (bar % 4 >= 2) play("lead", midi, Math.min(length, 5), 0.42, 0.25, 0);
  });
  pad(now, place, key, 0.34, play);
  grooves(now, place, band, play, { chords: 0.28, bass: 0.38 + 0.13 * hurry, drums: 0.24 + 0.34 * hurry, sparkle: 0.27 });
  if (hurry > 0.35 && place % 4 === 2) play("tick", DRUM, 1, 0.19 * hurry, 0.26, 0);
}

function city(bar: number, place: number, band: Band, play: Play): void {
  const now = SONG[bar % SONG.length], key = band.tune.key;
  tune(now, place, key, (midi, length, root) => {
    lead(band.tune, midi, length, under(midi, chordNotes(root, key, 60, chord)), 0.95, 0.1, play);
    play("horns", midi, length, 0.42, -0.15, 0);
    if (length >= 2) play("horns", under(midi, chordNotes(root, key, 60, chord)), length, 0.36, 0.3, 0);
  });
  grooves(now, place, band, play, { chords: 0.36, bass: 0.55, drums: 0.8, sparkle: 0.34 });
  pad(now, place, key, 0.24, play);
}

/** After a lost swim: friendly and calm, never sad, so it stays in major. */
function rest(bar: number, place: number, band: Band, play: Play): void {
  const now = SONG[bar % SONG.length], key = band.tune.key;
  pad(now, place, key, 0.55, play);
  if (place % 4 === 0) play("chords", chordNotes(now.chords[place >> 3], key, 60, chord)[GLASS[place >> 2]], 6, 0.7, 0.2, 0);
}

// ---- shared parts ----

function tune(bar: Bar, place: number, key: number,
  sing: (midi: number, length: number, root: number) => void): void {
  bar.notes.forEach((n) => {
    if (n.place * 2 === place) sing(midiOf(n.step, key), n.length * 2, bar.chords[n.place >> 2]);
  });
}

function grooves(bar: Bar, place: number, band: Band, play: Play,
  loud: { chords: number; bass: number; drums: number; sparkle: number }): void {
  const { groove, swing } = band.groove, key = band.tune.key, late = place % 2 ? swing : 0;
  const root = bar.chords[place >> 3];
  const strum = strength(groove.chords, place), low = band.tune.groove.bass[place];
  if (strum) chordNotes(root, key, 57, chord).forEach((midi, i) => play("chords", midi, 3, strum * loud.chords, 0.25, late + i * 0.09));
  if (low !== ".") play("bass", chordNotes(root, key, 43, chord)[low === "f" ? 2 : 0] + (low === "o" ? 12 : 0), 3, loud.bass, 0, late);
  const big = strength(groove.kick ?? "9.......9.......", place), clap = strength(groove.clap ?? "....9.......9...", place);
  if (big) play("kick", DRUM, 4, big * 0.6 * loud.drums, 0, late);
  if (clap) play("clap", DRUM, 4, clap * 0.36 * loud.drums, 0.1, late);
  const hi = strength(groove.high, place), lo = strength(groove.low, place), light = strength(groove.sparkle, place);
  if (hi) play("high", DRUM, 2, hi * 0.4 * loud.drums, -0.4, late);
  if (lo) play("low", DRUM, 2, lo * 0.5 * loud.drums, 0.4, late);
  if (light && loud.sparkle > 0.03) play("sparkle", chordNotes(root, key, 76, high)[GLASS[(place >> 1) % 4]], 3, light * loud.sparkle, 0.5, late);
}

/** Held chords. A chord that stays for the whole bar is struck once. */
function pad(bar: Bar, place: number, key: number, volume: number, play: Play): void {
  const [a, b] = bar.chords, half = place === 8 && b !== a;
  if (place !== 0 && !half) return;
  const length = a === b ? 16 : 8;
  chordNotes(half ? b : a, key, 57, chord).forEach((midi, i) => play("pad", midi, length, volume * 0.6, (i - 1) * 0.5, 0));
}

function heartbeat(bar: Bar, place: number, key: number, volume: number, play: Play): void {
  const beat = place % 8;
  if (beat !== 0 && beat !== 2) return;
  play("pulse", chordNotes(bar.chords[place >> 3], key, 43, chord)[0], 2, volume * (beat % 4 ? 0.65 : 1), 0, 0);
}
