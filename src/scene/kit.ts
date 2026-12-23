/**
 * Tools for everyone who draws something in the sea: the one material, the glow sprites, the haze for own shaders.
 *
 * How to give a thing a real surface:
 *
 *     const part = (await loadModel("reef")).part("boulder");           // see models.ts
 *     toy({ ...part.maps, gloss: 0.5, contact: 0.8 })                    // stone: baked color, relief, wet highlights
 *     toy({ ...part.maps, mask: "glow", glow: 1, wakes: true })          // coral: the alpha of `map` says what shines
 *     toy({ ...part.maps, mask: "cut", through: 0.8, doubleSide: true }) // fins and leaves: cut out, sun shines through
 *
 * `map`: base color with the baked shade in it, alpha as `mask` says. `relief`: a normal map as Blender bakes it.
 * Both need `uv` on the geometry. The material adds sun, sea light, light patterns, haze, edge light and the lamp, so
 * bake no light and no highlight into the color. Without maps it stays the smooth material for small and far things.
 */
import { Color, DoubleSide, FrontSide, ShaderMaterial, type BufferGeometry, type IUniform, type Texture } from "three";
import { hazeGlsl, lightGlsl } from "./water/glsl.ts";
import { sea, seaUniforms } from "./water/sea.ts";

export { sea, seaUniforms, hazeGlsl };
export { cover } from "./water/sea.ts";
export { glows } from "./water/glows.ts";
export { lamps } from "./water/lamps.ts";

export type ToyOptions = {
  color?: number;
  /** Base color with baked shade. `color`, vertex colors and the color of a copy multiply it. */
  map?: Texture;
  /** What the alpha of `map` means: how glossy, how much it shines by itself, or where nothing is. "gloss" when missing. */
  mask?: "gloss" | "glow" | "cut";
  /** Normal map, and how strong it is (1 as baked). */
  relief?: Texture;
  reliefPower?: number;
  /** Bleaches the painted colors toward white, 0 to 1: ice that hurts, bones. Bright and dark places stay. */
  frost?: number;
  /** Light that comes through from behind, 0 to 1: fins, leaves, jelly, thin coral. */
  through?: number;
  /** Metres above its root (object y = 0) in which a thing darkens toward the ground it stands on. */
  contact?: number;
  /** Colors painted on the vertices, so one mesh and one draw call can have many colors. */
  vertexColors?: boolean;
  /** 0 matte to 1 wet and glossy. */
  gloss?: number;
  /** Edge light color in the deep. */
  rim?: number;
  /** Soft cool light on the edges of dark parts in the deep, 0 to 1, whatever color `rim` has. So the player never loses a swimmer in dark clothes. */
  halo?: number;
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
   * reads clearly from 55 m, also in the deep, while the scenery around it is already soft. What has passed
   * the swimmer shrinks into its own middle, and the rest dissolves right in front of the camera, so that nothing
   * can hide the swimmer or fill the picture.
   */
  clear?: boolean;
  /** Dissolves whatever comes closer to the camera than about 3 m, so nothing ever fills the picture, and thins what covers
   * the open target of a boss. For large near things and the swimmer. */
  fade?: boolean;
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
uniform float uHasGlow, uSway, uContact;
varying vec3 vBase, vN, vView, vGrain, vBounce;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun, vShade, vThere;
#ifdef MAPPED
  varying vec2 vUv;
#endif
float vGlowBoost;
${pars}
void main() {
  vec3 objectNormal = normal;
  vec3 transformed = position;
  vGlowBoost = 1.0;
  ${bend}
  #ifdef MAPPED
    vUv = uv;
  #endif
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
  #ifdef CLEAR
    wp.xyz = mix(wp.xyz, m[3].xyz, smoothstep(0.7, 3.0, m[3].z));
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
  vThere = 1.0;
  #ifdef FAR
    // Above the water it is in view from far away. What stands under water shows only when it is close.
    float shorten = wp.y > 0.0 ? 0.16 : 0.6;
    vHaze = seaHaze(cameraPosition + (wp.xyz - cameraPosition) * vec3(shorten, 1.0, shorten));
  #else
    vHaze = seaHaze(wp.xyz);
    #ifdef DISSOLVE
      float reach = length(vView);
      if (wp.y > 0.0) {
        vThere = smoothstep(uFog.z, uFog.z * 0.8, reach);
        vHaze.a = exp(-reach * uFog.y);
      }
    #endif
    #ifdef CLEAR
      vHaze.a = sqrt(vHaze.a);
      vThere = smoothstep(1.2, 2.8, length(vView));
    #endif
  #endif
  vLamp = lampAt(wp.xyz);
  vBounce = glowAt(wp.xyz, normalize(vN));
  vCaustic = causticUv(wp.xyz);
  vGrain = vec3(wp.xy, wp.z - uTravel) / 6.0;
  vSun = sunAt(wp.xyz);
  vShade = 1.0;
  #ifdef CONTACT
    vShade = mix(0.3, 1.0, smoothstep(-0.15, uContact, wp.y - m[3].y));
  #endif
  vGlow = mix(1.0, aGlow, uHasGlow) * vGlowBoost;
  #ifdef WAKES
    vGlow *= wake(vec3(m[3].x, wp.y, m[3].z));
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const fragmentShader = /* glsl */ `
${hazeGlsl}${lightGlsl}
uniform vec3 uColor, uRimColor;
uniform float uGloss, uGlow, uOpacity, uGrain, uThrough, uReliefPower, uFrost, uHalo;
uniform sampler2D uMap, uRelief;
uniform vec4 uPeek;
varying vec3 vBase, vN, vView, vGrain, vBounce;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun, vShade, vThere;
#ifdef MAPPED
  varying vec2 vUv;
#endif
#ifdef RELIEF
  // How the picture lies on the surface follows from how both change from pixel to pixel, so no tangents are stored.
  vec3 relieved(vec3 n) {
    vec3 dx = dFdx(-vView), dy = dFdy(-vView), across = cross(dy, n), along = cross(n, dx);
    vec2 ux = dFdx(vUv), uy = dFdy(vUv);
    vec3 t = across * ux.x + along * uy.x, b = across * ux.y + along * uy.y;
    float size = max(dot(t, t), dot(b, b));
    vec3 lean = texture2D(uRelief, vUv).xyz * 2.0 - 1.0;
    lean.xy *= uReliefPower;
    // The green of the map points up in the picture, while v counts down.
    return size == 0.0 ? n : normalize((t * lean.x - b * lean.y) * inversesqrt(size) + n * lean.z);
  }
#endif
void main() {
  #ifdef FADE
    // A fixed grain of the screen, not of the thing: it is calm while the thing passes.
    float close = dot(vView, vView);
    float left = 1.0, ghost = 0.0;
    // Room for the open mouth of a boss: the player must see the target through the swimmer.
    if (uPeek.w > 0.0 && close < 64.0) {
      ghost = uPeek.w * smoothstep(1.0, 0.72, length(gl_FragCoord.xy - uPeek.xy) / uPeek.z);
      // The outline of the body stays, so the player still knows where the swimmer is.
      float line = 1.0 - abs(dot(normalize(vN), normalize(vView)));
      left -= ghost;
      left = max(left, smoothstep(0.55, 0.75, line));
      ghost *= smoothstep(0.4, 0.75, line);
    }
    if (left < 0.999 && left < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584))))) discard;
    if (close < 10.0 && smoothstep(1.4, 3.1, sqrt(close)) < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  #if defined( DISSOLVE ) || defined( CLEAR )
    if (vThere < 0.999 && vThere < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  vec3 base = uColor * vBase;
  float gloss = uGloss, self = uGlow * vGlow;
  #if MASK > 0
    vec4 map = texture2D(uMap, vUv);
    base *= map.rgb;
    #if MASK == 1
      gloss *= map.a;
    #elif MASK == 2
      self *= map.a;
    #else
      if (map.a < 0.5) discard;
    #endif
  #endif
  #ifdef FROST
    base = mix(base, vec3(0.72, 0.9, 1.0) * (0.34 + 1.3 * sqrt(dot(base, vec3(0.25, 0.5, 0.25)))), uFrost);
  #endif
  vec3 n = normalize(vN), v = normalize(vView);
  #ifdef GRAIN
    // Seen from the side that the face looks to, so nothing is stretched.
    vec3 way = abs(n);
    vec4 spots = texture2D(uTile, way.y > 0.6 ? vGrain.xz : (way.x > way.z ? vGrain.zy : vGrain.xy));
    base *= 1.0 + uGrain * ((spots.g - 0.5) * 1.9 + (spots.b - 0.5) * 0.5);
  #endif
  #ifdef DOUBLE_SIDED
    n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  // The glowing outline follows the big shape. On every small bump it would look like a net of wires.
  #if defined( FADE ) && MASK == 2 && defined( WAKES )
    // Right in front of the camera a glowing patch would be a large pale spot.
    self *= smoothstep(12.0, 80.0, close);
  #endif
  float outline = 1.0 - clamp(dot(n, v), 0.0, 1.0);
  #ifdef HALO
    float halo = outline * outline * uHalo * uGloom;
  #endif
  outline *= outline * outline;
  #ifdef RELIEF
    n = relieved(n);
  #endif
  float up = n.y * 0.5 + 0.5, toSun = dot(n, uKeyDir);
  // The sun reaches a little around the edge, as it does in water.
  float key = clamp((toSun + 0.2) / 1.2, 0.0, 1.0);
  float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics * smoothstep(-0.1, 0.8, n.y);
  vec3 light = mix(uLightLow, uLightTop, up * up) * vShade + uLightKey * key * (0.85 + net * 1.9) * vSun * mix(vShade, 1.0, 0.4);
  float beam = vLamp.w * (dot(n, vLamp.xyz) * 0.75 + 0.25);
  light += uLampColor * max(beam, 0.0) * mix(vShade, 1.0, 0.5);
  light += vBounce * mix(vShade, 1.0, 0.6);
  vec3 c = base * light;
  #ifdef THROUGH
    // Seen against the sun, thin things light up in their own deep color.
    float behind = max(dot(-v, uKeyDir) * 0.5 + 0.5, 0.0);
    c += base * base * uLightKey * vSun * uThrough * (0.35 + 1.6 * behind * behind) * clamp(1.0 - toSun, 0.0, 1.0);
  #endif

  // Wet: a broad soft window of light above, one small sharp highlight, and the sun along the edge.
  float edge = 1.0 - clamp(dot(n, v), 0.0, 1.0);
  edge *= edge * edge;
  vec3 r = reflect(-v, n);
  float window = smoothstep(0.35, 0.95, r.y) * (0.08 + 0.6 * edge);
  float spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 48.0);
  c += gloss * (window * uLightTop * vShade + spot * uLightKey * vSun);
  c += uLightKey * vSun * edge * max(toSun + 0.25, 0.0) * mix(0.15, 0.5, clamp(gloss, 0.0, 1.0));
  vec3 shine = base * self * mix(0.7, 1.15, uGloom) + uRimColor * outline * uRim * vShade;
  #ifdef GRAIN
    // Stone does not shine itself. Living dust sits on it, in two colors.
    shine = uRimColor * outline * uRim * 0.45 + mix(vec3(0.05, 0.75, 1.0), vec3(0.75, 0.2, 1.0), smoothstep(0.42, 0.6, spots.g)) * spots.a * self * 2.6;
  #endif
  #ifdef HALO
    // Bright colors read well without it, and it would bleach them.
    shine += vec3(0.32, 0.66, 0.95) * halo * mix(0.5, 1.0, vShade) * clamp(1.0 - 1.6 * max(base.r, max(base.g, base.b)), 0.0, 1.0);
  #endif
  // At an edge the chip may guess a value just below 0, and the root of that is a black dot.
  float keep = max(vHaze.a, 0.0);
  // Glow and edge light reach farther through the haze than the body, so eyes show first.
  #ifdef FAR
    // By day the walls of a far city would be paler than their windows, so both fade alike.
    float reach = mix(keep, sqrt(keep), uGloom);
  #else
    float reach = sqrt(keep);
  #endif
  c = mix(vHaze.rgb, c, keep) + shine * reach;
  #ifdef FADE
    c = mix(c, vec3(0.55, 0.95, 1.1), min(ghost * 1.5, 1.0));
  #endif
  gl_FragColor = vec4(finish(c), uOpacity);
}`;

const MASKS = { gloss: 1, glow: 2, cut: 3 } as const;

/** The one material of the game: sun, sea light, haze, moving light patterns, edge light, glow, and maps when given. */
export function toy(options: ToyOptions = {}): ShaderMaterial {
  const hasGlow = { value: 0 }, { map, relief } = options;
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
      uThrough: { value: options.through ?? 0 },
      uFrost: { value: options.frost ?? 0 },
      uHalo: { value: options.halo ?? 0 },
      uContact: { value: options.contact ?? 0 },
      uMap: { value: map ?? null },
      uRelief: { value: relief ?? null },
      uReliefPower: { value: options.reliefPower ?? 1 },
      uHasGlow: hasGlow,
      ...options.uniforms,
    },
    defines: {
      MASK: map ? MASKS[options.mask ?? "gloss"] : 0,
      ...((map || relief) && { MAPPED: 1 }), ...(relief && { RELIEF: 1 }), ...(options.through && { THROUGH: 1 }), ...(options.contact && { CONTACT: 1 }), ...(options.fade && { FADE: 1 }), ...(options.frost && { FROST: 1 }), ...(options.halo && { HALO: 1 }),
      ...(options.sway && { SWAY: 1 }), ...(options.wakes && { WAKES: 1 }), ...(options.far && { FAR: 1 }), ...(options.grain && { GRAIN: 1 }),
      ...(options.clear && { CLEAR: 1 }), ...(options.dissolve && { DISSOLVE: 1 }),
    },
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
