/** Shader text shared by everything in the sea. Colors are linear until `finish`. */
import { LAMPS } from "./sea.ts";

const uniforms = /* glsl */ `
uniform float uTime, uGloom, uTravel, uRim, uCaustics;
uniform vec3 uMe, uTop, uMid, uLow, uSunGlow, uSunDir, uSkyTop, uSkyLow, uFog;
uniform vec3 uLightTop, uLightLow, uLightKey, uKeyDir, uLampDir;
uniform vec4 uLamp, uCurve;
uniform vec3 uLampColor, uShadeTint, uShineTint;
uniform vec2 uScreen;
uniform float uPools, uRich, uFill;
uniform sampler2D uTile;
uniform vec4 uLampAt[${LAMPS}];
uniform vec3 uLampTint[${LAMPS}];
`;

/**
 * Paste before main() in either stage, with `seaUniforms` in the material.
 * - `vec3 haze(vec3 color, vec3 worldPos)`: fades a color into the water.
 * - `vec4 seaHaze(vec3 worldPos)`: the parts of it, cheap enough per vertex. rgb is the water color behind that
 *   place, a is how much of the thing is left.
 * - `vec3 finish(vec3 linear)`: the last step of every fragment shader, keeps bright light soft and encodes for the screen.
 */
export const hazeGlsl = /* glsl */ `${uniforms}
vec3 waterColor(vec3 dir) {
  vec3 c = mix(uMid, uTop, smoothstep(0.0, 0.7, dir.y));
  c = mix(c, uLow, smoothstep(0.0, 0.5, -dir.y));
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s;
  float core = s * s; core *= core;
  // Water colors the light that it scatters.
  return c + uSunGlow * mix(vec3(1.0), uTop * 1.7, 0.6) * (s * 0.34 + core * 0.6);
}
vec3 skyColor(vec3 dir) {
  float down = 1.0 - clamp(dir.y, 0.0, 1.0);
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s; s *= s;
  return mix(uSkyTop, uSkyLow, down * down * down * down) + mix(uSunGlow, uSkyLow * 0.55, uGloom * 1.4 * (1.0 - uGloom)) * (s * 0.35 + s * s * s * s * 0.5);
}
vec4 seaHaze(vec3 p) {
  vec3 d = p - cameraPosition;
  float len = max(length(d), 0.001);
  vec3 dir = d / len;
  float hi = max(cameraPosition.y, p.y), lo = min(cameraPosition.y, p.y);
  float under = lo >= 0.0 ? 0.0 : (hi <= 0.0 ? 1.0 : -lo / (hi - lo));
  // Seen from above, the sea is a clear turquoise body and not the blue distance that a swimmer looks into.
  float over = step(0.0, cameraPosition.y);
  float water = len * under * uFog.x * (1.0 + over * 0.9), air = len * (1.0 - under) * uFog.y;
  float keep = exp(-water * water - air * air) * smoothstep(uFog.z, uFog.z * 0.76, len);
  return vec4(mix(skyColor(dir), mix(waterColor(dir), mix(uMid, uTop, 0.4) * 0.8, over), smoothstep(0.0, 0.15, under)), keep);
}
vec3 haze(vec3 color, vec3 worldPos) {
  vec4 h = seaHaze(worldPos);
  return mix(h.rgb, color, h.a);
}
vec3 finish(vec3 c) {
  // Exposure and strength of color, then the curve of a film: soft in the bright, deep in the dark.
  c = max(mix(vec3(dot(c, vec3(0.25, 0.6, 0.15))), c, uCurve.z), 0.0) * uCurve.x;
  c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  c = pow(c, vec3(0.4545));
  // The grade of this depth: more or less contrast, one tint for the light and one for the shade.
  c = mix(c, c * c * (3.0 - 2.0 * c), uCurve.y);
  float l = dot(c, vec3(0.25, 0.6, 0.15)), dark = 1.0 - l;
  c = c * mix(vec3(1.0), uShineTint, l) + uShadeTint * dark * dark;
  #ifndef attribute
    // three.js knows the word attribute only in vertex shaders, so this is for pixels: darker corners.
    vec2 off = gl_FragCoord.xy * uScreen - 0.5;
    c *= 1.0 - uCurve.w * smoothstep(0.12, 0.62, dot(off, off) * 1.25);
  #endif
  return c;
}
`;

/** Light patterns, glow that wakes up with the dark, and the lamp. Needs hazeGlsl first. */
export const lightGlsl = /* glsl */ `
/** The net of light that ripples throw on everything. Two sheets move across each other. */
float causticAt(vec2 a, vec2 b) {
  // The deep has no light pattern, so it does not pay for one. The lowest tier takes one sheet, which slides instead of dancing.
  if (uCaustics <= 0.0) return 0.0;
  float one = texture2D(uTile, a).r;
  if (uRich < 0.5) return one * 1.5;
  float two = texture2D(uTile, b).r;
  return (one + two) * 0.6 + one * two * 2.6;
}
vec4 causticUv(vec3 p) {
  vec2 q = vec2(p.x + p.y * 0.35, p.z - uTravel);
  // The sheets also breathe, so the light dances and does not only slide.
  vec2 sway = 0.05 * sin(q.yx * 0.7854 + uTime * vec2(0.9, 0.7));
  return vec4(q / 5.0 + sway + vec2(uTime * 0.021, uTime * 0.013), q.yx / 8.0 - sway.yx + vec2(-uTime * 0.017, uTime * 0.024));
}
/** Light comes down in pools: 1 where the waves let the sun through, near 0 in the calm shade between them. */
float poolAt(vec2 p) {
  float w = sin(p.y * 0.1309 + 1.7 * sin(p.x * 0.11)) + sin(p.y * 0.20944 - p.x * 0.23 + 2.0) + 0.5 * sin(p.y * 0.41888 + p.x * 0.37);
  return smoothstep(-0.7, 1.35, w);
}
/** Sunlight that arrives at a place: less with the depth, and more or less with the pools. */
float sunAt(vec3 p) {
  if (p.y > 0.0) return 1.25;
  // The light falls along the sun, so the pool of a high place lies beside the one of the ground below it.
  float pool = poolAt(vec2(p.x, p.z - uTravel) - uKeyDir.xz / uKeyDir.y * p.y);
  return exp(p.y * 0.045) * mix(1.0, 0.12 + 1.15 * pool, uPools);
}
/** One random number per 3 m square. The 80 squares are one length of the wrapped travel. */
float hashAt(vec2 p) {
  p = floor(p / 3.0);
  return fract(sin(dot(vec2(p.x, mod(p.y, 80.0)), vec2(12.99, 78.23))) * 437.58);
}
/** Living light: each place wakes at its own moment while it gets dark, with a short flare, and answers the swimmer. */
float wake(vec3 p) {
  float at = 0.2 + 0.32 * hashAt(vec2(p.x, p.z - uTravel));
  float on = smoothstep(at, at + 0.07, uGloom);
  float flare = on * (1.0 - smoothstep(at + 0.05, at + 0.22, uGloom));
  vec3 d = p - uMe;
  float near = 1.0 / (1.0 + dot(d, d) * 0.012);
  return on * (0.55 + 0.9 * near) + flare * 0.8;
}
/** Colored light of the glowing things around a place. For the corners of a mesh, not for pixels. */
vec3 glowAt(vec3 p, vec3 n) {
  vec3 sum = vec3(0.0);
  if (uGloom < 0.15) return sum;
  for (int i = 0; i < ${LAMPS}; i++) {
    vec3 d = uLampAt[i].xyz - p;
    float far = dot(d, d) * uLampAt[i].w, left = max(1.0 - far, 0.0);
    sum += uLampTint[i] * left * left / (1.0 + far * 6.0) * (0.55 + 0.45 * dot(n, d * inversesqrt(dot(d, d) + 0.01)));
  }
  return sum;
}
/** xyz points from the place to the lamp, w is the light that arrives. */
vec4 lampAt(vec3 p) {
  vec3 d = p - uLamp.xyz;
  float len = max(length(d), 0.01);
  d /= len;
  float cone = smoothstep(0.8, 0.985, dot(d, uLampDir)) / (1.0 + len * len * 0.0028);
  // Everything close to the swimmer gets a soft light from the side of the eye, most of all the swimmer.
  float near = 0.42 / (1.0 + len * len * 0.35);
  return vec4(normalize(-d * cone + vec3(-0.25, 0.6, 0.76) * near + 0.0001), uLamp.w * cone + uFill * near);
}
`;
