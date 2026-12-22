/**
 * The shape of the sea floor, written twice: for the graphics chip and for placing things on it.
 * Change both together. Heights in metres, z in metres from the beach.
 *
 * The way of the swimmer (|x| < 9) stays lower than -10.6, except at the shore and in front of the city.
 * In sunny water the sides rise to reefs. Then the sand breaks off into a gap, and behind it the sides fall
 * into the dark, so the swimmer flies along the back of a mountain.
 */
import { Vector4 } from "three";
import { smooth } from "../ease.ts";

export const land = {
  /** x: where the gap begins, y: where it ends, z: distance of the city shore, w: the swimmer's real z. */
  shape: { value: new Vector4(500, 545, 1e5, 0) },
};
/** The gap opens while the light goes, so the first lights wake up inside it. */
const GAP = 46, GAP_AT = 0.33;

export function setLand(length: number) {
  land.shape.value.set(length * GAP_AT, length * GAP_AT + GAP, 1e5, 0);
}

/** 0 shallow, 1 deep. */
export const deepAt = (z: number) => smooth(land.shape.value.x - 10, land.shape.value.y, z);

export function floorAt(x: number, z: number) {
  const { x: from, y: to, z: city } = land.shape.value, s = Math.abs(x), side = x < 0 ? -1 : 1, deep = deepAt(z);
  const dunes = 0.28 * Math.sin(x * 0.31 + z * 0.17) + 0.22 * Math.sin(z * 0.39 - x * 0.23) + 0.12 * Math.sin(x * 0.9 + z * 0.61);
  const edge = s + 3 * Math.sin(z * 0.053 + side) + 1.5 * Math.sin(z * 0.17 + side * 2);
  const reef = smooth(10, 32, edge) * (6 + 2.2 * Math.sin(z * 0.071 + side * 1.3)) * (1 - deep);
  const fall = smooth(10, 30, edge) * 15 * deep;
  const hole = smooth(from - 4 + 2 * Math.sin(x * 0.4), from + 9, z) * (1 - smooth(to - 18, to + 2 * Math.sin(x * 0.3), z)) * 4;
  // The walls of the gap go down in four broad steps.
  const gap = (Math.floor(hole) + smooth(0.3, 0.8, hole % 1)) * 4.25;
  const h = -11.3 + dunes + reef - fall - gap;
  const shore = 1 - smooth(-14, 30, z);
  const beach = smooth(city - 46, city - 2, z);
  return h * (1 - shore) * (1 - beach) - 2.2 * shore + 0.9 * beach;
}

export const landGlsl = /* glsl */ `
uniform vec4 uLand;
float deepAt(float z) { return smoothstep(uLand.x - 10.0, uLand.y, z); }
float floorAt(vec2 p) {
  float x = p.x, z = p.y, s = abs(x), side = x < 0.0 ? -1.0 : 1.0, deep = deepAt(z);
  float dunes = 0.28 * sin(x * 0.31 + z * 0.17) + 0.22 * sin(z * 0.39 - x * 0.23) + 0.12 * sin(x * 0.9 + z * 0.61);
  float edge = s + 3.0 * sin(z * 0.053 + side) + 1.5 * sin(z * 0.17 + side * 2.0);
  float reef = smoothstep(10.0, 32.0, edge) * (6.0 + 2.2 * sin(z * 0.071 + side * 1.3)) * (1.0 - deep);
  float fall = smoothstep(10.0, 30.0, edge) * 15.0 * deep;
  float hole = smoothstep(uLand.x - 4.0 + 2.0 * sin(x * 0.4), uLand.x + 9.0, z)
    * (1.0 - smoothstep(uLand.y - 18.0, uLand.y + 2.0 * sin(x * 0.3), z)) * 4.0;
  float gap = (floor(hole) + smoothstep(0.3, 0.8, fract(hole))) * 4.25;
  float h = -11.3 + dunes + reef - fall - gap;
  float shore = 1.0 - smoothstep(-14.0, 30.0, z);
  float beach = smoothstep(uLand.z - 46.0, uLand.z - 2.0, z);
  return h * (1.0 - shore) * (1.0 - beach) - 2.2 * shore + 0.9 * beach;
}`;
