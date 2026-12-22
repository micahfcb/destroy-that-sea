/** Light that can be seen in the water itself: shafts from the sun or the moon, and the beam of the swimmer's lamp. */
import {
  AdditiveBlending, DoubleSide, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial,
} from "three";
import type { Tier } from "../../contract.ts";
import type { Frame } from "../parts.ts";
import { between, random } from "../random.ts";
import { glows } from "./glows.ts";
import { hazeGlsl } from "./glsl.ts";
import { sea, seaUniforms } from "./sea.ts";

const SHAFTS: Record<Tier, number> = { low: 9, mid: 14, high: 20 };
/** The shafts repeat after this length. It divides the wrapped travel. */
const ROOM = 80;

export function createShafts() {
  const g = new InstancedBufferGeometry(), r = random(8), most = SHAFTS.high, seed = new Float32Array(most * 4);
  for (let i = 0; i < most; i++) seed.set([between(r, -24, 24), (i / most) * ROOM * 3.236 % ROOM, between(r, 0.8, 2.6), r()], i * 4);
  g.setAttribute("position", new Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setAttribute("aSeed", new InstancedBufferAttribute(seed, 4));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const material = new ShaderMaterial({
    uniforms: seaUniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: /* glsl */ `${hazeGlsl}
      attribute vec4 aSeed;
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        float z = mod(aSeed.y + uTravel, ${ROOM}.0) - ${ROOM - 6}.0;
        // All shafts lean away from the sun, so they seem to come out of it.
        vec3 axis = normalize(vec3(aSeed.x * 0.012 - 0.2, -1.0, 0.42));
        float down = position.y;
        vec3 p = vec3(aSeed.x, 0.0, z) + axis * down * 15.0;
        vec3 side = normalize(cross(axis, p - cameraPosition));
        p += side * position.x * aSeed.z * (0.7 + down * 1.3);
        vAt = vec2(position.x, down);
        float far = length(p - cameraPosition);
        float dance = 0.55 + 0.45 * sin(uTime * (0.35 + aSeed.w * 0.4) + aSeed.w * 40.0);
        vShine = (uTop * 0.4 + uSunGlow * 0.55) * dance * smoothstep(7.0, 20.0, far) * smoothstep(72.0, 40.0, far) * mix(0.42, 0.75, uGloom);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        float across = 1.0 - vAt.x * vAt.x;
        float fade = (1.0 - vAt.y) * smoothstep(0.0, 0.3, vAt.y);
        gl_FragColor = vec4(vShine * across * across * fade * 1.3, 1.0);
      }`,
  });
  const mesh = new Mesh(g, material);
  mesh.name = "shafts";
  mesh.frustumCulled = false;
  mesh.renderOrder = 8;
  return {
    mesh,
    update(frame: Frame) { mesh.visible = frame.camera.position.y < 0; },
    setTier(tier: Tier) { g.instanceCount = SHAFTS[tier]; },
    dispose() { g.dispose(); material.dispose(); },
  };
}

/** The body of the beam: soft lights along its axis, wider and weaker with the distance. [metres ahead, radius, strength] */
const BEAM = [[1.5, 1.6, 0.06], [5, 3.2, 0.055], [11, 5.4, 0.05]] as const;

/** Seen from behind, a beam is mostly a glow with bright dust in it. The dust is in `specks.ts`, the lit ground in the materials. */
export function shineBeam() {
  const { x, y, z, w } = sea.lamp.value, dir = sea.lampDir.value;
  if (w > 0.01) for (const [ahead, radius, strength] of BEAM) glows.add(x + dir.x * ahead, y + dir.y * ahead, z + dir.z * ahead, radius, 0xbfe6ff, strength * w);
}
