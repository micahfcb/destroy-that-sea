/**
 * All small effect pictures in one draw call. Whoever draws sets the free fields of `brush` and calls `put`.
 * Colors are linear light. `light` 0 covers what is behind, 1 only adds light.
 */
import {
  CustomBlending, DynamicDrawUsage, Float32BufferAttribute, InstancedBufferGeometry, InstancedInterleavedBuffer,
  InterleavedBufferAttribute, Mesh, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial,
} from "three";
import { hazeGlsl, seaUniforms } from "../../kit.ts";
import { shapesGlsl, type Shape } from "./shapes.glsl.ts";

const FIELDS = 20;

const vertexShader = /* glsl */ `${hazeGlsl}
attribute vec4 aAt, aSize, aTint, aWay, aMore;
varying vec2 vP;
varying vec4 vTint, vHaze;
varying vec3 vMore;
flat varying int vShape;
void main() {
  vP = position.xy;
  vTint = aTint;
  vMore = aMore.xyz;
  vShape = int(aAt.w + 0.5);
  vec2 at = position.xy * aSize.xy;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  if (aWay.w > 0.5) { right = vec3(1.0, 0.0, 0.0); up = vec3(0.0, 0.0, -1.0); } // lies on the water
  float c = cos(aSize.z), s = sin(aSize.z);
  vec3 off = right * (at.x * c - at.y * s) + up * (at.x * s + at.y * c);
  if (dot(aWay.xyz, aWay.xyz) > 1e-6) off = aWay.xyz * position.y + normalize(cross(aWay.xyz, cameraPosition - aAt.xyz) + 1e-5) * at.x;
  vec3 wp = aAt.xyz + off;
  vHaze = seaHaze(aAt.xyz);
  vHaze.a = sqrt(vHaze.a);
  vec4 p = viewMatrix * vec4(wp, 1.0);
  // What comes very close to the eye goes away instead of filling the picture.
  vTint.a *= smoothstep(0.7, 2.2, -p.z);
  gl_Position = projectionMatrix * p;
  // Only its depth moves toward the eye, so that a sprite around a body is not cut by it.
  vec4 near = projectionMatrix * (p + vec4(0.0, 0.0, aSize.w, 0.0));
  gl_Position.z = near.z / near.w * gl_Position.w;
}`;
const fragmentShader = /* glsl */ `${hazeGlsl}${shapesGlsl}
varying vec2 vP;
varying vec4 vTint, vHaze;
varying vec3 vMore;
flat varying int vShape;
void main() {
  vec4 k = paint(vShape, vP, vTint.rgb, vMore.x, vMore.y);
  float a = clamp(k.a, 0.0, 1.0) * vTint.a, light = vMore.z;
  if (a < 0.004) discard;
  vec3 solid = finish(mix(vHaze.rgb, k.rgb, vHaze.a));
  vec3 shine = pow(max(k.rgb, 0.0), vec3(0.4545)) * vHaze.a;
  gl_FragColor = vec4(mix(solid, shine, light) * a, a * (1.0 - light));
}`;

export const effectMaterial = () => new ShaderMaterial({
  uniforms: seaUniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false,
  blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
});

/** What the next picture looks like. `start()` sets everything back to plain values. */
export type Brush = {
  shape: Shape;
  x: number; y: number; z: number;
  w: number; h: number; turn: number;
  /** Metres that its depth is moved toward the eye. */
  near: number;
  r: number; g: number; b: number; a: number;
  /** Half of its length as a direction in the world, for streaks and links. Zero for a picture that faces the eye. */
  wayX: number; wayY: number; wayZ: number;
  /** 1 lies flat on the water. */
  flat: number;
  t: number; seed: number; light: number;
};

export class Sprites {
  readonly mesh: Mesh;
  readonly brush: Brush = { shape: 0, x: 0, y: 0, z: 0, w: 1, h: 1, turn: 0, near: 0, r: 1, g: 1, b: 1, a: 1, wayX: 0, wayY: 0, wayZ: 0, flat: 0, t: 0, seed: 0, light: 0 };
  private data: Float32Array;
  private buffer: InstancedInterleavedBuffer;
  private geometry = new InstancedBufferGeometry();
  private n = 0;
  readonly room: number;

  constructor(material: ShaderMaterial, room: number, order: number) {
    this.room = room;
    this.data = new Float32Array(room * FIELDS);
    this.buffer = new InstancedInterleavedBuffer(this.data, FIELDS).setUsage(DynamicDrawUsage) as InstancedInterleavedBuffer;
    const { geometry: g } = this;
    g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    ["aAt", "aSize", "aTint", "aWay", "aMore"].forEach((name, i) => g.setAttribute(name, new InterleavedBufferAttribute(this.buffer, 4, i * 4)));
    g.instanceCount = 0;
    this.mesh = new Mesh(g, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
  }

  begin(): void { this.n = 0; }

  start(shape: Shape, x: number, y: number, z: number, size: number): Brush {
    const b = this.brush;
    b.shape = shape; b.x = x; b.y = y; b.z = z; b.w = b.h = size;
    b.turn = b.near = b.wayX = b.wayY = b.wayZ = b.flat = b.t = b.seed = b.light = 0;
    b.r = b.g = b.b = b.a = 1;
    return b;
  }
  put(): void {
    if (this.n >= this.room) return;
    const { data: d, brush: b } = this;
    let i = this.n++ * FIELDS;
    d[i++] = b.x; d[i++] = b.y; d[i++] = b.z; d[i++] = b.shape;
    d[i++] = b.w; d[i++] = b.h; d[i++] = b.turn; d[i++] = b.near;
    d[i++] = b.r; d[i++] = b.g; d[i++] = b.b; d[i++] = b.a;
    d[i++] = b.wayX; d[i++] = b.wayY; d[i++] = b.wayZ; d[i++] = b.flat;
    d[i++] = b.t; d[i++] = b.seed; d[i] = b.light;
  }

  end(): void {
    this.geometry.instanceCount = this.n;
    this.mesh.visible = this.n > 0;
    if (!this.n) return;
    this.buffer.clearUpdateRanges();
    this.buffer.addUpdateRange(0, this.n * FIELDS);
    this.buffer.needsUpdate = true;
  }

  dispose(): void { this.geometry.dispose(); }
}
