/**
 * Colored light that glowing things throw on what stands around them. Every part may add some in `update`, as with
 * `glows`; the six that matter most from here reach the shaders. They fade in with the distance, so none of them jumps.
 */
import { Color, Vector4 } from "three";
import { linear } from "./glows.ts";
import { LAMPS, sea } from "./sea.ts";

type One = { place: Vector4; color: Color; weight: number };
const list: One[] = [];
let count = 0;

export const lamps = {
  /** World place, how far the light reaches in metres, color, strength (1 is strong). */
  add(x: number, y: number, z: number, reach: number, color: number | Color, strength: number) {
    // Behind the camera and far ahead nobody would see it.
    const weight = strength * reach * Math.min(1, Math.max(0, (z + 46) / 12)) * Math.min(1, Math.max(0, (7 - z) / 4));
    if (weight < 0.02) return;
    const one = (list[count] ??= { place: new Vector4(), color: new Color(), weight: 0 });
    count++;
    one.place.set(x, y, z, 1 / (reach * reach));
    one.color.copy(typeof color === "number" ? linear(color) : color).multiplyScalar(weight / reach);
    // Nearer lamps win.
    one.weight = weight / (1 + 0.004 * (x * x + z * z));
  },
  /** Engine only: start of a frame. */
  clear() { count = 0; },
  /** Engine only: after all parts have added theirs. */
  flush() {
    for (let k = 0; k < LAMPS; k++) {
      let best = -1;
      for (let i = 0; i < count; i++) if (list[i].weight > 0 && (best < 0 || list[i].weight > list[best].weight)) best = i;
      if (best < 0) { sea.lampAt.value[k].set(0, 1e3, 0, 1); sea.lampTint.value[k].setRGB(0, 0, 0); continue; }
      sea.lampAt.value[k].copy(list[best].place);
      sea.lampTint.value[k].copy(list[best].color);
      list[best].weight = 0;
    }
    // The seventh would jump in when one of the six leaves, so the weakest of the six is always a little dimmed.
    sea.lampTint.value[LAMPS - 1].multiplyScalar(0.5);
  },
};
