/** The sea of sweets: apricot water under a mint light, then raspberry, then dark berry with glowing gums. At its end stands a city of pastry. */
import type { CityLook } from "./look.ts";
import { candyProps, candyRidge, composeCandy } from "./candyReef.ts";
import { candyTown } from "./candyTown.ts";

export const candy: CityLook = {
  id: "candy",
  water: {
    // Late sun through clear apricot syrup. The sky behind the waves is mint, and so is the light from above: the shade stays fresh.
    sunny: {
      top: [0xbcf4d0, 0.92], mid: [0xff9a98, 0.78], low: [0xd0708c, 0.66], sun: [0xffe0cc, 0.5],
      skyTop: [0x18b890, 1.05], skyLow: [0xffd9b0, 0.95],
      above: [0xc4f8ea, 0.5], below: [0xd88060, 0.3], key: [0xfff0e4, 1.75],
      grade: { exposure: 0.92, contrast: 0.36, color: 1.14, corners: 0.4, shade: [0x5a2058, 0.24], shine: [0xfff8ea, 1], pools: 0.88, net: 0.9, haze: 0.0156, spill: 0.4, from: 0.9 },
    },
    dusk: {
      top: [0xff9a86, 0.5], mid: [0xa8305c, 0.56], low: [0x4a1238, 0.6], sun: [0xffc9a0, 0.4],
      skyTop: [0x4a2a86, 0.8], skyLow: [0xff9a78, 0.85],
      above: [0xf0a0b0, 0.34], below: [0x7a2a5c, 0.28], key: [0xffd8c4, 0.85],
      grade: { exposure: 0.92, contrast: 0.38, color: 1.04, corners: 0.48, shade: [0x3a0a40, 0.3], shine: [0xfff6f0, 1], pools: 0.9, net: 0.45, haze: 0.0166, spill: 0.55, from: 0.68 },
    },
    // Berry and cocoa, never black. What is made of gum shines in it.
    deep: {
      top: [0x8a3a86, 0.42], mid: [0x5a1a50, 0.5], low: [0x30101e, 0.8], sun: [0xe08ac0, 0.18],
      skyTop: [0x140a34, 0.9], skyLow: [0x8a3a80, 0.6],
      above: [0xb06ab8, 0.36], below: [0x6a3048, 0.3], key: [0xffb8d8, 0.2],
      grade: { exposure: 1, contrast: 0.42, color: 1.04, corners: 0.42, shade: [0x3a0c3c, 0.3], shine: [0xfff4e8, 1], pools: 0.6, net: 0, haze: 0.0176, spill: 0.52, from: 0.62 },
    },
  },
  ground: { sand: 0xffdafa, rock: 0x86625c, nightSand: 0x9a6280, nightRock: 0x6a4450, dust: [0x4dffc0, 0xffa24d], ripples: 0.55 },
  props: candyProps,
  compose: composeCandy,
  ridge: candyRidge,
  skyline: candyTown,
};
