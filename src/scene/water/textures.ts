/** Paints the two repeating pictures of the sea once, on the processor. No files to load. */
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat } from "three";
import { random } from "../random.ts";

const SIZE = 256;
const TAU = Math.PI * 2;
const byte = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
const ease = (t: number) => t * t * (3 - 2 * t);

function texture(data: Uint8Array, sharp: number) {
  const t = new DataTexture(data, SIZE, SIZE, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = sharp;
  t.needsUpdate = true;
  return t;
}

/** Smooth noise that repeats after `cells` cells. */
function noise(cells: number, seed: number) {
  const r = random(seed), v = Array.from({ length: cells * cells }, () => r());
  const at = (x: number, y: number) => v[((y % cells) + cells) % cells * cells + ((x % cells) + cells) % cells];
  return (u: number, w: number) => {
    const x = u * cells, y = w * cells, x0 = Math.floor(x), y0 = Math.floor(y), a = ease(x - x0), b = ease(y - y0);
    return (at(x0, y0) * (1 - a) + at(x0 + 1, y0) * a) * (1 - b) + (at(x0, y0 + 1) * (1 - a) + at(x0 + 1, y0 + 1) * a) * b;
  };
}

/** Distance to the wall between the two nearest of some scattered points: a net of soft lines. */
function net(cells: number, seed: number) {
  const r = random(seed), points = Array.from({ length: cells * cells }, () => [r(), r()]);
  return (u: number, v: number) => {
    const x = u * cells, y = v * cells, x0 = Math.floor(x), y0 = Math.floor(y);
    let first = 9, second = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const p = points[(((y0 + j) % cells) + cells) % cells * cells + (((x0 + i) % cells) + cells) % cells];
      const d = Math.hypot(x0 + i + p[0] - x, y0 + j + p[1] - y);
      if (d < first) { second = first; first = d; } else if (d < second) second = d;
    }
    return second - first;
  };
}

/** Sunlight bent by waves: bright folds that cross and fray, not a net of cells. Repeats after one full turn of u and v. */
function folds(u: number, v: number) {
  const px = u * TAU - 250, py = v * TAU - 250, time = 2.3;
  let x = px, y = py, sum = 1;
  for (let n = 1; n <= 5; n++) {
    const t = time * (1 - 3.5 / n), nx = px + Math.cos(t - x) + Math.sin(t + y), ny = py + Math.sin(t - y) + Math.cos(t + x);
    x = nx; y = ny;
    const a = (px * 0.005) / Math.sin(x + t), b = (py * 0.005) / Math.cos(y + t);
    sum += 1 / Math.sqrt(a * a + b * b);
  }
  return Math.min(1, Math.pow(Math.abs(1.17 - Math.pow(sum / 5, 1.4)), 8));
}

/** r: light pattern, g: smooth noise, b: sand ripples, a: scattered glowing dots. */
/** `sharp` is how many samples a flat view of the ground may take. */
export function paintTile(sharp: number) {
  const data = new Uint8Array(SIZE * SIZE * 4);
  const bendA = noise(5, 11);
  const n1 = noise(4, 21), n2 = noise(9, 22), n3 = noise(20, 23), n4 = noise(64, 24);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const u = x / SIZE, v = y / SIZE, i = (y * SIZE + x) * 4;
    const a = bendA(u, v) - 0.5;
    data[i] = byte(folds(u, v));
    const smooth = n1(u, v) * 0.5 + n2(u, v) * 0.3 + n3(u, v) * 0.2;
    data[i + 1] = byte(smooth);
    const wave = Math.sin(TAU * (v * 7 + a * 0.9 + 0.35 * Math.sin(TAU * u) + 0.1 * Math.sin(TAU * (u * 3 + v))));
    data[i + 2] = byte(0.5 + 0.36 * Math.sign(wave) * Math.pow(Math.abs(wave), 0.8) + (n4(u, v) - 0.5) * 0.26);
  }
  const r = random(77);
  for (let k = 0; k < 150; k++) {
    // Dots gather along curved threads, like living dust on the ground.
    const thread = k % 5, t = r();
    const cx = (thread / 5 + 0.12 * Math.sin(TAU * (t + thread * 0.3)) + (r() - 0.5) * 0.12 + 1) * SIZE, cy = t * SIZE;
    const radius = 1 + r() * r() * 2.6, power = 0.35 + r() * 0.65;
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) {
      const px = (Math.round(cx) + x + SIZE * 2) % SIZE, py = (Math.round(cy) + y + SIZE * 2) % SIZE, i = (py * SIZE + px) * 4 + 3;
      data[i] = Math.max(data[i], byte(power * Math.exp(-(x * x + y * y) / (radius * radius))));
    }
  }
  return texture(data, sharp);
}

/** The skin of the water. rg: slope, b: height, a: torn foam. */
export function paintRipples(sharp: number) {
  const r = random(31), height = new Float32Array(SIZE * SIZE);
  const waves = Array.from({ length: 26 }, (_, i) => {
    // Whole numbers of waves, so the picture repeats. Mostly across the view, like wind waves.
    const long = 1 + i * 0.42, angle = (r() - 0.5) * 2.3;
    const kx = Math.round(Math.sin(angle) * long), ky = Math.round(Math.cos(angle) * long) || 1;
    return { kx, ky, phase: r() * TAU, size: 1 / Math.pow(Math.hypot(kx, ky), 1.15) };
  });
  const total = waves.reduce((s, w) => s + w.size, 0);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    let h = 0;
    // Folding each wave gives sharp crests and round valleys.
    for (const w of waves) h += w.size * (1 - Math.abs(Math.sin(Math.PI * (w.kx * x + w.ky * y) / SIZE + w.phase)) * 2);
    height[y * SIZE + x] = h / total;
  }
  const data = new Uint8Array(SIZE * SIZE * 4), at = (x: number, y: number) => height[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)];
  const holes = net(9, 41), patch = noise(6, 42);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const i = (y * SIZE + x) * 4, u = x / SIZE, v = y / SIZE;
    data[i] = byte(0.5 + (at(x + 1, y) - at(x - 1, y)) * 7);
    data[i + 1] = byte(0.5 + (at(x, y + 1) - at(x, y - 1)) * 7);
    data[i + 2] = byte(0.5 + at(x, y) * 0.9);
    data[i + 3] = byte(Math.exp(-holes(u + patch(u, v) * 0.1 + 1, v + 1) * 6) * 0.8 + (patch(u, v) - 0.4) * 0.5);
  }
  return texture(data, sharp);
}
