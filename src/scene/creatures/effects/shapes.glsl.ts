/**
 * The small pictures of all effects, drawn by numbers in one shader, so that every effect shares one draw call.
 * Each returns color and cover. A cover of 0 with a color is pure light that is added to the picture.
 */
export const SHAPE = {
  dot: 0, bubble: 1, ring: 2, spark: 3, coin: 4, burst: 6, streak: 7, star: 8, heart: 9,
  mark: 10, foam: 11, link: 12, film: 13, aim: 14, note: 15, rewind: 16,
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
    float line = 0.012 + 0.02 * (1.0 - t), d = 0.95 - r;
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
    // The coin of the game from afar: a bright rim, a dark field, a raised star, and light that runs over it.
    float turn = cos(t * 11.0 + seed * 6.28), wide = max(abs(turn), 0.14);
    vec2 q = vec2(p.x / wide, p.y);
    float d = length(q), a = cut(0.94, d), rim = smoothstep(0.70, 0.76, d), star = cut(0.52, star5(q * 1.05));
    float light = 0.5 + 0.5 * dot(normalize(vec3(q * 0.7, 1.0)), normalize(vec3(-0.5 + turn, 0.8, 0.4)));
    vec3 g = mix(vec3(0.42, 0.13, 0.01), vec3(1.0, 0.56, 0.07), max(rim, star)) * (0.45 + 0.9 * light);
    g += vec3(1.0, 0.85, 0.5) * 0.7 * smoothstep(0.2, 0.0, abs(q.x * 0.7 + q.y - turn * 1.6)) * max(rim, star);
    return vec4(g, a);
  }
  if (shape == 6) {
    // Light that breaks through torn water: many fine rays of different length around a soft core.
    float a = atan(p.y, p.x), rays = 0.5 + 0.5 * sin(a * 17.0 + seed * 40.0) * sin(a * 7.0 - seed * 23.0);
    rays = mix(rays, 0.5 + 0.5 * sin(a * 41.0 + seed * 90.0), 0.35);
    float reach = mix(0.35, 1.0, rays), fall = max(1.0 - r / reach, 0.0), core = max(1.0 - r * 2.2, 0.0);
    return vec4(mix(c, vec3(1.0, 0.98, 0.92), core), clamp(fall * fall * 1.1 + core * core, 0.0, 1.0));
  }
  if (shape == 7) { float a = max(1.0 - p.x * p.x, 0.0) * max(1.0 - p.y * p.y, 0.0); return vec4(c, a * a); }
  if (shape == 8) {
    // A star of light: a small solid heart and five soft points.
    float d = star5(p), glow = max(1.0 - r, 0.0);
    return vec4(mix(c, vec3(1.0, 0.98, 0.9), cut(0.36, d)), max(smoothstep(0.86, 0.5, d), glow * glow * 0.5));
  }
  if (shape == 9) {
    float d = heartAt(p);
    return vec4(mix(c * 0.6, c, cut(-0.09, d)) + 0.7 * cut(0.13, length(p - vec2(-0.36, 0.3))), cut(0.0, d));
  }
  if (shape == 10) {
    // The one mark of danger: two thin arcs that end in nothing and close in while time runs out (t).
    float at = mix(0.94, 0.70, t), a = abs(p.x) / max(r, 1e-3), arc = smoothstep(0.52, 0.86, a);
    float w = (0.002 + 0.009 * arc) * (1.0 + 0.6 * t), haze = max(1.0 - abs(r - at) * 5.0, 0.0);
    return vec4(c, (cut(w, abs(r - at)) + haze * haze * 0.35) * arc);
  }
  if (shape == 11) {
    // Foam: many small bubbles that cling together, thin at the border.
    vec2 q = p * 3.4 + seed * 31.0, k = floor(q), f = fract(q) - 0.5;
    float h = fract(sin(dot(k, vec2(12.9898, 78.233))) * 43758.5), body = 1.0 - smoothstep(0.35, 0.98, r + 0.16 * sin(atan(p.y, p.x) * 5.0 + seed * 40.0));
    float cell = smoothstep(0.52, 0.25, length(f + 0.22 * vec2(h - 0.5, fract(h * 7.0) - 0.5)));
    return vec4(c * (0.72 + 0.34 * cell + 0.1 * p.y), body * (0.42 + 0.55 * cell * step(0.25, h)));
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
    // Here it will hit: a lens of shaken water. A fine border closes in, ripples run to the middle. t runs to 1.
    float at = mix(0.94, 0.62, t), line = cut(0.004 + 0.006 * t, abs(r - at));
    float inside = 1.0 - smoothstep(at - 0.05, at, r), wave = 0.5 + 0.5 * sin(r * 26.0 + seed);
    return vec4(c, max(line * 0.9, inside * (0.05 + 0.13 * wave * wave) * (0.4 + 0.6 * t) * smoothstep(0.0, 0.5, r)));
  }
  // A music note.
  float head = length((p - vec2(-0.25, -0.5)) * vec2(0.85, 1.15)) - 0.3;
  float stem = max(abs(p.x - 0.03) - 0.07, abs(p.y - 0.12) - 0.62);
  float flag = max(length(p - vec2(-0.02, 0.2)) - 0.62, 0.48 - length(p - vec2(-0.12, 0.04)));
  flag = max(max(flag, -p.x), 0.1 - p.y);
  if (shape == 16) {
    vec2 q = vec2(p.x - (p.x > 0.0 ? 0.44 : -0.44), abs(p.y));
    float d = max(abs(q.x) - 0.35, q.y - (q.x + 0.35) * 0.85);
    return vec4(c, cut(0.0, d));
  }
  float d = min(min(head, stem), flag);
  return vec4(c, cut(0.0, d));
}`;
