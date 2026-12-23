/** The skin of the water: a solid mirror from below, clear and glittering from above. One of them is drawn, both while crossing. */
import { BackSide, BufferGeometry, Float32BufferAttribute, FrontSide, Group, Mesh, ShaderMaterial, type Texture } from "three";
import type { Tier } from "../../contract.ts";
import type { Frame } from "../parts.ts";
import { hazeGlsl } from "./glsl.ts";
import { sea, seaUniforms } from "./sea.ts";

/** Height of the waves. The camera asks for it too, so that it crosses the skin at the right moment. */
export function waveAt(x: number, seaZ: number, time: number) {
  return 0.13 * Math.sin(seaZ * 0.41888 + time * 1.3 + x * 0.15) + 0.08 * Math.sin(seaZ * 0.70686 - time * 1.7 + x * 0.52) + 0.05 * Math.sin(x * 0.9 + time * 1.1);
}
const waveGlsl = /* glsl */ `
float waveAt(vec2 p) {
  return 0.13 * sin(p.y * 0.41888 + uTime * 1.3 + p.x * 0.15) + 0.08 * sin(p.y * 0.70686 - uTime * 1.7 + p.x * 0.52) + 0.05 * sin(p.x * 0.9 + uTime * 1.1);
}`;

const vertexShader = /* glsl */ `${hazeGlsl}${waveGlsl}
uniform float uIce;
varying vec3 vWorld;
varying vec2 vSea;
void main() {
  vec3 p = position;
  p.x += cameraPosition.x;
  vSea = vec2(p.x, p.z - uTravel);
  float far = length(p.xz - cameraPosition.xz);
  p.y = waveAt(vec2(p.x, uTravel - p.z)) * smoothstep(70.0, 12.0, far) * (1.0 - 0.85 * uIce);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const head = /* glsl */ `${hazeGlsl}
uniform sampler2D uRipple;
varying vec3 vWorld;
varying vec2 vSea;
vec4 rippleAt() {
  vec4 a = texture2D(uRipple, vSea / 12.0 + vec2(uTime * 0.012, uTime * 0.045));
  vec4 b = texture2D(uRipple, vSea.yx / 30.0 + vec2(-uTime * 0.02, uTime * 0.013));
  return vec4((a.xy + b.yx - 1.0), (a.z + b.z) * 0.5, a.w * 0.6 + b.w * 0.4);
}`;

/**
 * Ice from below: broad plates that glow in the color of the water, darker where they are thick, and between them cracks
 * with the whole light of the day. Seen at a slant the wall of a crack shows, so the ice has a thickness.
 */
const iceGlsl = /* glsl */ `
uniform float uIce;
uniform sampler2D uIceMap;
vec3 iceBelow(vec3 water, vec3 v, float far, float sun) {
  vec4 p = texture2D(uIceMap, vSea / 48.0), q = texture2D(uIceMap, vSea.yx / 16.0);
  p.r *= p.r;
  float there = smoothstep(0.0, 0.03, uIce - p.g), blur = far * 0.0009 + far * far * 0.00002;
  // Some cracks are wide open, others only a line.
  float wide = 0.012 + 0.08 * smoothstep(0.42, 0.8, p.a);
  float open = 1.0 - smoothstep(wide, wide + 0.02 + blur, p.r);
  float hair = (1.0 - smoothstep(0.01, 0.07 + blur * 3.0, q.b)) * smoothstep(45.0, 10.0, far);
  float thick = smoothstep(0.05, 0.6, p.r) * (0.75 + 0.5 * p.g);
  vec3 day = uTop * 1.25 + uSunGlow * (0.4 + 2.0 * sun) + uSkyLow * 0.2;
  // At night the northern light wanders over the ice: green here, violet there.
  day *= mix(vec3(1.0), mix(vec3(0.7, 1.35, 1.0), vec3(1.5, 0.65, 1.6), smoothstep(0.35, 0.65, texture2D(uTile, vSea / 120.0 + uTime * 0.004).g)), uGloom);
  // Snow lies on the open cracks here and there.
  day *= 0.8 + 0.4 * q.a;
  vec3 c = mix(uTop * 0.95, uMid * 0.72, thick) * (0.72 + 0.56 * q.a) + uSunGlow * sun * 0.5 * (1.0 - 0.7 * thick);
  c += day * hair * (0.08 + 0.14 * (1.0 - thick));
  if (uRich > 0.5) {
    // The same crack at the upper side of the ice, a metre higher: what lies between is its lit wall.
    float up = texture2D(uIceMap, (vSea + v.xz / max(v.y, 0.16) * 0.9) / 48.0).r;
    up *= up;
    float high = 1.0 - smoothstep(wide, wide + 0.03 + blur, up);
    c = mix(c, mix(uTop * 1.25, day, 0.4), max(open - high, 0.0) * 0.9);
    open *= 0.35 + 0.65 * high;
  }
  c = mix(c * mix(0.72, 1.0, uGloom), day * mix(0.85, 1.0, uGloom), open);
  // A plate that is missing begins behind the same bright line, so its border is as smooth as the crack.
  // Where a mixed sea has nearly no ice, the water stays free of it.
  return mix(mix(water, day * mix(0.85, 1.0, uGloom), open * smoothstep(0.1, 0.4, uIce)), c, there);
}`;

const below = /* glsl */ `${hazeGlsl}
uniform sampler2D uRipple;
varying vec3 vWorld;
varying vec2 vSea;
${iceGlsl}
void main() {
  vec3 d = vWorld - cameraPosition;
  float far = length(d);
  vec3 v = d / far;
  // Three sizes of waves: the long swell that also moves the sheet, wind waves on it, and small facets close to the eye.
  vec4 a = texture2D(uRipple, vSea / 6.0 + vec2(uTime * 0.02, uTime * 0.07)), b = texture2D(uRipple, vSea.yx / 16.0 + vec2(-uTime * 0.03, uTime * 0.02));
  float w1 = -vSea.y * 0.41888 + uTime * 1.3 + vSea.x * 0.15, w2 = -vSea.y * 0.70686 - uTime * 1.7 + vSea.x * 0.52;
  vec2 lean = (a.xy - 0.5) * 0.85 + (b.yx - 0.5) * 1.25 - vec2(0.02 * cos(w1) + 0.05 * cos(w2), 0.12 * cos(w1) + 0.12 * cos(w2)) * smoothstep(90.0, 20.0, far);
  float height = a.z * 0.5 + b.z * 0.5, net = 0.0;
  if (uRich > 0.5 && far < 22.0) { vec4 s = texture2D(uRipple, vSea.yx / 2.5 + vec2(uTime * 0.05, uTime * 0.09)); lean += (s.yx - 0.5) * 0.95 * smoothstep(22.0, 6.0, far);
    // Close above, light runs along the folds of the water in thin bright lines.
    net = texture2D(uTile, vSea / 6.0 + lean * 0.09 + vec2(uTime * 0.015, uTime * 0.03)).r * smoothstep(22.0, 9.0, far); }
  // A face of a wave that leans toward the eye lets the sky in, one that leans away mirrors the sea. So each wave has a bright
  // and a dark side with a clear border. The real window starts at 41 degrees, here lower, so that it is in view while swimming.
  float steep = v.y + dot(v.xz, lean) * 0.8, sharp = 0.035 + far * 0.0012;
  float window = smoothstep(0.29 - sharp, 0.29 + sharp, steep);
  float facing = clamp(0.92 - dot(lean, normalize(uSunDir.xz)) * 1.1, 0.68, 1.3);
  vec3 mirror = waterColor(normalize(vec3(v.x + lean.x * 0.8, -v.y * 0.6 + lean.y * 0.5, v.z)));
  mirror = mix(mirror, uTop, 0.12 + 0.3 * smoothstep(0.0, 0.3, steep)) * (0.45 + 0.6 * facing);
  vec3 out_ = normalize(vec3(v.x + lean.x * 0.4, v.y + 0.1, v.z + lean.y * 0.4));
  float s1 = max(dot(out_, uSunDir), 0.0), s2 = s1 * s1;
  s2 *= s2; s2 *= s2;
  float s3 = s2 * s2; s3 *= s3; s3 *= s3;
  // Through the window: sky in the color of the water, and the sun, a bright place that the waves break into pieces.
  vec3 sky = mix(uTop * 1.15, uSkyLow, smoothstep(0.3, 0.85, steep) * 0.6) * facing * (0.7 + 0.6 * height) + uSunGlow * (s2 * 0.45 + s3 * mix(6.0, 2.5, smoothstep(0.1, 0.5, uGloom))) * (0.12 + 1.5 * smoothstep(0.38, 0.66, height));
  vec3 c = mix(mirror, sky, window * mix(0.55, 0.95, smoothstep(0.12, 0.5, v.y)));
  // The sharp crests catch the light as thin lines.
  float crest = smoothstep(0.64, 0.74, height) * smoothstep(60.0, 15.0, far);
  c += (uTop * 0.3 + uSunGlow * (0.1 + s2)) * crest + (uTop * 0.55 + uSunGlow * (0.25 + s2)) * net;
  if (uIce > 0.0) c = iceBelow(c, v, far, s2);
  // The far rows are too coarse for the haze, so it is worked out for each pixel: no line at the horizon.
  gl_FragColor = vec4(finish(haze(c, vWorld)), 1.0);
}`;

const above = /* glsl */ `${head}
uniform vec3 uTown, uTownLight;
uniform float uCalm, uIce;
uniform sampler2D uIceMap;
void main() {
  vec4 r = rippleAt();
  vec4 small = texture2D(uRipple, vSea / 5.0 + vec2(uTime * 0.05, -uTime * 0.03));
  vec3 v = normalize(vWorld - cameraPosition);
  float far = length(vWorld - cameraPosition), calm = 1.0 / (1.0 + far * 0.022);
  vec2 slope = (r.xy * 0.8 + (small.xy - 0.5) * 0.7) * calm;
  // The long swell, from the same waves that move the sheet.
  slope.y += (0.055 * cos(-vSea.y * 0.41888 + uTime * 1.3 + vSea.x * 0.15) + 0.057 * cos(-vSea.y * 0.70686 - uTime * 1.7 + vSea.x * 0.52)) * 1.6;
  vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
  float bounce = 1.0 - max(-dot(v, n), 0.0);
  bounce *= bounce; bounce *= bounce;
  vec3 back = reflect(v, n);
  back.y = abs(back.y);
  float s = max(dot(normalize(vec3(back.x, back.y * 0.9, back.z)), uSunDir), 0.0);
  // The sun breaks into many small stars: a rougher skin than the one that mirrors the sky.
  vec3 star = reflect(v, normalize(vec3(n.x + (small.x - 0.5) * 0.9, 1.0, n.z + (small.y - 0.5) * 0.9)));
  float glint = max(dot(normalize(vec3(star.x, abs(star.y), star.z)), uSunDir), 0.0);
  float spark = smoothstep(0.988, 0.9995, glint) * 1.5 * smoothstep(5.0, 20.0, far) + s * s * s * s * s * s * s * s * 0.22;
  // Light that has been inside a wave comes out turquoise, most of all where the crest is thin.
  float crest = smoothstep(0.42, 0.72, r.z * 0.7 + small.z * 0.3);
  vec3 body = mix(mix(uMid, uLow, 0.35) * vec3(0.5, 0.72, 0.72), uTop * 0.9, crest * crest);
  vec3 c = mix(body, mix(skyColor(back), uMid, 0.35), 0.05 + 0.5 * bounce) + uSunGlow * spark;
  // The lit windows of the city, torn into stripes by the waves: where does the mirrored ray meet the town?
  float reach = (uTown.x + vWorld.z) / max(-back.z, 0.05);
  vec2 hit = vec2(abs(vWorld.x + back.x * reach), back.y * reach);
  c += uTownLight * smoothstep(uTown.z * 1.3, 0.0, hit.y) * smoothstep(uTown.y, uTown.y * 0.6, hit.x) * step(0.0, uTown.x + vWorld.z) * (0.12 + 0.6 * crest * small.w);
  float foam = smoothstep(0.78, 1.0, r.w * 0.62 + crest * 0.42) * calm;
  c = mix(c, (uLightTop + uLightKey * 0.5) * 0.8, foam);
  // Clear near the swimmer, so that fish and coins below stay in sight.
  float cover = clamp(0.1 + 0.45 * bounce + far * 0.009 + abs(crest - 0.45) * 0.42 + foam * 0.5 + spark * 0.5, 0.0, 0.96);
  // In front of the town nobody looks for fish: the evening lies on the water, and only the wet body shows through.
  cover = max(max(cover, uCalm), smoothstep(40.0, 80.0, far));
  // The open sea stays blue as far as the eye reaches and only softens at the horizon.
  c = mix(c, mix(uMid, uSkyLow, 0.35), smoothstep(40.0, 420.0, far) * 0.85);
  if (uIce > 0.0) {
    // Floes, a hand thick: the ray meets the snow on top first, and else the wall of ice at their side.
    float slant = 0.17 / max(-v.y, 0.05);
    vec2 lift = vec2(-v.x, v.z) * slant;
    vec4 p = texture2D(uIceMap, vSea / 48.0), q = texture2D(uIceMap, (vSea + lift) / 48.0);
    p.r *= p.r; q.r *= q.r;
    // A lane of open water leads to the city, right through the swimmer.
    float bend = 1.6 * sin(vSea.y * 0.19) + 0.8 * sin(vSea.y * 0.47), soft = far * 0.001;
    float side = smoothstep(0.0, 0.03, uIce - p.g) * smoothstep(0.1, 0.12 + soft, p.r) * smoothstep(6.0, 6.3 + soft * 9.0, abs(vWorld.x) + bend);
    float top = smoothstep(0.0, 0.03, uIce - q.g) * smoothstep(0.1, 0.12 + soft, q.r) * smoothstep(6.0, 6.3 + soft * 9.0, abs(vWorld.x + lift.x) + bend);
    float edge = 1.0 - smoothstep(0.12, 0.2, q.r), town = smoothstep(80.0, 5.0, uTown.x + vWorld.z);
    // Drifts: the wind laid the snow in soft waves with blue shade between them.
    float drift = smoothstep(0.3, 0.75, q.a + 0.25 * r.z);
    vec3 snow = (uLightTop * 0.75 + uLightKey * 0.22) * mix(vec3(0.5, 0.7, 1.0), vec3(1.0), drift) + uSkyLow * 0.12 + uTownLight * town * drift * 0.16;
    snow = mix(snow, uTop * 1.1 + uLightKey * 0.35, edge * 0.55);
    vec3 cliff = uTop * 0.55 + uLightTop * 0.18;
    float floe = max(side, top);
    c = mix(c, mix(mix(cliff, snow, top), mix(uMid, uSkyLow, 0.35), smoothstep(60.0, 420.0, far) * 0.8), floe);
    cover = max(cover, floe);
  }
  gl_FragColor = vec4(finish(c), cover);
}`;

const ROWS: Record<Tier, [across: number, along: number]> = { low: [20, 44], mid: [24, 52], high: [30, 66] };

function sheet([across, along]: [number, number]) {
  const points: number[] = [], index: number[] = [];
  for (let j = 0; j <= along; j++) {
    const t = j / along, z = 12 - t * 34 - t * t * t * t * 580;
    for (let i = 0; i <= across; i++) {
      const s = (i / across) * 2 - 1;
      points.push((s * 0.3 + s * s * s * 0.7) * 260, 0, z);
    }
  }
  for (let j = 0; j < along; j++) for (let i = 0; i < across; i++) {
    const a = j * (across + 1) + i, b = a + across + 1;
    index.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(points, 3));
  g.setIndex(index);
  return g;
}

/** While the camera is this close to the skin, both sides can be in view. */
const CROSSING = 0.45;

export function createSurface() {
  const ripple = { value: null as Texture | null }, uniforms = { ...seaUniforms, uRipple: ripple, uTown: sea.town, uTownLight: sea.townLight, uCalm: sea.calm, uIce: sea.ice, uIceMap: sea.iceMap };
  const under = new Mesh(new BufferGeometry(), new ShaderMaterial({ uniforms, vertexShader, fragmentShader: below, side: BackSide }));
  const over = new Mesh(under.geometry, new ShaderMaterial({ uniforms, vertexShader, fragmentShader: above, side: FrontSide, transparent: true, depthWrite: false }));
  under.name = "surface from below";
  over.name = "surface from above";
  under.renderOrder = 2;
  over.renderOrder = 5;
  under.frustumCulled = over.frustumCulled = false;
  const group = new Group();
  group.add(under, over);
  return {
    group,
    setRipples(t: Texture) { ripple.value = t; },
    update(frame: Frame) {
      const y = frame.camera.position.y;
      under.visible = y < CROSSING;
      over.visible = y > -CROSSING;
    },
    setTier(tier: Tier) {
      under.geometry.dispose();
      under.geometry = over.geometry = sheet(ROWS[tier]);
    },
    dispose() { under.geometry.dispose(); under.material.dispose(); over.material.dispose(); },
  };
}
