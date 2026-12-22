/** What each look wears. Ids are in ../looks.ts. Six real children first, then the funny suits. */
export type Hair = "tousled" | "ponytail" | "puffs" | "braids" | "bob" | "curls";
export type Badge = "wave" | "star" | "bolt" | "sun" | "heart" | "drop";
export type Kid = {
  suit?: undefined;
  skin: number; blush: number; eyes: number; freckles?: boolean;
  hair: Hair; hairColor: number; hairLight: number; tie?: number;
  shirt: number; panel: number; trim: number; badge: Badge; badgeColor: number;
  /** Where the sleeve ends: 0 no sleeve, 1 above the elbow, 2 at the wrist. */
  sleeve: 0 | 1 | 2;
  shorts: number; stripe: number;
  /** Where the legs of the shorts end: 0 like a swimsuit, 1 above the knee, 2 at the ankle. */
  legs: 0 | 1 | 2;
  flippers: number; goggles: number;
  /** Thickness of body and limbs, 1 is the middle. */
  girth: number;
};
export type Costume = { suit: "shark" | "astro" | "dino" | "robot"; flippers: number; girth: number };
export type Outfit = Kid | Costume;

export const OUTFITS: Record<string, Outfit> = {
  wave: {
    skin: 0xf2b98c, blush: 0xf08a70, eyes: 0x4a7a3a, hair: "tousled", hairColor: 0x6b3a1e, hairLight: 0xb8713a,
    shirt: 0xff6420, panel: 0x1b3f8f, trim: 0xfff3dc, badge: "wave", badgeColor: 0xfff3dc, sleeve: 1,
    shorts: 0x1b3f8f, stripe: 0xffc414, legs: 1, flippers: 0xffc414, goggles: 0x20c4e8, girth: 1,
  },
  coral: {
    skin: 0xc98352, blush: 0xd8604a, eyes: 0x5a3418, hair: "ponytail", hairColor: 0x2e1a16, hairLight: 0x7a4030, tie: 0x2fe0d0,
    shirt: 0xff4f78, panel: 0xffffff, trim: 0x2fe0d0, badge: "star", badgeColor: 0xffd84a, sleeve: 0,
    shorts: 0xff4f78, stripe: 0x2fe0d0, legs: 0, flippers: 0x2fd8c8, goggles: 0xffd84a, girth: 0.94,
  },
  mint: {
    skin: 0x7a4628, blush: 0x9e4a38, eyes: 0x3a2010, hair: "puffs", hairColor: 0x1e1418, hairLight: 0x4a3038, tie: 0xffd23a,
    shirt: 0x3fe0a8, panel: 0x6a35c8, trim: 0xffd23a, badge: "bolt", badgeColor: 0x6a35c8, sleeve: 1,
    shorts: 0x6a35c8, stripe: 0x3fe0a8, legs: 1, flippers: 0xff6fae, goggles: 0xff6fae, girth: 1.06,
  },
  sunny: {
    skin: 0xffd3b0, blush: 0xff9a88, eyes: 0x2f7ad0, freckles: true, hair: "braids", hairColor: 0xf5a63a, hairLight: 0xffdc8c, tie: 0xff4f5a,
    shirt: 0xffd93a, panel: 0xff7a3a, trim: 0xffffff, badge: "sun", badgeColor: 0xff7a3a, sleeve: 0,
    shorts: 0x2a8fe0, stripe: 0xffffff, legs: 1, flippers: 0xff5a4a, goggles: 0x2a8fe0, girth: 0.97,
  },
  berry: {
    skin: 0xf5c89e, blush: 0xf5907e, eyes: 0x2c1c18, hair: "bob", hairColor: 0x1c1a2e, hairLight: 0x4a4678,
    shirt: 0x8a2be0, panel: 0xff6ad0, trim: 0xffd6f2, badge: "heart", badgeColor: 0xff8adc, sleeve: 2,
    shorts: 0x8a2be0, stripe: 0xff6ad0, legs: 0, flippers: 0xb8ff4a, goggles: 0xb8ff4a, girth: 0.95,
  },
  storm: {
    skin: 0xffc9a4, blush: 0xff8a72, eyes: 0x2f9a86, freckles: true, hair: "curls", hairColor: 0xc8421a, hairLight: 0xff8a3a,
    shirt: 0x24345e, panel: 0x3fc8ff, trim: 0x3fc8ff, badge: "drop", badgeColor: 0x3fc8ff, sleeve: 2,
    shorts: 0x24345e, stripe: 0x3fc8ff, legs: 2, flippers: 0x3fc8ff, goggles: 0xff8a2a, girth: 0.92,
  },
  shark: { suit: "shark", flippers: 0xff7a2a, girth: 1.08 },
  astro: { suit: "astro", flippers: 0xff8a2a, girth: 1.12 },
  dino: { suit: "dino", flippers: 0xffc23a, girth: 1.08 },
  robot: { suit: "robot", flippers: 0xff4a5a, girth: 1.05 },
};
