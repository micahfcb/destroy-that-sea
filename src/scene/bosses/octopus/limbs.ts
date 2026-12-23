/**
 * Six arms in one draw call. One straight arm is bent in the vertex shader along a line of nodes, and each arm of the six
 * has its own line in a small picture of numbers. `arms.ts` moves the nodes.
 */
import { BufferGeometry, DataTexture, FloatType, InstancedMesh, Matrix4, NearestFilter, RGBAFormat, type ShaderMaterial } from "three";
import type { ToyOptions } from "../../kit.ts";
import { toy } from "../../kit.ts";
import { REACH } from "./shape.ts";

export const ARMS = 6;
/** Nodes of one arm. The last ones belong to the tip that curls. */
export const NODES = 20;

const pars = /* glsl */ `
attribute vec4 aRig; // above 0: a gold ring
uniform highp sampler2D uNodes; // for each arm one row: place and thickness, and one row: way of the suckers and light
vec4 nodeAt(int i, int row) { return texelFetch(uNodes, ivec2(clamp(i, 0, ${NODES - 1}), row), 0); }`;

const bend = /* glsl */ `{
  int row = gl_InstanceID * 2;
  float along = transformed.z / ${REACH.toFixed(1)}, u = clamp(along, 0.0, 1.0) * ${(NODES - 1).toFixed(1)};
  int i = min(int(u), ${NODES - 2});
  float f = u - float(i), g = 1.0 - f;
  vec4 a = nodeAt(i - 1, row), b = nodeAt(i, row), c = nodeAt(i + 1, row), d = nodeAt(i + 2, row);
  vec4 mid = (a * g * g * g + b * (3.0 * f * f * f - 6.0 * f * f + 4.0) + c * (3.0 * g * g * g - 6.0 * g * g + 4.0) + d * f * f * f) / 6.0;
  vec3 way = normalize((c.xyz - a.xyz) * g + (d.xyz - b.xyz) * f + vec3(0.0, 0.0, 1e-5));
  vec4 under = mix(nodeAt(i, row + 1), nodeAt(i + 1, row + 1), f);
  vec3 up = normalize(under.xyz - way * dot(under.xyz, way)), across = cross(up, way);
  // Not every arm has all its rings any more.
  float size = mid.w * (aRig.x > 1.5 && (gl_InstanceID == 1 || gl_InstanceID == 3 || gl_InstanceID == 4) ? 0.2 : 1.0);
  transformed = mid.xyz + (across * transformed.x + up * transformed.y + way * max(along - 1.0, 0.0) * ${REACH.toFixed(1)}) * size;
  objectNormal = normalize(across * objectNormal.x + up * objectNormal.y + way * objectNormal.z);
  vGlowBoost = aRig.x > 0.5 ? 0.2 : 0.05 + under.w;
}`;

export type Limbs = { mesh: InstancedMesh; material: ShaderMaterial; data: Float32Array; send(place: Matrix4): void; dispose(): void };

export function createLimbs(maps: Pick<ToyOptions, "map" | "relief">): Limbs {
  const data = new Float32Array(NODES * ARMS * 2 * 4), nodes = new DataTexture(data, NODES, ARMS * 2, RGBAFormat, FloatType);
  nodes.minFilter = nodes.magFilter = NearestFilter;
  const material = toy({ ...maps, glow: 1, gloss: 0.55, rim: 0x3a1224, clear: true, vertex: { pars, bend }, uniforms: { uNodes: { value: nodes } } });
  const mesh = new InstancedMesh(new BufferGeometry(), material, ARMS);
  mesh.name = "arms";
  mesh.frustumCulled = mesh.visible = false;
  return {
    mesh, material, data,
    send(place) {
      for (let i = 0; i < ARMS; i++) mesh.setMatrixAt(i, place);
      mesh.instanceMatrix.needsUpdate = nodes.needsUpdate = true;
    },
    dispose() { nodes.dispose(); material.dispose(); mesh.dispose(); },
  };
}
