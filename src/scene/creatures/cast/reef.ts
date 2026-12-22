/** Rock that stands in the way: a long wall that splits the path, and a lone pillar to hide behind. */
import { Clay, tint } from "../build/clay.ts";
import { random } from "../../random.ts";
import { Model, rgb, smooth, type Rgb, type V3 } from "../build/model.ts";
import { brick, curve, disc, dot, lathe, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

const { sin, cos, abs, PI } = Math;
const CORAL: Rgb[] = [rgb(0xff5a6a), rgb(0xffa02a), rgb(0xff5fc0), rgb(0x3fe0d0), rgb(0xb06aff), rgb(0xffe05a)];

/** Bands of old sea floor in warm and cool colors, moss on top, dark at the foot. */
function paint(top: number) {
const clay = rgb(0xe08a5e), rose = rgb(0xffc48e), plum = rgb(0xa8508a), moss = rgb(0x2fd0a0), bright = rgb(0xffe8b8), foot = rgb(0x5a4a98);
  return (x: number, y: number, z: number, _nx: number, ny: number, _nz: number, c: number[]) => {
    const band = sin(y * 1.75 + sin(z * 0.4) * 0.8);
    tint(c, clay, 1);
    tint(c, rose, smooth(0.1, 0.75, band));
    tint(c, plum, smooth(-0.55, -0.95, band) * 0.6);
    tint(c, foot, smooth(-1, -5.6, y) * 0.75);
    tint(c, moss, smooth(0.25, 0.75, ny) * 0.9);
    tint(c, bright, smooth(top - 1.1, top, y) * 0.55 + smooth(0.75, 1, ny) * 0.25);
  };
}
/** One coral on the skin of a rock: branches, a brain, or a fan of tubes with light at the tips. */
function coral(m: Model, at: V3, out: V3, size: number, kind: number, color: Rgb): void {
  const tip: Rgb = [Math.min(color[0] * 1.5 + 0.1, 1), Math.min(color[1] * 1.5 + 0.1, 1), Math.min(color[2] * 1.5 + 0.1, 1)];
  if (kind === 0) {
    m.add(lathe(at, out, [[size * 0.6, -0.1], [size * 0.72, size * 0.2], [size * 0.52, size * 0.5], [0, size * 0.62]], (_i, a) => [...(Math.floor(a * 14) % 2 ? color : tip), 0.35], 14));
    return;
  }
  for (let i = 0; i < (kind === 1 ? 5 : 4); i++) {
    const a = (i / 5) * PI * 2 + size * 9, lean = kind === 1 ? 0.55 : 0.28, h = size * (1.3 - 0.13 * i);
    const end: V3 = [at[0] + out[0] * h * 0.75 + cos(a) * lean * size, at[1] + out[1] * h * 0.75 + h * 0.65, at[2] + out[2] * h * 0.75 + sin(a) * lean * size];
    const mid: V3 = [at[0] + out[0] * h * 0.5 + cos(a) * lean * size * 0.4, at[1] + out[1] * h * 0.5 + h * 0.12, at[2] + out[2] * h * 0.5 + sin(a) * lean * size * 0.4];
    m.add(tube(curve([at, mid, end]), (t) => size * (kind === 1 ? 0.13 * (1.1 - t * 0.4) : 0.17 * (0.8 + t * 0.45)), (t) => (t > 0.7 ? tip : color), 4, 6, 0.5));
  }
}
function grow(m: Model, rock: Clay, seed: number, size: number, spots: readonly V3[], goalOf: (p: V3) => V3): void {
  const r = random(seed);
  spots.forEach((from, i) => { const s = rock.touch(from, goalOf(from)); coral(m, s.at, s.out, size * (0.8 + r() * 0.6), i % 3, CORAL[(i * 5 + seed) % CORAL.length]); });
}

/** The nose looks to +z, toward the swimmer. A post with two arrows and a lantern stands there: choose a side. */
function ridge(fine: number): Model {
  const m = new Model(), r = random(11), rock = new Clay();
  for (let i = 0; i < 15; i++) {
    const z = 12.1 - i * 1.73, tall = i === 0 ? 3.6 : 4.9 + 0.65 * sin(i * 1.9) + (i % 4 === 2 ? 0.35 : 0), x = 0.16 * sin(i * 2.4);
    rock.limb([x, -6, z], [x * 1.3, tall - 0.6, z - 0.2 + 0.3 * r()], 1.02, i === 0 ? 0.62 : 0.7 + 0.12 * r(), { k: 0.9 });
    if (i % 3 === 1) rock.ball([x + (i % 2 ? 0.45 : -0.45), -3.6 + r() * 4, z], [0.6, 0.75, 0.95], { k: 0.6 });
  }
  // A ledge runs along both sides, so the wall has lines that lead forward.
  for (const [y, k] of [[-3.2, 0.34], [0.4, 0.24]] as const) rock.limb([0.72, y, 11.6], [0.72, y + 0.8, -12], k, k, { both: true, k: 0.4 });
  m.add(rock.skin({ cell: [0.46 * fine, 0.66 * fine, 0.72 * fine], paint: paint(5) }));
  const spots: V3[] = [];
  for (let i = 0; i < 16; i++) spots.push([(i % 2 ? 1 : -1) * 4, -3.4 + r() * 7.4, 11.6 - i * 1.5]);
  spots.push([0.6, -2.2, 18], [-0.5, 0.2, 18], [0.3, -4, 18], [-0.6, -3.2, 18]);
  grow(m, rock, 5, 0.85, spots, (p) => (p[2] > 15 ? [p[0], p[1], 0] : [0, p[1], p[2]]));
  const wood = rgb(0x9a5a30), light = rgb(0xffe0a0), sign = rgb(0xffc23a), dark = rgb(0x5a3018);
  const z = 13.05;
  m.add(tube((t) => [0, 1.2 + t * 3.9, z], () => 0.13, wood, 5, 8));
  for (const s of [-1, 1]) {
    m.add(brick([s * 0.62, 3.9, z + 0.08], [0.62, 0.24, 0.07], 0.05, sign, 0.25));
    m.add(brick([s * 1.2, 3.9, z + 0.08], [0.24, 0.24, 0.068], 0.05, sign, 0.25, [0, 0, PI / 4]));
    for (let i = 0; i < 2; i++) m.add(brick([s * (0.52 + i * 0.38), 3.97, z + 0.17], [0.13, 0.045, 0.02], 0.015, dark, 0, [0, 0, s * -0.75])).add(brick([s * (0.52 + i * 0.38), 3.83, z + 0.17], [0.13, 0.045, 0.02], 0.015, dark, 0, [0, 0, s * 0.75]));
  }
  m.add(lathe([0, 5.05, z], [0, 1, 0], [[0.2, 0], [0.24, 0.05], [0.24, 0.05], [0.2, 0.34], [0.2, 0.34], [0.26, 0.38], [0, 0.56]], (i) => (i > 1 && i < 4 ? [...light, 1] : wood), 12));
  return m;
}

function rock(fine: number): Model {
  const m = new Model(), stone = new Clay()
    .limb([0, -6, 0], [0.05, -4, 0], 1.75, 1.35)
    .box([-0.1, -2.6, 0.02], [1.5, 1.25, 1.4], 0.62, { k: 0.4, turn: [0.08, 0.35, 0.1] })
    .box([0.18, -0.2, 0], [1.18, 1.25, 1.2], 0.55, { k: 0.4, turn: [-0.06, -0.5, -0.13] })
    .box([-0.05, 2.35, 0.05], [1.5, 1.35, 1.35], 0.66, { k: 0.4, turn: [0.04, 0.1, 0.07] })
    .box([0.16, 4.5, -0.05], [0.95, 1.0, 1.0], 0.5, { k: 0.4, turn: [0.1, 0.7, -0.16] })
    .limb([-1.1, -1.5, 0.9], [-1.0, 0.6, 0.7], 0.34, 0.2, { k: 0.4 });
  m.add(stone.skin({ cell: 0.36 * fine, paint: paint(5.2) }));
  const spots: V3[] = [[2.5, -2.2, 3], [-3, -1.5, 2.4], [-2.4, 3.2, 3], [2.6, 3.5, 2], [0.8, -0.1, 4], [-1, 1, 4], [3, 1, -1], [-3, 4.6, 0.6], [0.6, 4.9, 3], [-0.6, -3.6, 4]];
  grow(m, stone, 2, 0.6, spots, (p) => [0, p[1], 0]);
  // A sleepy face in the stone: it is on the swimmer's side.
  for (const s of [-1, 1]) {
    const e = stone.touch([s * 0.42, 2.95, 4], [s * 0.42, 2.95, 0]);
    m.add(tube((t) => [e.at[0] + (t - 0.5) * 0.46, e.at[1] - 0.12 * sin(t * PI), e.at[2] + 0.03 + 0.05 * sin(t * PI)], (t) => 0.055 * sin(PI * (0.08 + t * 0.84)), rgb(0x2c2140), 7, 5));
  }
  const y = 2.2, mouth = stone.touch([0, y, 4], [0, y, 0]);
  m.add(disc(mouth.at, mouth.out, 0.15, 0.05, rgb(0x2c2140), 0, 12));
  for (const s of [-1, 1]) { const c = stone.touch([s * 0.72, 2.6, 4], [s * 0.6, 2.6, 0]); m.add(dot(c.at, c.out, 0.15, rgb(0xff9a80), 0.2, 10)); }
  return m;
}

const still = { nose: 1, long: 2, waves: 0, sink: 13 };
const look = { gloss: 0.22, rim: 0x7ad8ff };
export const reef: Record<string, Species> = {
  ridge: { build: still, half: [0.7, 5.6, 13], model: ridge, look, room: 3, lamp: [0, 5.25, 13.05] },
  rock: { build: still, half: [1.3, 5.6, 1.3], model: rock, look, room: 10 },
};
