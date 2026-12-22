/**
 * The small pictures of all effects, drawn by numbers in one shader, so that every effect shares one draw call.
 * Each returns color and cover. A cover of 0 with a color is pure light that is added to the picture.
 */
export const SHAPE = {
  dot: 0, bubble: 1, ring: 2, spark: 3, coin: 4, arrow: 5, burst: 6, streak: 7, star: 8, heart: 9,
  sign: 10, foam: 11, link: 12, film: 13, aim: 14, note: 15, bulb: 16,
} as const;
export type Shape = (typeof SHAPE)[keyof typeof SHAPE];

/** `p` runs from -1 to 1. `t` is the age from 0 to 1, `seed` a number from 0 to 1, `c` the wanted color. */
export const shapesGlsl = /* glsl */ `
float cut(float edge, float d) { float w = fwidth(d) + 0.001; return 1.0 - smoothstep(edge - w, edge + w, d); }
vec3 film(float x) { return 0.55 + 0.45 * cos(6.2832 * (x + vec3(0.0, 0.33, 0.62))); }
float star5(vec2 p) {
  float a = atan(p.x, p.y) / 6.2832 * 5.0;
  a = abs(fract(a) - 0.5) * 2.0; // 1 at a point, 0 between two
  return length(p) / mix(0.5, 1.0, a * a * (0.6 + 0.4 * a));
}
float heartAt(vec2 p) {
  p = vec2(abs(p.x), p.y + 0.42) / 1.28;
  if (p.x + p.y > 1.0) return length(p - vec2(0.25, 0.75)) - 0.3535;
  vec2 a = p - vec2(0.0, 1.0), b = p - 0.5 * max(p.x + p.y, 0.0);
  return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y);
}
vec4 paint(int shape, vec2 p, vec3 c, float t, float seed) {
  float r = length(p);
  if (shape == 0) { float a = max(1.0 - r, 0.0); return vec4(c, a * a); }
  if (shape == 1) {
    float in1 = cut(0.94, r);
    float rim = pow(clamp(r, 0.0, 1.0), 5.0);
    float shine = cut(0.2, length(p - vec2(-0.36, 0.42))) + 0.5 * cut(0.1, length(p - vec2(0.42, -0.4)));
    return vec4(c * (0.75 + 0.5 * rim) + shine, in1 * min(0.1 + 0.8 * rim + shine, 1.0));
  }
  if (shape == 2) {
    // A wave in the water: one crisp bright line, with a soft trace of color behind it.
    float line = 0.022 + 0.03 * (1.0 - t), d = 0.95 - r;
    float crest = max(1.0 - abs(d) / line, 0.0), trace = d > 0.0 ? exp(-d * (9.0 + 8.0 * t)) : 0.0;
    float a = crest * crest * (3.0 - 2.0 * crest);
    return vec4(mix(c, vec3(1.0), a * 0.45), max(a, trace * 0.42) * step(r, 0.999));
  }
  if (shape == 3) {
    vec2 q = abs(p);
    float d = sqrt(q.x) + sqrt(q.y);
    float core = max(1.0 - r * 2.4, 0.0);
    return vec4(mix(c, vec3(1.0), core), clamp((1.0 - d) * 3.0, 0.0, 1.0) + core * core);
  }
  if (shape == 4) {
    float turn = cos(t * 11.0 + seed * 6.28), wide = max(abs(turn), 0.16);
    vec2 q = vec2(p.x / wide, p.y);
    float d = length(q), a = cut(0.92, d);
    float rim = smoothstep(0.62, 0.68, d) - smoothstep(0.74, 0.8, d);
    float glint = smoothstep(0.24, 0.0, abs(q.x * 0.7 + q.y - turn * 1.6));
    vec3 g = mix(vec3(1.0, 0.42, 0.02), vec3(1.0, 0.76, 0.12), smoothstep(-0.9, 0.7, q.y + q.x * 0.3));
    g = mix(g, vec3(0.8, 0.3, 0.0), rim * 0.75 * step(q.y, 0.6 - q.x));
    g += vec3(0.5, 0.4, 0.2) * cut(0.4, star5(q * 1.9)) * 0.8;
    return vec4(g + glint * 0.7, a);
  }
  if (shape == 5) {
    float d = abs(p.y * 0.9 + abs(p.x) * 0.95 - 0.28);
    float a = cut(0.25, d) * cut(0.92, abs(p.x));
    return vec4(mix(c * 0.35, c, cut(0.16, d)), a);
  }
  if (shape == 6) {
    float a = atan(p.y, p.x), jag = abs(fract(a / 6.2832 * 11.0 + seed) - 0.5) * 2.0;
    jag *= jag;
    float edge = mix(0.5, 0.94 - 0.16 * sin(a * 3.0 + seed * 20.0), jag);
    float inner = cut(edge * 0.8, r);
    return vec4(mix(c, vec3(1.0, 0.98, 0.86), inner * smoothstep(0.75, 0.15, r / edge)), cut(edge, r));
  }
  if (shape == 7) { float a = max(1.0 - p.x * p.x, 0.0) * max(1.0 - p.y * p.y, 0.0); return vec4(c, a * a); }
  if (shape == 8) {
    float d = star5(p);
    return vec4(mix(c * vec3(0.85, 0.5, 0.2), c + 0.25 * smoothstep(0.5, 0.0, length(p - vec2(-0.12, 0.2))), cut(0.7, d)), cut(0.92, d));
  }
  if (shape == 9) {
    float d = heartAt(p);
    return vec4(mix(c * 0.6, c, cut(-0.09, d)) + 0.7 * cut(0.13, length(p - vec2(-0.36, 0.3))), cut(0.0, d));
  }
  if (shape == 10) {
    // A soft triangle with a mark in it. Its form says danger also without its color.
    vec2 q = p * 1.12 + vec2(0.0, 0.1);
    float d = max(abs(q.x) * 0.87 + q.y * 0.5, -q.y) - 0.46;
    d = mix(d, length(q) - 0.62, 0.22);
    float mark = min(max(abs(q.x) - 0.085 - 0.05 * q.y, abs(q.y - 0.1) - 0.24), length(q - vec2(0.0, -0.3)) - 0.1);
    vec3 k = mix(vec3(0.2, 0.05, 0.02), c, cut(-0.07, d));
    return vec4(mix(k, vec3(0.2, 0.05, 0.02), cut(0.0, mark)), cut(0.06, d));
  }
  if (shape == 11) {
    float d = 1.0;
    for (int i = 0; i < 4; i++) {
      float k = float(i) * 1.7 + seed * 43.0;
      d = min(d, length(p - 0.36 * vec2(cos(k), sin(k * 1.3))) - 0.42 - 0.13 * sin(k * 2.1));
    }
    float a = smoothstep(0.1, -0.2, d);
    return vec4(c * (0.8 + 0.3 * smoothstep(-0.6, 0.6, p.y) + 0.12 * a), a);
  }
  if (shape == 12) {
    // Light that hangs between two bubbles, with beads that run along it. t is the time here, seed the strength.
    float sag = 1.0 - p.y * p.y;
    float d1 = abs(p.x - 0.5 * sin(p.y * 5.0 + t * 7.0) * sag), d2 = abs(p.x + 0.5 * sin(p.y * 6.0 - t * 5.0) * sag);
    float thread = 0.05 / (0.05 + d1 * d1 * 9.0) + 0.05 / (0.05 + d2 * d2 * 9.0);
    float bead = max(1.0 - length(vec2(p.x * 1.6, (fract(p.y * 1.5 - t * 1.6) - 0.5) * 2.2)), 0.0);
    float a = (thread * 0.42 + bead * bead * (0.6 + seed)) * max(1.0 - p.x * p.x, 0.0) * (0.5 + 0.7 * seed);
    return vec4(c + bead * bead, a);
  }
  if (shape == 13) {
    // One torn piece of a bubble's skin.
    float a = atan(p.y, p.x) / 6.2832, along = abs(fract(a + seed) - 0.5) * 2.0;
    float d = abs(r - 0.78), w = 0.17 * smoothstep(1.0 - 0.3 * (1.0 - t), 1.0, along) + 0.001;
    return vec4(film(a * 2.0 + seed) * 0.7 + c * 0.6, smoothstep(w, w * 0.4, d) * step(0.01, w));
  }
  if (shape == 14) {
    // Four brackets that close in. t runs to 1 at the moment of the charge.
    float a = abs(fract(atan(p.y, p.x) / 6.2832 * 4.0 + t * 0.5) - 0.5) * 2.0;
    float at = mix(0.86, 0.56, t), d = abs(r - at);
    float arc = cut(0.026 + 0.012 * t, d) * smoothstep(0.42, 0.5, a);
    vec2 q = abs(vec2(p.x + p.y, p.x - p.y) * 0.7071);
    float tick = cut(0.026, min(q.x, q.y)) * step(at - 0.16, r) * cut(at + 0.02, r);
    return vec4(c, max(arc, tick) * 0.95);
  }
  if (shape == 16) {
    // A lamp of glass that is on: an idea.
    vec2 q = p - vec2(0.0, 0.2);
    float glass = min(length(q) - 0.56, max(abs(p.x) - 0.26 - 0.1 * (p.y + 0.4), abs(p.y + 0.3) - 0.24));
    float socket = max(abs(p.x) - 0.25 + 0.12 * step(p.y, -0.78), abs(p.y + 0.68) - 0.2);
    float wire = abs(length((q + vec2(0.0, 0.02)) * vec2(1.0, 1.25)) - 0.2) - 0.035;
    vec3 k = mix(c, vec3(1.0, 0.98, 0.8), smoothstep(0.55, 0.0, length(q)));
    k = mix(k, vec3(1.0, 0.45, 0.05), cut(0.0, wire) * 0.8);
    k = mix(k, vec3(0.38, 0.44, 0.6) * (0.8 + 0.5 * step(0.5, fract(p.y * 7.0))), cut(0.0, socket));
    k = mix(k, vec3(0.45, 0.16, 0.02), 1.0 - cut(-0.055, min(glass, socket)));
    return vec4(k + 0.7 * cut(0.1, length(q - vec2(-0.24, 0.24))), cut(0.0, min(glass, socket)));
  }
  // A music note.
  float head = length((p - vec2(-0.25, -0.5)) * vec2(0.85, 1.15)) - 0.3;
  float stem = max(abs(p.x - 0.03) - 0.07, abs(p.y - 0.12) - 0.62);
  float flag = max(length(p - vec2(-0.02, 0.2)) - 0.62, 0.48 - length(p - vec2(-0.12, 0.04)));
  flag = max(max(flag, -p.x), 0.1 - p.y);
  float d = min(min(head, stem), flag);
  return vec4(c, cut(0.0, d));
}`;
