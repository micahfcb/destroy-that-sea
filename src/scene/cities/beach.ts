/** The first sea: a sunny reef, a drop into the deep with living light, and a beach town with a big wheel. */
import type { CityLook } from "./look.ts";
import { beachProps } from "./beachReef.ts";
import { beachTown } from "./beachTown.ts";

export const beach: CityLook = {
  id: "beach",
  water: {
    sunny: {
      top: [0x63f5ea, 0.95], mid: [0x0fb0e0, 0.84], low: [0x0a96dc, 0.74], sun: [0xfff0be, 0.7],
      skyTop: [0x0062dc, 0.95], skyLow: [0x7fd8ff, 0.9],
      above: [0xd2f8ff, 0.46], below: [0x9adcd0, 0.36], key: [0xffeecb, 1.0],
    },
    dusk: {
      top: [0x4aa8f0, 0.7], mid: [0x1258ac, 0.72], low: [0x0b2c78, 0.7], sun: [0x8fd0ff, 0.42],
      skyTop: [0x24348e, 0.8], skyLow: [0xff9a78, 0.85],
      above: [0x6fb0ff, 0.42], below: [0x2c4cb0, 0.32], key: [0xc8dcff, 0.5],
    },
    deep: {
      top: [0x1a4fa8, 0.5], mid: [0x0b2262, 0.62], low: [0x050a26, 0.8], sun: [0x5aa6ff, 0.2],
      skyTop: [0x070b30, 0.9], skyLow: [0x4a3a9c, 0.6],
      above: [0x3f74d8, 0.3], below: [0x2a1f78, 0.26], key: [0x86b8ff, 0.2],
    },
  },
  ground: { sand: 0xffd79a, rock: 0x8c86b4, nightSand: 0x3658a8, nightRock: 0x2c3576, dust: [0x22d8ff, 0xc05cff], ripples: 0.8 },
  props: beachProps,
  skyline: beachTown,
};
