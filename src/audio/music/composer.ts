import type { SharedPlayer } from "../synth/patches.ts";
import type { CityMusic, CityPlayer } from "./band.ts";
import type { Feel } from "./feel.ts";
import { type Bar, DARK, FIGHT, SONG, chordNotes, midiOf, under } from "./tune.ts";

/** Two cities may share the stage: one sings the tune, the other brings chords and drums. */
export type Band = { tune: CityMusic; groove: CityMusic };
export type Player = CityPlayer | SharedPlayer;
/** `length` in sixteenths, `late` as a share of a sixteenth, `side` from -1 left to 1 right. */
export type Play = (player: Player, midi: number, length: number, volume: number, side: number, late: number) => void;

export const BAR = 16;
/** Where in the bar, for each stage of a boss. */
const THUNDER = ["9.....7.8.....5.", "9..6..7.8..6..57", "9..67.7.8..67.79"];
const SNAP = ["....7.......7...", "....7.......7..4", "....7..3.4..7.45"];
const PUSH = ["7.5.7.5.7.5.7.5.", "7.557.557.557.55", "7555755575557555"];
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
    case "deep": return deep(at, feel, band, play);
    case "intro": return intro(bar, place, band, play);
    case "boss": return boss(bar, place, feel, band, play);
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
  tune(now, place, 0, key, (midi, length, root) => {
    lead(band.tune, midi, length, under(midi, chordNotes(root, key, 60, chord)), 0.95, 0, play);
    // The second verse and the bridge get a second singer.
    if (!menu && bar % SONG.length >= 8 && length >= 4)
      play("lead", under(midi, chordNotes(root, key, 60, chord)), length, 0.42, -0.35, 0);
  });
  grooves(now, place, 0, band, play, { chords: menu ? 0.4 : 0.3 + 0.2 * sun, bass: 0.62, drums, sparkle: (menu ? 0.2 : 0.26) * sun });
  const air = Math.max(band.tune.air ?? 0, menu ? 0.2 : 0.4 * feel.gloom);
  if (air > 0.06) pad(now, place, 0, key, air, play);
  if (feel.danger > 0.3) heartbeat(now, place, 0, key, feel.danger * 0.6, play);
}

/** The same tune at half speed over held chords, with a low pulse that wakes up near danger. */
function deep(at: number, feel: Feel, band: Band, play: Play): void {
  const slow = at >> 1, now = SONG[Math.floor(slow / BAR) % SONG.length], place = slow % BAR, beat = at % BAR;
  const key = band.tune.key, fear = feel.danger;
  if (at % 2 === 0) {
    tune(now, place, DARK, key, (midi, length) => play("siren", midi, length * 2, 0.92 - 0.06 * fear, 0, 0));
    pad(now, place, DARK, key, 0.5 - 0.15 * fear, play, 2);
  }
  // Light in the dark: the city's own small notes, far apart.
  if (beat === 6 || beat === 14) {
    const tones = chordNotes(now.chords[place >> 3] + DARK, key, 76, high);
    play("sparkle", tones[GLASS[(at >> 3) % 4]], 8, 0.34, beat === 6 ? -0.6 : 0.6, 0);
  }
  // And its drum, only the strong strokes, like something moving far below.
  if (strength(band.groove.groove.low, beat) > 0.7) play("low", DRUM, 3, 0.2, 0.4, 0);
  heartbeat({ ...now, chords: [now.chords[place >> 3], now.chords[place >> 3]] }, beat, DARK, key, 0.42 + 0.2 * fear, play, fear > 0.7);
  if (fear > 0.35 && beat % 4 === 2) play("tick", DRUM, 1, 0.2 * fear, 0.3, 0);
  if (beat === 0 && Math.floor(at / BAR) % 2 === 0) play("thunder", DRUM, 8, 0.4, 0, 0);
}

function intro(bar: number, place: number, band: Band, play: Play): void {
  const now = FIGHT[0], key = band.tune.key, roll = Math.min(1, 0.45 + bar * 0.14);
  pad(now, place, DARK, key, 0.45, play);
  if (place % 2 === 0) play("pulse", chordNotes(DARK, key, 43, chord)[0], 2, 0.36 * roll, 0, 0);
  if (place === 0 || place === 6 || place === 12) play("thunder", DRUM, 6, 0.85 * roll, 0, 0);
  // Only the first three notes of the tune, as a question.
  tune(now, place, DARK, key, (midi, length, _root, i) => {
    if (bar % 2 === 0 && i < 3) play("horns", midi - 12, i === 2 ? 8 : length, 0.9 * roll, 0, 0);
  });
}

/** Drums first. Each stage adds a layer and climbs half a tone. */
function boss(bar: number, place: number, feel: Feel, band: Band, play: Play): void {
  const now = FIGHT[bar % FIGHT.length], stage = Math.max(0, Math.min(2, feel.stage)), key = band.tune.key + stage;
  const root = now.chords[place >> 3] + DARK;
  const hit = strength(THUNDER[stage], place), snap = strength(SNAP[stage], place), push = strength(PUSH[stage], place);
  if (hit) play("thunder", DRUM, 6, hit * 0.95, 0, 0);
  if (snap) play("snap", DRUM, 3, snap * 0.6, 0.12, 0);
  if (push) play("pulse", chordNotes(root, key, 43, chord)[0], 2, push * 0.62, 0, 0);
  if (place % 2 === 0 || stage === 2) play("tick", DRUM, 1, place % 4 === 2 ? 0.26 : 0.14, 0.3, 0);
  tune(now, place, DARK, key, (midi, length) => {
    play("horns", midi - 12, length, 0.72, -0.1, 0);
    if (stage > 0) play("lead", midi, length, 0.42, 0.25, 0);
  });
  if (place % 8 === 0) stab(root, key, 0.3, play);
  const drum = strength(band.groove.groove.high, place);
  if (drum) play("high", DRUM, 2, drum * 0.3, -0.4, 0);
}

function city(bar: number, place: number, band: Band, play: Play): void {
  const now = SONG[bar % SONG.length], key = band.tune.key;
  tune(now, place, 0, key, (midi, length, root) => {
    lead(band.tune, midi, length, under(midi, chordNotes(root, key, 60, chord)), 0.95, 0.1, play);
    play("horns", midi, length, 0.42, -0.15, 0);
    if (length >= 2) play("horns", under(midi, chordNotes(root, key, 60, chord)), length, 0.36, 0.3, 0);
  });
  grooves(now, place, 0, band, play, { chords: 0.36, bass: 0.55, drums: 0.8, sparkle: 0.34 });
  pad(now, place, 0, key, 0.24, play);
}

/** After a lost swim: friendly and calm, never sad, so it stays in major. */
function rest(bar: number, place: number, band: Band, play: Play): void {
  const now = SONG[bar % SONG.length], key = band.tune.key;
  pad(now, place, 0, key, 0.55, play);
  if (place % 4 === 0) play("chords", chordNotes(now.chords[place >> 3], key, 60, chord)[GLASS[place >> 2]], 6, 0.7, 0.2, 0);
}

// ---- shared parts ----

function tune(bar: Bar, place: number, shift: number, key: number,
  sing: (midi: number, length: number, root: number, index: number) => void): void {
  bar.notes.forEach((n, i) => {
    if (n.place * 2 === place) sing(midiOf(n.step + shift, key), n.length * 2, bar.chords[n.place >> 2] + shift, i);
  });
}

function grooves(bar: Bar, place: number, shift: number, band: Band, play: Play,
  loud: { chords: number; bass: number; drums: number; sparkle: number }): void {
  const { groove, swing } = band.groove, key = band.tune.key, late = place % 2 ? swing : 0;
  const root = bar.chords[place >> 3] + shift;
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
function pad(bar: Bar, place: number, shift: number, key: number, volume: number, play: Play, stretch = 1): void {
  const [a, b] = bar.chords, half = place === 8 && (b !== a || stretch > 1);
  if (place !== 0 && !half) return;
  const length = (a === b && stretch === 1 ? 16 : 8) * stretch;
  chordNotes((half ? b : a) + shift, key, 57, chord).forEach((midi, i) => play("pad", midi, length, volume * 0.6, (i - 1) * 0.5, 0));
}

function stab(root: number, key: number, volume: number, play: Play): void {
  chordNotes(root, key, 57, chord).forEach((midi, i) => play("horns", midi, 2, volume, (i - 1) * 0.4, 0));
}

/** Two low knocks, da-dum. Close danger doubles them. */
function heartbeat(bar: Bar, place: number, shift: number, key: number, volume: number, play: Play, twice = false): void {
  const beat = place % 8;
  if (beat !== 0 && beat !== 2 && !(twice && (beat === 4 || beat === 6))) return;
  play("pulse", chordNotes(bar.chords[place >> 3] + shift, key, 43, chord)[0], 2, volume * (beat % 4 ? 0.65 : 1), 0, 0);
}
