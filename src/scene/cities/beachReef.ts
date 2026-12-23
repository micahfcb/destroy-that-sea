/**
 * How the sculpted pieces of the first sea stand together. The way is a row of places, 16 m each: a letter in SCORE
 * says what a place shows. Views and rests take turns, and each view leads the eye to the way.
 */
import { between, pick, type Rand } from "../random.ts";
import type { Placing, Prop, Put, Spot } from "./look.ts";

const rock = { mask: "glow", glow: 2.5, wakes: true, fade: true, gloss: 0.32, contact: 1.4, rim: 0x16336a } as const;
/** The large pieces carry their own corals in the picture. A softer glow keeps the rock between them dark. */
const grand = { ...rock, glow: 1.7 } as const;
const coral = { mask: "glow", glow: 2, wakes: true, fade: true, gloss: 0.5, contact: 0.7, through: 0.35, rim: 0x2f78b8 } as const;
const leaf = { mask: "cut", glow: 0.5, wakes: true, fade: true, gloss: 0.35, contact: 0.9, through: 0.9, doubleSide: true, rim: 0x59c8ff } as const;
const toy = { mask: "gloss", gloss: 0.8, wakes: true, fade: true, contact: 0.6, rim: 0x59c8ff } as const;
const ROCKS = "reef-rocks", LIFE = "reef-life", TOYS = "reef-toys", DEEP = "reef-deep";

export const beachProps: Record<string, Prop> = {
  boulder: { file: ROCKS, part: "boulder", look: rock, room: 60 },
  stack: { file: ROCKS, part: "stack", look: rock, room: 40 },
  rubble: { file: ROCKS, part: "rubble", look: rock, room: 60, reach: 4 },
  reef: { file: ROCKS, part: "reef", look: grand, room: 24 },
  spire: { file: ROCKS, part: "spire", look: grand, room: 30 },
  ridge: { file: DEEP, part: "ridge", late: true, look: grand, room: 40 },
  pillar: { file: DEEP, part: "pillar", late: true, look: grand, room: 12 },
  arch: { file: DEEP, part: "arch", late: true, look: grand, room: 2 },
  wall: { file: DEEP, part: "wall", late: true, look: grand, room: 12 },
  statue: { file: DEEP, part: "statue", late: true, look: grand, room: 2 },
  wreck: { file: DEEP, part: "wreck", late: true, look: grand, room: 2 },
  brain: { file: LIFE, part: "brain", look: coral, room: 110 },
  table: { file: LIFE, part: "table", look: coral, room: 90 },
  staghorn: { file: LIFE, part: "staghorn", look: coral, room: 150, halo: { up: 1, radius: 1.5, strength: 0.2, color: 0xffb070 } },
  tubes: { file: LIFE, part: "tubes", look: coral, room: 110, halo: { up: 1.3, radius: 1.8, strength: 0.3, color: 0x8a7bff } },
  fan: { file: LIFE, part: "fan", look: leaf, room: 90, halo: { up: 1.2, radius: 1.5, strength: 0.16, color: 0xff5fae } },
  bush: { file: LIFE, part: "bush", look: coral, room: 260 },
  grass: { file: LIFE, part: "grass", look: { ...leaf, sway: 0.3 }, room: 220, reach: 4 },
  kelp: { file: LIFE, part: "kelp", look: { ...leaf, sway: 0.34 }, room: 80, halo: { up: 3.4, radius: 2, strength: 0.14, color: 0x9fe85a } },
  lantern: { file: DEEP, part: "lantern", late: true, look: coral, room: 50, halo: { up: 1.9, radius: 2.4, strength: 0.4, color: 0x7affd8 } },
  starfish: { file: LIFE, part: "starfish", look: coral, room: 60, reach: 4 },
  urchin: { file: LIFE, part: "urchin", look: coral, room: 60, reach: 4 },
  shell: { file: LIFE, part: "shell", look: coral, room: 60, reach: 4 },
  pebbles: { file: LIFE, part: "pebbles", look: coral, room: 80, reach: 4 },
  surfboard: { file: TOYS, part: "surfboard", look: toy, room: 6 },
  beachball: { file: TOYS, part: "beachball", look: toy, room: 6 },
  buoy: { file: TOYS, part: "buoy", look: toy, room: 8 },
  pier: { file: TOYS, part: "pier", look: toy, room: 8 },
};

/**
 * From the beach to the boss. r rest, g garden, b mound with a crown, k kelp forest, c canyon, A arch, S statue, w wreck,
 * p towers, n glowing garden. The gap lies at a third of the way, there `-` leaves the ground empty.
 */
const SCORE = "rgbrgpbkkkrbgbrpcccrg---rAgrpSnprngbrpccrnnwrpnArkkrbnnrpnr";

/** The color of a coral: in the sun as sculpted, a little warmer or cooler. In the deep the light of each family. */
const WARM = [0xffffff, 0xffe2c8, 0xffd0dc, 0xe8dcff], NIGHT = [0x66d8ff, 0xff78d0, 0x9a80ff, 0x6affc4, 0xffb088];

type Hand = { put: Put; r: Rand; deep: boolean };
const near = (r: Rand, middle: number, off: number) => between(r, middle - off, middle + off);

/** What lies on the open sand of the way. */
const FLAT = ["starfish", "urchin", "shell", "pebbles", "pebbles", "grass"] as const;
const SMALL = ["staghorn", "brain", "tubes", "table", "fan", "fan"] as const;

/** Low life on the ground. One kind leads in each patch, a second one answers it, so a patch reads as one thing. */
function carpet({ put, r, deep }: Hand, x: number, z: number, wide: number, long: number, many: number, least = 0.45, most = 0.85) {
  const tones = deep ? NIGHT : WARM, lead = pick(r, SMALL), second = pick(r, SMALL), color = pick(r, tones);
  for (let i = 0; i < many; i++) {
    // Evenly spread without rows: a golden spiral, pressed into the patch.
    const a = i * 2.39996 + r() * 0.5, d = Math.sqrt((i + 0.5) / many), px = x + Math.cos(a) * d * wide, pz = z + Math.sin(a) * d * long, rank = (i % 3) as 0 | 1 | 2;
    const size = between(r, least, most) * (1.15 - 0.4 * d);
    // On the way itself nothing stands higher than a hand.
    if (Math.abs(px) < 8.9) { put(pick(r, FLAT), px, pz, { size: between(r, 0.8, 1.2), yaw: r() * 6.28, rank }); continue; }
    if (i % 5 === 1 || i % 5 === 3) put("bush", px, pz, { size: size * 1.35, tall: size * 1.7, yaw: r() * 6.28, color: pick(r, tones), rank, up: -0.06 });
    else if (i % 5 === 4) put("grass", px, pz, { size: between(r, 0.8, 1.4), yaw: r() * 6.28, rank });
    else if (i % 5 === 2) put(second, px, pz, { size: size * 0.9, yaw: second === "fan" ? near(r, 0, 0.6) : r() * 6.28, color: pick(r, tones), rank, up: -0.04 });
    else put(lead, px, pz, { size, yaw: lead === "fan" ? near(r, 0, 0.6) : r() * 6.28, color, rank, up: -0.04 });
  }
}

/** The small life at the foot of something large, thicker on the side of the way. */
function foot(hand: Hand, x: number, z: number, wide: number, many: number) {
  carpet(hand, x - Math.sign(x) * wide * 0.45, z - wide * 0.35, wide * 0.95, wide * 1.05, many);
}

/**
 * Coral along one side of the way. A dense place has large pieces in the back, middle ones on their flanks and small ones
 * at their feet, all close together. A thin place is open sand with one small group, so that the next dense place counts.
 */
function bank(hand: Hand, side: number, z: number, long: number, dense: boolean) {
  const { put, r, deep } = hand, tones = deep ? NIGHT : WARM, middle = z + long * between(r, 0.35, 0.65);
  if (!dense) { carpet(hand, side * between(r, 10.4, 13), middle, 1.5, 1.8, 5, 0.5, 0.9); return; }
  // One grown reef carries the place. The loose corals only join it to the sand.
  const x = side * between(r, 14, 15.4), s = between(r, 0.85, 1.1);
  put("reef", x, middle, { size: s, yaw: r() * 6.28, up: -0.3 });
  put("boulder", x + side * 3.6, middle + 3.6, { size: 1.3, tall: 1.6, yaw: r() * 6.28, up: -0.4, rank: 1 });
  put(pick(r, ["staghorn", "tubes"]), x - side * 3.4, middle + 2.4, { size: 1.4, yaw: r() * 6.28, color: pick(r, tones) });
  put("brain", x - side * 3.6, middle - 1.8, { size: 1.1, yaw: r() * 6.28, color: pick(r, tones) });
  carpet(hand, x - side * 3, middle - 2.4, 2.4, 3.6, 15, 0.6, 1.1);
}

/** Seen from far away, it says where the way goes: a tower almost up to the light, with a crown that shines in the dark. */
function landmark(hand: Hand, spot: Spot, x: number, z: number) {
  const { put, r, deep } = hand, side = Math.sign(x), high = -1.4 - spot.floorAt(x, z), tones = deep ? NIGHT : WARM, color = pick(r, tones), top = deep ? Math.min(high, 11) : high;
  put("spire", x + side, z, { size: 1, tall: top / 12.2, yaw: r() * 6.28, up: -0.3 });
  put("boulder", x + side * 4, z + 2.4, { size: 1.4, tall: 1.9, yaw: r() * 6.28, up: -0.4 });
  put("fan", x - side * 1.7, z - 2, { size: 1.6, yaw: near(r, 0, 0.4), color });
  put("brain", x - side * 1.8, z - 3.4, { size: 1.3, yaw: r() * 6.28, color: pick(r, tones) });
  put("staghorn", x + side * 1.6, z - 3.4, { size: 1.5, yaw: r() * 6.28, color: pick(r, tones) });
  foot(hand, x, z - 1.6, 3.2, 12);
}

/** The largest kind of coral mound: one grown reef as high as the swimmer, a smaller one that leans on it, and life at the foot. */
function mound(hand: Hand, x: number, z: number, s: number) {
  const { put, r, deep } = hand, side = Math.sign(x), tones = deep ? NIGHT : WARM;
  put("reef", x, z, { size: s, yaw: r() * 6.28, up: -0.25 });
  put("boulder", x + side * 3.8 * s, z + 2.6 * s, { size: 1.5 * s, tall: 1.9 * s, yaw: r() * 6.28, up: -0.4 });
  put("tubes", x - side * 3.7 * s, z + 1.4 * s, { size: 1.1 * s, yaw: r() * 6.28, color: pick(r, tones) });
  put("fan", x - side * 3 * s, z - 2.4 * s, { size: 1.2 * s, yaw: near(r, 0, 0.5), color: pick(r, tones) });
  put("staghorn", x + side * 0.6 * s, z - 3.2 * s, { size: 1.1 * s, yaw: r() * 6.28, color: pick(r, tones), rank: 1 });
  foot(hand, x, z - s, 3.2 * s, 11);
}

/** Corals of one family stand together, as they grow: a thicket, one tall accent, low life around it. */
function garden(hand: Hand, x: number, z: number, s: number) {
  const { put, r, deep } = hand, color = pick(r, deep ? NIGHT : WARM), kind = pick(r, deep ? (["lantern", "tubes", "lantern", "staghorn"] as const) : (["staghorn", "tubes", "fan", "staghorn"] as const)), many = kind === "lantern" ? 4 : 6;
  for (let i = 0; i < many; i++) {
    const a = i * 2.4, d = 0.75 * Math.sqrt(i) * s;
    put(kind, x + Math.cos(a) * d * 1.25, z + Math.sin(a) * d, { color, size: s * between(r, 0.75, 1.15) * (1.2 - i * 0.07), yaw: kind === "fan" ? near(r, 0, 0.6) : r() * 6.28, rank: (i > 3 ? 1 : 0) as 0 });
  }
  put(kind === "tubes" ? "brain" : "tubes", x + 1.7 * s, z + 1.1 * s, { color: pick(r, deep ? NIGHT : WARM), size: 1.2 * s, yaw: r() * 6.28 });
  foot(hand, x, z, 2 * s, 7);
}

/** Three towers, large, middle and small, that lean toward each other. */
function towers(hand: Hand, x: number, z: number, s: number) {
  const { put, r } = hand, side = Math.sign(x);
  put("spire", x, z, { size: s, tall: 0.86 * s, yaw: r() * 6.28, up: -0.4 });
  put("spire", x - side * 4.2 * s, z - 3 * s, { size: 0.55 * s, tall: 0.46 * s, yaw: r() * 6.28, up: -0.3, tilt: 0.05 });
  put("boulder", x - side * 2 * s, z - 5 * s, { size: 0.9 * s, yaw: r() * 6.28, up: -0.2 });
  foot(hand, x - side * 2 * s, z - 3.6 * s, 3 * s, 8);
}

/** Behind all of it: shapes that only the haze tells apart. */
function far(hand: Hand, spot: Spot) {
  const { put, r, deep } = hand;
  for (const side of [-1, 1]) {
    if (deep) {
      if (r() < 0.75) put(pick(r, ["spire", "stack"]), side * between(r, 24, 34), spot.z + r() * spot.long, { size: between(r, 1, 1.5), tall: between(r, 0.9, 1.3), yaw: r() * 6.28, up: -1 });
      continue;
    }
    // In the sun the sides come up close to the light: round heads, and here and there a tower that almost touches it.
    const x = side * between(r, 22, 30), z = spot.z + r() * spot.long, top = -1 - spot.floorAt(x, z);
    put("boulder", x, z, { size: between(r, 1.5, 2.3), tall: Math.min(between(r, 1.2, 1.9), top / 2.7), yaw: r() * 6.28, up: -0.6 });
    if (r() < 0.6) put(pick(r, ["brain", "table"]), side * between(r, 19, 25), spot.z + r() * spot.long, { size: between(r, 1.8, 2.8), yaw: r() * 6.28, color: pick(r, WARM), rank: 1 });
    if (r() < 0.5) put("spire", side * between(r, 19, 24), spot.z + r() * spot.long, { size: between(r, 0.8, 1.1), tall: between(r, 0.6, 0.8), yaw: r() * 6.28, up: -0.6 });
  }
}

/** The rock that splits the way: sculpted pieces in a row, every second one turned around, with soft life at the foot. */
export function beachRidge(half: { x: number; y: number; z: number }, r: Rand, put: Put, has: (prop: string) => boolean) {
  const lone = half.z < 4, tint = () => pick(r, WARM), ground = -11.6;
  const count = lone ? 1 : Math.max(2, Math.round(half.z / 3)), step = (half.z * 2) / count, long = lone ? 1 : (step * 1.08) / 6.5;
  for (let i = 0; i < count; i++) {
    const z = -half.z + (i + 0.5) * step;
    if (!has(lone ? "pillar" : "ridge")) {
      // The sculpted piece is still on its way. Stone blocks, one on the other, stand in, because this rock hurts.
      const long2 = lone ? half.z / 1.72 : step / 3.4;
      for (const [y, tall] of [[ground, 1.36], [ground + 5.8, 1.42]]) put("stack", 0, z, { size: long2, thin: (half.x * 2.1) / (3.67 * long2), tall, y, yaw: y > ground ? Math.PI : 0 });
    } else if (lone) put("pillar", 0, 0, { size: (half.x * 2) / 2.6, tall: 1.01, y: ground, yaw: r() * 6.28 });
    // The nose stands a little lower, so the eye finds the edge where the way splits.
    else put("ridge", 0, z, { size: long, thin: (half.x * 2) / (2.7 * long), tall: i ? between(r, 0.99, 1.03) : 0.9, y: ground, yaw: i % 2 ? Math.PI : 0 });
    for (const side of [-1, 1]) {
      put("bush", side * (half.x + 0.5), z + near(r, 0, 1.4), { size: between(r, 0.6, 0.9), y: -11.35, yaw: r() * 6.28, color: tint(), rank: side > 0 ? 1 : 0 });
      put(pick(r, ["fan", "tubes", "staghorn"]), side * (half.x + 0.3), z + near(r, 0, 2), { size: between(r, 0.5, 0.8), y: -11.4, yaw: near(r, 0, 0.5), color: tint(), rank: 1 });
    }
  }
}

/** The first metres are a holiday beach: the pier the swimmer jumped from, what floats beside it, and buoys to the open sea. */
function holiday({ put, r }: Hand, z: number) {
  if (z < 60) for (let i = 0; i < 2; i++) put("pier", -13, z + 4 + i * 8, { y: 0 });
  if (z < 30) { put("surfboard", 10.5, z + 9, { y: -0.12, yaw: 0.7 }); put("beachball", 12.6, z + 14, { y: 0.25 }); }
  put("buoy", 11.6 + r(), z + 12, { y: 0, yaw: r() * 6.28 });
}

export function composeBeach(spot: Spot, r: Rand, put: Put) {
  const { z, long, share } = spot, deep = spot.deep > 0.45, hand: Hand = { put, r, deep }, index = Math.floor(share * SCORE.length), what = SCORE[index] ?? "r";
  if (z < 14) return;
  // The large thing of a view changes sides from place to place, so the eye is led across the way and back.
  const side = index % 2 ? 1 : -1, middle = z + long / 2;
  if (z < 90) holiday(hand, z);
  if (what === "-") return far(hand, spot);
  far(hand, spot);
  // One side speaks while the other one rests.
  if (what !== "c" && what !== "b") bank(hand, side, z, long, what !== "r");
  if (what !== "c") bank(hand, -side, z, long, what === "n");
  // From each landmark one sees the next.
  if (index % 4 === 2 && !"cpSA".includes(what)) landmark(hand, spot, -side * between(r, 12.6, 14), z + long * 0.6);
  // A few small things on the sand of the way itself.
  carpet(hand, side * between(r, 2, 6), z + r() * long, 2.6, 3, 6);
  switch (what) {
    case "r":
      garden(hand, side * between(r, 12, 15), middle, 0.8);
      put("rubble", -side * between(r, 9.6, 12), middle + between(r, -4, 4), { size: 0.8, yaw: r() * 6.28, up: -0.1 });
      foot(hand, -side * 11, middle, 1.4, 4);
      break;
    case "g":
      garden(hand, side * 10.6, middle - 4, 1);
      garden(hand, side * 14.6, middle + 2, 1.3);
      garden(hand, -side * 11.4, middle + 4, 1.1);
      break;
    case "b":
      mound(hand, side * 14, middle, 1.35);
      garden(hand, -side * 11.2, middle - 3, 0.9);
      break;
    case "k":
      for (let i = 0; i < 11; i++) {
        const s = i % 2 ? 1 : -1, x = s * (9.6 + Math.pow(r(), 1.4) * 9), at = z + ((i + r()) / 11) * long;
        put("kelp", x, at, { size: between(r, 0.9, 1.3), tall: between(r, 0.9, 1.35), yaw: r() * 6.28, rank: (i > 7 ? 1 : 0) as 0 });
        if (i % 4 === 0) { put("rubble", x + s, at + 1, { size: between(r, 0.8, 1.2), yaw: r() * 6.28, up: -0.1 }); foot(hand, x, at, 1.3, 4); }
      }
      break;
    case "c":
      for (const s of [-1, 1]) {
        put("wall", s * 15, middle, { size: 1, yaw: s > 0 ? Math.PI : 0, up: -0.3 });
        // A tower closes the end of the wall, where the canyon begins.
        if (SCORE[index - 1] !== "c") { put("spire", s * 13, z - 2.4, { size: 1.05, tall: 0.96, yaw: r() * 6.28, up: -0.4 }); put("boulder", s * 11, z - 4.6, { size: 1.1, yaw: r() * 6.28, up: -0.3 }); }
        put("fan", s * 10.4, z + between(r, 3, 13), { size: 1.5, yaw: near(r, 0, 0.5), up: 1.4, color: pick(r, deep ? NIGHT : WARM) });
        foot(hand, s * 11.6, middle, 1.9, 6);
      }
      break;
    case "A":
      // Beside the way, half turned, as a window into the blue. Across the way its crown would hang where the swimmer goes.
      put("arch", side * 20.6, middle + 2, { size: 0.62, tall: 0.78, yaw: side * 0.5, up: -0.3 });
      put("tubes", side * 10.6, middle - 3, { size: 1.3, yaw: r() * 6.28 });
      foot(hand, side * 11.4, middle - 1, 1.6, 7);
      mound(hand, -side * 14.6, middle + 1, 1.05);
      break;
    case "S":
      put("statue", side * 14.5, middle + 2, { yaw: -side * 0.55, up: -0.5 });
      garden(hand, side * 10.8, middle - 4, 1);
      towers(hand, -side * 16, middle + 3, 1.1);
      break;
    case "w":
      put("wreck", side * 15, middle, { yaw: side * 0.5, up: -0.4 });
      garden(hand, side * 10.4, middle - 5, 0.9);
      put("rubble", -side * 11, middle, { size: 1, yaw: r() * 6.28 });
      foot(hand, -side * 11.5, middle, 1.6, 6);
      break;
    case "p":
      towers(hand, side * 15, middle + 2, 1.25);
      garden(hand, -side * 11.4, middle - 2, 1);
      break;
    case "n":
      garden(hand, side * 10.4, middle - 4, 1.15);
      garden(hand, -side * 10.8, middle + 1, 1.1);
      garden(hand, side * 13.8, middle + 3, 1.5);
      mound(hand, -side * 14.8, middle + 5, 0.95);
      break;
  }
}
