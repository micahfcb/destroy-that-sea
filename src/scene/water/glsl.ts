/** Shader text shared by everything in the sea. Colors are linear until `finish`. */

const uniforms = /* glsl */ `
uniform float uTime, uGloom, uTravel, uRim, uCaustics;
uniform vec3 uMe, uTop, uMid, uLow, uSunGlow, uSunDir, uSkyTop, uSkyLow, uFog;
uniform vec3 uLightTop, uLightLow, uLightKey, uKeyDir, uLampDir;
uniform vec4 uLamp;
uniform sampler2D uTile;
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
  return c + uSunGlow * (s * 0.3 + core * 0.55);
}
vec3 skyColor(vec3 dir) {
  float down = 1.0 - clamp(dir.y, 0.0, 1.0);
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s; s *= s;
  return mix(uSkyTop, uSkyLow, down * down * down * down) + uSunGlow * (s * 0.35 + s * s * s * s * 0.5);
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
  // Haze and water pull all colors together, so they get a little of their strength back.
  c = max(mix(vec3(dot(c, vec3(0.25, 0.6, 0.15))), c, 1.16), 0.0);
  vec3 over = max(c - 0.55, 0.0);
  c = min(c, 0.55) + over / (1.0 + over * 1.7);
  return pow(c, vec3(0.4545));
}
`;

/** Light patterns, glow that wakes up with the dark, and the lamp. Needs hazeGlsl first. */
export const lightGlsl = /* glsl */ `
/** The net of light that ripples throw on everything. Two sheets move across each other. */
float causticAt(vec2 a, vec2 b) {
  // The deep has no light pattern, so it does not pay for one.
  return uCaustics > 0.0 ? min(texture2D(uTile, a).r, texture2D(uTile, b).r) : 0.0;
}
vec4 causticUv(vec3 p) {
  vec2 q = vec2(p.x + p.y * 0.35, p.z - uTravel);
  return vec4(q / 7.5 + vec2(uTime * 0.031, uTime * 0.019), q / 10.0 + vec2(-uTime * 0.023, uTime * 0.034));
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
/** xyz points from the place to the lamp, w is the light that arrives. */
vec4 lampAt(vec3 p) {
  vec3 d = p - uLamp.xyz;
  float len = max(length(d), 0.01);
  d /= len;
  float cone = smoothstep(0.8, 0.985, dot(d, uLampDir)) / (1.0 + len * len * 0.0028);
  // Everything close to the swimmer gets a soft light from the side of the eye, most of all the swimmer.
  float near = 0.7 / (1.0 + len * len * 0.45);
  return vec4(normalize(-d * cone + vec3(-0.25, 0.6, 0.76) * near + 0.0001), uLamp.w * (cone + near));
}
`;
