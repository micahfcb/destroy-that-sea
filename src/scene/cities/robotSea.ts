/**
 * How the machines of the robot sea stand together, as SCORE of the beach does it: a row of places, 16 m each.
 * The sculpted file is made by art/robot. One material moves all of it: gears and blades turn, small robots hover, trains
 * run through their tubes, and light runs away from the swimmer in the beat of the machine.
 */
import type { ToyOptions } from "../kit.ts";
import { between, pick, type Rand } from "../random.ts";
import { beachProps } from "./beachReef.ts";
import type { Prop, Put, Spot } from "./look.ts";

const FILE = "robot-works";
/** Seconds between two waves of light. The light bars of the rules keep the same beat. */
export const BEAT = 2.4;

/** The alpha of a corner says how it moves, see art/robot/kit.py. Forward is -z here. */
const alive = /* glsl */ `{
  float how = color.a, place = instanceMatrix[3].z;
  if (how < 0.82) {
    float a = uTime * (how > 0.2 ? 1.7 : 0.26), c = cos(a), s = sin(a);
    vec2 hub = vec2(0.0, how * 10.0), o = transformed.xy - hub;
    transformed.xy = hub + vec2(o.x * c - o.y * s, o.x * s + o.y * c);
    objectNormal.xy = vec2(objectNormal.x * c - objectNormal.y * s, objectNormal.x * s + objectNormal.y * c);
  } else if (how < 0.90) {
    float t = uTime * 1.3 + place;
    transformed += vec3(0.16 * sin(t * 0.7), 0.16 * sin(t), 0.12 * sin(t * 0.53));
  } else if (how < 0.97) transformed.z += mod(uTime * 7.0, 16.0) - 8.0;
  float wave = fract(uTime / ${BEAT.toFixed(1)} + (place + (instanceMatrix * vec4(transformed, 0.0)).z) / 34.0);
  vGlowBoost = mix(0.55, 0.72, uGloom) + 0.95 * exp(-4.5 * wave);
}`;
const metal: Prop["look"] = { mask: "glow", glow: 1.9, vertexColors: true, fade: true, gloss: 0.95, contact: 1.3, rim: 0x3a56c8, vertex: { bend: alive } };
/** For what does not stand on the ground. */
const { contact: _none, ...hung } = metal;
const clear: ToyOptions = { ...hung, glow: 0, gloss: 1.5, transparent: true, opacity: 0.16, rim: 0x2c5c9c };

export const robotProps: Record<string, Prop> = {
  tower: { file: FILE, part: "tower", look: metal, room: 14 },
  tank: { file: FILE, part: "tank", look: metal, room: 14 },
  turbine: { file: FILE, part: "turbine", look: metal, room: 10 },
  works: { file: FILE, part: "works", look: metal, room: 10 },
  gear: { file: FILE, part: "gear", look: metal, room: 6 },
  dome: { file: FILE, part: "dome", look: metal, room: 6 },
  pipes: { file: FILE, part: "pipes", look: metal, room: 24 },
  tube: { file: FILE, part: "tube", look: hung, room: 9 },
  pod: { file: FILE, part: "pod", look: hung, room: 9 },
  glass: { file: FILE, part: "glass", look: clear, room: 9 },
  cable: { file: FILE, part: "cable", look: metal, room: 110, halo: { up: 1.7, radius: 1.7, strength: 0.3, color: 0xffffff } },
  lamps: { file: FILE, part: "lamps", look: metal, room: 60, halo: { up: 2.1, radius: 1.9, strength: 0.34, color: 0xffffff } },
  bot: { file: FILE, part: "bot", look: hung, room: 16, halo: { up: 0, radius: 1.3, strength: 0.16, color: 0x7ff0ff } },
  scrap: { file: FILE, part: "scrap", look: metal, room: 50, reach: 4 },
  plate: { file: FILE, part: "plate", look: hung, room: 30, reach: 5 },
  deck: { file: FILE, part: "deck", look: hung, room: 26, reach: 6 },
  strip: { file: FILE, part: "strip", look: hung, room: 80, reach: 6 },
  ridge: { file: FILE, part: "ridge", look: metal, room: 40 },
  pillar: { file: FILE, part: "pillar", look: metal, room: 12 },
  // What grows on iron: the plants of the first sea, which is always loaded.
  grass: beachProps.grass, bush: beachProps.bush, fan: beachProps.fan,
};

/** From the beach to the boss. r rest, l garden of lamps, t turbines, p towers, c factory, g gear, d dome, k tanks, - the gap. */
const SCORE = "rlkrtlprccrgldrkpccrtl---rgldrpccrtklrdrgpccrltrdlkprcclgdrp";
/** Shares of the way along which the glass railway runs, and its side. */
const RAILS: readonly (readonly [from: number, to: number, side: number])[] = [[0.05, 0.17, 1], [0.25, 0.41, -1], [0.5, 0.63, 1], [0.72, 0.9, -1]];
const RAIL_X = 13.4, RAIL_Y = -4.7;

const NEON = [0x4fe8ff, 0xff62d2, 0x9a86ff, 0xd8f8ff], DAY = [0xb4f4ff, 0x86e4ea, 0xffb0dc, 0xb4bcff], ALGAE = [0x9fe0c0, 0x7fc8c8, 0xb8e08a];

type Hand = { put: Put; r: Rand; deep: boolean; rail: number };
const turnOf = (r: Rand) => r() * 6.28;

/** Low life at the foot of a machine: cables that grow like coral, lost parts, and weed that takes the iron back. */
function growth({ put, r, deep }: Hand, x: number, z: number, wide: number, many: number) {
  const color = pick(r, deep ? NEON : DAY);
  for (let i = 0; i < many; i++) {
    const a = i * 2.4 + r() * 0.5, d = Math.sqrt((i + 0.5) / many) * wide, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d * 1.2, rank = (i % 3) as 0 | 1 | 2;
    if (Math.abs(px) < 8.9) continue;
    if (i % 4 === 0) put("cable", px, pz, { size: between(r, 0.7, 1.15), yaw: turnOf(r), color, up: -0.05 });
    else if (i % 4 === 1) put("bush", px, pz, { size: between(r, 0.7, 1.2), yaw: turnOf(r), color: pick(r, deep ? NEON : ALGAE), rank, up: -0.05 });
    else if (i % 4 === 2) put("grass", px, pz, { size: between(r, 0.9, 1.5), yaw: turnOf(r), color: pick(r, ALGAE), rank });
    else put("scrap", px, pz, { size: between(r, 0.7, 1.1), yaw: turnOf(r), rank, up: -0.06 });
  }
}

/** Lamps in a round bed, and the robot that waters them with light. */
function garden(hand: Hand, x: number, z: number, s: number, keeper: boolean) {
  const { put, r, deep } = hand, lead = pick(r, deep ? NEON : DAY), side = Math.sign(x);
  for (let i = 0; i < 4; i++) {
    const a = i * 2.4, d = 1.05 * Math.sqrt(i) * s;
    put("lamps", x + Math.cos(a) * d * 1.3, z + Math.sin(a) * d, { size: s * between(r, 0.8, 1.2) * (1.15 - i * 0.08), yaw: turnOf(r), color: i === 2 ? pick(r, deep ? NEON : DAY) : lead, rank: (i > 2 ? 1 : 0) as 0 });
  }
  if (keeper) put("bot", side * Math.max(10.4, Math.abs(x) - 1.4 * s), z + 1.6, { size: 1.25, up: 3.1 * s, yaw: side * between(r, 0.3, 0.9) });
  growth(hand, x, z, 2.2 * s, 7);
}

/** A bed of pipes along the way with growth between them. */
function bed(hand: Hand, side: number, x: number, z: number, long: number) {
  const { put, r } = hand;
  put("pipes", side * x, z + 4, { size: 1, yaw: side > 0 ? 0 : Math.PI, up: -0.12 });
  if (long > 12) put("pipes", side * x, z + 12, { size: 1, yaw: side > 0 ? 0 : Math.PI, up: -0.12, rank: 1 });
  growth(hand, side * (x - 1.8), z + between(r, 3, 12), 2, 6);
}

/** Shapes that only the haze tells apart: chimneys and wheels of a works without an end. */
function far({ put, r, deep }: Hand, spot: Spot) {
  for (const side of [-1, 1]) {
    const x = side * between(r, 23, 33), z = spot.z + r() * spot.long, high = -1.2 - spot.floorAt(x, z);
    if (r() < 0.8) put(pick(r, ["tower", "tower", "turbine", "tank"]), x, z, { size: between(r, 1.1, 1.7), tall: Math.min(between(r, 0.8, 1.6), deep ? 9 : high / 12), yaw: side > 0 ? -0.5 : 0.5, up: -0.8 });
    if (!deep && r() < 0.5) put("bush", side * between(r, 18, 24), spot.z + r() * spot.long, { size: between(r, 1.6, 2.6), yaw: turnOf(r), color: pick(r, ALGAE), rank: 1 });
  }
}

/** Lights in the sand of the way. They run ahead in the beat, like the lamps of a landing field, and stay under every path. */
function road({ put, r, deep }: Hand, spot: Spot, index: number) {
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) {
    const z = spot.z + 4 + i * 8;
    put("strip", side * 7.2, z, { color: deep ? (side < 0 ? NEON[0] : NEON[1]) : 0xeafcff, up: 0.06 });
  }
  // Slabs of the old road come out of the silt for a while and go under again. The ground may not look through them.
  const paved = index % 5 < 3 ? (index % 5 === 1 ? 3 : 2) : 0;
  for (let i = 0; i < paved; i++) {
    const z = spot.z + 2.7 + (i + (index % 5 === 0 ? 1 : 0)) * 5.3, x = between(r, -0.5, 0.5);
    let high = -99, low = 0;
    for (const dx of [-4, -2, 0, 2, 4]) for (const dz of [-2.2, 0, 2.2]) { const y = spot.floorAt(x + dx, z + dz); high = Math.max(high, y); low = Math.min(low, y); }
    // Not where the ground breaks off.
    if (high - low > 1.5) continue;
    put("deck", x, z, { y: Math.min(high + 0.02, -10.7), yaw: between(r, -0.05, 0.05), color: pick(r, deep ? [0x9aa6c0, 0x8c98b4, 0xa4acc4] : [0xffffff, 0xdfe8ea, 0xcfdcd8]) });
  }
  if (!paved && index % 2 === 0) put("plate", between(r, -3.5, 3.5), spot.z + between(r, 3, 12), { size: between(r, 0.9, 1.2), yaw: turnOf(r), up: 0.02 });
  if (index % 3 === 1) put("scrap", between(r, -6, 6), spot.z + r() * 16, { size: 0.7, yaw: turnOf(r), up: -0.1, rank: 1 });
}

export function composeRobot(spot: Spot, r: Rand, put: Put) {
  const { z, long, share } = spot, deep = spot.deep > 0.45, index = Math.floor(share * SCORE.length), what = SCORE[index] ?? "r";
  if (z < 14) return;
  const rail = RAILS.find(([from, to]) => share >= from && share < to)?.[2] ?? 0, hand: Hand = { put, r, deep, rail };
  if (rail) {
    const x = rail * RAIL_X, at = z + long / 2;
    put("tube", x, at, { y: RAIL_Y });
    put("pod", x, at, { y: RAIL_Y });
    put("glass", x, at, { y: RAIL_Y });
  }
  far(hand, spot);
  if (what === "-") return;
  road(hand, spot, index);
  // The large thing stands on the side without the railway. Without one it changes sides from place to place.
  const side = rail ? -rail : index % 2 ? 1 : -1, middle = z + long / 2;
  switch (what) {
    case "r":
      garden(hand, side * between(r, 11.6, 14), middle, 0.8, true);
      growth(hand, -side * 11.4, middle + between(r, -4, 4), 1.6, 5);
      break;
    case "l":
      garden(hand, side * 11.2, middle - 4, 1.05, true);
      garden(hand, side * 15, middle + 2.5, 1.35, false);
      garden(hand, -side * 11.2, middle + 4, 0.9, !rail);
      break;
    case "t":
      put("turbine", side * 14.2, middle + 2, { yaw: -side * 0.5, up: -0.3 });
      put("turbine", -side * (rail ? 20 : 15.4), middle + 6, { size: 0.8, yaw: side * 0.5, up: -0.3 });
      growth(hand, side * 11, middle - 3, 2.2, 9);
      growth(hand, -side * 11, middle + 2, 1.8, 6);
      break;
    case "p": {
      const x = side * 13.6, top = Math.min(0.92, (-1 - spot.floorAt(x, middle)) / 12.2);
      put("tower", x, middle + 1, { size: 1, tall: top, yaw: turnOf(r), up: -0.2 });
      put("tower", side * 19, middle + 6, { size: 0.8, tall: top * 0.75, yaw: turnOf(r), up: -0.4 });
      bed(hand, -side, rail ? 10.9 : 11.6, z, long);
      growth(hand, side * 11, middle - 3, 2.4, 9);
      // One works at the tower.
      put("bot", side * 10.5, middle - 2, { size: 1.25, up: between(r, 3.5, 5.5), yaw: side * 0.8 });
      break;
    }
    case "c":
      for (const s of [-1, 1]) {
        if (s === rail) { put("works", s * 21, middle, { yaw: s > 0 ? Math.PI : 0, up: -0.5 }); continue; }
        put("works", s * 14.6, middle, { yaw: s > 0 ? Math.PI : 0, up: -0.4 });
        put("cable", s * 11.2, middle + between(r, -6, 6), { size: 1.3, yaw: turnOf(r), color: pick(r, deep ? NEON : DAY) });
        if (SCORE[index - 1] !== "c") put("tower", s * 13.4, z - 1.5, { size: 0.8, tall: 0.8, yaw: turnOf(r), up: -0.3 });
        growth(hand, s * 11, middle + 2, 2, 6);
      }
      break;
    case "g":
      put("gear", side * 15.6, middle + 2, { yaw: -side * 0.42, up: 0.7 });
      growth(hand, side * 11, middle - 1.5, 2.2, 9);
      bed(hand, -side, rail ? 10.9 : 12, z, long);
      break;
    case "d":
      put("dome", side * 13.8, middle, { yaw: turnOf(r), up: -0.2 });
      garden(hand, side * 10.9, middle - 6, 0.8, true);
      growth(hand, side * 11.4, middle + 4.5, 2, 7);
      garden(hand, -side * 11.2, middle + 2, 0.75, false);
      break;
    case "k":
      put("tank", side * 13.6, middle, { yaw: -side * 0.9, up: -0.2 });
      put("tank", side * 17.6, middle + 6.4, { size: 1.15, yaw: -side * 1.3, up: -0.2, rank: 1 });
      bed(hand, side, 10.9, z - 3, 8);
      growth(hand, side * 11, middle + 5, 1.8, 6);
      growth(hand, -side * 11.2, middle - 2, 1.6, 6);
      break;
  }
}

/** The wall that splits the way: pieces in a row with stripes on every edge. Alone it is a striped tower. */
export function robotRidge(half: { x: number; y: number; z: number }, r: Rand, put: Put) {
  const lone = half.z < 4, ground = -11.6;
  if (lone) put("pillar", 0, 0, { size: half.x / 1.3, tall: 1.01, y: ground, yaw: turnOf(r) });
  else {
    const count = Math.max(2, Math.round(half.z / 3.25)), step = (half.z * 2) / count, long = step / 6.5;
    for (let i = 0; i < count; i++) put("ridge", 0, -half.z + (i + 0.5) * step, { size: long, thin: half.x / 0.7 / long, tall: 1.01, y: ground });
  }
  for (const side of [-1, 1]) for (let z = -half.z + 1; z < half.z; z += 5) put("bush", side * (half.x + 0.5), z + r(), { size: between(r, 0.6, 0.9), y: -11.35, yaw: turnOf(r), color: pick(r, ALGAE), rank: side > 0 ? 1 : 0 });
}
