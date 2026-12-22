import { level } from "./loudness.ts";
import { RATE, Strip } from "./strip.ts";

/** One finished sound. `loud` is its loudness on a tablet speaker in dB, see loudness.ts. */
export type Recipe = {
  seconds: number;
  loud: number;
  /** A sound that repeats without a seam. */
  loop?: boolean;
  draw(strip: Strip): void;
};

/** An instrument: drawn at a few pitches, the notes between are played a little faster or slower. */
export type Patch = {
  /** MIDI notes to draw. One is enough for a drum. Keep them about 7 apart, for each needs memory. */
  roots: readonly number[];
  seconds: number;
  draw(strip: Strip, hz: number): void;
};

/** Every note of every instrument has this loudness before the music sets its volume. */
export const NOTE_LOUD = -15;
/** The overlap that hides the seam of a loop. */
const SEAM = 0.25;

export const hertz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function bake(recipe: Recipe): Float32Array {
  const strip = new Strip(recipe.seconds + (recipe.loop ? SEAM : 0));
  recipe.draw(strip);
  const data = recipe.loop ? closeLoop(strip.data) : strip.data;
  level(data, recipe.loud);
  return data;
}

export const asRecipe = (patch: Patch, midi: number): Recipe => ({
  seconds: patch.seconds,
  loud: NOTE_LOUD,
  draw: (strip) => patch.draw(strip, hertz(midi)),
});

/** Fades the overhang into the start, so the last sample runs on into the first. */
function closeLoop(data: Float32Array): Float32Array {
  const seam = Math.floor(SEAM * RATE), length = data.length - seam, out = data.slice(0, length);
  for (let i = 0; i < seam; i++) {
    const x = (i / seam) * (Math.PI / 2);
    out[i] = data[i] * Math.sin(x) + data[length + i] * Math.cos(x);
  }
  return out;
}
