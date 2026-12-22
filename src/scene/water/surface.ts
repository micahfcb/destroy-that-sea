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
varying vec3 vWorld;
varying vec2 vSea;
void main() {
  vec3 p = position;
  p.x += cameraPosition.x;
  vSea = vec2(p.x, p.z - uTravel);
  float far = length(p.xz - cameraPosition.xz);
  p.y = waveAt(vec2(p.x, uTravel - p.z)) * smoothstep(70.0, 12.0, far);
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

const below = /* glsl */ `${head}
void main() {
  vec4 r = rippleAt();
  vec3 v = normalize(vWorld - cameraPosition);
  // Flat rays mirror the sea. Steep rays leave the water, and there the sky shows through a round window.
  // The real window starts at 41 degrees. Here it starts lower, so that it is in view while swimming.
  float steep = v.y + dot(v.xz, r.xy) * 0.55;
  float window = smoothstep(0.24, 0.56, steep) * 0.85;
  vec3 mirror = waterColor(normalize(vec3(v.x + r.x * 0.6, -v.y * 0.6 + r.y * 0.35, v.z)));
  mirror = mix(mirror, uTop, 0.16 + 0.42 * smoothstep(0.52, 0.75, r.z));
  vec3 out_ = normalize(vec3(v.x + r.x * 0.5, v.y + 0.15, v.z + r.y * 0.5));
  float s = max(dot(out_, uSunDir), 0.0);
  float s2 = s * s; s2 *= s2; s2 *= s2;
  float s3 = s2 * s2; s3 *= s3;
  vec3 sky = mix(uTop * 1.15, uSkyLow, smoothstep(0.35, 0.9, steep) * 0.7) + uSunGlow * (s2 * 0.8 + s3 * 2.2);
  vec3 c = mix(mirror, sky, window);
  // Near the eye the skin shows its net of ripples, like the light on the ground.
  float net = min(texture2D(uTile, vSea / 7.5 + vec2(uTime * 0.03, -uTime * 0.021)).r, texture2D(uTile, vSea / 10.0 - vec2(uTime * 0.024, uTime * 0.03)).r);
  c += (uTop * 0.8 + uSunGlow * 0.5) * net * smoothstep(0.1, 0.45, v.y) * 1.1;
  // Thin bright lines where a crest catches the light.
  float crest = smoothstep(0.6, 0.78, r.z + steep * 0.12);
  c += (uTop * 0.35 + uSunGlow * (0.12 + s2)) * crest * (0.35 + window);
  // The far rows are too coarse for the haze, so it is worked out for each pixel: no line at the horizon.
  gl_FragColor = vec4(finish(haze(c, vWorld)), 1.0);
}`;

const above = /* glsl */ `${head}
uniform vec3 uTown, uTownLight;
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
  cover = max(cover, smoothstep(40.0, 80.0, far));
  // The open sea stays blue as far as the eye reaches and only softens at the horizon.
  c = mix(c, mix(uMid, uSkyLow, 0.35), smoothstep(40.0, 420.0, far) * 0.85);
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
  const ripple = { value: null as Texture | null }, uniforms = { ...seaUniforms, uRipple: ripple, uTown: sea.town, uTownLight: sea.townLight };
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
