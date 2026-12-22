/** Tools for everyone who draws something in the sea: the one material, the glow sprites, the haze for own shaders. */
import { Color, DoubleSide, FrontSide, ShaderMaterial, type BufferGeometry, type IUniform } from "three";
import { hazeGlsl, lightGlsl } from "./water/glsl.ts";
import { sea, seaUniforms } from "./water/sea.ts";

export { sea, seaUniforms, hazeGlsl };
export { glows } from "./water/glows.ts";

export type ToyOptions = {
  color?: number;
  /** Colors painted on the vertices, so one mesh and one draw call can have many colors. */
  vertexColors?: boolean;
  /** 0 matte to 1 wet and glossy. */
  gloss?: number;
  /** Edge light color in the deep. */
  rim?: number;
  /** Light that the thing gives itself, 0 to 1. `aGlow` on the vertices multiplies it when present. */
  glow?: number;
  transparent?: boolean;
  opacity?: number;
  /** Metres that the top of a plant moves in the current. Grows with the height above the root (object y = 0). */
  sway?: number;
  /** The self light sleeps in sunny water and wakes up with the dark. For plants and corals. */
  wakes?: boolean;
  doubleSide?: boolean;
  /** Spots and scratches of stone, 0 to 1, without a picture of its own. */
  grain?: number;
  /** For scenery that rises out of the water: it dissolves far away, because against the sky a hazy shape looks like a ghost. */
  dissolve?: boolean;
  /**
   * For all that the player must see early: animals, dangers, treasure. The haze takes only part of it, so that it
   * reads clearly from 55 m, also in the deep, while the scenery around it is already soft. Right in front of the
   * camera it dissolves, so that nothing that passes can hide the swimmer.
   */
  clear?: boolean;
  /** For a city on the horizon: in air the haze takes it six times later. */
  far?: boolean;
  /**
   * Own movement in object space, before instancing. `pars` goes before main(). `bend` may change
   * `vec3 transformed`, `vec3 objectNormal` and `float vGlowBoost` (1 at first, multiplies the self light).
   */
  vertex?: { pars?: string; bend: string };
  /** Values for `vertex`. Keep a reference and change `.value`. */
  uniforms?: Record<string, IUniform>;
};

const vertexShader = (pars: string, bend: string) => /* glsl */ `
${hazeGlsl}${lightGlsl}
attribute float aGlow;
uniform float uHasGlow, uSway;
varying vec3 vBase, vN, vView;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun;
varying float vGlowBoost;
varying vec3 vGrain;
varying float vThere;
${pars}
void main() {
  vec3 objectNormal = normal;
  vec3 transformed = position;
  vGlowBoost = 1.0;
  ${bend}
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = modelMatrix * instanceMatrix;
  #endif
  vec4 wp = m * vec4(transformed, 1.0);
  #ifdef SWAY
    // The place of the root sets the beat, so a plant bends as one piece and a meadow moves as a wave.
    float seaZ = m[3].z - uTravel; // times 2 pi * 8 / 240, so the wrapped travel does not show
    float lift = max(wp.y - m[3].y, 0.0) * 0.45;
    float bendBy = uSway * lift * lift / (1.0 + lift);
    wp.x += bendBy * (sin(uTime * 1.1 + m[3].x * 0.4 + seaZ * 0.20944 - lift * 0.9) + 0.35);
    wp.z += bendBy * 0.6 * sin(uTime * 0.83 + m[3].x * 0.7 - lift * 0.7);
  #endif
  mat3 turn = mat3(m);
  vN = turn * (objectNormal / vec3(dot(turn[0], turn[0]), dot(turn[1], turn[1]), dot(turn[2], turn[2])));
  vBase = vec3(1.0);
  #ifdef USE_COLOR
    vBase *= color.rgb;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vBase *= instanceColor;
  #endif
  vView = cameraPosition - wp.xyz;
  #ifdef FAR
    // Above the water it is in view from far away. What stands under water shows only when it is close.
    float shorten = wp.y > 0.0 ? 0.16 : 0.6;
    vHaze = seaHaze(cameraPosition + (wp.xyz - cameraPosition) * vec3(shorten, 1.0, shorten));
  #else
    vHaze = seaHaze(wp.xyz);
    #ifdef DISSOLVE
      float reach = length(vView);
      vThere = wp.y > 0.0 ? smoothstep(uFog.z, uFog.z * 0.8, reach) : 1.0;
      if (wp.y > 0.0) vHaze.a = exp(-reach * uFog.y);
    #endif
    #ifdef CLEAR
      vHaze.a = sqrt(vHaze.a);
      vThere = smoothstep(1.6, 3.6, length(vView));
    #endif
  #endif
  vLamp = lampAt(wp.xyz);
  vCaustic = causticUv(wp.xyz);
  vGrain = vec3(wp.xy, wp.z - uTravel) / 6.0;
  // Water swallows the sun with depth. Above the surface there is full sun and no light pattern.
  vSun = exp(min(wp.y, 0.0) * 0.045) * (wp.y > 0.0 ? 1.25 : 1.0);
  vGlow = mix(1.0, aGlow, uHasGlow) * vGlowBoost;
  #ifdef WAKES
    vGlow *= wake(vec3(m[3].x, wp.y, m[3].z));
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const fragmentShader = /* glsl */ `
${hazeGlsl}${lightGlsl}
uniform vec3 uColor, uRimColor;
uniform float uGloss, uGlow, uOpacity, uGrain;
varying vec3 vBase, vN, vView;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun;
varying vec3 vGrain;
varying float vThere;
void main() {
  #if defined( DISSOLVE ) || defined( CLEAR )
    if (vThere < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  vec3 base = uColor * vBase;
  vec3 n = normalize(vN);
  #ifdef GRAIN
    // Seen from the side that the face looks to, so nothing is stretched.
    vec3 way = abs(n);
    vec4 spots = texture2D(uTile, way.y > 0.6 ? vGrain.xz : (way.x > way.z ? vGrain.zy : vGrain.xy));
    base *= 1.0 + uGrain * ((spots.g - 0.5) * 1.9 + (spots.b - 0.5) * 0.5);
  #endif
  vec3 v = normalize(vView);
  #ifdef DOUBLE_SIDED
    n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  float up = n.y * 0.5 + 0.5;
  float key = dot(n, uKeyDir) * 0.5 + 0.5;
  key *= key;
  float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics * smoothstep(-0.1, 0.8, n.y);
  vec3 light = mix(uLightLow, uLightTop, up) + uLightKey * (key + net * 1.5) * vSun;
  float beam = vLamp.w * (dot(n, vLamp.xyz) * 0.6 + 0.4);
  light += vec3(1.0, 0.93, 0.76) * max(beam, 0.0);
  vec3 c = base * light;

  // Molded toy: a broad soft window of light above, and one small wet highlight.
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float edge = 1.0 - facing;
  edge *= edge * edge;
  vec3 r = reflect(-v, n);
  float window = smoothstep(0.45, 0.95, r.y) * (0.12 + 0.5 * edge);
  float spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 60.0);
  c += uGloss * (window * uLightTop + spot * uLightKey * vSun * 0.9);
  float self = uGlow * vGlow;
  vec3 shine = base * self * mix(0.7, 1.9, uGloom) + uRimColor * edge * uRim;
  #ifdef GRAIN
    // Stone does not shine itself. Living dust sits on it, in two colors.
    shine = uRimColor * edge * uRim * 0.45 + mix(vec3(0.05, 0.75, 1.0), vec3(0.75, 0.2, 1.0), smoothstep(0.42, 0.6, spots.g)) * spots.a * self * 2.6;
  #endif
  // Glow and edge light reach farther through the haze than the body, so eyes show first.
  #ifdef FAR
    // By day the walls of a far city would be paler than their windows, so both fade alike.
    float reach = mix(vHaze.a, sqrt(vHaze.a), uGloom);
  #else
    float reach = sqrt(vHaze.a);
  #endif
  c = mix(vHaze.rgb, c, vHaze.a) + shine * reach;
  gl_FragColor = vec4(finish(c), uOpacity);
}`;

/** The one glossy toy material of the game: sun, sea light, haze, moving light patterns, edge light and glow. */
export function toy(options: ToyOptions = {}): ShaderMaterial {
  const hasGlow = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: {
      ...seaUniforms,
      uColor: { value: new Color(options.color ?? 0xffffff) },
      uRimColor: { value: new Color(options.rim ?? 0x38e8ff) },
      uGloss: { value: options.gloss ?? 0.7 },
      uGlow: { value: options.glow ?? 0 },
      uOpacity: { value: options.opacity ?? 1 },
      uSway: { value: options.sway ?? 0 },
      uGrain: { value: options.grain ?? 0 },
      uHasGlow: hasGlow,
      ...options.uniforms,
    },
    defines: { ...(options.sway && { SWAY: 1 }), ...(options.wakes && { WAKES: 1 }), ...(options.far && { FAR: 1 }), ...(options.grain && { GRAIN: 1 }), ...(options.clear && { CLEAR: 1 }), ...(options.dissolve && { DISSOLVE: 1 }) },
    vertexShader: vertexShader(options.vertex?.pars ?? "", options.vertex?.bend ?? ""),
    fragmentShader,
    vertexColors: options.vertexColors ?? false,
    transparent: options.transparent ?? false,
    depthWrite: !options.transparent,
    side: options.doubleSide ? DoubleSide : FrontSide,
  });
  // A geometry without `aGlow` shines evenly. One material may serve both kinds of geometry.
  material.onBeforeRender = (_renderer, _scene, _camera, geometry: BufferGeometry) => {
    const has = geometry.attributes.aGlow ? 1 : 0;
    if (hasGlow.value === has) return;
    hasGlow.value = has;
    material.uniformsNeedUpdate = true;
  };
  return material;
}
