import { RATE } from "./strip.ts";

/**
 * How loud a sound is on a small tablet speaker, in dB: everything under 250 Hz is taken away first,
 * then the loudest tenth of a second counts. Used to level every sound and to test the mix.
 */
export function loudness(data: Float32Array, rate = RATE): number {
  const w = Math.tan((Math.PI * 250) / rate), k = Math.SQRT2, a1 = 1 / (1 + w * (w + k)), a2 = w * a1, a3 = w * a2;
  const hop = Math.round(rate / 40);
  let a = 0, b = 0, sum = 0, best = 0, p0 = 0, p1 = 0, p2 = 0, count = 0;
  for (let i = 0; i < data.length; i++) {
    const x = data[i], v3 = x - b, v1 = a1 * a + a2 * v3, v2 = b + a2 * a + a3 * v3;
    a = 2 * v1 - a;
    b = 2 * v2 - b;
    const high = x - k * v1 - v2;
    sum += high * high;
    if (++count === hop || i === data.length - 1) {
      best = Math.max(best, sum + p0 + p1 + p2);
      p2 = p1; p1 = p0; p0 = sum;
      sum = count = 0;
    }
  }
  return 10 * Math.log10(best / (hop * 4) + 1e-12);
}

export function peak(data: Float32Array): number {
  let p = 0;
  for (let i = 0; i < data.length; i++) p = Math.max(p, Math.abs(data[i]));
  return p;
}

/** Straight up to 0.7, then a bend that never reaches 0.95. Round, so it adds warmth and no crackle. */
export function softCeiling(x: number): number {
  const a = Math.abs(x);
  return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.25 * Math.tanh((a - 0.7) / 0.25));
}

/** Peaks may be pushed this far into the bend. More would sound rough. */
const PUSH = 1.4;

/** Brings a sound to its loudness, without clipping. */
export function level(data: Float32Array, target: number): void {
  const gain = Math.min(10 ** ((target - loudness(data)) / 20), PUSH / (peak(data) || 1));
  for (let i = 0; i < data.length; i++) data[i] = softCeiling(data[i] * gain);
}
