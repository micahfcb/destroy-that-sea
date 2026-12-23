/** The heart of the whale: a dark shell of two halves. It swings open in the beat, and the golden core shines out. */
import { BufferGeometry, Mesh, Vector4 } from "three";
import { loadModel, materialMapsReady } from "../../models.ts";
import { gummy, type Gummy } from "./gummy.ts";
import { unpack } from "./whale.ts";

const pars = /* glsl */ `
attribute vec4 aRig; // x: over 0 for the shell
uniform vec4 uBeat; // open, swelling, light of the core, light in the seam
vec3 swing(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s); }`;
const bend = /* glsl */ `{
  float side = position.x < 0.0 ? -1.0 : 1.0;
  if (aRig.x > 0.03) {
    vec3 hinge = vec3(0.0, 0.0, -0.42);
    float a = uBeat.x * 1.32 * side;
    transformed = hinge + swing(position * (1.0 + 0.06 * uBeat.y) - hinge, a) + vec3(side * 0.34, 0.0, -0.10) * uBeat.x - vec3(side * 0.03 * (1.0 - uBeat.x), 0.0, 0.0);
    objectNormal = swing(normal, a);
    // The hollow side is lit by the core. The outside stays dark.
    float inner = smoothstep(0.4, 0.9, -normal.x * side);
    vLit = mix(0.42 + 0.35 * uBeat.y, 0.8 + 2.2 * uBeat.z, inner) + uBeat.w * 1.6 * smoothstep(0.10, 0.0, abs(position.x));
    vBare = max(inner, 0.35);
  } else {
    transformed = position * (0.35 + 0.82 * uBeat.x + 0.05 * uBeat.y);
    vLit = 0.7 + 3.6 * uBeat.z;
    vHot = 0.22 * uBeat.z * smoothstep(0.75, 0.1, length(position.xy));
    vBare = 1.0;
  }
}`;

export type Heart = { mesh: Mesh; look: Gummy; beat: Vector4; flash: { value: number }; load(): Promise<void>; ready(): boolean; dispose(): void };

export function createHeart(): Heart {
  const beat = new Vector4(), flash = { value: 0 };
  const look = gummy({ maps: true, sugar: 0.75, bubbles: 0.7, vertex: { pars, bend }, uniforms: { uBeat: { value: beat }, uFlash: flash } });
  const mesh = new Mesh(new BufferGeometry(), look);
  mesh.frustumCulled = false; mesh.name = "heart";
  let here = false;
  return {
    mesh, look, beat, flash,
    async load() {
      const { near, maps } = (await loadModel("boss-gummywhale-heart")).part("boss-gummywhale-heart");
      unpack(near);
      mesh.geometry = near;
      look.uniforms.uMap.value = maps.map; look.uniforms.uRelief.value = maps.relief;
      here = true;
    },
    ready: () => here && materialMapsReady(look),
    dispose() { look.dispose(); },
  };
}
