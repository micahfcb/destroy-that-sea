/**
 * Turns the light and the water of the whole picture into the warm light inside the whale, and back. The atmosphere sets
 * the same values anew at the start of each frame, so nothing has to be cleaned up. Half way the water is so thick with warm light that
 * the open sea can be taken away behind it, and the cave put in its place.
 */
import { Color } from "three";
import { mix } from "../../ease.ts";
import { sea } from "../../kit.ts";

const lit = (hex: number, strength: number) => new Color(hex).multiplyScalar(strength);
/** Shut and open: with the beat of the heart the whole cave goes from deep berry to gold. */
const COLORS = [
  [sea.top, lit(0xd03a50, 0.32), lit(0xff9a4a, 0.66)],
  [sea.mid, lit(0x9a1450, 0.26), lit(0xf0483c, 0.42)],
  [sea.low, lit(0x4c0832, 0.34), lit(0x9a1c34, 0.42)],
  [sea.sunGlow, lit(0, 0), lit(0, 0)],
  [sea.lightTop, lit(0xff9a8a, 0.50), lit(0xffc890, 0.72)],
  [sea.lightLow, lit(0xb02058, 0.34), lit(0xe85a48, 0.46)],
  [sea.lightKey, lit(0xffc8a4, 0.62), lit(0xffd8a0, 0.95)],
  [sea.shadeTint, lit(0x4a0a3a, 0.26), lit(0x5a1420, 0.20)],
  [sea.shineTint, lit(0xfff0ea, 1), lit(0xfff2dc, 1)],
] as const;
const goal = new Color();

/** k: 0 the sea, 1 inside. glow: the light of the heart, 0 to 1. */
export function light(k: number, glow: number): void {
  if (k <= 0) return;
  for (const [value, shut, open] of COLORS) value.value.lerp(goal.lerpColors(shut, open, glow), k);
  sea.fog.value.x = mix(sea.fog.value.x, 0.0205, k) + 0.62 * k * (1 - k);
  sea.curve.value.set(mix(sea.curve.value.x, 1.02, k), mix(sea.curve.value.y, 0.36, k), mix(sea.curve.value.z, 1.04, k), mix(sea.curve.value.w, 0.46, k));
  sea.caustics.value *= 1 - k;
  sea.pools.value *= 1 - k;
  sea.spill.value.set(mix(sea.spill.value.x, 0.42, k), mix(sea.spill.value.y, 0.74, k));
  // Of the cold lamp of the swimmer only a little stays.
  sea.lamp.value.w *= 1 - 0.75 * k;
}
