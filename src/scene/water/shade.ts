/**
 * Soft shadows on the sea floor: one draw call for all scenery and the swimmer. Each is a small sheet that lies on the
 * shape of the ground and reaches away from the sun. Real shadow maps would cost a second drawing of the whole sea.
 */
import { DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial } from "three";
import type { Frame } from "../parts.ts";
import { hazeGlsl } from "./glsl.ts";
import { land, landGlsl } from "./land.ts";
import { seaUniforms } from "./sea.ts";

const ROOM = 170;

export function createShade() {
  const plane = new PlaneGeometry(2, 2, 4, 4), g = new InstancedBufferGeometry();
  g.index = plane.index;
  g.setAttribute("position", plane.attributes.position);
  /** x, distance from the beach, radius, height of the thing. */
  const at = new InstancedBufferAttribute(new Float32Array(ROOM * 4), 4).setUsage(DynamicDrawUsage), power = new InstancedBufferAttribute(new Float32Array(ROOM), 1).setUsage(DynamicDrawUsage);
  g.setAttribute("aAt", at);
  g.setAttribute("aPower", power);
  g.instanceCount = 1;
  const material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uLand: land.shape },
    transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `${hazeGlsl}${landGlsl}
      attribute vec4 aAt;
      attribute float aPower;
      varying vec2 vOn;
      varying float vPower;
      void main() {
        vOn = position.xy;
        // Under the thing on one side, and as long as the sun is low on the other.
        vec2 away = -uKeyDir.xz / uKeyDir.y * aAt.w * 0.45, way = normalize(away + 0.0001), side = vec2(-way.y, way.x);
        vec2 p = vec2(aAt.x, uLand.w - aAt.y) + away * 0.5 + way * position.x * (aAt.z + length(away) * 0.5) + side * position.y * aAt.z;
        vec3 w = vec3(p.x, floorAt(vec2(p.x, uLand.w - p.y)), p.y);
        // Over the edge of a cliff this coarse sheet would hang in the water, so there it fades.
        float ledge = smoothstep(2.2, 0.8, abs(w.y - floorAt(aAt.xy)));
        vPower = ledge * aPower * seaHaze(w).a * (1.0 - 0.45 * uGloom) * (1.0 - smoothstep(-1.5, -0.4, w.y));
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        // The ground is a coarser sheet than this one, so this one steps a little toward the eye.
        gl_Position.z -= 0.0035 * gl_Position.w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vOn;
      varying float vPower;
      void main() {
        float d = 1.0 - dot(vOn, vOn);
        if (d <= 0.0) discard;
        gl_FragColor = vec4(0.012, 0.03, 0.09, d * d * (3.0 - 2.0 * d) * vPower);
      }`,
  });
  const mesh = new Mesh(g, material);
  mesh.name = "shade";
  mesh.frustumCulled = false;
  // After the ground and before everything see-through.
  mesh.renderOrder = 2;
  let count = 1;
  const set = (i: number, x: number, z: number, radius: number, height: number, strength: number) => { at.setXYZW(i, x, z, radius, height); power.setX(i, strength); };
  return {
    mesh,
    /** The first place belongs to the swimmer. */
    begin() { count = 1; },
    add(x: number, z: number, radius: number, height: number) { if (count < ROOM) set(count++, x, z, radius, height, 0.62); },
    flush() { g.instanceCount = count; at.needsUpdate = power.needsUpdate = true; },
    update(frame: Frame) {
      // High above the ground the shadow is wide and faint. It tells the player how deep they are.
      const up = Math.max(0, frame.y + 11.3);
      set(0, frame.x + up * 0.5, frame.z, 0.7 + up * 0.09, 0.1, frame.show ? 0 : 0.62 / (1 + up * 0.13));
      for (const [a, n] of [[at, 4], [power, 1]] as const) { a.clearUpdateRanges(); a.addUpdateRange(0, count * n); a.needsUpdate = true; }
    },
    dispose() { g.dispose(); plane.dispose(); material.dispose(); },
  };
}
