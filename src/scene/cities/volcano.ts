/** The volcano sea: black stone with a slow pulse of fire in it, warm water under a coral sky, and a deep that is lit from below. */
import type { CityLook } from "./look.ts";
import { composeVolcano, volcanoProps, volcanoRidge } from "./volcanoBasalt.ts";
import { volcanoFire } from "./volcanoFire.ts";
import { volcanoTown } from "./volcanoTown.ts";

export const volcano: CityLook = {
  id: "volcano",
  water: {
    // A low sun: teal water, coral light. What looks down already takes a little red from the ground.
    sunny: {
      top: [0x6adcd0, 0.92], mid: [0x1a7f92, 0.72], low: [0x35506e, 0.6], sun: [0xff9a68, 0.95],
      skyTop: [0x3a5cae, 0.9], skyLow: [0xff9474, 1.0],
      above: [0x9cc8dc, 0.5], below: [0xb0604e, 0.34], key: [0xffb27c, 2.1],
      grade: { exposure: 0.96, contrast: 0.32, color: 1.12, corners: 0.28, shade: [0x3a1c58, 0.36], shine: [0xfff0e0, 1], pools: 0.86, net: 0.9, haze: 0.0158, spill: 0.45, from: 0.84 },
    },
    // The last coral light goes. Plum water, and the fire takes over.
    dusk: {
      top: [0x8a62a8, 0.58], mid: [0x5a4490, 0.62], low: [0x6a345c, 0.6], sun: [0xff9070, 0.55],
      skyTop: [0x3a2470, 0.85], skyLow: [0xff7450, 0.95],
      above: [0xa89ae8, 0.75], below: [0xb04028, 0.36], key: [0xf4b8a8, 0.85],
      grade: { exposure: 0.98, contrast: 0.36, color: 1.04, corners: 0.28, shade: [0x32144c, 0.32], shine: [0xfff4ee, 1], pools: 0.9, net: 0.45, haze: 0.0165, spill: 0.55, from: 0.66 },
    },
    // Violet, never black, so that a black wall still has an outline. All warm light comes from below.
    deep: {
      top: [0x4c3a86, 0.46], mid: [0x4a3c8c, 0.62], low: [0x5c2a54, 0.72], sun: [0x8a6ad0, 0.2],
      skyTop: [0x160c30, 0.9], skyLow: [0x8a3048, 0.7],
      above: [0x9a90ec, 0.85], below: [0xc8401e, 0.42], key: [0xb4a0ff, 0.22],
      grade: { exposure: 1.02, contrast: 0.4, color: 1.04, corners: 0.28, shade: [0x28124c, 0.34], shine: [0xfff4ea, 1], pools: 0.6, net: 0, haze: 0.0172, spill: 0.55, from: 0.62 },
    },
  },
  ground: { sand: 0x5c4c56, rock: 0x6a5a66, nightSand: 0x7a6a94, nightRock: 0x8272a4, dust: [0xff5a2a, 0xb46aff], ripples: 0.9, lift: 1.5 },
  props: volcanoProps,
  compose: composeVolcano,
  ridge: volcanoRidge,
  skyline: volcanoTown,
  extra: volcanoFire,
};
