/** The sea floor: one sheet that stays under the swimmer. Its shape comes from `land.ts`, so nothing is rebuilt. */
import { BufferGeometry, Color, Float32BufferAttribute, Mesh, ShaderMaterial } from "three";
import type { Tier } from "../../contract.ts";
import type { Frame } from "../parts.ts";
import { hazeGlsl, lightGlsl } from "./glsl.ts";
import { land, landGlsl } from "./land.ts";
import { seaUniforms } from "./sea.ts";

const BEHIND = 14, AHEAD = 100, WIDE = 74;
const CELLS: Record<Tier, [across: number, along: number]> = { low: [36, 52], mid: [42, 60], high: [52, 76] };

export const groundColors = {
  /** `shore`: land close to the surface keeps its color of the day. */
  sand: { value: new Color() }, shore: { value: new Color() }, rock: { value: new Color() }, dustA: { value: new Color() }, dustB: { value: new Color() },
  ripples: { value: 0.7 },
};

function sheet([across, along]: [number, number]) {
  const points: number[] = [], index: number[] = [], step = (AHEAD + BEHIND) / along;
  for (let j = 0; j <= along; j++) for (let i = 0; i <= across; i++) {
    const t = (i / across) * 2 - 1;
    // Closer together in the middle, where the swimmer looks.
    points.push(WIDE * (t * 0.45 + t * t * t * 0.55), 0, BEHIND - j * step);
  }
  for (let j = 0; j < along; j++) for (let i = 0; i < across; i++) {
    const a = j * (across + 1) + i, b = a + across + 1;
    index.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(points, 3));
  g.setIndex(index);
  return { g, step };
}

export function createFloor() {
  const slide = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: {
      ...seaUniforms, uLand: land.shape, uSlide: slide,
      uSand: groundColors.sand, uShore: groundColors.shore, uRock: groundColors.rock, uDustA: groundColors.dustA, uDustB: groundColors.dustB, uRipples: groundColors.ripples,
    },
    vertexShader: /* glsl */ `${hazeGlsl}${lightGlsl}${landGlsl}
      uniform float uSlide;
      varying vec4 vHaze, vCaustic, vLamp;
      varying vec3 vN, vPlace;
      varying vec4 vMix;
      varying vec3 vDrink;
      void main() {
        // The sheet moves in whole cells against the sea, so its corners never swim over the ground.
        vec3 p = vec3(position.x, 0.0, position.z + uSlide);
        vec2 at = vec2(p.x, uLand.w - p.z);
        p.y = floorAt(at);
        float dx = floorAt(at + vec2(0.7, 0.0)) - p.y, dz = floorAt(at + vec2(0.0, 0.7)) - p.y;
        vN = normalize(vec3(-dx, 0.7, dz));
        vHaze = seaHaze(p);
        vCaustic = causticUv(p);
        vLamp = lampAt(p);
        vPlace = vec3(p.x, p.y, p.z - uTravel);
        float deep = deepAt(at.y);
        float far = length(p - cameraPosition);
        vMix = vec4(
          smoothstep(0.96, 0.8, vN.y) * 0.8 + deep * 0.35 + smoothstep(12.0, 26.0, abs(p.x)) * 0.18,
          exp(min(p.y, 0.0) * 0.045),
          1.0 / (1.0 + dot(p - uMe, p - uMe) * 0.006),
          smoothstep(60.0, 12.0, far));
        // Seen from above, water drinks the red light first: sand turns turquoise with depth.
        vDrink = cameraPosition.y > 0.0 ? exp(min(p.y, 0.0) * vec3(0.15, 0.012, 0.02)) : vec3(1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `${hazeGlsl}${lightGlsl}
      uniform vec3 uSand, uShore, uRock, uDustA, uDustB;
      uniform float uRipples;
      varying vec4 vHaze, vCaustic, vLamp;
      varying vec3 vN, vPlace;
      varying vec4 vMix;
      varying vec3 vDrink;
      void main() {
        vec4 fine = texture2D(uTile, vPlace.xz / 6.0);
        vec4 wide = texture2D(uTile, vPlace.zx / 40.0);
        float rock = smoothstep(0.44, 0.58, vMix.x + (wide.g - 0.5) * 1.3 + (fine.g - 0.5) * 0.6);
        rock *= smoothstep(-0.6, -3.0, vPlace.y);
        vec3 base = mix(mix(uShore, uSand, smoothstep(-0.5, -3.5, vPlace.y)) * (0.82 + 0.36 * wide.g), uRock * (0.55 + 0.9 * fine.g), rock);
        float ripple = (fine.b - 0.5) * uRipples * (1.0 - rock * 0.7) * vMix.w;
        vec3 n = normalize(vN + vec3(ripple * 0.25, 0.0, ripple * 0.9));
        float key = max(dot(n, uKeyDir), 0.0);
        float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics;
        vec3 light = mix(uLightLow, uLightTop, n.y * 0.5 + 0.5) + uLightKey * vMix.y * (key * 0.75 + net * 2.1);
        light += vec3(1.0, 0.93, 0.76) * vLamp.w * (max(dot(n, vLamp.xyz), 0.0) * 1.6 + 0.35);
        vec3 c = mix(vHaze.rgb, base * light * vDrink, vHaze.a);
        // Living dust: sleeps in the sun, wakes with the dark and shines where the swimmer passes.
        float on = smoothstep(0.28, 0.6, uGloom + (wide.g - 0.5) * 0.5);
        if (on > 0.0) {
          float dots = fine.a * (0.35 + 0.65 * sin(uTime * 0.9 + wide.b * 9.0 + wide.g * 14.0) * 0.5 + 0.33);
          float threads = smoothstep(0.5, 0.9, wide.a + texture2D(uTile, vPlace.xz / 15.0).a * 0.6) * 0.5;
          vec3 dust = mix(uDustA, uDustB, smoothstep(0.42, 0.58, wide.g));
          c += dust * (dots + threads) * on * (0.22 + 1.5 * vMix.z) * vHaze.a;
        }
        gl_FragColor = vec4(finish(c), 1.0);
      }`,
  });
  let { g, step } = sheet(CELLS.high);
  const mesh = new Mesh(g, material);
  mesh.name = "floor";
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  return {
    mesh,
    update(frame: Frame) {
      land.shape.value.w = frame.z;
      slide.value = ((frame.z % step) + step) % step;
    },
    setTier(tier: Tier) {
      mesh.geometry.dispose();
      ({ g, step } = sheet(CELLS[tier]));
      mesh.geometry = g;
    },
    dispose() { mesh.geometry.dispose(); material.dispose(); },
  };
}
