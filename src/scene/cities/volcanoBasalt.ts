/**
 * How the black stone of the volcano sea stands. Straight columns make it: stairs, organ pipes and canyon walls, against
 * the round corals of the first sea. Between them smoking chimneys and beds of round lava stones, and a little cold life.
 */
import { between, pick, type Rand } from "../random.ts";
import type { Prop, Put, Spot } from "./look.ts";

/**
 * The pulse of the sea: a slow swell of light that runs through all veins along the way, once in six seconds. It stays
 * calmer and redder than what hurts. The waves fit into the wrapped travel of 240 m.
 */
export const PULSE = /* glsl */ `float pulseAt(vec3 p) {
  float beat = 0.5 + 0.5 * sin(uTime * 1.05 + (p.z - uTravel) * 0.15708 + p.x * 0.06);
  return 0.35 + 0.65 * beat * beat;
}`;
const vertex = { pars: PULSE, bend: "vGlowBoost = pulseAt((modelMatrix * instanceMatrix)[3].xyz) * mix(0.6, 1.0, uGloom);" };
const stone = { mask: "glow", glow: 1.3, fade: true, gloss: 0.42, contact: 1.2, rim: 0x5a3a8a, vertex } as const;
const life = { mask: "glow", glow: 1.7, wakes: true, fade: true, gloss: 0.5, contact: 0.7, through: 0.35, rim: 0x2f78b8 } as const;
const leaf = { mask: "cut", glow: 0.5, wakes: true, fade: true, gloss: 0.35, contact: 0.9, through: 0.9, doubleSide: true, rim: 0x59c8ff } as const;
const ROCKS = "volcano-rocks", LIFE = "reef-life", DEEP = "reef-deep";

export const volcanoProps: Record<string, Prop> = {
  columns: { file: ROCKS, part: "columns", look: stone, room: 70 },
  palisade: { file: ROCKS, part: "palisade", look: stone, room: 40 },
  chimney: { file: ROCKS, part: "chimney", look: stone, room: 30, halo: { up: 11.9, radius: 1.5, strength: 0.34, color: 0xff4a1e } },
  boulder: { file: ROCKS, part: "bomb", look: { ...stone, glow: 0.9, color: 0xff8a70 }, room: 110 },
  tubes: { file: LIFE, part: "tubes", look: life, room: 70, halo: { up: 1.3, radius: 1.8, strength: 0.3, color: 0x6ad8ff } },
  bush: { file: LIFE, part: "bush", look: life, room: 110 },
  fan: { file: LIFE, part: "fan", look: leaf, room: 40 },
  lantern: { file: DEEP, part: "lantern", late: true, look: life, room: 30, halo: { up: 1.9, radius: 2.4, strength: 0.4, color: 0x7affd8 } },
};

/** Where a chimney smokes: middle and mouth. `volcanoFire.ts` draws the smoke. The newest take the place of the oldest. */
export const mouths = Array.from({ length: 24 }, () => ({ x: 0, y: 0, z: -1e6, size: 1, steam: false }));
let newest = 0;
/** White steam instead of smoke, where lava meets something cold. */
export const steamAt = (x: number, y: number, z: number, size: number) => Object.assign(mouths[newest++ % mouths.length], { x, y, z, size, steam: true });
/** Light of open lava between other things, for a mix. `volcanoFire.ts` lights it. The newest take the place of the oldest. */
export const embers = Array.from({ length: 16 }, () => ({ x: 0, y: 0, z: -1e6, size: 1 }));
let last = 0;
export const emberAt = (x: number, y: number, z: number, size: number) => Object.assign(embers[last++ % embers.length], { x, y, z, size });

/** From the start to the boss: r rest, s stairs, o organ, c canyon, v chimneys, b bed of round stones, n cold garden. `-` is the gap. */
const SCORE = "rsbsvrossbvrcccsrobv---rvosrcccvnrsovbrccrnvosrbvccsrnovsr";
/** The warm stone of the light, and what little lives here: pale tubes with cold tips. */
const WARM = [0xffffff, 0xffe6dc, 0xe8dcff], COLD = [0x7fe8ff, 0x9affdc, 0xb9a8ff], TUFT = [0xff8a78, 0xffb08a, 0xd890c8];

type Hand = { put: Put; r: Rand; spot: Spot; deep: boolean };

/** Round stones that rolled together. On the way itself they stay flat. */
function bed({ put, r }: Hand, x: number, z: number, wide: number, many: number, most = 0.8) {
  for (let i = 0; i < many; i++) {
    const a = i * 2.39996 + r() * 0.5, d = Math.sqrt((i + 0.4) / many) * wide, px = x + Math.cos(a) * d, low = Math.abs(px) < 9.6;
    const size = (low ? between(r, 0.18, 0.36) : between(r, 0.3, most)) * (1.2 - 0.5 * (d / wide));
    put("boulder", px, z + Math.sin(a) * d * 1.3, { size, tall: size * 0.8, yaw: r() * 6.28, tilt: r() * 0.5, up: size * 0.3, rank: (i % 3) as 0, color: pick(r, WARM) });
  }
}
/** Living things sit where the stone is warm: one kind in each place. */
function tufts({ put, r, deep }: Hand, x: number, z: number, wide: number, many: number) {
  const kind = pick(r, deep ? (["tubes", "lantern", "bush"] as const) : (["tubes", "bush", "fan"] as const)), color = pick(r, deep || kind === "tubes" ? COLD : TUFT);
  for (let i = 0; i < many; i++) {
    const a = i * 2.4 + r(), d = Math.sqrt(i / many) * wide;
    put(i % 3 === 2 ? "bush" : kind, x + Math.cos(a) * d, z + Math.sin(a) * d, { size: between(r, 0.6, 1.1) * (1.2 - 0.4 * (d / wide)), yaw: kind === "fan" ? between(r, -0.5, 0.5) : r() * 6.28, color, rank: (i % 3) as 0 });
  }
}
/** A flight of steps up to the light, a lower one in front of it, and rubble at its foot. */
function stairs(hand: Hand, x: number, z: number, s: number, tall: number) {
  const { put, r } = hand, side = Math.sign(x);
  put("columns", x, z, { size: s, tall, yaw: side > 0 ? 2.6 + r() : -0.4 - r(), up: -0.3 });
  put("columns", x - side * 3 * s, z - 4.6 * s, { size: s * 0.55, tall: tall * 0.36, yaw: r() * 6.28, up: -0.2 });
  bed(hand, x - side * 3.6 * s, z - 1.4, 2.6, 7);
}
/** Organ pipes: three clusters that climb almost up to the light. From each one sees the next. */
function organ(hand: Hand, x: number, z: number) {
  const { put, r, spot, deep } = hand, side = Math.sign(x), high = Math.min(-0.9 - spot.floorAt(x, z), deep ? 13 : 11);
  put("columns", x + side * 1.5, z, { size: 1.05, tall: high / 6.1, yaw: r() * 6.28, up: -0.4 });
  put("columns", x - side * 2.4, z - 4.2, { size: 0.72, tall: high / 10.4, yaw: r() * 6.28, up: -0.3 });
  put("columns", x + side * 3.4, z + 5.4, { size: 0.9, tall: high / 7.6, yaw: r() * 6.28, up: -0.4 });
  bed(hand, x - side * 3.2, z - 6, 2.4, 6);
}
/** A chimney, and its smoke. */
function chimney({ put, r, spot }: Hand, x: number, z: number, size: number, tall: number) {
  if (put("chimney", x, z, { size, tall, yaw: r() * 6.28, up: -0.3 })) Object.assign(mouths[newest++ % mouths.length], { x, z, y: spot.floorAt(x, z) - 0.3 + 11.9 * tall, size, steam: false });
}
function smokers(hand: Hand, x: number, z: number) {
  const { r } = hand, side = Math.sign(x);
  chimney(hand, x, z, 1.35, between(r, 0.66, 0.78));
  chimney(hand, x + side * 3.4, z + 3.4, 1.1, between(r, 0.42, 0.56));
  chimney(hand, x - side * 0.6, z - 4, 0.9, between(r, 0.26, 0.36));
  bed(hand, x - side * 0.8, z - 1.4, 3, 9, 0.6);
}
/** Behind all of it: ranks of columns that only the haze tells apart. */
function far({ put, r, spot, deep }: Hand) {
  for (const side of [-1, 1]) {
    const x = side * between(r, 21, 29), z = spot.z + r() * spot.long, high = Math.min(-1 - spot.floorAt(x, z), 24);
    put("columns", x, z, { size: between(r, 1.3, 1.9), tall: (high * between(r, 0.45, 0.95)) / 6.1, yaw: r() * 6.28, up: -0.8 });
    if (deep && r() < 0.6) put("chimney", side * between(r, 17, 22), spot.z + r() * spot.long, { size: 1.7, tall: between(r, 0.9, 1.3), yaw: r() * 6.28, up: -0.5, rank: 1 });
  }
}

/** The rock that splits the way: a wall of columns, or a chimney that stands alone. */
export function volcanoRidge(half: { x: number; y: number; z: number }, r: Rand, put: Put) {
  const ground = -11.6;
  if (half.z < 4) { put("chimney", 0, 0, { size: (half.x * 2) / 2.45, tall: 0.98, y: ground, yaw: r() * 6.28 }); return; }
  const count = Math.max(2, Math.round(half.z / 3)), step = (half.z * 2) / count, long = (step * 1.05) / 6.2;
  for (let i = 0; i < count; i++) {
    const z = -half.z + (i + 0.5) * step;
    // The nose stands a little lower, so the eye finds the edge where the way splits.
    put("palisade", 0, z, { size: long, thin: (half.x * 2) / (1.55 * long), tall: i ? between(r, 0.96, 0.99) : 0.88, y: ground, yaw: i % 2 ? Math.PI : 0 });
    for (const side of [-1, 1]) put("boulder", side * (half.x + 0.35), z + between(r, -1.5, 1.5), { size: between(r, 0.35, 0.6), y: -11.3, yaw: r() * 6.28, rank: side > 0 ? 1 : 0 });
  }
}

export function composeVolcano(spot: Spot, r: Rand, put: Put) {
  const { z, long, share } = spot, hand: Hand = { put, r, spot, deep: spot.deep > 0.45 }, index = Math.floor(share * SCORE.length), what = SCORE[index] ?? "r";
  if (z < 14) return;
  // The large thing of a view changes sides from place to place, so the eye is led across the way and back.
  const side = index % 2 ? 1 : -1, middle = z + long / 2;
  far(hand);
  if (what === "-") return;
  bed(hand, side * between(r, 3, 6.5), z + r() * long, 2.4, 5);
  if (what !== "c") tufts(hand, -side * between(r, 10, 11.6), z + r() * long, 1.3, 5);
  switch (what) {
    case "r":
      stairs(hand, side * between(r, 14, 16), middle + 2, 0.7, 0.55);
      bed(hand, -side * 12, middle, 2.4, 8);
      break;
    case "s":
      stairs(hand, side * 14.6, middle, between(r, 1, 1.2), between(r, 0.9, 1.2));
      stairs(hand, -side * 14.4, middle + 5, 0.62, 0.5);
      break;
    case "o":
      organ(hand, side * 14.4, middle + 2);
      smokers(hand, -side * 13, middle);
      break;
    case "v":
      smokers(hand, side * 12.4, middle);
      stairs(hand, -side * 15, middle + 4, 0.85, 0.75);
      break;
    case "b":
      bed(hand, side * 12.6, middle, 3.6, 15, 1.35);
      bed(hand, -side * 12, middle + 3, 2.8, 10, 1);
      organ(hand, -side * 17, middle + 6);
      break;
    case "n":
      tufts(hand, side * 10.8, middle - 3, 1.9, 9);
      tufts(hand, -side * 11.4, middle + 3, 1.7, 8);
      stairs(hand, side * 14.6, middle + 3, 0.95, 0.85);
      chimney(hand, -side * 14.4, middle, 1.2, 0.6);
      break;
    case "c":
      for (const s of [-1, 1]) {
        // The wall steps back and forth, and one tall pier in each place carries the outline.
        for (let i = 0; i < 2; i++) put("palisade", s * (10.6 + ((i + index) % 2) * 1.5), z + 4 + i * 8, { size: 1.32, thin: 1.5, tall: between(r, 0.8, 0.94), yaw: i ? Math.PI : 0, up: -0.4 });
        put("columns", s * 15, middle, { size: 1.05, tall: 1.75, yaw: r() * 6.28, up: -0.4 });
        bed(hand, s * 10.4, z + between(r, 3, 13), 1.6, 5, 0.6);
      }
      if (SCORE[index - 1] !== "c") for (const s of [-1, 1]) chimney(hand, s * 11.6, z - 2.4, 1.25, 0.86);
      break;
  }
}
