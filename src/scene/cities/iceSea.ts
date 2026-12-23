/**
 * The ice sea: a hall under a broken ceiling. Icebergs hang into it, pillars hold it up, and in the deep crystals glow.
 * As at the beach a row of places, 16 m each: views and rests take turns.
 */
import { between, pick, type Rand } from "../random.ts";
import type { Placing, Prop, Put, Spot } from "./look.ts";

const { abs, cos, sin } = Math;
const carved = { mask: "glow", glow: 0.9, wakes: false, fade: true, gloss: 0.8, contact: 0.9, through: 0.5, rim: 0x6ad8ff } as const;
const coral = { mask: "glow", glow: 2, wakes: true, fade: true, gloss: 0.5, contact: 0.7, through: 0.35, rim: 0x2f78b8 } as const;
const leaf = { mask: "cut", glow: 0.5, wakes: true, fade: true, gloss: 0.35, contact: 0.9, through: 0.9, doubleSide: true, rim: 0x59c8ff } as const;
const rock = { mask: "glow", glow: 1.4, wakes: true, fade: true, gloss: 0.5, contact: 1.4, rim: 0x2a5a9c } as const;
const LAND = "ice-land", THINGS = "ice-things", LIFE = "reef-life", ROCKS = "reef-rocks";

export const iceProps: Record<string, Prop> = {
  berg: { file: THINGS, part: "berg", look: carved, room: 90 },
  pillar: { file: THINGS, part: "icepillar", look: carved, room: 40 },
  wall: { file: LAND, part: "icewall", look: carved, room: 14 },
  crystals: { file: LAND, part: "crystals", look: { ...carved, glow: 2, wakes: true, through: 0.8, rim: 0x59e8ff }, room: 120, halo: { up: 1.2, radius: 2.2, strength: 0.42, color: 0x6ff0ff } },
  blade: { file: THINGS, part: "icepillar", look: { ...carved, frost: 0.7, glow: 0.75, rim: 0xc8f4ff }, room: 40 },
  boulder: { file: ROCKS, part: "boulder", look: rock, room: 40 },
  rubble: { file: ROCKS, part: "rubble", look: rock, room: 50, reach: 4 },
  staghorn: { file: LIFE, part: "staghorn", look: coral, room: 90 },
  brain: { file: LIFE, part: "brain", look: coral, room: 60 },
  bush: { file: LIFE, part: "bush", look: coral, room: 120 },
  fan: { file: LIFE, part: "fan", look: leaf, room: 60, halo: { up: 1.2, radius: 1.5, strength: 0.16, color: 0x8fb4ff } },
  urchin: { file: LIFE, part: "urchin", look: coral, room: 50, reach: 4 },
  starfish: { file: LIFE, part: "starfish", look: coral, room: 50, reach: 4 },
  pebbles: { file: LIFE, part: "pebbles", look: coral, room: 60, reach: 4 },
};

/** r rest, h hanging bergs, t towers, w canyon, b fallen blocks, c crystals, H the great hall, - the gap that lies at a third of the way. */
const SCORE = "rhbrthrbtHrwwwrhb---rthcrHrtcbrwwrchrtccrHbcrthcrwwwcrhtcHrc";

/** Cold colors for the soft life. In the deep each family has its own light. */
const COLD = [0xd8ecff, 0xb8d4ff, 0xe8d8ff, 0xc8f4ff], NIGHT = [0x66e8ff, 0xb48aff, 0x7affc8, 0xff9ae0];
const FROST = 0xb4d4f4;

type Hand = { put: Put; r: Rand; deep: boolean };
const turned = (r: Rand, more: Placing): Placing => ({ yaw: r() * 6.28, ...more });
/** Both models count from their middle. Metres across and high. A pillar stands on the ground, a berg hangs from the surface. */
const pillar = ({ put, r }: Hand, x: number, z: number, wide: number, high: number, more: Placing = {}) => put("pillar", x, z, turned(r, { size: wide / 2.4, tall: high / 10.8, up: high / 2 - 0.4, ...more }));
const hang = ({ put, r }: Hand, x: number, z: number, wide: number, high: number, more: Placing = {}) => put("berg", x, z, turned(r, { size: wide / 4.8, tall: high / 5.2, y: 0.5 - high / 2, ...more }));
/** A berg that sank and stands on the ground. */
const sunk = ({ put, r }: Hand, x: number, z: number, wide: number, high: number, more: Placing = {}) => put("berg", x, z, turned(r, { size: wide / 4.8, tall: high / 5.2, up: high * 0.36, ...more }));

/** Low life and small ice on the ground, in patches. */
function carpet(hand: Hand, x: number, z: number, wide: number, long: number, many: number) {
  const { put, r, deep } = hand, tones = deep ? NIGHT : COLD, lead = pick(r, ["staghorn", "bush", "fan"] as const), color = pick(r, tones);
  for (let i = 0; i < many; i++) {
    const a = i * 2.4 + r() * 0.5, d = Math.sqrt((i + 0.5) / many), px = x + cos(a) * d * wide, pz = z + sin(a) * d * long, rank = (i % 3) as 0 | 1 | 2;
    if (abs(px) < 8.9) { put(pick(r, ["starfish", "urchin", "pebbles"] as const), px, pz, turned(r, { size: between(r, 0.8, 1.2), color: pick(r, tones), rank })); continue; }
    if (i % 4 === 1) sunk(hand, px, pz, between(r, 1, 2.2), between(r, 0.8, 1.5), { rank });
    else if (i % 4 === 3) put("brain", px, pz, turned(r, { size: between(r, 0.5, 0.9), color: pick(r, tones), rank }));
    else put(lead, px, pz, turned(r, { size: between(r, 0.6, 1.1), color, rank, up: -0.05 }));
  }
}
/** Ice that grew together: a tower or blocks in the back, crystals at the foot. */
function bank(hand: Hand, side: number, z: number, long: number, dense: boolean) {
  const { put, r, deep } = hand, middle = z + long * between(r, 0.35, 0.65);
  if (!dense) return carpet(hand, side * between(r, 10.4, 13), middle, 1.6, 2, 5);
  const x = side * between(r, 13, 15);
  sunk(hand, x, middle, 5.4, 3.6);
  sunk(hand, x + side * 3, middle + 3.4, 6.4, 5.6, { rank: 1 });
  put("crystals", x - side * 2.8, middle - 1.6, turned(r, { size: between(r, 0.9, 1.4), color: pick(r, deep ? NIGHT : COLD) }));
  put("boulder", x - side * 1.6, middle - 3.6, turned(r, { size: 0.8, up: -0.3, color: FROST, rank: 1 }));
  carpet(hand, x - side * 2.4, middle - 1.5, 2.2, 3.6, 9);
}
function towers(hand: Hand, spot: Spot, x: number, z: number, s: number) {
  const { put, r, deep } = hand, side = Math.sign(x), top = -0.2 - spot.floorAt(x, z);
  pillar(hand, x, z, 4.4 * s, Math.min(top, 15) + 0.8);
  pillar(hand, x + side * 4 * s, z + 3, 3.4 * s, Math.min(top, 15) + 0.8, { rank: 1 });
  sunk(hand, x + side * 1.4 * s, z - 3 * s, 4.4 * s, 4.6 * s);
  put("crystals", x - side * 2.6 * s, z - 2.4 * s, turned(r, { size: 1.2 * s, color: pick(r, deep ? NIGHT : COLD) }));
  carpet(hand, x - side * 2 * s, z - 2.6 * s, 2.4 * s, 2.8 * s, 7);
}
function far(hand: Hand, spot: Spot) {
  const { r } = hand;
  for (const side of [-1, 1]) {
    if (r() < 0.8) hang(hand, side * between(r, 24, 34), spot.z + r() * spot.long, between(r, 13, 20), between(r, 8, 13));
    if (r() < 0.6) sunk(hand, side * between(r, 20, 30), spot.z + r() * spot.long, between(r, 8, 13), between(r, 6, 10));
  }
}

export function composeIce(spot: Spot, r: Rand, put: Put) {
  const { z, long, share } = spot, deep = spot.deep > 0.45, hand: Hand = { put, r, deep }, index = Math.floor(share * SCORE.length), what = SCORE[index] ?? "r", side = index % 2 ? 1 : -1, middle = z + long / 2;
  if (z < 14) return;
  far(hand, spot);
  if (what === "-") return hang(hand, side * 16, middle, 11, 9);
  if (what !== "w") { bank(hand, side, z, long, what !== "r"); bank(hand, -side, z, long, what === "c"); }
  carpet(hand, side * between(r, 2, 6), z + r() * long, 2.6, 3, 5);
  switch (what) {
    case "h": hang(hand, side * 15, middle, 11, 9.5); hang(hand, -side * 17, middle + 4, 8.5, 6); break;
    case "t": towers(hand, spot, side * 14.5, middle + 2, 1.1); break;
    case "b": for (let i = 0; i < 4; i++) sunk(hand, -side * between(r, 11, 17), z + i * 4 + r() * 3, between(r, 3, 6.5), between(r, 2.4, 5), { tilt: between(r, -0.3, 0.3) }); break;
    case "w": for (const s of [-1, 1]) {
      put("wall", s * 12, middle, { size: 1, tall: 1.03, yaw: s > 0 ? Math.PI : 0, up: -0.4 });
      if (SCORE[index - 1] !== "w") pillar(hand, s * 12.8, z - 1.4, 4.4, -spot.floorAt(s * 12.8, z) + 0.6);
      put("crystals", s * 9.8, z + between(r, 3, 13), turned(r, { size: 0.9, color: pick(r, deep ? NIGHT : COLD) }));
      carpet(hand, s * 10.6, middle, 1, 6, 5);
    } break;
    case "c": for (let i = 0; i < 5; i++) put("crystals", (i % 2 ? side : -side) * between(r, 10, 15), z + (i + r()) * 3.2, turned(r, { size: between(r, 0.9, 2), color: pick(r, deep ? NIGHT : COLD) })); break;
    case "H":
      // Pillars on both sides carry the ceiling, as in a hall.
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const x = s * 12.4, pz = z + 3 + i * 8; pillar(hand, x, pz, 4.4, 0.7 - spot.floorAt(x, pz)); put("crystals", s * 10.4, pz - 2, turned(r, { size: 1, color: pick(r, deep ? NIGHT : COLD) })); }
      hang(hand, side * 21, middle, 14, 10);
      break;
  }
}

/** The rock that splits the way, here a row of ice pillars grown together, white with frost like all ice that hurts. */
export function iceRidge(half: { x: number; y: number; z: number }, r: Rand, put: Put) {
  const count = half.z < 4 ? 1 : Math.max(2, Math.round(half.z / 3)), step = (half.z * 2) / count;
  for (let i = 0; i < count; i++) {
    const z = -half.z + (i + 0.5) * step, long = (step / 2) * 1.06;
    put("blade", 0, z, { size: (long * 1.12) / 1.2, thin: half.x / (long * 1.12), tall: (i || count === 1 ? 6 : 5.6) / 5.4, y: -5.9, yaw: i % 2 ? Math.PI : 0 });
    for (const side of [-1, 1]) put("crystals", side * (half.x + 0.3), z + between(r, -1.4, 1.4), turned(r, { size: between(r, 0.4, 0.6), y: -11.4, rank: side > 0 ? 1 : 0 }));
  }
}
