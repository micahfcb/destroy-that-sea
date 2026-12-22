import type { Patch } from "./recipe.ts";
import { dice } from "./strip.ts";

/**
 * Ready instruments. A city picks some of these with its own numbers, or draws its own.
 * Tablet speakers play almost nothing under 200 Hz, so every low sound here has strong overtones.
 */

/** Steel pan with a soft whistle under it, which holds the note so that a child can sing along. */
export const steelPan = (roots: readonly number[]): Patch => ({
  roots, seconds: 1.3,
  draw(s, hz) {
    s.tone({ from: hz, len: 1.2, vol: 0.8, decay: 4 })
      .tone({ from: hz * 2.004, len: 0.9, vol: 0.5, decay: 5 })
      .tone({ from: hz * 3.01, len: 0.5, vol: 0.3, decay: 5 })
      .tone({ from: hz * 4.2, len: 0.12, vol: 0.12, decay: 7 })
      .tone({ from: hz, len: 1.28, vol: 0.34, attack: 0.05, decay: 1.2, release: 0.2, wave: "soft", vibrato: 0.006 });
  },
});

/** Nylon strings, like a small guitar. `bright` 0.2 is dull, 0.9 is wiry. */
export const strings = (roots: readonly number[], bright = 0.5, seconds = 0.7): Patch => ({
  roots, seconds,
  draw(s, hz) {
    s.string({ hz, len: seconds, bright, ring: 0.993 })
      .tone({ from: hz * 2, len: 0.05, vol: 0.12, decay: 7 });
  },
});

/** Glass, ice, toy piano. `strange` moves the overtones away from a plain bell. */
export const bell = (roots: readonly number[], seconds = 1.2, strange = 2.76): Patch => ({
  roots, seconds,
  draw(s, hz) {
    s.tone({ from: hz, len: seconds, vol: 0.8 })
      .tone({ from: hz * strange, len: seconds * 0.5, vol: 0.3, decay: 6 })
      .tone({ from: hz * 5.4, len: 0.12, vol: 0.12, decay: 7 });
  },
});

/** Accordion, organ, horn: a held tone. */
export const held = (
  roots: readonly number[],
  wave: "soft" | "hollow" | "reed" | "brass",
  seconds = 1.6,
  attack = 0.02,
): Patch => ({
  roots, seconds,
  draw(s, hz) {
    s.tone({ from: hz * 0.997, len: seconds, wave, vol: 0.5, attack, decay: 1.1, release: 0.15, vibrato: 0.004 })
      .tone({ from: hz * 1.004, len: seconds, wave, vol: 0.5, attack: attack * 1.4, decay: 1.4, release: 0.15 });
  },
});

/** Bass that a tablet can play: most of its strength sits two to five times above the low note. */
export const bass = (roots: readonly number[], wave: "reed" | "growl" | "hollow" = "reed", seconds = 0.75): Patch => ({
  roots, seconds,
  draw(s, hz) {
    s.tone({ from: hz, len: seconds, vol: 0.3, decay: 3.4, release: 0.05 })
      .tone({ from: hz * 2, len: seconds, vol: 0.42, decay: 3.6, release: 0.05 })
      .tone({ from: hz, len: seconds * 0.9, wave, vol: 0.6, decay: 4.5, release: 0.05 })
      .tone({ from: hz * 4, len: 0.16, vol: 0.3, decay: 6 });
  },
});

/** Hand drum, wood block, tin can. `ring` is how long it sounds in seconds. */
export const skin = (hz: number, ring = 0.2, slap = 0.4): Patch => ({
  roots: [60], seconds: ring + 0.05,
  draw(s) {
    s.tone({ from: hz * 1.35, to: hz, len: ring, wave: "soft", vol: 0.8, attack: 0.002 })
      .tone({ from: hz * 2.3, len: ring * 0.4, vol: 0.25, attack: 0.002 })
      .noise({ from: hz * 5, len: 0.03, vol: slap, attack: 0.001 });
  },
});

/** Shaker, sand, hat. */
export const grains = (hz: number, len: number, attack = 0.002): Patch => ({
  roots: [60], seconds: len + 0.01,
  draw(s) { s.noise({ from: hz, len, band: "high", attack, decay: 5 }); },
});

/** The players that every sea shares. */
export const SHARED = {
  kick: {
    roots: [60], seconds: 0.26,
    draw(s) {
      s.tone({ from: 170, to: 52, len: 0.24, vol: 0.5, attack: 0.001, decay: 4 })
        .tone({ from: 560, to: 230, len: 0.13, wave: "hollow", vol: 0.8, attack: 0.001, decay: 4 })
        .noise({ from: 1800, len: 0.012, vol: 0.25, attack: 0.001 });
    },
  },
  clap: {
    roots: [60], seconds: 0.2,
    draw(s) {
      for (const at of [0, 0.011, 0.023]) s.noise({ at, from: 1500, len: 0.02, q: 1.2, vol: 0.7, attack: 0.001, seed: 2 + at * 1000 });
      s.noise({ at: 0.03, from: 1600, len: 0.15, q: 0.9, vol: 0.6, attack: 0.001 });
    },
  },
  tick: grains(7000, 0.05),
  /** Big deep drum for bosses. */
  thunder: {
    roots: [60], seconds: 0.62,
    draw(s) {
      s.tone({ from: 150, to: 78, len: 0.6, vol: 0.6, attack: 0.002, decay: 4 })
        .tone({ from: 340, to: 215, len: 0.4, wave: "hollow", vol: 0.8, attack: 0.002 })
        .noise({ from: 900, to: 300, len: 0.16, band: "low", vol: 0.8, attack: 0.001 });
    },
  },
  snap: {
    roots: [60], seconds: 0.2,
    draw(s) {
      s.tone({ from: 330, to: 220, len: 0.1, wave: "soft", vol: 0.5, attack: 0.001 })
        .noise({ from: 2600, len: 0.18, q: 0.6, vol: 0.8, attack: 0.001 });
    },
  },
  /** Warm air under everything. */
  pad: {
    roots: [57, 64], seconds: 2.6,
    draw(s, hz) {
      s.tone({ from: hz * 0.996, len: 2.6, wave: "soft", vol: 0.4, attack: 0.3, decay: 0.6, release: 0.5 })
        .tone({ from: hz * 1.004, len: 2.6, wave: "reed", vol: 0.24, attack: 0.5, decay: 0.8, release: 0.5 });
    },
  },
  /** The melody in the deep: a glass voice that sways, like something calling from far away. */
  siren: {
    roots: [62, 69], seconds: 2.4,
    draw(s, hz) {
      s.tone({ from: hz, len: 2.3, vol: 0.7, attack: 0.09, decay: 2.2, release: 0.4, vibrato: 0.007, vibratoHz: 4.2 })
        .tone({ from: hz * 2.003, len: 1.5, vol: 0.36, attack: 0.05, decay: 3.4, release: 0.3 })
        .tone({ from: hz * 3.76, len: 0.5, vol: 0.12, attack: 0.004, decay: 5 });
    },
  },
  /** Low strings that push. Used for danger and bosses. */
  pulse: {
    roots: [45, 52], seconds: 0.36,
    draw(s, hz) {
      s.tone({ from: hz, len: 0.35, wave: "growl", vol: 0.6, attack: 0.008, decay: 3.4, release: 0.05 })
        .tone({ from: hz * 2.01, len: 0.3, wave: "reed", vol: 0.35, attack: 0.012, decay: 4, release: 0.05 });
    },
  },
  horns: {
    roots: [55, 62, 69], seconds: 1.1,
    draw(s, hz) {
      // The bright part starts strong and fades faster, as in real brass.
      s.tone({ from: hz * 0.998, len: 1.1, wave: "soft", vol: 0.5, attack: 0.02, decay: 1, release: 0.15 })
        .tone({ from: hz * 1.003, len: 0.9, wave: "brass", vol: 0.55, attack: 0.025, decay: 2.8, release: 0.15 });
    },
  },
} satisfies Record<string, Patch>;
export type SharedPlayer = keyof typeof SHARED;

/** Many small sounds at uneven times: coins, bubbles, claps. */
export function scatter(count: number, seconds: number, seed: number, one: (at: number, roll: () => number, i: number) => void): void {
  const roll = dice(seed);
  for (let i = 0; i < count; i++) one(((i + roll()) / count) * seconds, roll, i);
}
