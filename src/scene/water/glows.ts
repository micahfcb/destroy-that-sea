/** Hundreds of soft lights in one draw call. Everyone may add to it in `update`; the engine empties it each frame. */
import {
  AdditiveBlending, Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Float32BufferAttribute,
} from "three";
import { hazeGlsl } from "./glsl.ts";
import { seaUniforms } from "./sea.ts";

const MOST = 640;
const place = new InstancedBufferAttribute(new Float32Array(MOST * 4), 4).setUsage(DynamicDrawUsage);
const tint = new InstancedBufferAttribute(new Float32Array(MOST * 4), 4).setUsage(DynamicDrawUsage);

const geometry = new InstancedBufferGeometry();
geometry.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
geometry.setIndex([0, 1, 2, 0, 2, 3]);
geometry.setAttribute("aPlace", place);
geometry.setAttribute("aTint", tint);
geometry.instanceCount = 0;

const material = new ShaderMaterial({
  uniforms: seaUniforms,
  vertexShader: /* glsl */ `${hazeGlsl}
    attribute vec4 aPlace;
    attribute vec4 aTint;
    varying vec2 vAt;
    varying vec3 vTint;
    void main() {
      vAt = position.xy;
      // A negative size marks a light of a city on the horizon: the haze takes it later, as in toy({ far }).
      vec3 seen = aPlace.w < 0.0 ? cameraPosition + (aPlace.xyz - cameraPosition) * vec3(0.2, 1.0, 0.2) : aPlace.xyz;
      vec4 h = seaHaze(seen);
      float size = abs(aPlace.w);
      // Light travels farther than shape: a far glow stays while its body has gone.
      vTint = aTint.rgb * sqrt(h.a);
      vec4 p = viewMatrix * vec4(aPlace.xyz, 1.0);
      // A light that comes very close would cover the screen.
      vTint *= smoothstep(0.6, 3.0, -p.z);
      p.xy += position.xy * vec2(size, aTint.w);
      p.z += min(size * 0.5, 0.6);
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: /* glsl */ `
    varying vec2 vAt;
    varying vec3 vTint;
    void main() {
      float f = max(1.0 - dot(vAt, vAt), 0.0);
      f *= f;
      gl_FragColor = vec4(vTint * (f * f * 0.75 + f * 0.25), 1.0);
    }`,
  blending: AdditiveBlending,
  transparent: true,
  depthWrite: false,
});

const mesh = new Mesh(geometry, material);
mesh.name = "glows";
mesh.frustumCulled = false;
/** Light lies on top of all other see-through things. */
mesh.renderOrder = 20;

let count = 0;
const scratch = new Color();
/** Hex colors repeat every frame, so each is converted once. */
const known = new Map<number, Color>();
export function linear(hex: number) {
  let c = known.get(hex);
  if (!c) known.set(hex, (c = new Color(hex)));
  return c;
}

export const glows = {
  mesh,
  /** World place, radius, color, strength (1 is clear, 0.3 a hint), and optional vertical radius in metres. */
  add(x: number, y: number, z: number, size: number, color: number | Color, strength = 1, height = Math.abs(size)) {
    if (count >= MOST || strength <= 0.004) return;
    const c = scratch.copy(typeof color === "number" ? linear(color) : color);
    place.setXYZW(count, x, y, z, size);
    tint.setXYZW(count, c.r * strength, c.g * strength, c.b * strength, height);
    count++;
  },
  /** The same for the lights of a city on the horizon, which stay visible from much farther away. */
  addFar(x: number, y: number, z: number, size: number, color: number | Color, strength = 1) { glows.add(x, y, z, -size, color, strength); },
  /** Engine only: start of a frame. */
  clear() { count = 0; },
  /** Engine only: after all parts have added their lights. */
  flush() {
    geometry.instanceCount = count;
    mesh.visible = count > 0;
    if (!count) return;
    place.clearUpdateRanges(); place.addUpdateRange(0, count * 4); place.needsUpdate = true;
    tint.clearUpdateRanges(); tint.addUpdateRange(0, count * 4); tint.needsUpdate = true;
  },
};
