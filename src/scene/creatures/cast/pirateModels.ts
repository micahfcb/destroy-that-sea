/** Shapes of the pirate things that are built in code: a fiery cannonball, and keys and locks that carry a symbol. */
import { Model, rgb, type Part, type Rgb, type V3 } from "../build/model.ts";
import { brick, curve, dot, lathe, loft, ring, tube } from "../build/shapes.ts";

const { sin, cos, PI, max } = Math;
const TURN = PI * 2;
const GOLD = rgb(0xdc9424), PALE = rgb(0xf0c46a), BRONZE = rgb(0xa8602a), IRON = rgb(0x35304a), DARK = rgb(0x1c1428), FOAM = rgb(0xffe8cc), CREAM = rgb(0xfff0c8), EMBER = rgb(0xff6a18);

/**
 * Circle teal, triangle orange, square red, star purple: the same on the keys, the locks and in the menus. Here they are deeper
 * than on a flat picture, because strong light would bleach them toward yellow and pink.
 */
const SYMBOLS: readonly Rgb[] = [[0.01, 0.34, 0.46], [0.66, 0.17, 0.005], [0.52, 0.02, 0.02], [0.34, 0.13, 0.78]];
export const SYMBOL_LIGHT = [0x2fd8f0, 0xffa020, 0xff4a40, 0xb070ff] as const;

type Outline = readonly (readonly [number, number])[];
const round = (r: number, n: number): Outline => Array.from({ length: n }, (_, i) => [cos((i / n) * TURN) * r, sin((i / n) * TURN) * r] as const);
/** The outline of a symbol that looks as large as a circle with radius r. `grow` moves its border outward. */
function outline(symbol: number, r: number, grow = 0): Outline {
  if (symbol === 0) return round(r + grow, 22);
  const n = symbol === 1 ? 3 : symbol === 2 ? 4 : 10, size = symbol === 1 ? 1.34 : 1.22, low = symbol === 1 ? -0.14 * r : 0;
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * TURN + (symbol === 2 ? PI / 4 : PI / 2), out = symbol === 1 ? grow * 1.9 : symbol === 2 ? grow * 1.4 : i % 2 ? grow * 1.15 : grow * 1.7;
    const far = r * size * (symbol === 3 && i % 2 ? 0.52 : 1) + out;
    return [cos(a) * far, sin(a) * far + low] as const;
  });
}
/** A plate with straight sides and a small bevel, seen from the front and from the back. */
function plate(edge: Outline, x: number, y: number, thick: number, color: Rgb, glow = 0): Part {
  const part: Part = { pos: [], nor: [], col: [], glow: [], idx: [] }, n = edge.length, bevel = 0.93;
  const corner = (p: V3, nor: V3) => { part.pos.push(p[0] + x, p[1] + y, p[2]); part.nor.push(...nor); part.col.push(...color); part.glow.push(glow); return part.pos.length / 3 - 1; };
  for (const s of [1, -1]) {
    const middle = corner([0, 0, s * thick], [0, 0, s]);
    for (let i = 0; i < n; i++) {
      const a = edge[i], b = edge[(i + 1) % n];
      const face = [corner([a[0] * bevel, a[1] * bevel, s * thick], [0, 0, s]), corner([b[0] * bevel, b[1] * bevel, s * thick], [0, 0, s])];
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]), out: V3 = [((b[1] - a[1]) / long) * 0.8, (-(b[0] - a[0]) / long) * 0.8, 0.6 * s];
      const side = [corner([a[0] * bevel, a[1] * bevel, s * thick], out), corner([b[0] * bevel, b[1] * bevel, s * thick], out), corner([b[0], b[1], 0], out), corner([a[0], a[1], 0], out)];
      const quad = [side[0], side[3], side[2], side[0], side[2], side[1]];
      if (s > 0) part.idx.push(middle, face[0], face[1], ...quad);
      else part.idx.push(middle, face[1], face[0], ...quad.reverse());
    }
  }
  return part;
}

/** A key, 1.5 m high. Its head is the symbol itself, so it can be read from far away. */
export const key = (symbol: number) => (fine: number): Model => {
  const m = new Model(), sides = fine > 1.5 ? 6 : 10, y = 0.27;
  m.add(plate(outline(symbol, 0.34, 0.15), 0, y, 0.09, CREAM, 0.05)).add(plate(outline(symbol, 0.34, 0.06), 0, y, 0.13, DARK)).add(plate(outline(symbol, 0.34), 0, y, 0.18, SYMBOLS[symbol], 0.12));
  m.add(lathe([0, -0.13, 0], [0, -1, 0], [[0.16, 0], [0.16, 0.07], [0.085, 0.1], [0.085, 0.5], [0.13, 0.54], [0.13, 0.6], [0, 0.64]], (i) => [...(i < 2 || i > 3 ? PALE : GOLD), 0.1], sides));
  for (const [at, wide] of [[-0.44, 0.17], [-0.62, 0.23]] as const) m.add(brick([0.06 + wide / 2, at, 0], [wide / 2, 0.055, 0.06], 0.02, GOLD, 0.2));
  return m;
};

/** A padlock, 2.6 m high, with the symbol on its front. The bow on top is a shape of its own, because it springs open. */
export const lock = (symbol: number) => (fine: number): Model => {
  const m = new Model(), y = -0.42;
  m.add(brick([0, y, 0], [1.02, 0.86, 0.36], 0.24, GOLD, 0.05));
  for (const s of [-1, 1]) {
    m.add(brick([s * 0.84, y, 0], [0.09, 0.89, 0.4], 0.05, BRONZE));
    if (fine < 1.5) for (const v of [-0.62, 0.62]) m.add(dot([s * 0.84, y + v, 0.4], [0, 0, 1], 0.07, PALE, 0.2, 8));
  }
  m.add(plate(outline(symbol, 0.5, 0.09), 0, y, 0.4, DARK)).add(plate(outline(symbol, 0.5), 0, y, 0.48, SYMBOLS[symbol], 0.12));
  // The keyhole.
  m.add(plate(round(0.12, 12), 0, y + 0.04, 0.5, DARK)).add(plate([[-0.05, 0], [-0.09, -0.24], [0.09, -0.24], [0.05, 0]], 0, y + 0.02, 0.5, DARK));
  return m;
};
/** The bow of the lock. Its left leg stands at x = 0, y = 0: around that leg it turns. */
export function shackle(fine: number): Model {
  const line = curve([[0, -0.25, 0], [0, 0.2, 0], [0.16, 0.62, 0], [0.6, 0.82, 0], [1.04, 0.62, 0], [1.2, 0.2, 0], [1.2, -0.12, 0]]);
  return new Model().add(tube(line, () => 0.145, PALE, fine > 1.5 ? 9 : 18, fine > 1.5 ? 6 : 9, 0.15));
}

/** How high the tail of a ball has risen this many metres behind it. */
export const rise = (far: number) => 0.035 * far * far;
/**
 * A cannonball with a radius of 0.6 m. It flies toward +z and draws a tail of foam behind it. Its cracks shine: `glow` of its
 * pose heats them up.
 */
export function ball(fine: number): Model {
  const m = new Model(), coarse = fine > 1.5, R = 0.6;
  m.add(loft({
    u: coarse ? 8 : 14, v: coarse ? 10 : 18, round: true, flip: false,
    // Cracks run where two slow waves over the ball meet, so they never look like a pattern.
    color: (_u, _v, [x, y, z]) => (Math.abs(sin(x * 7 + sin(y * 6 + 1) * 1.6) + sin(z * 8 - y * 5 + 2)) < 0.3 ? [...EMBER, 1] : [...IRON, 0.05]),
    at: (u, v) => { const t = max(0.001, u) * PI, a = v * TURN; return [sin(t) * cos(a) * R, sin(t) * sin(a) * R, cos(t) * R]; },
  }));
  // The tail widens and rises, as bubbles do, so it shows above the ball that comes straight at the eye.
  for (let i = 0; i < (coarse ? 7 : 14); i++) {
    const t = i / (coarse ? 7 : 14), far = 0.75 + t * 6.4, a = i * 2.4, off = 0.12 + 0.4 * t, r = 0.24 + 0.2 * sin(t * PI) - 0.14 * t;
    m.add(lathe([cos(a) * off, sin(a) * off + rise(far), -far], [0, 0, 1], [[0, -r], [r * 0.75, -r * 0.66], [r, 0], [r * 0.75, r * 0.66], [0, r]], () => [...FOAM, 0.3 * (1 - t)], coarse ? 5 : 7));
  }
  return m;
}
