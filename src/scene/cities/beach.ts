/** The first sea: a sunny reef, a drop into the deep with living light, and a beach town with a big wheel. */
import type { CityLook } from "./look.ts";
import { beachProps, beachRidge, composeBeach } from "./beachReef.ts";
import { beachTown } from "./beachTown.ts";

export const beach: CityLook = {
  id: "beach",
  water: {
    // Late sun through clear turquoise. Warm light, cool shade.
    sunny: {
      top: [0x4ff0ee, 0.98], mid: [0x0a9cc8, 0.78], low: [0x0a78b4, 0.62], sun: [0xffecd4, 0.6],
      skyTop: [0x0f62c8, 0.95], skyLow: [0xa8dcf4, 0.95],
      above: [0x86d2ff, 0.46], below: [0x3a92bc, 0.3], key: [0xffdda8, 1.9],
      grade: { exposure: 0.88, contrast: 0.32, color: 1.12, corners: 0.28, shade: [0x0a4690, 0.42], shine: [0xfff6e4, 1], pools: 0.88, net: 1, haze: 0.0158, spill: 0.4, from: 0.88 },
    },
    // The sun is a pale disc. The warm colors go.
    dusk: {
      top: [0x4a9fd0, 0.56], mid: [0x0d4c86, 0.6], low: [0x082a5c, 0.6], sun: [0xa8d4ee, 0.42],
      skyTop: [0x24348e, 0.8], skyLow: [0xff9a78, 0.85],
      above: [0x5f9fe0, 0.36], below: [0x1f4284, 0.26], key: [0xc4dcf4, 0.85],
      grade: { exposure: 0.92, contrast: 0.38, color: 1.02, corners: 0.28, shade: [0x0a2650, 0.3], shine: [0xf4f8ff, 1], pools: 0.92, net: 0.5, haze: 0.0168, spill: 0.55, from: 0.66 },
    },
    // Night blue, never black: a shape that can hurt must stand out from it. What shines, shines alone.
    deep: {
      top: [0x2468a0, 0.46], mid: [0x0c3c6c, 0.62], low: [0x082044, 0.85], sun: [0x5a96d8, 0.2],
      skyTop: [0x070b30, 0.9], skyLow: [0x4a3a9c, 0.6],
      above: [0x4688d0, 0.4], below: [0x28408c, 0.3], key: [0x86b8ff, 0.2],
      grade: { exposure: 1, contrast: 0.42, color: 1.02, corners: 0.28, shade: [0x0a2a5c, 0.34], shine: [0xfff4e4, 1], pools: 0.6, net: 0, haze: 0.0178, spill: 0.52, from: 0.62 },
    },
  },
  ground: { sand: 0xffffff, rock: 0xffffff, nightSand: 0x6f86b8, nightRock: 0x6a78b0, dust: [0x22d8ff, 0xc05cff], ripples: 0.8 },
  props: beachProps,
  compose: composeBeach,
  ridge: beachRidge,
  skyline: beachTown,
};
