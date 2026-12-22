import type { Patch, Recipe } from "../synth/recipe.ts";

/**
 * The instruments and the groove of one city. The tune stays the same in every city, so this is
 * what makes a place sound like itself. See cities/README.md.
 */
export type CityMusic = {
  /** Half tones above or below C. Keep it between -5 and 5. */
  key: number;
  /** Beats a minute in sunny water, 100 to 126. */
  tempo: number;
  /** How late every second sixteenth comes, 0 is straight and 0.33 is a full swing. */
  swing: number;
  /** Sings the tune. Must be able to hold a note for about a second. */
  lead: Patch;
  /** Short, three notes at once. */
  chords: Patch;
  bass: Patch;
  /** Quick high notes over the tune. */
  sparkle: Patch;
  /** Two small drums with the character of the place. */
  high: Patch;
  low: Patch;
  /** Each groove is one bar of 16 places. 1 to 9 is the strength, a dot is silent. */
  groove: { chords: string; high: string; low: string; sparkle: string;
    /** The big drum and the clap that all cities share. Default: beats 1 and 3, and beats 2 and 4. */
    kick?: string; clap?: string;
    /** r is the root of the chord, f its fifth, o the root an octave up. */
    bass: string };
  /** How late every second eighth comes, the tune included. 0.33 is the roll of a sea song. Default 0. */
  sway?: number;
  /** Held chords in the background, 0 to 0.5, for a wide and open place. Default 0. */
  air?: number;
  /** How the lead sings one note of the tune. Decorate it, but keep the note itself. Default: just the note. */
  twist?: (sing: Sing, note: number, length: number, under: number) => void;
  /** What the hazards of this city sound like. A hazard without an entry has a general warning. */
  hazards?: readonly HazardSound[];
};

/** `after` and `length` in sixteenths, `volume` against the normal note. */
export type Sing = (note: number, after: number, length: number, volume: number) => void;

/** All parts are optional. The city rules do not send anything extra: director.ts reads the things in the sea. */
export type HazardSound = {
  name: string;
  /** Matches the `skin` of the thing. */
  skin: RegExp;
  /** On its `warn` event. */
  warn?: Recipe;
  /** Runs all the time and gets louder near the hazard. */
  loop?: Recipe;
  /** When the swimmer comes inside or bounces off. */
  touch?: Recipe;
  /** Each time `a` of the thing rises through 0.5, for hazards that switch on with a beat. */
  beat?: Recipe;
};

export type CityPlayer = "lead" | "chords" | "bass" | "sparkle" | "high" | "low";
export const CITY_PLAYERS: readonly CityPlayer[] = ["lead", "chords", "bass", "sparkle", "high", "low"];
