/**
 * How the ships of the graveyard lie. As at the beach a row of places, 16 m each: views and rests take turns, and the
 * large hull of a view changes sides, so the eye is led across the way and back.
 */
import { between, pick, type Rand } from "../random.ts";
import { beachProps, beachRidge } from "./beachReef.ts";
import type { Prop, Put, Spot } from "./look.ts";

const SHIP = "pirate-world";
const wood = { vertexColors: true, mask: "glow", glow: 1.5, gloss: 0.5, fade: true, contact: 1.6, rim: 0x3a3474 } as const;
const gold = { ...wood, glow: 0.8, gloss: 1, contact: 0.3, rim: 0xffb84a } as const;
/** The cloth hangs from its yard, 8.4 m up. The lower it is, the farther the current takes it. */
export const FLUTTER = {
  bend: "{ float hang = max(8.6 - position.y, 0.0), beat = uTime * 1.15 + instanceMatrix[3].x + position.x * 0.8 - position.y * 0.7; transformed.z += hang * 0.11 * (sin(beat) + 0.5); transformed.x += hang * 0.03 * sin(beat * 0.7); }",
};
const cloth = { ...wood, contact: 0, doubleSide: true, through: 0.55, vertex: FLUTTER };
const LANTERN = 0xffa43c;

const { boulder, stack, rubble, reef, spire, pillar, staghorn, tubes, fan, bush, grass, kelp, pebbles, starfish } = beachProps;
export const pirateProps: Record<string, Prop> = {
  galleon: { file: SHIP, part: "galleon", look: wood, room: 10, halo: { up: 5.4, radius: 4.2, strength: 0.2, color: LANTERN } },
  bow: { file: SHIP, part: "bow", look: wood, room: 10 },
  ribs: { file: SHIP, part: "ribs", look: wood, room: 10 },
  mast: { file: SHIP, part: "mast", look: wood, room: 24, halo: { up: 9.8, radius: 1.8, strength: 0.4, color: LANTERN } },
  sail: { file: SHIP, part: "sail", look: cloth, room: 24 },
  cannon: { file: SHIP, part: "cannon", look: wood, room: 24 },
  anchor: { file: SHIP, part: "anchor", look: wood, room: 14 },
  hoard: { file: SHIP, part: "hoard", look: gold, room: 24, halo: { up: 0.8, radius: 1.6, strength: 0.16, color: 0xffb830 } },
  lantern: { file: SHIP, part: "lantern", look: wood, room: 40, halo: { up: 3.55, radius: 1.9, strength: 0.6, color: LANTERN } },
  crates: { file: SHIP, part: "crates", look: wood, room: 24 },
  bulwark: { file: SHIP, part: "bulwark", look: wood, room: 24 },
  boulder, stack, rubble, reef, spire, pillar, staghorn, tubes, fan, bush, grass, kelp, pebbles, starfish,
};

/**
 * From the beach to the boss. r rest, G stern of a galleon, B bow, R ribs, M wood of masts, c between two hulls, f field of
 * cargo, h hoard, k kelp. The gap lies at a third of the way, there `-` leaves the ground empty.
 */
const SCORE = "rfGrhBrMMfrRrGkrBfr-----rMGhrcrRfMMrGrhBrcfrMRrhGMrBrcrMGhr";

/** Corals of a warm evening, and what still has a color in the dark. */
const WARM = [0xffd8a8, 0xffb890, 0xf0c0d0, 0xffe8c0], NIGHT = [0x7ad8d0, 0xc08aff, 0xff9a7a, 0x6ab8e8];

type Hand = { put: Put; r: Rand; deep: boolean; tones: readonly number[] };
const turn = (r: Rand) => r() * 6.28;

/** Low life on the ground. Little of it: here the wood is the main thing. */
function growth({ put, r, tones }: Hand, x: number, z: number, wide: number, many: number) {
  const color = pick(r, tones);
  for (let i = 0; i < many; i++) {
    const a = i * 2.39996 + r(), d = Math.sqrt((i + 0.5) / many) * wide, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d * 1.3, rank = (i % 3) as 0 | 1 | 2, size = between(r, 0.5, 1);
    if (Math.abs(px) < 9.7) put(pick(r, ["pebbles", "starfish", "pebbles", "grass"] as const), px, pz, { size: between(r, 0.7, 1.1), yaw: turn(r), rank });
    else if (i % 4 === 0) put(pick(r, ["staghorn", "tubes", "fan"] as const), px, pz, { size: size * 1.2, yaw: between(r, -0.6, 0.6), color, up: -0.05, rank });
    else put(i % 2 ? "grass" : "bush", px, pz, { size: size * 1.3, yaw: turn(r), color: i % 2 ? 0xffffff : color, up: -0.05, rank });
  }
}
/** A lantern beside the way. In the dark they stand closer and mark it like the lamps of a street. */
const light = ({ put, r }: Hand, side: number, z: number) => put("lantern", side * between(r, 10.2, 11.2), z, { size: between(r, 0.92, 1.12), yaw: side > 0 ? Math.PI + between(r, -0.4, 0.4) : between(r, -0.4, 0.4), up: -0.1 });

/** What rolled out of a hull: gold in front, cargo behind it. */
function spill(hand: Hand, x: number, z: number, rich: boolean) {
  const { put, r } = hand, side = Math.sign(x);
  if (rich) put("hoard", x, z, { size: between(r, 1, 1.35), yaw: turn(r), up: -0.05 });
  put(pick(r, ["crates", "cannon"] as const), x + side * between(r, 2, 3.4), z + between(r, 1.5, 3), { size: between(r, 1, 1.2), yaw: turn(r), rank: 1 });
  growth(hand, x - side * 0.6, z - 1.4, 2, 5);
}
/** A mast with its torn sail. Both are one thing in two parts, because only the cloth moves. */
function mast({ put, r }: Hand, x: number, z: number, size: number, yaw = between(r, -0.5, 0.5), rank: 0 | 1 | 2 = 0) {
  const how = { size, tall: size * between(r, 0.8, 0.94), yaw, tilt: between(r, -0.05, 0.05), up: -0.4, rank };
  put("mast", x, z, how);
  put("sail", x, z, how);
}

const galleon = ({ put, r }: Hand, x: number, z: number, size: number, yaw: number) => put("galleon", x, z, { size, tall: size * between(r, 0.92, 0.98), yaw, tilt: between(r, -0.05, 0.03), up: -0.5 });

/** Behind all of it: dark hulls and masts that only the haze tells apart. */
function far(hand: Hand, spot: Spot, index: number) {
  const { put, r, deep } = hand;
  for (const side of [-1, 1]) {
    const x = side * between(r, 24, 33), z = spot.z + r() * spot.long;
    if ((index + (side > 0 ? 1 : 0)) % 3 === 0) put(pick(r, ["galleon", "bow", "ribs"] as const), x + side * 3, z, { size: between(r, 1.1, 1.4), yaw: turn(r), tilt: between(r, -0.1, 0.1), up: -1 });
    else if (r() < 0.6) mast(hand, x, z, between(r, 0.95, 1.15), turn(r), 1);
    if (r() < 0.55) put(deep ? "spire" : "boulder", side * between(r, 21, 28), spot.z + r() * spot.long, deep ? { size: between(r, 0.8, 1.2), tall: between(r, 0.6, 0.9), yaw: turn(r), up: -0.8 } : { size: between(r, 1.6, 2.4), tall: between(r, 1.3, 2), yaw: turn(r), up: -0.6 });
  }
}

export function composePirate(spot: Spot, r: Rand, put: Put) {
  const { z, long, share } = spot, deep = spot.deep > 0.45, hand: Hand = { put, r, deep, tones: deep ? NIGHT : WARM };
  const index = Math.floor(share * SCORE.length), what = SCORE[index] ?? "r", side = index % 2 ? 1 : -1, middle = z + long / 2;
  if (z < 14) return;
  far(hand, spot, index);
  if (what === "-") return;
  if (deep || index % 3 === 0) light(hand, side, middle - 5);
  if (deep && index % 2) light(hand, -side, middle + 3);
  growth(hand, side * between(r, 2, 6), z + r() * long, 2.6, 4);
  growth(hand, -side * between(r, 10.6, 13), middle + between(r, -5, 5), 2.4, 7);
  switch (what) {
    case "r":
      put("boulder", side * between(r, 13, 15), middle, { size: between(r, 1.1, 1.5), tall: 1.3, yaw: turn(r), up: -0.4 });
      put(pick(r, ["anchor", "cannon", "crates"] as const), side * between(r, 10.6, 11.6), middle - 2.5, { size: 1.15, yaw: between(r, -0.7, 0.7) });
      growth(hand, side * 11.6, middle - 1, 2.6, 8);
      break;
    case "G":
      // The stern looks back at the swimmer, so its windows are the first thing one sees of it.
      galleon(hand, side * 15.4, middle + 1, 1.06, -side * between(r, 0.35, 0.6));
      spill(hand, side * 10.8, middle - 5.5, true);
      mast(hand, -side * 16, middle + 4, 1);
      break;
    case "B":
      put("bow", side * 14.6, middle, { size: 1.12, yaw: -side * between(r, 0.25, 0.5), tilt: -0.05, up: -0.5 });
      put("anchor", side * 10.6, middle - 6.5, { size: 1.1, yaw: side * 0.5 });
      growth(hand, side * 12, middle - 5, 2.6, 8);
      spill(hand, -side * 12, middle + 3, false);
      break;
    case "R":
      put("ribs", side * 14.6, middle, { size: 1.12, tall: 1.2, yaw: between(r, -0.18, 0.18), up: -0.3 });
      put("hoard", side * 13.6, middle - 2, { size: 1.2, yaw: turn(r) });
      growth(hand, side * 11, middle - 6, 2, 7);
      mast(hand, -side * 15.4, middle + 2, 1.05);
      break;
    case "M":
      for (let i = 0; i < 5; i++) mast(hand, (i % 2 ? 1 : -1) * side * (13.4 + (i * 2.3) % 6), z + (i + r()) * (long / 5), between(r, 0.86, 1.1), between(r, -0.7, 0.7), i > 2 ? 1 : 0);
      put("rubble", side * 11, middle, { size: 1, yaw: turn(r), up: -0.1 });
      spill(hand, -side * 11.4, middle, r() < 0.4);
      break;
    case "c":
      // Two hulls so close that their lanterns meet over the way.
      galleon(hand, side * 14.4, middle + 2, 1.12, -side * 0.12);
      put("bow", -side * 13.8, middle + 1, { size: 1.18, yaw: side * 0.16, up: -0.5 });
      spill(hand, -side * 10.6, middle - 6, true);
      growth(hand, side * 10.8, middle - 5, 2, 8);
      break;
    case "f":
      for (let i = 0; i < 4; i++) put((["crates", "cannon", "crates", "cannon"] as const)[i], (i % 2 ? 1 : -1) * between(r, 10.4, 13.6), z + (i + r()) * (long / 4), { size: between(r, 1, 1.35), yaw: turn(r) });
      put("anchor", side * 12.4, middle + 2, { size: 1.5, yaw: between(r, -0.6, 0.6) });
      put("reef", -side * 15, middle, { size: 0.9, yaw: turn(r), up: -0.4 });
      break;
    case "h":
      put("reef", side * 15, middle + 2, { size: 1.05, yaw: turn(r), up: -0.3 });
      for (const [x, at, size] of [[10.8, -4, 1.3], [12.4, -1.4, 1.7], [10.4, 1.8, 1]]) put("hoard", side * x, middle + at, { size, yaw: turn(r), up: -0.05 });
      light(hand, side, middle - 1);
      growth(hand, side * 11.6, middle - 3, 2.8, 7);
      break;
    case "k":
      for (let i = 0; i < 9; i++) put("kelp", (i % 2 ? 1 : -1) * (9.8 + Math.pow(r(), 1.4) * 8), z + ((i + r()) / 9) * long, { size: between(r, 0.9, 1.3), tall: between(r, 0.9, 1.35), yaw: turn(r), color: 0xffd890, rank: (i > 5 ? 1 : 0) as 0 });
      put("ribs", side * 17, middle, { size: 1, yaw: 0.2, up: -0.4 });
      break;
  }
}

/** What splits the way is the side of a ship, piece after piece. A lone rock stays a rock. */
export function pirateRidge(half: { x: number; y: number; z: number }, r: Rand, put: Put, has: (prop: string) => boolean) {
  if (half.z < 4 || !has("bulwark")) return beachRidge(half, r, put, has);
  const count = Math.max(1, Math.round((half.z * 2) / 6.5)), step = (half.z * 2) / count, size = step / 6.5;
  for (let i = 0; i < count; i++) put("bulwark", 0, -half.z + (i + 0.5) * step, { size, thin: (half.x * 2) / (1.36 * size), tall: 1, y: -11.6, yaw: i % 2 ? Math.PI : 0 });
  for (const end of [-1, 1]) for (const side of [-1, 1]) put("bush", side * (half.x + 0.3), end * (half.z - 0.6), { size: 0.9, y: -11.35, yaw: turn(r), color: pick(r, WARM) });
}
