/** Small helpers. The random numbers are seeded, so the same seed gives the same swim. */
export type Rng = { s: number };

export function random(rng: Rng): number {
  rng.s = (rng.s + 0x6d2b79f5) | 0;
  let t = Math.imul(rng.s ^ (rng.s >>> 15), 1 | rng.s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
/** The same things in a new order. */
export function shuffle<T>(rng: Rng, things: readonly T[]): T[] {
  const list = [...things];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random(rng) * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
export const between = (rng: Rng, from: number, to: number): number => from + (to - from) * random(rng);
export const clamp = (v: number, low: number, high: number): number => (v < low ? low : v > high ? high : v);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (from: number, to: number, v: number): number => {
  const t = clamp((v - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Moves toward a goal by at most `most`. */
export const toward = (v: number, goal: number, most: number): number =>
  Math.abs(goal - v) <= most ? goal : v + Math.sign(goal - v) * most;
/** The share of the way to a goal that a soft follower covers in dt. */
export const ease = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);
