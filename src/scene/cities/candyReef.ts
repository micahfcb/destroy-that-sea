/** How the sweets of the candy sea stand together. The way is a row of places, 16 m each: a letter in SCORE says what a place shows. */
import { between, pick, type Rand } from "../random.ts";
import type { Prop, Put, Spot } from "./look.ts";

/** Chocolate is dark and a little wet. Icing, pearls and gums on it glow in the deep. */
const chocolate = { mask: "glow", glow: 2.2, wakes: true, fade: true, gloss: 0.62, contact: 1.3, rim: 0x5a2038 } as const;
const sweet = { mask: "glow", glow: 1.9, wakes: true, fade: true, gloss: 0.85, contact: 0.6, through: 0.55, rim: 0xc05a8a } as const;
/** Gums hold the light. */
const gum = { ...sweet, glow: 1.7, through: 0.9 } as const;
const leaf = { mask: "cut", glow: 0.55, wakes: true, fade: true, gloss: 0.8, contact: 0.9, through: 0.8, doubleSide: true, sway: 0.3, rim: 0xff7aa8 } as const;
const ROCKS = "candy-rocks", LIFE = "candy-life", DEEP = "candy-deep";

export const candyProps: Record<string, Prop> = {
  chunk: { file: ROCKS, part: "chunk", look: chocolate, room: 90 },
  cake: { file: ROCKS, part: "cake", look: chocolate, room: 28 },
  tower: { file: ROCKS, part: "tower", look: chocolate, room: 40 },
  ridge: { file: DEEP, part: "ridge", late: true, look: chocolate, room: 40 },
  pillar: { file: DEEP, part: "pillar", late: true, look: chocolate, room: 12 },
  bush: { file: LIFE, part: "bush", look: sweet, room: 170 },
  crystals: { file: LIFE, part: "crystals", look: { ...sweet, through: 0.9 }, room: 120, halo: { up: 1.2, radius: 1.8, strength: 0.2, color: 0xff8ac0 } },
  drops: { file: LIFE, part: "drops", look: gum, room: 130, halo: { up: 0.6, radius: 1.7, strength: 0.26, color: 0xff7a5a } },
  mints: { file: LIFE, part: "mints", look: gum, room: 130, halo: { up: 0.6, radius: 1.7, strength: 0.28, color: 0x7affc8 } },
  cream: { file: LIFE, part: "cream", look: { ...sweet, gloss: 0.35 }, room: 90 },
  cane: { file: LIFE, part: "cane", look: sweet, room: 50 },
  crumbs: { file: LIFE, part: "crumbs", look: sweet, room: 90, reach: 4 },
  licorice: { file: LIFE, part: "licorice", look: leaf, room: 110 },
};

/**
 * From the sugar shore to the boss. r rest, g garden, b mound with a crown, l licorice forest, p towers, c canyon of cakes, x rock sugar,
 * a avenue of canes, n glowing gums. The gap lies at a third of the way, there `-` leaves the ground empty.
 */
const SCORE = "rgbargxbllrpgbarxccrpgblr---rxnblpnrgxlnbrccnprlxnrpbnllrccnxrpnbxlnrpccnrbxlnrpnr";

const SUGAR = [0xffffff, 0xffe0a8, 0xc8ffe6, 0xe6ccff];

type Hand = { put: Put; r: Rand; deep: boolean };
/** Warm fruit or cool mint. */
const gums = (r: Rand) => pick(r, ["drops", "mints"] as const);
const spin = (r: Rand) => r() * 6.28;

/** Low sweets on the ground. Gums of one taste lead in each patch, a second kind answers them. */
function carpet(hand: Hand, x: number, z: number, wide: number, long: number, many: number, least = 0.5, most = 0.9) {
  const { put, r } = hand, lead = gums(r), other = lead === "drops" ? "mints" : "drops", second = pick(r, ["crystals", "cream", "bush"] as const), sugar = pick(r, SUGAR);
  for (let i = 0; i < many; i++) {
    // Evenly spread without rows: a golden spiral, pressed into the patch.
    const a = i * 2.39996 + r() * 0.5, d = Math.sqrt((i + 0.5) / many), px = x + Math.cos(a) * d * wide, pz = z + Math.sin(a) * d * long, rank = (i % 3) as 0 | 1 | 2;
    const size = between(r, least, most) * (1.15 - 0.4 * d);
    // On the way itself nothing stands higher than a hand.
    if (Math.abs(px) < 8.9) { put("crumbs", px, pz, { size: between(r, 0.9, 1.5), yaw: spin(r), rank }); continue; }
    if (i % 4 === 1) put("bush", px, pz, { size: size * 1.15, yaw: spin(r), rank, up: -0.05 });
    else if (i % 4 === 3) put(second, px, pz, { size: size * 0.85, yaw: spin(r), rank, up: -0.05, color: second === "crystals" ? sugar : 0xffffff });
    else if (i % 4 === 2) put(other, px, pz, { size: size * 0.7, yaw: spin(r), rank, up: -0.04 });
    else put(lead, px, pz, { size, tall: size * between(r, 0.9, 1.3), yaw: spin(r), rank, up: -0.04 });
  }
}
/** Small sweets at the foot of something large, thicker on the side of the way. */
const foot = (hand: Hand, x: number, z: number, wide: number, many: number) => carpet(hand, x - Math.sign(x) * wide * 0.45, z - wide * 0.35, wide * 0.95, wide * 1.05, many);

/** One side of the way. A dense place has a grown cake with sweets around it, a thin one is open sugar with one small group. */
function bank(hand: Hand, side: number, z: number, long: number, dense: boolean) {
  const { put, r } = hand, middle = z + long * between(r, 0.35, 0.65);
  if (!dense) { carpet(hand, side * between(r, 10.4, 13), middle, 1.5, 1.8, 5, 0.5, 0.9); return; }
  const x = side * between(r, 14, 15.4), s = between(r, 0.85, 1.1);
  put("cake", x, middle, { size: s, yaw: spin(r), up: -0.3 });
  put("chunk", x + side * 3.6, middle + 3.6, { size: 1.3, tall: 1.7, yaw: spin(r), up: -0.4, rank: 1 });
  put(pick(r, ["crystals", "cream"]), x - side * 3.5, middle + 2.4, { size: 1.3, yaw: spin(r) });
  carpet(hand, x - side * 3, middle - 2.4, 2.4, 3.6, 13, 0.6, 1.1);
}

/** Seen from far away, it says where the way goes: a cake almost up to the light. */
function landmark(hand: Hand, spot: Spot, x: number, z: number) {
  const { put, r, deep } = hand, side = Math.sign(x), high = -1.2 - spot.floorAt(x, z), top = deep ? Math.min(high, 11.4) : high;
  put("tower", x + side, z, { size: 1, tall: top / 12.9, yaw: spin(r), up: -0.3 });
  put("chunk", x + side * 4, z + 2.4, { size: 1.4, tall: 1.9, yaw: spin(r), up: -0.4 });
  put("crystals", x - side * 1.9, z - 3, { size: 1.5, yaw: spin(r), color: pick(r, SUGAR) });
  put("cane", x + side * 1.6, z - 3.6, { size: 1, yaw: between(r, -0.5, 0.5) });
  foot(hand, x, z - 1.6, 3.2, 11);
}

/** The largest kind of mound: one grown cake as high as the swimmer, a broken block that leans on it, sweets at the foot. */
function mound(hand: Hand, x: number, z: number, s: number) {
  const { put, r } = hand, side = Math.sign(x);
  put("cake", x, z, { size: s, yaw: spin(r), up: -0.25 });
  put("chunk", x + side * 3.8 * s, z + 2.6 * s, { size: 1.5 * s, tall: 2 * s, yaw: spin(r), up: -0.4 });
  put("cane", x - side * 3.4 * s, z + 1.8 * s, { size: 0.9 * s, yaw: between(r, -0.8, 0.8) });
  put(gums(r), x - side * 3 * s, z - 2.2 * s, { size: 1.5 * s, yaw: spin(r) });
  put("crystals", x + side * 0.6 * s, z - 3.4 * s, { size: 0.9 * s, yaw: spin(r), color: pick(r, SUGAR), rank: 1 });
  foot(hand, x, z - s, 3.2 * s, 10);
}

/** One kind of sweet as a thicket: gums of one taste, rock sugar or cream, with one tall accent and low ones around it. */
function garden(hand: Hand, x: number, z: number, s: number, kind: "drops" | "mints" | "crystals" | "cream" = pick(hand.r, hand.deep ? (["drops", "mints", "crystals"] as const) : (["drops", "mints", "crystals", "cream"] as const))) {
  const { put, r } = hand, color = kind === "crystals" ? pick(r, SUGAR) : 0xffffff;
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4, d = 0.95 * Math.sqrt(i) * s;
    put(kind, x + Math.cos(a) * d * 1.3, z + Math.sin(a) * d, { color, size: s * between(r, 0.8, 1.15) * (1.35 - i * 0.12), yaw: spin(r), rank: (i > 3 ? 1 : 0) as 0 });
  }
  if (r() < 0.5) put("cane", x + 1.5 * s, z + 1.3 * s, { size: 0.8 * s, yaw: between(r, -0.8, 0.8) });
  foot(hand, x, z, 2 * s, 7);
}

/** Three towers, large, middle and small. */
function towers(hand: Hand, x: number, z: number, s: number) {
  const { put, r } = hand, side = Math.sign(x);
  put("tower", x, z, { size: s, tall: 0.84 * s, yaw: spin(r), up: -0.4 });
  put("tower", x - side * 4.2 * s, z - 3 * s, { size: 0.55 * s, tall: 0.44 * s, yaw: spin(r), up: -0.3, tilt: 0.05 });
  put("chunk", x - side * 2 * s, z - 5 * s, { size: 0.9 * s, yaw: spin(r), up: -0.2 });
  foot(hand, x - side * 2 * s, z - 3.6 * s, 3 * s, 8);
}

/** Behind all of it: shapes that only the haze tells apart. */
function far({ put, r, deep }: Hand, spot: Spot) {
  for (const side of [-1, 1]) {
    const x = side * between(r, 22, 31), z = spot.z + r() * spot.long, top = -1 - spot.floorAt(x, z);
    if (deep) {
      if (r() < 0.7) put(pick(r, ["tower", "chunk"]), x, z, { size: between(r, 1, 1.6), tall: between(r, 0.7, 1), yaw: spin(r), up: -1 });
      continue;
    }
    put("chunk", x, z, { size: between(r, 1.5, 2.4), tall: Math.min(between(r, 1.4, 2.2), top / 3.2), yaw: spin(r), up: -0.6 });
    if (r() < 0.55) put("tower", side * between(r, 19, 25), spot.z + r() * spot.long, { size: between(r, 0.8, 1.1), tall: between(r, 0.55, 0.78), yaw: spin(r), up: -0.6 });
  }
}

/** The rock that splits the way: slabs of layered chocolate in a row, every second one turned around, with low sweets at the foot. */
export function candyRidge(half: { x: number; y: number; z: number }, r: Rand, put: Put, has: (prop: string) => boolean) {
  const lone = half.z < 4, ground = -11.6, count = lone ? 1 : Math.max(2, Math.round(half.z / 3)), step = (half.z * 2) / count, long = lone ? 1 : (step * 1.08) / 6.5;
  for (let i = 0; i < count; i++) {
    const z = -half.z + (i + 0.5) * step;
    if (!has(lone ? "pillar" : "ridge")) {
      // The sculpted piece is still on its way. Blocks, one on the other, stand in, because this rock hurts.
      const wide = lone ? half.z / 1.5 : step / 3;
      for (let k = 0; k < 4; k++) put("chunk", 0, z, { size: wide, thin: (half.x * 2.1) / (4.6 * wide), tall: 1.3, y: ground + k * 2.9, yaw: k % 2 ? Math.PI : 0 });
    } else if (lone) put("pillar", 0, 0, { size: (half.x * 2) / 2.5, tall: 0.98, y: ground, yaw: spin(r) });
    // The nose stands a little lower, so the eye finds the edge where the way splits.
    else put("ridge", 0, z, { size: long, thin: (half.x * 2) / (2.2 * long), tall: i ? between(r, 0.96, 1) : 0.87, y: ground, yaw: i % 2 ? Math.PI : 0 });
    for (const side of [-1, 1]) {
      put("bush", side * (half.x + 0.5), z + between(r, -1.4, 1.4), { size: between(r, 0.5, 0.75), y: -11.4, yaw: spin(r), rank: side > 0 ? 1 : 0 });
      put(gums(r), side * (half.x + 0.3), z + between(r, -2, 2), { size: between(r, 0.4, 0.65), y: -11.45, yaw: spin(r), rank: 1 });
    }
  }
}

export function composeCandy(spot: Spot, r: Rand, put: Put) {
  const { z, long, share } = spot, hand: Hand = { put, r, deep: spot.deep > 0.45 }, index = Math.floor(share * SCORE.length), what = SCORE[index] ?? "r";
  if (z < 14) return;
  // The large thing of a view changes sides from place to place, so the eye is led across the way and back.
  const side = index % 2 ? 1 : -1, middle = z + long / 2;
  far(hand, spot);
  if (what === "-") return;
  // One side speaks while the other one rests.
  if (!"cb".includes(what)) bank(hand, side, z, long, what !== "r");
  if (what !== "c") bank(hand, -side, z, long, what === "n");
  // From each landmark one sees the next.
  if (index % 4 === 2 && !"cp".includes(what)) landmark(hand, spot, -side * between(r, 12.6, 14), z + long * 0.6);
  // A few crumbs on the ground of the way itself.
  carpet(hand, side * between(r, 2, 6), z + r() * long, 2.6, 3, 5);
  switch (what) {
    case "r":
      garden(hand, side * between(r, 12, 15), middle, 0.8);
      put("chunk", -side * between(r, 10.4, 12), middle + between(r, -4, 4), { size: 0.5, yaw: spin(r), up: -0.1 });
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
    case "l":
      for (let i = 0; i < 13; i++) {
        const s = i % 2 ? 1 : -1, x = s * (9.8 + Math.pow(r(), 1.4) * 9), at = z + ((i + r()) / 13) * long;
        put("licorice", x, at, { size: between(r, 1, 1.4), tall: between(r, 0.9, 1.45), yaw: spin(r), rank: (i > 9 ? 1 : 0) as 0 });
        if (i % 4 === 0) { put("chunk", x + s, at + 1, { size: between(r, 0.4, 0.6), yaw: spin(r), up: -0.1 }); foot(hand, x, at, 1.3, 4); }
      }
      break;
    case "c":
      // Cakes shoulder to shoulder on both sides, high enough to close the view.
      for (const s of [-1, 1]) {
        put("tower", s * 13.4, z + 3 + s, { size: 1.15, tall: between(r, 0.8, 0.95), yaw: spin(r), up: -0.4 });
        put("cake", s * 15.6, z + 9 + s, { size: 1.3, tall: 1.75, yaw: spin(r), up: -0.4 });
        put("chunk", s * 12, z + 13, { size: 1.1, tall: 1.6, yaw: spin(r), up: -0.3 });
        put("cane", s * 10.4, z + between(r, 3, 13), { size: 1.1, yaw: between(r, -0.6, 0.6) });
        foot(hand, s * 11.6, middle, 1.9, 7);
      }
      break;
    case "x":
      garden(hand, side * 11.6, middle - 3, 1.5, "crystals");
      put("crystals", side * 15.4, middle + 2, { size: 2.7, yaw: spin(r), up: -0.2, color: pick(r, SUGAR) });
      garden(hand, -side * 10.8, middle + 2, 1.1, "crystals");
      break;
    case "a":
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) put("cane", s * 11, z + 2 + i * 4, { size: 1.35 - 0.1 * (i % 2), yaw: s > 0 ? Math.PI : 0, rank: (i % 2) as 0 | 1 });
      garden(hand, side * 14, middle, 1.2, "cream");
      break;
    case "p":
      towers(hand, side * 15, middle + 2, 1.25);
      garden(hand, -side * 11.4, middle - 2, 1);
      break;
    case "n":
      garden(hand, side * 10.8, middle - 4, 1.25, "mints");
      garden(hand, -side * 11.2, middle + 1, 1.4, "drops");
      garden(hand, side * 14.4, middle + 3, 1.7, gums(r));
      break;
  }
}
