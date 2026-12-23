/** The sign of the crazy sea: a large striped whirl that turns. It stands where two worlds meet, and on top of the wheel in its city. */
import { BufferGeometry, CylinderGeometry, Float32BufferAttribute } from "three";
import { blend, join, paint } from "../shapes.ts";
import type { CityLook } from "./look.ts";
import { beach } from "./beach.ts";

/** Colors of all worlds, once around the circle. */
export const RAINBOW = [0xff4a6a, 0xff9a2c, 0xffe04a, 0x4ae88a, 0x3ac8ff, 0xa86aff];
/** A soft color between two of the rainbow. `t` goes around once from 0 to 1. */
export const rainbow = (t: number) => { const k = (((t % 1) + 1) % 1) * 6, i = Math.floor(k) % 6; return blend(RAINBOW[i], RAINBOW[(i + 1) % 6], k - i); };

/** A round lens with a spiral on it, facing +z, radius 1. Its corners follow the spiral, so the border between two colors stays sharp. */
export function whirl(cuts: number, rows: number, bands = 12): BufferGeometry {
  const pos: number[] = [], normal: number[] = [], color: number[] = [], glow: number[] = [], index: number[] = [];
  for (const front of [1, -1]) for (let i = 0; i < bands; i++) {
    const c = i % 2 ? blend(0xfff4ea, 0, 0) : rainbow(i / bands), start = pos.length / 3;
    for (let k = 0; k <= cuts; k++) for (let j = 0; j <= rows; j++) {
      const far = j / rows, a = ((i + k / cuts) / bands + far * 0.42) * Math.PI * 2, bow = Math.sqrt(1 - far * far * 0.96);
      pos.push(Math.cos(a) * far, Math.sin(a) * far, front * 0.2 * bow); normal.push(Math.cos(a) * far * 0.7, Math.sin(a) * far * 0.7, front * bow);
      color.push(c.r, c.g, c.b); glow.push(0.4);
      if (k < cuts && j < rows) { const p = start + k * (rows + 1) + j, q = p + rows + 1; index.push(...(front > 0 ? [p, p + 1, q + 1, p, q + 1, q] : [p, q + 1, p + 1, p, q, q + 1])); }
    }
  }
  const g = new BufferGeometry();
  for (const [name, data, size] of [["position", pos, 3], ["normal", normal, 3], ["color", color, 3], ["aGlow", glow, 1]] as const) g.setAttribute(name, new Float32BufferAttribute(data, size));
  g.setIndex(index);
  g.normalizeNormals();
  return g;
}

const HIGH = 3.7, WIDE = 1.75;
/** On a striped stick, 5.4 m high. */
function sign(far: boolean) {
  const stick = paint(new CylinderGeometry(0.13, 0.15, HIGH - WIDE + 0.5, far ? 5 : 9, far ? 4 : 14).translate(0, (HIGH - WIDE - 0.4) / 2, 0), (x, y) => (Math.sin(y * 7 + x * 6) > 0 ? blend(0xff4a6a, 0, 0) : blend(0xfff8f0, 0, 0)), () => 0.2);
  return join([whirl(far ? 1 : 3, far ? 3 : 7).scale(WIDE, WIDE, WIDE).translate(0, HIGH, 0), stick]);
}
/** What is above the stick turns around its own middle. */
const SPIN = `if (position.y > ${(HIGH - WIDE).toFixed(2)} && length(position.xy - vec2(0.0, ${HIGH.toFixed(2)})) < ${(WIDE + 0.05).toFixed(2)}) {
  float a = uTime * 0.9, c = cos(a), s = sin(a);
  mat2 spin = mat2(c, s, -s, c);
  transformed.xy = spin * (position.xy - vec2(0.0, ${HIGH.toFixed(2)})) + vec2(0.0, ${HIGH.toFixed(2)});
  objectNormal.xy = spin * objectNormal.xy;
}`;

export const own: CityLook = {
  ...beach,
  props: {
    whirl: { file: "code", part: "crazy whirl", make: sign, look: { vertexColors: true, glow: 0.8, wakes: true, fade: true, gloss: 0.9, rim: 0xff9af0, vertex: { bend: SPIN } }, room: 16, halo: { up: HIGH, radius: 2.4, strength: 0.2, color: 0xffb0f0 } },
  },
};
