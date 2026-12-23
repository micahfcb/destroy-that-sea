/** The robot sea: a works under water that never stops. Silver daylight above, indigo with neon in a steady beat below, and a city of rings and trains. */
import type { CityLook } from "./look.ts";
import { robotCity } from "./robotCity.ts";
import { composeRobot, robotProps, robotRidge } from "./robotSea.ts";

export const robot: CityLook = {
  id: "robot",
  water: {
    // Cool light on metal: the sun is white, the shade is teal.
    sunny: {
      top: [0x9cf0ea, 0.92], mid: [0x2b9fae, 0.72], low: [0x1f6f8c, 0.6], sun: [0xf0fbff, 0.62],
      skyTop: [0x3f86b8, 0.95], skyLow: [0xd4ecee, 0.95],
      above: [0xb4e4ee, 0.52], below: [0x4a8e9c, 0.32], key: [0xf2fbff, 1.75],
      grade: { exposure: 0.88, contrast: 0.36, color: 1.06, corners: 0.28, shade: [0x0a4a5e, 0.36], shine: [0xf4feff, 1], pools: 0.82, net: 0.8, haze: 0.0162, spill: 0.42, from: 0.86 },
    },
    // The day goes out, and the lights of the works take over.
    dusk: {
      top: [0x5a9ccc, 0.54], mid: [0x234c92, 0.6], low: [0x1a2a68, 0.62], sun: [0xc4dcf4, 0.4],
      skyTop: [0x2a2a86, 0.8], skyLow: [0xff86b4, 0.8],
      above: [0x7a9ee8, 0.38], below: [0x34408c, 0.28], key: [0xc8d8f8, 0.8],
      grade: { exposure: 0.94, contrast: 0.4, color: 1.06, corners: 0.28, shade: [0x141e58, 0.3], shine: [0xf4f6ff, 1], pools: 0.9, net: 0.4, haze: 0.0168, spill: 0.56, from: 0.66 },
    },
    deep: {
      top: [0x3c4cb4, 0.42], mid: [0x25246e, 0.6], low: [0x120f3e, 0.85], sun: [0x7a78e0, 0.2],
      skyTop: [0x0a0830, 0.9], skyLow: [0x6a38a8, 0.62],
      above: [0x6a78e0, 0.42], below: [0x3c3494, 0.3], key: [0x9ca8ff, 0.24],
      grade: { exposure: 1, contrast: 0.44, color: 1.08, corners: 0.28, shade: [0x1a1860, 0.32], shine: [0xf6f2ff, 1], pools: 0.6, net: 0, haze: 0.0176, spill: 0.55, from: 0.62 },
    },
  },
  ground: { map: "robot-floor", sand: 0xb2d0d8, rock: 0x7298b4, nightSand: 0x5e6ab8, nightRock: 0x5a5ca4, dust: [0x22d8ff, 0xff4fc8], ripples: 0.55 },
  props: robotProps,
  compose: composeRobot,
  ridge: robotRidge,
  skyline: robotCity,
};
