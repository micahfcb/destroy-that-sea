import type { Swimmer } from "../contract.ts";

export type Place = { gain: number; side: number };
const place: Place = { gain: 1, side: 0 };

/** Where a sound is heard. The result is reused, so read it before the next call. */
export function placeOf(x: number, y: number, z: number, me: Swimmer): Place {
  const dx = x - me.x, far = Math.hypot(dx, y - me.y, z - me.z);
  place.gain = 1 / (1 + (far / 24) ** 2);
  // Close things swing wide, far things sit near the middle of the picture.
  place.side = Math.max(-0.85, Math.min(0.85, dx / (3 + far * 0.35)));
  return place;
}
/** For warnings: the side stays true, but distance never hides them. */
export function placeOfWarning(x: number, y: number, z: number, me: Swimmer): Place {
  placeOf(x, y, z, me);
  place.gain = 0.8 + 0.2 * place.gain;
  return place;
}
