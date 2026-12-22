/** Dust and tiny living lights that float past. They show how fast the swimmer is. All movement happens on the graphics chip. */
import { AdditiveBlending, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial } from "three";
import type { Tier } from "../../contract.ts";
import type { Frame } from "../parts.ts";
import { random } from "../random.ts";
import { hazeGlsl, lightGlsl } from "./glsl.ts";
import { seaUniforms } from "./sea.ts";

const COUNT: Record<Tier, number> = { low: 150, mid: 260, high: 420 };

export function createSpecks() {
  const g = new InstancedBufferGeometry(), r = random(3), seed = new Float32Array(COUNT.high * 4);
  for (let i = 0; i < seed.length; i++) seed[i] = r();
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setAttribute("aSeed", new InstancedBufferAttribute(seed, 4));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const stretch = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uStretch: stretch }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `${hazeGlsl}${lightGlsl}
      attribute vec4 aSeed;
      uniform float uStretch;
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        // A box of 32 x 16 x 40 m around the camera. What leaves it at one side comes back at the other.
        vec3 box = vec3(32.0, 16.0, 40.0);
        vec3 drift = vec3(sin(uTime * 0.4 + aSeed.w * 30.0) * 0.4, uTime * (aSeed.w - 0.4) * 0.25, uTravel);
        vec3 p = mod(aSeed.xyz * box + drift - cameraPosition, box);
        p += cameraPosition - vec3(16.0, 8.0, 38.0);
        float glowing = step(0.45, aSeed.w) * smoothstep(0.25, 0.7, uGloom);
        float size = mix(0.022 + 0.03 * aSeed.x, 0.05 + 0.05 * aSeed.x, glowing);
        vec4 a = viewMatrix * vec4(p, 1.0), b = viewMatrix * vec4(p + vec3(0.0, 0.0, uStretch), 1.0);
        vec2 way = b.xy / min(b.z, -0.1) - a.xy / a.z;
        float run = length(way);
        way = run > 0.0005 ? way / run : vec2(0.0, 1.0);
        vec4 v = position.y > 0.0 ? a : b;
        v.xy += (way * position.y + vec2(-way.y, way.x) * position.x) * size;
        float far = -a.z;
        float twinkle = 0.6 + 0.4 * sin(uTime * 2.2 + aSeed.z * 60.0);
        vec3 living = mix(vec3(0.12, 0.75, 1.0), vec3(1.0, 0.3, 0.8), step(0.82, aSeed.w));
        vShine = mix(uTop * 0.55 + uSunGlow * 0.15, living * twinkle * 1.1, glowing);
        // Dust that drifts through the lamp lights up.
        vShine += vec3(0.9, 0.95, 0.8) * lampAt(p).w * 0.9;
        vShine *= smoothstep(1.5, 5.0, far) * smoothstep(38.0, 22.0, far) * step(p.y, -0.15);
        vAt = position.xy;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        float f = max(1.0 - dot(vAt, vAt), 0.0);
        gl_FragColor = vec4(vShine * f * f, 1.0);
      }`,
  });
  const mesh = new Mesh(g, material);
  mesh.name = "specks";
  mesh.frustumCulled = false;
  mesh.renderOrder = 9;
  return {
    mesh,
    update(frame: Frame) {
      mesh.visible = frame.camera.position.y < 0.3;
      stretch.value = frame.reduced ? 0 : frame.swim.me.speed * 0.012;
    },
    setTier(tier: Tier) { g.instanceCount = COUNT[tier]; },
    dispose() { g.dispose(); material.dispose(); },
  };
}
