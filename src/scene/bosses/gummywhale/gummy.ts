/**
 * Jelly with light in it, for the whale, its heart, its juice and the cave inside it. Nothing is blended: what makes it
 * look clear is worked out for each pixel. Light is taken away by the thickness of the jelly, so thin places are pale and
 * bright and thick ones deep. Light that falls in at one side leaves at the other. Bubbles lie under the skin and move
 * against it. A lamp burns inside. A soft window of light mirrors in the wet skin, as in a picture of food.
 */
import { DataTexture, DoubleSide, FrontSide, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, ShaderMaterial, Texture, Vector4, Color, type IUniform } from "three";
import { hazeGlsl, seaUniforms } from "../../kit.ts";
import { random } from "../../random.ts";

const SIZE = 256;
/** r: bubbles in the jelly (half is none), g: grains of sugar, b: soft dents. Repeats without a seam. */
function paintInside(): DataTexture {
  const data = new Uint8Array(SIZE * SIZE * 4).fill(128), r = random(41), TAU = Math.PI * 2;
  const put = (x: number, y: number, c: number, v: number) => { const i = ((((y % SIZE) + SIZE) % SIZE) * SIZE + (((x % SIZE) + SIZE) % SIZE)) * 4 + c; data[i] = Math.max(0, Math.min(255, v)); };
  const get = (x: number, y: number, c: number) => data[((((y % SIZE) + SIZE) % SIZE) * SIZE + (((x % SIZE) + SIZE) % SIZE)) * 4 + c];
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const u = (x / SIZE) * TAU, v = (y / SIZE) * TAU;
    put(x, y, 1, 40);
    put(x, y, 2, 128 + 50 * Math.sin(u * 2 + 1.3 * Math.sin(v * 3)) + 44 * Math.sin(v * 3 + 1.7 * Math.sin(u * 2 + 1)) + 22 * Math.sin(u * 5 - v * 4));
  }
  for (let k = 0; k < 3000; k++) {
    const x = Math.floor(r() * SIZE), y = Math.floor(r() * SIZE), light = 110 + 145 * r() * r(), lean = r() * TAU, half = 1.1 + r() * 1.1;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.max(Math.abs(i * Math.cos(lean) + j * Math.sin(lean)), Math.abs(j * Math.cos(lean) - i * Math.sin(lean))) < half) put(x + i, y + j, 1, light * (0.75 + 0.25 * Math.sign(i * Math.cos(lean) + 0.1)));
  }
  for (let k = 0; k < 70; k++) {
    const x = r() * SIZE, y = r() * SIZE, size = 1.6 + 7 * r() ** 3.2, reach = Math.ceil(size + 1);
    for (let j = -reach; j <= reach; j++) for (let i = -reach; i <= reach; i++) {
      const px = Math.floor(x) + i, py = Math.floor(y) + j, dx = (px - x) / size, dy = (py - y) / size, d = Math.hypot(dx, dy);
      if (d > 1.1) continue;
      // A ball of air: a dark rim, a bright sickle on the side away from the light, and a small mirrored lamp.
      const rim = -90 * Math.exp(-(((d - 0.92) / 0.14) ** 2)), sickle = 125 * Math.max(0, 1 - Math.hypot(dx - 0.18, dy + 0.3) / 0.75) ** 1.4, lamp = 127 * Math.max(0, 1 - Math.hypot(dx + 0.36, dy - 0.4) / 0.24);
      put(px, py, 0, get(px, py, 0) + (rim + sickle + lamp) * Math.min(1, (1.1 - d) * 5));
    }
  }
  const t = new DataTexture(data, SIZE, SIZE, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true;
  return t;
}
let inside: DataTexture | null = null;

export type GummyOptions = {
  /** Color and thickness from a map, and its relief. Otherwise from `aTone` on the corners. */
  maps?: boolean;
  /** How large the bubbles are: turns of the picture in one unit of the model. */
  bubbles?: number;
  /** Sugar on all that looks up, 0 to 1. */
  sugar?: number;
  /** How strongly the window of the studio mirrors in it. */
  pane?: number;
  doubleSide?: boolean;
  /** Dissolves what comes close to the camera, where the corners say so (`vNear`). */
  near?: boolean;
  /**
   * Own movement. `bend` may change `transformed`, `objectNormal`, `vLit` (light inside the jelly, 1 is plain),
   * `vSolid` (1 for eyes and other things that are not jelly), `vBare` (1: no sugar) and `vHot` (a burning edge that warns).
   */
  vertex?: { pars?: string; bend: string };
  uniforms?: Record<string, IUniform>;
};

const vertexShader = (pars: string, bend: string) => /* glsl */ `${hazeGlsl}
attribute vec4 aTone;
uniform float uAhead;
varying vec3 vN, vView, vIn, vEye, vInN;
varying vec4 vHaze, vTone;
varying float vLit, vSolid, vBare, vHot, vNear;
#ifdef MAPS
  varying vec2 vUv;
#endif
${pars}
void main() {
  vec3 transformed = position, objectNormal = normal;
  vLit = 1.0; vSolid = 0.0; vBare = 0.0; vHot = 0.0; vNear = 0.0;
  vTone = vec4(1.0);
  #ifdef MAPS
    vUv = uv;
  #else
    vTone = aTone;
  #endif
  vIn = position;
  ${bend}
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = modelMatrix * instanceMatrix;
  #endif
  vec4 wp = m * vec4(transformed, 1.0);
  mat3 turn = mat3(m);
  vec3 size = vec3(dot(turn[0], turn[0]), dot(turn[1], turn[1]), dot(turn[2], turn[2]));
  vN = turn * (objectNormal / size);
  vInN = objectNormal;
  vView = cameraPosition - wp.xyz;
  vEye = (vView * turn) / size;
  // What stands out of the water still belongs to it: the cave is higher than the sea, and the whale lifts its head.
  vHaze = seaHaze(vec3(wp.x, min(wp.y, min(-0.02, cameraPosition.y)), wp.z));
  vHaze.a = sqrt(vHaze.a);
  vec4 seen = viewMatrix * wp;
  gl_Position = projectionMatrix * seen;
  // While it comes over the eye, the surface of the water must not cut it. Only its depth moves forward, not past the swimmer.
  if (uAhead > 0.0 && seen.z < -5.4) { vec4 nearer = projectionMatrix * vec4(seen.xy, mix(seen.z, -5.4 + (seen.z + 5.4) * 0.12, uAhead), 1.0); gl_Position.z = nearer.z / nearer.w * gl_Position.w; }
}`;

const fragmentShader = /* glsl */ `${hazeGlsl}
uniform sampler2D uMap, uRelief, uInside;
uniform vec4 uCore, uSpot;
uniform vec3 uCoreTint, uSpotTint, uWarm;
uniform float uSugar, uBubbles, uFlash, uPane;
varying vec3 vN, vView, vIn, vEye, vInN;
varying vec4 vHaze, vTone;
varying float vLit, vSolid, vBare, vHot, vNear;
#ifdef MAPS
  varying vec2 vUv;
  vec3 relieved(vec3 n) {
    vec3 dx = dFdx(-vView), dy = dFdy(-vView), across = cross(dy, n), along = cross(n, dx);
    vec2 ux = dFdx(vUv), uy = dFdy(vUv);
    vec3 t = across * ux.x + along * uy.x, b = across * ux.y + along * uy.y;
    float size = max(dot(t, t), dot(b, b));
    vec3 lean = texture2D(uRelief, vUv).xyz * 2.0 - 1.0;
    return size == 0.0 ? n : normalize((t * lean.x - b * lean.y) * inversesqrt(size) + n * lean.z);
  }
#endif
/** The light of a photo studio: a large soft window in front, high up on the left. */
const vec3 WINDOW = vec3(-0.46, 0.70, 0.55);
void main() {
  #ifdef NEAR
    float close = length(vView);
    if (vNear > 0.5 && close < 7.0 && smoothstep(2.0, 6.5, close) < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  vec4 tone = vTone;
  vec3 n = normalize(vN), v = normalize(vView), e = normalize(vEye);
  #ifdef DOUBLE_SIDED
    n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  vec3 calm = n;
  #ifdef MAPS
    tone *= texture2D(uMap, vUv);
    if (uRich > 0.5) n = relieved(n);
  #endif
  // What lies under the skin is seen a little shifted. One slanted view of the picture has no seam anywhere.
  vec3 deep = vIn + refract(-e, normalize(vInN), 0.72) * 0.16;
  vec3 look = texture2D(uInside, (deep.xy + deep.z * vec2(0.62, 0.38)) * uBubbles).rgb;
  float grain = texture2D(uInside, vIn.xz * uBubbles * 1.9).g, bubble = look.r * 2.0 - 1.0; // sugar lies on top, so it is seen from above
  if (uRich > 0.5) {
    vec3 more = texture2D(uInside, (vIn.xy + vIn.z * vec2(0.62, 0.38)) * uBubbles * 1.9 + 0.37).rgb;
    vec3 deeper = vIn + refract(-e, normalize(vInN), 0.72) * 0.34;
    bubble += 0.6 * (texture2D(uInside, (deeper.xy + deeper.z * vec2(0.62, 0.38)) * uBubbles * 1.6 + 0.6).r * 2.0 - 1.0);
  }
  float face = clamp(dot(n, v), 0.0, 1.0), thick = tone.a * (0.4 + 0.6 * face);
  // Beer's law: each layer of jelly takes its share, and what is left has the pure color.
  vec3 clear = pow(max(tone.rgb, 0.002), vec3(0.62 + 1.15 * thick));
  float through = 0.5 - 0.5 * dot(n, WINDOW), key = 0.5 - 0.5 * dot(n, uKeyDir);
  vec3 light = uWarm * (0.13 + 0.62 * through * through) + uLightKey * key * key * 0.4 + (uLightTop + uLightLow) * 0.2;
  light *= vLit;
  // The lamp in the body, seen through the jelly: how near does this look pass by it?
  vec3 to = uCore.xyz - vIn, by = cross(to, e);
  float lamp = exp(-dot(by, by) * 3.4) + 0.35 * exp(-dot(by, by) * 0.7);
  light += uCoreTint * uCore.w * lamp * smoothstep(0.36, 0.7, tone.a);
  vec3 c = clear * light;
  // A little of the light turns around right under the skin. That is what makes it milky and soft.
  c += tone.rgb * (0.05 + 0.12 * clamp(dot(n, WINDOW) * 0.5 + 0.5, 0.0, 1.0)) * (uWarm * vLit + uLightTop);
  c *= 1.0 + bubble * (0.55 + 0.35 * (1.0 - thick));
  c += max(bubble, 0.0) * max(bubble, 0.0) * 0.16 * light;
  // Sugar: rough white grains where dust would settle.
  float up = normalize(vInN).y, dust = uSugar * (1.0 - vBare) * smoothstep(0.62, 0.98, up + (look.b - 0.5) * 0.5 + (grain - 0.35) * 0.8);
  vec3 white = vec3(1.0, 0.84, 0.84) * (0.22 + 0.9 * grain) * (uWarm * 0.42 + uLightTop * 0.6 + uLightKey * 0.4 + clear * 0.3);
  // Wet skin mirrors the window, the water, and the glowing heart when there is one.
  vec3 r = reflect(-v, normalize(mix(calm, n, 0.35) + (look.b - 0.5) * vec3(0.05, 0.03, 0.0)));
  vec2 pane = vec2(dot(r, vec3(0.767, 0.0, 0.642)), dot(r, vec3(-0.449, -0.71, 0.537)));
  float shine = smoothstep(0.46, 0.16, abs(pane.x)) * smoothstep(0.32, 0.12, abs(pane.y)) * step(0.0, dot(r, WINDOW)) * uPane * 0.55;
  float edge = 1.0 - face, edge2 = edge * edge, fresnel = 0.05 + 0.75 * edge2 * edge2 * edge;
  vec3 wet = uWarm * shine * (0.55 + fresnel) + mix(uLow, uTop, r.y * 0.5 + 0.5) * fresnel;
  vec3 spot = uSpot.xyz - (cameraPosition - vView);
  float far = length(spot), gleam = max(dot(r, spot / far), 0.0);
  gleam *= gleam; gleam *= gleam; gleam *= gleam;
  wet += uSpotTint * uSpot.w * (gleam * 0.5 + gleam * gleam * 1.6) / (1.0 + far * far * 0.006);
  c = mix(c + wet * (1.0 - 0.8 * dust), white, dust * 0.86);
  // Light gathers at the rim of clear things.
  c += clear * uWarm * edge2 * edge * 0.42 * vLit;
  if (vSolid > 0.5) c = tone.rgb * (0.55 + 0.5 * clamp(dot(n, WINDOW), 0.0, 1.0)) * (uWarm * 0.8 + 0.25) + uWarm * shine * 1.1;
  c += vHot * vec3(1.5, 0.62, 0.12);
  c += uFlash * vec3(1.0, 0.62, 0.34) * (0.35 + 0.65 * edge);
  gl_FragColor = vec4(finish(mix(vHaze.rgb, c, max(vHaze.a, 0.0))), 1.0);
}`;

export type Gummy = ShaderMaterial & {
  /** The lamp inside: place in the model, and strength. */
  core: Vector4;
  /** A glowing thing outside that mirrors in the wet skin: place in the world, and strength. */
  spot: Vector4;
  coreTint: Color; spotTint: Color;
  /** The light of the studio. */
  warm: Color;
  /** 1: its depth lies before the surface of the water. */
  ahead: { value: number };
};

export function gummy(o: GummyOptions = {}): Gummy {
  inside ??= paintInside();
  const core = new Vector4(), spot = new Vector4(0, 0, -20, 0), coreTint = new Color(1, 0.42, 0.12), spotTint = new Color(1, 0.62, 0.24), warm = new Color(1, 0.86, 0.72), ahead = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: {
      ...seaUniforms, uInside: { value: inside }, uMap: { value: o.maps ? new Texture() : null }, uRelief: { value: o.maps ? new Texture() : null }, uCore: { value: core }, uSpot: { value: spot },
      uCoreTint: { value: coreTint }, uSpotTint: { value: spotTint }, uWarm: { value: warm }, uSugar: { value: o.sugar ?? 0 }, uBubbles: { value: o.bubbles ?? 0.6 }, uPane: { value: o.pane ?? 1 }, uAhead: ahead, uFlash: { value: 0 }, ...o.uniforms,
    },
    defines: { ...(o.maps && { MAPS: 1 }), ...(o.near && { NEAR: 1 }) },
    vertexShader: vertexShader(o.vertex?.pars ?? "", o.vertex?.bend ?? ""), fragmentShader, side: o.doubleSide ? DoubleSide : FrontSide,
  });
  return Object.assign(material, { core, spot, coreTint, spotTint, warm, ahead });
}
