/**
 * The moment when the camera goes through the skin of the water: the lens is half under, and a bright lip of water
 * runs across it. One full-screen layer, drawn only for the few frames in which the line is on the screen.
 */
import { BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, Vector3, type PerspectiveCamera } from "three";
import type { Frame } from "../parts.ts";
import { hazeGlsl } from "./glsl.ts";
import { sea, seaUniforms } from "./sea.ts";
import { waveAt } from "./surface.ts";

/** Distance of the lens from the eye, in metres. */
const LENS = 0.55;

export function createWaterline() {
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const line = { value: 9 }, wide = { value: 1.6 };
  const material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uLine: line, uWide: wide }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: "varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: /* glsl */ `${hazeGlsl}
      uniform float uLine, uWide;
      varying vec2 vAt;
      void main() {
        float x = vAt.x * uWide;
        float d = vAt.y - uLine - 0.05 * sin(x * 2.3 + uTime * 5.0) - 0.022 * sin(x * 6.1 - uTime * 7.0);
        float under = smoothstep(0.012, -0.012, d);
        float torn = texture2D(uTile, vec2(x * 0.35 + uTime * 0.12, uTime * 0.05)).g;
        float lip = exp(-abs(d + 0.03) * mix(16.0, 60.0, torn));
        // Air that the lens drags down: small bubbles, most of them right under the line.
        float foam = smoothstep(0.2, 0.7, texture2D(uTile, vec2(x * 0.5, vAt.y * 0.4 - uTime * 0.35)).a) * under * exp(d * 3.2);
        float shade = exp(-abs(d + 0.13) * 11.0) * under;
        vec3 c = mix(uMid, uTop, 0.35 + 0.4 * exp(d * 2.5));
        float a = under * 0.36;
        c = mix(c, uLow, shade * 0.4);
        float white = max(lip, foam * 0.9);
        c = mix(c, uTop + uLightTop * 0.9, white);
        a = max(a, white * 0.95);
        gl_FragColor = vec4(finish(c), a);
      }`,
  });
  const mesh = new Mesh(g, material), way = new Vector3();
  mesh.name = "waterline";
  mesh.frustumCulled = false;
  mesh.renderOrder = 30;
  return {
    mesh,
    update(frame: Frame) {
      const camera = frame.camera as PerspectiveCamera, { x, y, z } = camera.position, skin = waveAt(x, sea.travel.value - z, sea.time.value);
      camera.getWorldDirection(way);
      const pitch = Math.asin(way.y), angle = Math.atan((skin - y) / LENS);
      line.value = Math.tan(Math.max(-1.4, Math.min(1.4, angle - pitch))) / Math.tan((camera.fov * Math.PI) / 360);
      wide.value = camera.aspect;
      mesh.visible = frame.show === null && Math.abs(line.value) < 1.15 && !(frame.swim.phase === "arrival" && y > skin + 0.12);
    },
    dispose() { g.dispose(); material.dispose(); },
  };
}
