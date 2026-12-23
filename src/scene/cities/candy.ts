/** The sea of sweets: apricot water under a mint light, then raspberry, then dark berry with glowing gums. At its end stands a city of pastry. */
import type { CityLook } from "./look.ts";
import { candyProps, candyRidge, composeCandy } from "./candyReef.ts";
import { candyTown } from "./candyTown.ts";

export const candy: CityLook = {
  id: "candy",
  water: {
    // Clear raspberry lemonade under a mint sky. The light from above is mint too: the shade stays fresh, and cocoa and cream stand out.
    sunny: {
      top: [0x7af0c4, 0.8], mid: [0xf64c7c, 0.6], low: [0xb02868, 0.56], sun: [0xffd89a, 0.55],
      skyTop: [0x08b890, 1.05], skyLow: [0xffc890, 0.9],
      above: [0xc4f8ea, 0.5], below: [0xd86a60, 0.26], key: [0xfff2dc, 1.7],
      grade: { exposure: 0.95, contrast: 0.5, color: 1.16, corners: 0.38, shade: [0x4a1450, 0.2], shine: [0xfffaf0, 1], pools: 0.85, net: 0.85, haze: 0.0108, spill: 0.36, from: 0.92 },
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
  ground: { map: "candy-floor", crumbs: 0xb87a58, sand: 0xe6d4d4, rock: 0x8a5a48, nightSand: 0xa07088, nightRock: 0x6a4450, dust: [0x4dffc0, 0xffa24d], ripples: 0.12 },
  props: candyProps,
  compose: composeCandy,
  ridge: candyRidge,
  skyline: candyTown,
};
