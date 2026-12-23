/** The graveyard of proud ships: low amber sun in green-gold water, plum and teal below, and lanterns that never went out. */
import type { CityLook } from "./look.ts";
import { composePirate, pirateProps, pirateRidge } from "./pirateShips.ts";
import { pirateTown } from "./pirateTown.ts";

export const pirate: CityLook = {
  id: "pirate",
  water: {
    // An hour before sunset. Gold above, green in the distance, plum in the shade.
    sunny: {
      top: [0xf0d070, 0.84], mid: [0x2f9a8c, 0.74], low: [0x3a5a96, 0.62], sun: [0xffcf8a, 0.8],
      skyTop: [0x4a62b4, 0.95], skyLow: [0xffb870, 1],
      above: [0xd8e0c8, 0.5], below: [0x6a68c0, 0.42], key: [0xffcf8e, 1.95],
      grade: { exposure: 0.88, contrast: 0.35, color: 1.16, corners: 0.42, shade: [0x34207c, 0.42], shine: [0xfff4e2, 1], pools: 0.88, net: 0.85, haze: 0.0155, spill: 0.4, from: 0.88 },
    },
    // The sun touches the sea. Rose light lies on the wood, the ground is violet.
    dusk: {
      top: [0xff9a6a, 0.6], mid: [0x5a4a8c, 0.6], low: [0x2c2a68, 0.6], sun: [0xffa070, 0.6],
      skyTop: [0x34287a, 0.85], skyLow: [0xff8450, 0.95],
      above: [0xd090c0, 0.36], below: [0x4a3a90, 0.3], key: [0xffb484, 1.05],
      grade: { exposure: 0.94, contrast: 0.38, color: 1.06, corners: 0.48, shade: [0x2a1660, 0.32], shine: [0xfff0e2, 1], pools: 0.9, net: 0.45, haze: 0.0165, spill: 0.55, from: 0.66 },
    },
    // Deep teal with plum below. The lanterns are the only warm light, so they lead the way.
    deep: {
      top: [0x3a8a98, 0.46], mid: [0x0e5260, 0.62], low: [0x3a1660, 0.85], sun: [0x7ac0c8, 0.2],
      skyTop: [0x120a34, 0.9], skyLow: [0x7a3a7c, 0.7],
      above: [0x5aa8c0, 0.38], below: [0x5a3a98, 0.34], key: [0xa8d8e0, 0.22],
      grade: { exposure: 1.02, contrast: 0.42, color: 1.06, corners: 0.42, shade: [0x24104e, 0.34], shine: [0xfff0da, 1], pools: 0.6, net: 0, haze: 0.0174, spill: 0.55, from: 0.6 },
    },
  },
  ground: { sand: 0xf2e6ea, rock: 0xdcc8ea, nightSand: 0x7a88a8, nightRock: 0x7a6aa8, dust: [0xffb04a, 0x8a6cff], ripples: 0.9 },
  props: pirateProps,
  compose: composePirate,
  ridge: pirateRidge,
  skyline: pirateTown,
};
