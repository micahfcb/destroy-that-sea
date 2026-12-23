/** Clear and flowing sweets that the one material cannot show: jelly with fruit in it, a cloud of syrup, a fountain of fizz, the glass of a jar. */
import { BackSide, DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping, RGBAFormat, ShaderMaterial, SRGBColorSpace, UnsignedByteType, type Texture } from "three";
import { hazeGlsl, seaUniforms } from "../kit.ts";
import { lightGlsl } from "../water/glsl.ts";

/** Each copy as `Shoal` draws it. The eye and the skin come in the copy's own metres, so a ray can be followed inside. */
const vertex = (bend: string) => /* glsl */ `
${hazeGlsl}${lightGlsl}
attribute float aGlow;
attribute vec4 aRig, aPose, aFace;
varying vec3 vP, vEye, vN, vV, vLight, vKey, vTaste, vPaint;
varying vec4 vHaze;
varying float vSolid, vSelf, vNear;
varying vec4 vPose;
void main() {
  vec3 p = position, n = normal;
  mat4 m = modelMatrix * instanceMatrix;
  vPose = aPose; vPaint = color; vSolid = aGlow; vSelf = aFace.w;
  ${bend}
  vec4 wp = m * vec4(p, 1.0);
  #ifdef SMALL
    // What has passed shrinks away, as with toy({ clear }).
    wp.xyz = mix(wp.xyz, m[3].xyz, smoothstep(0.7, 3.0, m[3].z));
  #endif
  mat3 turn = mat3(m);
  vN = turn * (n / vec3(dot(turn[0], turn[0]), dot(turn[1], turn[1]), dot(turn[2], turn[2])));
  vP = p;
  vEye = inverse(turn) * (cameraPosition - m[3].xyz);
  vV = cameraPosition - wp.xyz;
  vNear = smoothstep(1.2, 2.8, length(vV));
  vHaze = seaHaze(wp.xyz);
  // As for all that the player must see early: the haze takes only part of it.
  vHaze.a = sqrt(max(vHaze.a, 0.0));
  float sun = sunAt(wp.xyz);
  vLight = mix(uLightLow, uLightTop, 0.7) + glowAt(wp.xyz, vec3(0.0, 1.0, 0.0));
  vKey = uLightKey * sun;
  vTaste = instanceColor;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const PARS = /* glsl */ `
${hazeGlsl}
varying vec3 vP, vEye, vN, vV, vLight, vKey, vTaste, vPaint;
varying vec4 vHaze;
varying float vSolid, vSelf, vNear;
varying vec4 vPose;
float grainOf() { return fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))); }
`;

/**
 * Jelly: the water behind it shines through, bent and in its color, the thick middle holds the light, and fruit and
 * bubbles hang inside. The color of a copy is its taste. Vertices with `aGlow` 1 are not clear and keep their paint.
 */
export function gel(half: readonly [number, number, number], fruit: boolean): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: { ...seaUniforms }, vertexColors: true, defines: { SMALL: 1, ...(fruit && { FRUIT: 1 }) },
    vertexShader: vertex(/* glsl */ `
      // It never stands still: a slow shiver runs up through it. aPose: beat, strength.
      float shake = aPose.y * smoothstep(-1.3, 1.2, p.y);
      p.x += shake * sin(uTime * 5.3 + aPose.x + p.y * 1.7);
      p.z += shake * 0.7 * cos(uTime * 4.6 + aPose.x + p.y * 1.4);`),
    fragmentShader: /* glsl */ `${PARS}
    const vec3 HALF = vec3(${half.map((h) => h.toFixed(3)).join(", ")});
    void main() {
      if (vNear < 0.999 && vNear < grainOf()) discard;
      vec3 n = normalize(vN), v = normalize(vV), d = normalize(vP - vEye);
      float face = clamp(dot(n, v), 0.0, 1.0), edge = pow(1.0 - face, 3.0);
      float key = clamp((dot(n, uKeyDir) + 0.2) / 1.2, 0.0, 1.0);
      vec3 all = vLight + vKey * 0.5, c;
      vec3 r = reflect(-v, n);
      float window = smoothstep(0.35, 0.95, r.y) * (0.10 + 0.7 * edge), spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 70.0);
      if (vSolid > 0.5) c = vPaint * (vLight + vKey * key) + vPaint * 0.12 * vSelf;
      else {
        // The way of the look through it, as through an egg of the same size.
        vec3 q = vP / HALF, e = d / HALF;
        float through = clamp(-2.0 * dot(q, e) / dot(e, e), 0.0, 2.6);
        vec3 keep = exp(-through * (1.04 - vTaste) * 2.1);
        vec3 bent = normalize(refract(-v, n, 0.78) + vec3(0.0, 0.12, 0.0));
        c = waterColor(bent) * keep * 1.1;
        // Light that wandered into it and comes out again, most where the sun leaves it.
        float out_ = pow(max(dot(-v, uKeyDir) * 0.5 + 0.5, 0.0), 2.0);
        // It gathers in the upper half, the foot and the thick middle stay deep and dark.
        float high = clamp(q.y * 0.5 + 0.5, 0.0, 1.0);
        c += (vTaste * 0.55 + vTaste * vTaste * 0.6) * all * (0.10 + 0.55 * high * high + 0.75 * key + 0.55 * out_) * (1.0 - exp(-through * 1.3)) * mix(1.0, 0.6, face * (1.0 - high));
        // A soft light lives in its middle and wakes up in the dark.
        float core = exp(-dot(q.xy, q.xy) * 1.6) * face;
        c += (vTaste * 0.8 + vTaste.gbr * 0.08) * vSelf * (0.10 + 0.62 * uGloom) * (0.25 + core);
        #ifdef FRUIT
        for (int i = 0; i < 11; i++) {
          float k = float(i), big = i < 5 ? 1.0 : 0.0;
          vec3 at = vec3(sin(k * 2.4 + 0.6) * (0.52 + 0.1 * big), -0.72 + fract(k * 0.618 + 0.2) * 1.35 - big * 0.1, cos(k * 2.4 + 0.6) * 0.5 + 0.1);
          at.y += 0.05 * sin(uTime * 1.3 + k);
          float R = big > 0.5 ? 0.25 - 0.015 * k : 0.055 + 0.02 * fract(k * 0.37);
          vec3 o = vP - at;
          float b = dot(o, d), h = b * b - dot(o, o) + R * R;
          if (h <= 0.0 || b > 0.0) continue;
          float far = -b - sqrt(h);
          vec3 m = (o + d * far) / R;
          vec3 veil = exp(-max(far, 0.0) * (1.05 - vTaste) * 0.8);
          float up = m.y * 0.5 + 0.5, rim = pow(1.0 - abs(dot(m, d)), 2.0), soft = smoothstep(0.0, 0.10 * R * R, h);
          // A cherry, a slice of orange, a green grape, and bubbles that catch the light.
          vec3 body = i == 1 || i == 3 ? vec3(1.0, 0.62, 0.05) : vec3(0.75, 0.01, 0.04);
          if (i == 1 || i == 3) body *= 0.75 + 0.45 * step(0.12, abs(fract(atan(m.y, m.x) * 1.273) - 0.5));
          vec3 thing = big > 0.5 ? body * (all * (0.35 + 0.85 * up) + 0.12 * vSelf + 0.3 * uGloom) + 0.35 * all * pow(max(dot(reflect(d, m), vec3(0.4, 0.8, 0.45)), 0.0), 24.0) : c * 1.15 + (0.5 + vTaste * 0.6) * (rim * 0.9 + pow(max(m.y, 0.0), 6.0)) * (all + 0.3);
          c = mix(c, thing * mix(veil, vec3(1.0), 0.25), soft * (big > 0.5 ? 0.92 : 0.85));
        }
        #endif
        c += (vTaste * 0.55 + 0.45) * edge * (vLight * 0.8 + vKey * max(dot(n, uKeyDir) + 0.4, 0.0) * 0.6 + uGloom * 0.18 * vSelf);
      }
      c += window * uLightTop * 1.3 + spot * (vKey * 1.6 + 0.35);
      gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), 1.0);
    }`,
  });
}

/**
 * Syrup: a glossy lump of amber that one can swim through. Threads of darker caramel and a few bubbles hang in it. They are found
 * along the look inside the lump, so they stay behind its skin from every side. aPose.x: its own beat. The shape is a ball with radius 1.
 */
export const syrupSkin = (): ShaderMaterial => new ShaderMaterial({
  uniforms: { ...seaUniforms }, vertexColors: true, transparent: true, depthWrite: false, side: BackSide,
  vertexShader: vertex("vPaint = vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz));"),
  fragmentShader: /* glsl */ `${PARS}
  void main() {
    vec3 d = normalize(vP - vEye);
    float b = dot(vEye, d), beat = vPose.x * 6.28;
    // Slow lumps push the border in and out: it is heavy and flows.
    vec3 m = vEye - d * b;
    float lump = sin(m.x * 3.1 + uTime * 0.5 + beat) * sin(m.y * 2.7 - uTime * 0.4 + beat * 2.0) + 0.6 * sin(m.y * 5.3 + m.x * 4.1 + uTime * 0.6 + beat);
    float h = b * b - dot(vEye, vEye) + 0.86 + 0.085 * lump;
    if (h <= 0.0) discard;
    float s = sqrt(h), from = max(-b - s, 0.0), to = max(-b + s, from), metre = length(d * vPaint), real = (to - from) * metre;
    vec3 q = vEye + d * from, w0 = vEye * vPaint, w = d * vPaint;
    // The threads: upright lines in metres. The nearest point of the look to each one, and only between the two skins.
    float dark = 0.0, spark = 0.0;
    for (int i = 0; i < 9; i++) {
      float k = float(i), a = k * 2.4 + beat, r = 0.62 * sqrt((k + 0.4) / 9.0);
      vec2 at = vec2(cos(a), sin(a)) * r * vPaint.xz;
      float t = clamp(dot(at - w0.xz, w.xz) / max(dot(w.xz, w.xz), 1e-4), from, to), y = w0.y + w.y * t;
      at += 0.16 * vec2(sin(y * 1.3 + uTime * 0.5 + k), cos(y * 1.1 + uTime * 0.4 + k * 2.0));
      // It sways, so its nearest point has moved a little too.
      t = clamp(dot(at - w0.xz, w.xz) / max(dot(w.xz, w.xz), 1e-4), from, to);
      float side = length(w0.xz + w.xz * t - at), half_ = vPaint.y * sqrt(max(0.72 - r * r, 0.0)), low = -half_ * (0.45 + 0.35 * fract(k * 0.618)) - 0.25 * sin(uTime * 0.35 + k), top = half_ * (0.5 + 0.4 * fract(k * 0.37));
      // Thin above, heavier below, with one drop at its end.
      float thick = mix(0.14, 0.06, clamp((y - low) / (top - low), 0.0, 1.0)), line = smoothstep(thick, thick * 0.35, side) * smoothstep(low, low + 0.15, y) * smoothstep(top, top - 0.7, y);
      float drop = length(vec2(side, y - low)), ball = smoothstep(0.23, 0.15, drop);
      // The deeper it lies, the more amber lies in front of it.
      float seen = exp(-(t - from) * metre * 0.09) * smoothstep(0.0, 0.05, t - from) * smoothstep(0.0, 0.05, to - t);
      dark = max(dark, max(line, ball) * seen);
      spark = max(spark, smoothstep(0.10, 0.02, length(vec2(side, y - low - 0.07))) * seen);
    }
    float thickness = 1.0 - exp(-real * 0.42), outside = smoothstep(0.0, 0.3, from);
    // The skin: round like the ball, with folds that sink slowly.
    vec3 n = normalize(q / vPaint + 0.10 * vec3(sin(q.y * 6.0 + uTime * 0.7 + beat), sin(q.x * 5.0 - uTime * 0.5), sin(q.y * 4.0 + q.x * 3.0)) / vPaint.x), v = -normalize(d * vPaint);
    float face = clamp(dot(n, v), 0.0, 1.0), edge = pow(1.0 - face, 3.0);
    vec3 all = vLight + vKey * 0.6 + 0.12 + 0.25 * uGloom;
    // It stays amber in the berry light of the deep.
    all = mix(all, vec3(dot(all, vec3(0.3333))), 0.75 * uGloom);
    vec3 pale = vec3(0.95, 0.36, 0.02), amber = vec3(0.62, 0.13, 0.003), deep = vec3(0.20, 0.026, 0.001);
    vec3 c = mix(pale, amber, smoothstep(0.1, 0.75, thickness));
    // Light falls in from above and gathers low on the far side, as in a glass of honey.
    c = mix(c, deep, smoothstep(0.5, -0.9, q.y) * 0.62 * thickness) + pale * 0.35 * smoothstep(0.1, 0.9, -n.y) * face * face;
    c = mix(c, vec3(0.055, 0.007, 0.001), dark * 0.94) + pale * spark * 0.9;
    c *= all * 0.8;
    vec3 r = reflect(-v, n), up = normalize(v + uKeyDir);
    float gloss = pow(max(dot(n, up), 0.0), 90.0) * 1.6 + smoothstep(0.55, 0.95, r.y) * (0.16 + 0.6 * edge);
    c += outside * (gloss * (vLight + vKey * 0.7 + 0.15) * vec3(1.0, 0.93, 0.78) + edge * 0.35 * uLightTop);
    float a = clamp(0.30 + 0.72 * thickness + dark * 0.3 + gloss * outside, 0.0, 0.95) * mix(thickness * 0.8, 1.0, outside) * smoothstep(0.0, 0.05, h);
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), a * smoothstep(0.0, 0.35, vHaze.a));
  }`,
});

/**
 * Fizz: a column of foam that shoots up, and bubbles that rise in it. aPose: strength 0 to 1, beat. aRig of a bubble: share of
 * the radius, angle, its own beat, size; its corner is `position.xy`. The column has aGlow 0 and is 1 m wide and 1 m high.
 */
export const fizzSkin = (): ShaderMaterial => new ShaderMaterial({
  uniforms: { ...seaUniforms }, vertexColors: true, transparent: true, depthWrite: false,
  vertexShader: vertex(/* glsl */ `
    float power = aPose.x, awake = smoothstep(0.42, 0.85, power);
    if (aGlow > 0.5) {
      // Few small ones as a sign, a crowd when it lifts.
      float pace = mix(0.22, 0.62, awake) * (0.75 + 0.5 * aRig.z), go = fract(uTime * pace + aRig.z * 7.0 + aPose.y);
      float there = smoothstep(aRig.z * 0.94, aRig.z * 0.94 + 0.06, mix(0.10, 1.0, awake) * step(0.02, power)) * smoothstep(0.0, 0.06, go) * smoothstep(1.0, 0.92, go);
      float a = aRig.y + uTime * 0.6, wide = aRig.x * (0.45 + 0.5 * go);
      vec3 at = vec3(cos(a) * wide, go, sin(a) * wide);
      vec3 mid = (m * vec4(at, 1.0)).xyz;
      float size = aRig.w * there * (0.7 + 0.6 * go);
      vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      vPaint = vec3(position.xy, 1.0);
      m = mat4(1.0);
      p = mid + (right * position.x + up * position.y) * size;
      n = vec3(0.0, 0.0, 1.0);
    } else {
      float y = p.y;
      p.xz *= (0.42 + 0.58 * sqrt(y)) * mix(0.75, 1.0, awake) * (1.0 + 0.05 * sin(uTime * 9.0 - y * 14.0 + aPose.y * 5.0));
      p.y *= mix(0.5, 1.0, awake);
      vPaint = vec3(aRig.x, y, 0.0);
    }`),
  fragmentShader: /* glsl */ `${PARS}
  void main() {
    vec3 all = vLight + vKey * 0.6, white = vec3(0.90, 1.0, 0.96), mint = vec3(0.16, 0.92, 0.66);
    float awake = smoothstep(0.42, 0.85, vPose.x), a; vec3 c;
    if (vPaint.z > 0.5) {
      float r = dot(vPaint.xy, vPaint.xy);
      if (r > 1.0) discard;
      float rim = smoothstep(0.45, 0.95, r), shine = smoothstep(0.10, 0.0, dot(vPaint.xy - vec2(-0.32, 0.38), vPaint.xy - vec2(-0.32, 0.38)));
      c = mix(mint, white, max(rim, shine)) * (all + 0.25 + 0.35 * uGloom);
      a = max(0.16 + 0.70 * rim, shine) * smoothstep(1.0, 0.92, r);
    } else {
      vec3 n = normalize(vN), v = normalize(vV);
      float face = abs(dot(n, v)), y = vPaint.y;
      // Two sheets of foam rush up at their own speed.
      float one = texture2D(uTile, vec2(vPaint.x * 2.0, y * 0.55 - uTime * 0.55)).g, two = texture2D(uTile, vec2(vPaint.x * 3.0 + 0.4, y * 0.9 - uTime * 0.85)).g;
      float foam = smoothstep(0.42, 0.72, one * 0.55 + two * 0.5 + 0.10 * y);
      c = mix(mint, white, 0.12 + 0.88 * foam) * (all * 1.15 + 0.2 + 0.30 * uGloom);
      a = awake * pow(face, 1.1) * (0.42 + 0.55 * foam) * smoothstep(0.0, 0.05, y) * smoothstep(1.0, 0.86, y);
    }
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), a * vNear);
  }`,
});

/** Thick glass: nearly nothing in the middle, bright along the edge. */
export const glassSkin = (): ShaderMaterial => new ShaderMaterial({
  uniforms: { ...seaUniforms }, vertexColors: true, transparent: true, depthWrite: false, defines: { SMALL: 1 },
  vertexShader: vertex(""),
  fragmentShader: /* glsl */ `${PARS}
  void main() {
    vec3 n = normalize(vN), v = normalize(vV), r = reflect(-v, n);
    float edge = 1.0 - clamp(dot(n, v), 0.0, 1.0), rim = edge * edge;
    float window = smoothstep(0.55, 0.9, r.y) * smoothstep(0.9, 0.2, abs(r.x)), spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 90.0);
    vec3 c = vPaint * vTaste * (vLight + vKey * 0.4 + 0.15 + 0.35 * uGloom) + (window * 0.5 + spot * 1.5) * (uLightTop + vKey);
    float a = clamp(mix(0.10, 0.55, vSolid) + 0.75 * rim + window * 0.25 + spot, 0.0, 0.95);
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), a * vNear);
  }`,
});

/** A picture made of numbers, with its relief. `at` gives a pixel: color from 0 to 1 as a screen shows it, alpha, height in pixels. */
export function painted(wide: number, high: number, at: (x: number, y: number) => readonly [number, number, number, number, number]): { map: Texture; relief: Texture } {
  const color = new Uint8Array(wide * high * 4), lean = new Uint8Array(wide * high * 4), tall = new Float32Array(wide * high);
  for (let y = 0; y < high; y++) for (let x = 0; x < wide; x++) {
    const i = y * wide + x, p = at(x, y);
    for (let k = 0; k < 4; k++) color[i * 4 + k] = Math.min(Math.max(p[k], 0), 1) * 255;
    tall[i] = p[4];
  }
  for (let y = 0; y < high; y++) for (let x = 0; x < wide; x++) {
    const h = (a: number, b: number) => tall[((b + high) % high) * wide + ((a + wide) % wide)];
    // The first row is v = 0. The green of a relief points against v.
    const dx = (h(x - 1, y) - h(x + 1, y)) / 2, dy = (h(x, y + 1) - h(x, y - 1)) / 2, l = Math.hypot(dx, dy, 1);
    lean.set([(dx / l) * 127 + 128, (dy / l) * 127 + 128, 127 / l + 128, 255], (y * wide + x) * 4);
  }
  const texture = (data: Uint8Array, space: string) => {
    const t = new DataTexture(data, wide, high, RGBAFormat, UnsignedByteType);
    t.colorSpace = space; t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    return t;
  };
  return { map: texture(color, SRGBColorSpace), relief: texture(lean, NoColorSpace) };
}
