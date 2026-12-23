import type { Boss } from "../../contract.ts";
import type { Recipe } from "../synth/recipe.ts";

/** One sound in a signal: which, how fast (1 is as drawn), and how many seconds after the first. */
export type Beat = readonly [sound: string, rate: number, after: number];

export type Cue = {
  /** Matches the name of the act. The first match wins. */
  act: RegExp;
  beats: readonly Beat[];
  /**
   * The sound belongs to the act itself, so it also plays when the act is no announcement (`tell` is
   * false). Without this, an act that is no announcement only gets a soft whoosh.
   */
  now?: boolean;
};

export type BossSounds = {
  /** Own sounds. Write the boss in front of the name: "walrus:roar". */
  sounds: Record<string, Recipe>;
  acts: readonly Cue[];
  /** For `bossHurt`, by the name of the part. Other parts get the general sound. */
  hurt?: readonly (readonly [part: RegExp, sound: string])[];
  /** Runs while an act lasts and changes with the fight. `near` is 1 at the swimmer and 0 at 40 m. */
  hum?: readonly {
    act: RegExp;
    sound: string;
    play(near: number, boss: Boss): { gain: number; rate: number };
  }[];
  /** An extra invitation in the act where the boss can be hurt, from this `boss.missed` on. */
  call?: { act: RegExp; sound: string; missed: number; after: number };
};
