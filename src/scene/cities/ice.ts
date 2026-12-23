/** The ice sea: quiet, blue and clear under a broken ceiling of ice, then a dark hall of glowing crystals, and a city under the northern light. */
import type { CityLook } from "./look.ts";
import { composeIce, iceProps, iceRidge } from "./iceSea.ts";
import { iceTown } from "./iceTown.ts";

export const ice: CityLook = {
  id: "ice",
  water: {
    // A low white sun above the ice. The light is cool, the shade is blue.
    sunny: {
      top: [0x9fe8f8, 0.9], mid: [0x2f8ec8, 0.78], low: [0x1c62a8, 0.62], sun: [0xf4fbff, 0.6],
      skyTop: [0x4a94d8, 0.95], skyLow: [0xdcf0fa, 0.95],
      above: [0xa8dcff, 0.52], below: [0x3f86c4, 0.34], key: [0xf0f8ff, 1.6],
      grade: { exposure: 0.88, contrast: 0.34, color: 1.08, corners: 0.28, shade: [0x0a3f8c, 0.38], shine: [0xf4fbff, 1], pools: 0.86, net: 0.5, haze: 0.0142, spill: 0.45, from: 0.84 },
    },
    dusk: {
      top: [0x5aa8e0, 0.58], mid: [0x1b4f98, 0.62], low: [0x102f70, 0.62], sun: [0xd0e4ff, 0.42],
      skyTop: [0x0a1248, 0.7], skyLow: [0x4a62b8, 0.56],
      above: [0x78b0f0, 0.4], below: [0x2c4c98, 0.28], key: [0xc8dcff, 0.85],
      grade: { exposure: 0.94, contrast: 0.4, color: 1.04, corners: 0.28, shade: [0x0c2860, 0.32], shine: [0xf4f8ff, 1], pools: 0.92, net: 0.25, haze: 0.0155, spill: 0.55, from: 0.66 },
    },
    // The northern light comes through the cracks: green and violet on blue ice.
    deep: {
      top: [0x2f9cb0, 0.48], mid: [0x123c80, 0.6], low: [0x0a1f50, 0.85], sun: [0x58e0b8, 0.24],
      skyTop: [0x060a2c, 0.9], skyLow: [0x2f8a90, 0.6],
      above: [0x58b4d8, 0.42], below: [0x30429c, 0.3], key: [0x8ff0e0, 0.26],
      grade: { exposure: 1, contrast: 0.42, color: 1.06, corners: 0.28, shade: [0x0c2a68, 0.34], shine: [0xf4fcff, 1], pools: 0.6, net: 0, haze: 0.0168, spill: 0.55, from: 0.62 },
    },
  },
  ground: { sand: 0xb4cce0, rock: 0x5c9cff, nightSand: 0x5480c0, nightRock: 0x3c68d0, dust: [0x4affe0, 0x9a7cff], ripples: 0.2, map: "ice-floor" },
  ceiling: [0.62, 0.8, 0.92, 0.4],
  props: iceProps,
  compose: composeIce,
  ridge: iceRidge,
  skyline: iceTown,
};
