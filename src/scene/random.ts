/** Seeded random numbers, so that a sea looks the same each time it is built. */
export type Rand = () => number;
export function random(seed: number): Rand {
  let s = (seed ^ 0x9e3779b9) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const between = (r: Rand, a: number, b: number) => a + (b - a) * r();
export const pick = <T>(r: Rand, list: readonly T[]): T => list[Math.floor(r() * list.length)];
