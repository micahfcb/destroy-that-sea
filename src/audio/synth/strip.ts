/**
 * A strip of silence that recipes draw sound onto. Plain arithmetic without Web Audio, so the same
 * code runs in a worker, on the main thread and in the Node tests, and always gives the same result.
 * Pitch and loudness move in blocks of one millisecond, which keeps the inner loops short.
 */
export const RATE = 32000;
const BLOCK = 32;
const TABLE = 4096;
const MASK = TABLE - 1;

/** The strength of each overtone. At most 12, so that a 1300 Hz note stays free of false tones. */
const OVERTONES = {
  sine: [1],
  soft: [1, 0.32, 0.12, 0.05],
  hollow: [1, 0, 0.36, 0, 0.18, 0, 0.09],
  reed: [1, 0.55, 0.62, 0.3, 0.26, 0.14, 0.1, 0.06],
  brass: [1, 0.85, 0.72, 0.55, 0.42, 0.32, 0.24, 0.18, 0.13, 0.09, 0.06, 0.04],
  growl: [0.6, 1, 0.8, 0.95, 0.5, 0.62, 0.4, 0.42, 0.28, 0.25, 0.16, 0.12],
} as const;
export type Wave = keyof typeof OVERTONES;

const tables = new Map<Wave, Float32Array>();
function tableOf(wave: Wave): Float32Array {
  let table = tables.get(wave);
  if (table) return table;
  table = new Float32Array(TABLE);
  let peak = 0;
  // Overtones that all start together make one tall spike per wave. Shifted against each other
  // (Schroeder phases) they sound the same and leave room to play the whole louder.
  const n = OVERTONES[wave].length, shift = (k: number) => (-Math.PI * k * (k + 1)) / n;
  for (let i = 0; i < TABLE; i++) {
    let v = 0;
    OVERTONES[wave].forEach((a, k) => (v += a * Math.sin((2 * Math.PI * (k + 1) * i) / TABLE + shift(k))));
    table[i] = v;
    peak = Math.max(peak, Math.abs(v));
  }
  for (let i = 0; i < TABLE; i++) table[i] /= peak;
  tables.set(wave, table);
  return table;
}

/** Repeatable chance: a recipe sounds the same on every device and in every test. */
export function dice(seed: number): () => number {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const HISS = 1 << 16;
let hissTable: Float32Array | null = null;
function hiss(): Float32Array {
  if (hissTable) return hissTable;
  const roll = dice(77);
  hissTable = new Float32Array(HISS);
  for (let i = 0; i < HISS; i++) hissTable[i] = roll() * 2 - 1;
  return hissTable;
}

type Shape = {
  /** Seconds from the start of the strip, and length in seconds. */
  at?: number;
  len: number;
  /** Pitch in Hz, or the filter frequency for noise. It glides to `to`. */
  from: number;
  to?: number;
  vol?: number;
  attack?: number;
  /** How far the sound falls over its length. 0 holds it, 5 is a normal pluck, 9 is a tick. */
  decay?: number;
  release?: number;
};
export type Tone = Shape & {
  wave?: Wave;
  /** Depth as a share of the pitch, 0.01 is gentle. */
  vibrato?: number;
  vibratoHz?: number;
  /** Beating loudness, 0 to 1, for wobbles and rattles. */
  shake?: number;
  shakeHz?: number;
};
export type Noise = Shape & {
  band?: "low" | "band" | "high";
  q?: number;
  shake?: number;
  shakeHz?: number;
  seed?: number;
};

export class Strip {
  readonly data: Float32Array;
  constructor(seconds: number) {
    this.data = new Float32Array(Math.ceil(seconds * RATE));
  }

  tone(o: Tone): this {
    const { wave = "sine", vibrato = 0, vibratoHz = 5.5 } = o;
    const table = tableOf(wave), out = this.data;
    let phase = 0;
    this.blocks(o, (i, end, gain, slope, hz, t) => {
      const wobble = vibrato ? 1 + vibrato * Math.sin(2 * Math.PI * vibratoHz * t) : 1;
      const step = (hz * wobble * TABLE) / RATE;
      for (; i < end; i++) {
        out[i] += table[phase & MASK] * gain;
        phase += step;
        gain += slope;
      }
    });
    return this;
  }

  /** Filtered noise: water, wind, breath, drums. */
  noise(o: Noise): this {
    const { band = "band", q = 0.8, seed = 1 } = o;
    const source = hiss(), out = this.data;
    let read = (seed * 7919) & (HISS - 1), a = 0, b = 0;
    this.blocks(o, (i, end, gain, slope, hz) => {
      const g = Math.tan((Math.PI * Math.min(hz, RATE * 0.45)) / RATE), k = 1 / q;
      const a1 = 1 / (1 + g * (g + k)), a2 = g * a1, a3 = g * a2;
      for (; i < end; i++) {
        const x = source[read++ & (HISS - 1)], v3 = x - b;
        const v1 = a1 * a + a2 * v3, v2 = b + a2 * a + a3 * v3;
        a = 2 * v1 - a;
        b = 2 * v2 - b;
        out[i] += (band === "low" ? v2 : band === "band" ? v1 * k : x - k * v1 - v2) * gain;
        gain += slope;
      }
    });
    return this;
  }

  /** A plucked string: a short burst runs round a loop and loses its brightness. */
  string(o: { at?: number; len: number; hz: number; vol?: number; bright?: number; ring?: number; seed?: number }): this {
    const { at = 0, len, hz, vol = 1, bright = 0.6, ring = 0.996, seed = 3 } = o;
    // The averaging below delays by half a sample, the all-pass by the rest, so the string is in tune.
    const loop = RATE / hz - 0.5, whole = Math.floor(loop - 0.1), part = loop - whole;
    const c = (1 - part) / (1 + part), line = new Float32Array(whole), roll = dice(seed);
    let soft = 0;
    for (let i = 0; i < whole; i++) line[i] = soft += ((roll() * 2 - 1) - soft) * bright;
    let mean = 0;
    for (const v of line) mean += v / whole;
    for (let i = 0; i < whole; i++) line[i] -= mean;
    const start = Math.floor(at * RATE), n = Math.min(this.data.length - start, Math.floor(len * RATE));
    const fade = RATE * 0.03, rise = RATE * 0.0015;
    let p = 0, last = 0, x1 = 0, y1 = 0;
    for (let i = 0; i < n; i++) {
      const v = line[p], mid = (v + last) * 0.5 * ring;
      last = v;
      const y = c * mid + x1 - c * y1;
      x1 = mid;
      y1 = y;
      line[p] = y;
      if (++p === whole) p = 0;
      this.data[start + i] += v * vol * Math.min(1, i / rise, (n - i) / fade);
    }
    return this;
  }

  /** Repeats that get quieter. Baked in, because a live reverb costs too much on a slow tablet. */
  echo(seconds: number, amount: number): this {
    const d = Math.floor(seconds * RATE), out = this.data, fade = RATE * 0.05;
    for (let i = d; i < out.length; i++) out[i] += out[i - d] * amount;
    for (let i = Math.max(0, out.length - fade); i < out.length; i++) out[i] *= (out.length - i) / fade;
    return this;
  }

  private blocks(
    o: Tone | Noise,
    fill: (from: number, to: number, gain: number, slope: number, hz: number, t: number) => void,
  ): void {
    const { at = 0, len, from, to = from, vol = 1, attack = 0.004, decay = 5, release = 0.012, shake = 0, shakeHz = 12 } = o;
    const start = Math.floor(at * RATE), stop = Math.min(this.data.length, start + Math.floor(len * RATE));
    const loud = (t: number) =>
      vol *
      Math.max(0, Math.min(1, t / attack, (len - t) / release)) *
      Math.exp((-decay * Math.max(0, t - attack)) / len) *
      (shake ? 1 - shake * (0.5 - 0.5 * Math.cos(2 * Math.PI * shakeHz * t)) : 1);
    let gain = 0;
    for (let i = start; i < stop; i += BLOCK) {
      const t = (i - start) / RATE, end = Math.min(stop, i + BLOCK);
      const next = end === stop ? 0 : loud((end - start) / RATE);
      fill(i, end, gain, (next - gain) / (end - i), from * (to / from) ** (t / len), t);
      gain = next;
    }
  }
}
