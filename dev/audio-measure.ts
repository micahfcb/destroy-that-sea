/** Measuring tools for the sound tests and for dev/audio.html. Nobody can hear a test, so it counts. */
import type { PlainCity } from "../src/contract.ts";
import { type Desk, Conductor } from "../src/audio/music/conductor.ts";
import type { Feel } from "../src/audio/music/feel.ts";
import { drawJob, jobsFor, type SoundSet } from "../src/audio/sounds.ts";
import { RATE } from "../src/audio/synth/strip.ts";

export const MOODS: Record<string, Feel> = {
  menu: { dress: "menu", gloom: 0, danger: 0, stage: 0 },
  beach: { dress: "sun", gloom: 0, danger: 0, stage: 0 },
  "open sea": { dress: "sun", gloom: 0.35, danger: 0.3, stage: 0 },
  deep: { dress: "deep", gloom: 0.9, danger: 0, stage: 0 },
  "deep, danger": { dress: "deep", gloom: 0.9, danger: 1, stage: 0 },
  "boss intro": { dress: "intro", gloom: 1, danger: 0, stage: 0 },
  "boss stage 1": { dress: "boss", gloom: 1, danger: 0, stage: 0 },
  "boss stage 2": { dress: "boss", gloom: 1, danger: 0, stage: 1 },
  "boss stage 3": { dress: "boss", gloom: 1, danger: 0, stage: 2 },
  city: { dress: "city", gloom: 0, danger: 0, stage: 0 },
  "after a loss": { dress: "rest", gloom: 0, danger: 0, stage: 0 },
};

const drawn = new Map<string, Float32Array>();
const have = new Set<SoundSet>();
export function drawSet(set: SoundSet): Map<string, Float32Array> {
  if (!have.has(set)) for (const job of jobsFor(set)) drawn.set(job[0], drawJob(job).data);
  have.add(set);
  return drawn;
}

export type Written = { id: string; at: number; length: number; gain: number; rate: number };

/** Plays the real conductor on a mixer made of plain numbers, and keeps every note it wrote. */
export function perform(feel: Feel, seconds: number, tune: PlainCity = "beach", groove: PlainCity = tune, keep: (id: string) => boolean = () => true) {
  drawSet("shared");
  drawSet(tune);
  drawSet(groove);
  const out = new Float32Array(Math.ceil(seconds * RATE)), notes: Written[] = [];
  const conductor = new Conductor();
  Object.assign(conductor.wish, feel);
  Object.assign(conductor.feel, feel);
  conductor.play(tune, groove);
  let now = 0;
  const desk: Desk = {
    get now() { return now; },
    has: (id) => drawn.has(id),
    note(id, _sings, at, length, gain, rate) {
      if (!keep(id)) return;
      notes.push({ id, at, length, gain, rate });
      add(out, drawn.get(id)!, at, length, gain, rate);
    },
  };
  for (; now < seconds; now += 0.05) conductor.tick(desk);
  return { out, notes };
}

function add(out: Float32Array, sound: Float32Array, at: number, length: number, gain: number, rate: number): void {
  const start = Math.round(at * RATE), off = length * RATE;
  for (let i = 0; start + i < out.length; i++) {
    const p = i * rate, k = Math.floor(p);
    if (k + 1 >= sound.length || i > off + 0.25 * RATE) return;
    const v = sound[k] + (sound[k + 1] - sound[k]) * (p - k);
    out[start + i] += v * gain * (i > off ? Math.exp((off - i) / (0.045 * RATE)) : 1);
  }
}

/** Share of the energy in four bands: under 200 Hz, to 1 kHz, to 4 kHz, above. */
export function bands(data: Float32Array, rate = RATE): [number, number, number, number] {
  const n = 2048, sums: [number, number, number, number] = [0, 0, 0, 0];
  const re = new Float64Array(n), im = new Float64Array(n);
  for (let from = 0; from < data.length; from += n) {
    for (let i = 0; i < n; i++) {
      re[i] = (data[from + i] ?? 0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n));
      im[i] = 0;
    }
    fourier(re, im);
    for (let i = 1; i < n / 2; i++) {
      const hz = (i * rate) / n;
      sums[hz < 200 ? 0 : hz < 1000 ? 1 : hz < 4000 ? 2 : 3] += re[i] ** 2 + im[i] ** 2;
    }
  }
  const all = sums.reduce((a, b) => a + b) || 1;
  return sums.map((s) => s / all) as [number, number, number, number];
}

function fourier(re: Float64Array, im: Float64Array): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let size = 2; size <= n; size <<= 1)
    for (let from = 0; from < n; from += size)
      for (let k = 0; k < size / 2; k++) {
        const w = (-2 * Math.PI * k) / size, a = from + k, b = a + size / 2;
        const x = re[b] * Math.cos(w) - im[b] * Math.sin(w), y = re[b] * Math.sin(w) + im[b] * Math.cos(w);
        re[b] = re[a] - x; im[b] = im[a] - y;
        re[a] += x; im[a] += y;
      }
}

/** How far the strongest tone near `hz` lies from it, in cents. A half tone is 100. */
export function outOfTune(data: Float32Array, hz: number): number {
  const from = Math.floor(0.06 * RATE), n = Math.min(data.length - from, Math.floor(0.45 * RATE));
  let best = 0, at = 0;
  for (let cents = -60; cents <= 60; cents += 2) {
    const w = (2 * Math.PI * hz * 2 ** (cents / 1200)) / RATE;
    let re = 0, im = 0;
    for (let i = 0; i < n; i++) {
      const v = data[from + i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n));
      re += v * Math.cos(w * i);
      im += v * Math.sin(w * i);
    }
    if (re * re + im * im > best) { best = re * re + im * im; at = cents; }
  }
  return at;
}

/** The longest pause in seconds in which nothing louder than -60 dB sounds. */
export function longestSilence(data: Float32Array, rate = RATE): number {
  let run = 0, most = 0;
  for (let i = 0; i < data.length; i++) {
    run = Math.abs(data[i]) < 0.001 ? run + 1 : 0;
    most = Math.max(most, run);
  }
  return most / rate;
}

export const steepest = (data: Float32Array): number => {
  let most = 0;
  for (let i = 1; i < data.length; i++) most = Math.max(most, Math.abs(data[i] - data[i - 1]));
  return most;
};
