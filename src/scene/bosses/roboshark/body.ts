/** The joints of the iron shark: neck, jaw, eyes, shutters, fins, tail rings and the doors of its chest, all in the vertex shader. */
import { BufferGeometry, Mesh, Vector4, type Color } from "three";
import { toy } from "../../kit.ts";
import { loadModel, materialMapsReady } from "../../models.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";
import { EYE, JAW, KIND, NECK, unpack } from "./shape.ts";

const n = (x: number) => x.toFixed(4);
const vec = (v: readonly number[]) => `vec3(${v.map(n).join(", ")})`;
const is = (kind: number) => `abs(kind - ${n(kind)}) < 0.5`;

const pars = /* glsl */ `
attribute vec4 aRig; // kind, and the joint
uniform vec4 uJoint; // jaw, head up and down, head to the side, length of the neck
uniform vec4 uFace; // upper shutter, brow, look x, look y
uniform vec4 uFlow; // swing and beat of the tail, side fins, what is broken 0 to 2
uniform vec4 uHeart; // doors, turn and size of the core, lower shutter
uniform vec4 uShine; // eyes, core, vents, throat
uniform vec4 uPod; // recoil left and right, curl of the tail, flicker of the broken eye
const vec3 X = vec3(1.0, 0.0, 0.0), Y = vec3(0.0, 1.0, 0.0), Z = vec3(0.0, 0.0, 1.0);
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
vec3 headTurn(vec3 v) { return aroundIt(aroundIt(v, X, uJoint.y), Y, uJoint.z); }
vec3 headAt(vec3 p) { return ${vec(NECK)} + headTurn(p - ${vec(NECK)}) + Z * uJoint.w; }
vec3 jawAt(vec3 p) { return ${vec(JAW)} + aroundIt(p - ${vec(JAW)}, X, uJoint.x); }`;

const bend = /* glsl */ `{
  float kind = aRig.x;
  vec3 p = transformed, nn = objectNormal, at = aRig.yzw, o = p - at;
  float side = p.x < 0.0 ? -1.0 : 1.0;
  vGlowBoost = uShine.z;
  if (${is(KIND.jaw)}) { p = headAt(jawAt(p)); nn = headTurn(aroundIt(nn, X, uJoint.x)); }
  else if (${is(KIND.piston)}) { p = mix(headAt(p), headAt(jawAt(p)), at.y); nn = headTurn(nn); }
  else if (${is(KIND.neck)}) { p = mix(p, headAt(p), smoothstep(0.0, 1.0, at.y)); }
  else if (kind < ${n(KIND.brow + 0.5)} && kind > 0.5) {
    vec3 look = normalize(${vec(EYE.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(Y, look));
    if (${is(KIND.eye)}) {
      // One eye may be broken: it hangs and looks where it wants.
      o = aroundIt(aroundIt(o, Y, uFace.z), X, uFace.w); nn = aroundIt(aroundIt(nn, Y, uFace.z), X, uFace.w);
      vGlowBoost = uShine.x * (side < 0.0 ? uPod.w : 1.0);
    } else if (${is(KIND.lid)}) {
      float shut = max(uFace.x, side < 0.0 ? uFlow.w - 1.55 : -1.0);
      o = aroundIt(aroundIt(o, across, shut), look, uFace.y * 0.45 * side); nn = aroundIt(aroundIt(nn, across, shut), look, uFace.y * 0.45 * side);
    } else if (${is(KIND.low)}) { o = aroundIt(o, across, -uHeart.w); nn = aroundIt(nn, across, -uHeart.w); }
    else if (${is(KIND.brow)}) {
      float a = uFace.y * 0.62 * side;
      o = aroundIt(o, Z, a) + vec3(0.0, 0.05 * max(-uFace.x, 0.0) - 0.07 * max(uFace.x, 0.0) - 0.05 * max(uFace.y, 0.0), 0.02); nn = aroundIt(nn, Z, a);
    } else vGlowBoost = p.y < 0.0 ? uShine.w : uShine.z;
    p = headAt(at + o); nn = headTurn(nn);
  }
  else if (${is(KIND.side)}) {
    float a = (uFlow.z + (side < 0.0 ? -1.05 * min(uFlow.w, 1.0) * (1.0 + 0.4 * uFlow.z) : 0.0)) * side;
    p = at + aroundIt(o, Z, a); nn = aroundIt(nn, Z, a);
  } else if (${is(KIND.dorsal)}) { float a = -0.75 * clamp(uFlow.w - 1.0, 0.0, 1.0); p = at + aroundIt(o, Z, a); nn = aroundIt(nn, Z, a); }
  else if (${is(KIND.seg)}) {
    // Stiff rings: each turns on its own joint, and together they beat like the tail of a fish.
    float s = max((-0.95 - at.z) / 1.5, 0.0), w = uFlow.y - s * 2.6;
    float ax = -atan(uFlow.x * (2.0 * s * sin(w) - 2.6 * s * s * cos(w)) / 1.5), ay = atan(uPod.z * 2.0 * s / 1.5);
    o = aroundIt(aroundIt(o, Y, ax), X, ay); nn = aroundIt(aroundIt(nn, Y, ax), X, ay);
    p = at + o + vec3(uFlow.x * s * s * sin(w), uPod.z * s * s, 0.0);
  } else if (${is(KIND.door)}) { float a = side * uHeart.x * 2.25; p = at + aroundIt(o, Z, a); nn = aroundIt(nn, Z, a); }
  else if (${is(KIND.core)}) { p = at + aroundIt(o, Y, uHeart.y) * uHeart.z; nn = aroundIt(nn, Y, uHeart.y); vGlowBoost = uShine.y; }
  else if (${is(KIND.pod)}) { p.z -= side < 0.0 ? uPod.x : uPod.y; }
  transformed = p; objectNormal = normalize(nn);
}`;

/** Everything the body shows in one frame. `part.ts` moves these numbers. */
export type SharkBody = {
  mesh: Mesh; joint: Vector4; face: Vector4; flow: Vector4; heart: Vector4; shine: Vector4; pod: Vector4; color: Color;
  /** Fetches the sculpt. The shader is ready before. */
  load(): Promise<void>;
  /** True when the sculpt can be shown. */
  ready(): boolean;
  dispose(): void;
};

export function createBody(): SharkBody {
  const joint = new Vector4(), face = new Vector4(), flow = new Vector4(), heart = new Vector4(0, 0, 1, 0), shine = new Vector4(), pod = new Vector4(0, 0, 0, 1);
  const material = toy({
    ...blankMaps(), mask: "glow", glow: 1, gloss: 1, rim: 0x2c6c8c, clear: true, vertex: { pars, bend },
    uniforms: { uJoint: { value: joint }, uFace: { value: face }, uFlow: { value: flow }, uHeart: { value: heart }, uShine: { value: shine }, uPod: { value: pod } },
  });
  const mesh = new Mesh(new BufferGeometry(), material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  let here = false;
  return {
    mesh, joint, face, flow, heart, shine, pod, color: material.uniforms.uColor.value as Color,
    async load() {
      const { near, maps } = (await loadModel("boss-roboshark")).part("boss-roboshark");
      unpack(near);
      mesh.geometry = near;
      material.uniforms.uMap.value = maps.map;
      material.uniforms.uRelief.value = maps.relief;
      here = true;
    },
    ready: () => (mesh.visible ||= here && materialMapsReady(material)),
    dispose() { material.dispose(); },
  };
}
