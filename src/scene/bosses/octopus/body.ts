/** The head of the octopus: breath, eyes, brows, mustache, mouth, and the hat that opens like a lid. All in the vertex shader. */
import { BufferGeometry, Mesh, Vector4, type Color, type ShaderMaterial } from "three";
import type { ToyOptions } from "../../kit.ts";
import { toy } from "../../kit.ts";
import { EYE, HINGE, KIND } from "./shape.ts";

const n = (x: number) => x.toFixed(4);
const vec = (v: readonly number[]) => `vec3(${v.map(n).join(", ")})`;
/** True in the shader for the kinds up to this one. */
const upTo = (kind: number) => `kind < ${n(kind + 0.5)}`;

const pars = /* glsl */ `
attribute vec4 aRig; // kind, and the place where the part is fixed
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uMood; // mouth, mustache up, breath of the mantle, time
uniform vec4 uHat; // open, lift, how far it has flown off, roll
uniform vec4 uShine; // light of the soft place, its size, light in the hat, pieces broken off
const vec3 HINGE = ${vec(HINGE)};
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
/** Turns a direction with the hat. */
vec3 hatTurn(vec3 v) { return aroundIt(aroundIt(v, vec3(0.0, 0.0, 1.0), 0.07 + uHat.w), vec3(1.0, 0.0, 0.0), -uHat.x); }`;

const bend = /* glsl */ `{
  float kind = aRig.x;
  vec3 p = transformed, at = aRig.yzw, nn = objectNormal, o = p - at;
  float side = at.x < 0.0 ? -1.0 : 1.0;
  if (${upTo(KIND.hold)}) {
    // The sack behind the face fills and empties.
    float back = smoothstep(0.25, -1.0, p.z);
    p *= 1.0 + uMood.z * back;
  } else if (${upTo(KIND.eye)}) {
    o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
    nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
    p = at + o;
  } else if (${upTo(KIND.lid)}) {
    vec3 look = normalize(${vec(EYE.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
    o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.45 * side);
    nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.45 * side);
    p = at + o;
  } else if (${upTo(KIND.brow)}) {
    float a = uFace.y * 0.62 * side;
    o = aroundIt(o, vec3(0.0, 0.0, 1.0), a); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), a);
    o.y += 0.09 * max(-uFace.x, 0.0) - 0.05 * max(uFace.y, 0.0); o.z += 0.05;
    p = at + o;
  } else if (${upTo(KIND.mouth)}) {
    p = at + o * vec3(mix(1.05, 0.85, uMood.x), mix(0.2, 1.75, uMood.x), 1.0);
  } else if (${upTo(KIND.curl)}) {
    float far = abs(o.x), a = side * (uMood.y * 0.36 + 0.07 * sin(uMood.w * 2.3 - far * 4.0 + side));
    o = aroundIt(o, vec3(0.0, 0.0, 1.0), a * smoothstep(0.0, 0.5, far)); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), a);
    p = at + o;
  } else if (${upTo(KIND.anchor)} || (kind > ${n(KIND.lining - 0.5)} && ${upTo(KIND.lining)})) {
    if (kind > ${n(KIND.flag - 0.5)} && ${upTo(KIND.flag)}) p.z += 0.16 * o.x * sin(uMood.w * 7.0 - o.x * 9.0);
    // The mast breaks off with the first lost stage, the anchor with the second. They tumble away.
    float gone = kind > ${n(KIND.mast - 0.5)} && ${upTo(KIND.anchor)} ? clamp(uShine.w - (${upTo(KIND.flag)} ? 0.0 : 1.0), 0.0, 1.0) : 0.0;
    if (gone > 0.0) {
      vec3 hub = ${upTo(KIND.flag)} ? vec3(0.36, 1.08, 0.1) : at;
      p = hub + aroundIt(p - hub, normalize(vec3(0.4, 0.2, 1.0)), gone * 7.0) * (1.0 - gone * gone) + vec3(0.8, 1.2 - 2.0 * gone, 0.7) * gone * 1.6;
    }
    // The points of a boat that lies upside down hang low.
    p.y -= 0.07 * p.x * p.x;
    float fly = uHat.z;
    p = HINGE + hatTurn(p - HINGE); nn = hatTurn(nn);
    p.y += uHat.y;
    if (fly > 0.0) { vec3 mid = vec3(0.0, 0.7, 0.1); p = mid + aroundIt(p - mid, normalize(vec3(0.5, 0.1, 1.0)), fly * 3.2) + vec3(fly * 0.6, fly * 2.3 - fly * fly * 0.75, fly * 0.5); }
    if (kind > ${n(KIND.lining - 0.5)}) vGlowBoost = uShine.z;
  } else if (${upTo(KIND.dome)}) {
    p = at + o * uShine.y;
    vGlowBoost = uShine.x;
  } else {
    float a = 0.35 * sin(uMood.w * 2.7);
    p = at + aroundIt(o, vec3(1.0, 0.0, 0.0), a);
  }
  transformed = p; objectNormal = normalize(nn);
}`;

/** Everything the head shows in one frame. `part.ts` moves these numbers. */
export type Head = { mesh: Mesh; material: ShaderMaterial; face: Vector4; mood: Vector4; hat: Vector4; shine: Vector4; color: Color };

export function createHead(maps: Pick<ToyOptions, "map" | "relief">): Head {
  const face = new Vector4(), mood = new Vector4(), hat = new Vector4(), shine = new Vector4(0, 1, 0, 0);
  const material = toy({
    ...maps, glow: 1, gloss: 0.55, rim: 0x3a1224, clear: true, vertex: { pars, bend },
    uniforms: { uFace: { value: face }, uMood: { value: mood }, uHat: { value: hat }, uShine: { value: shine } },
  });
  const mesh = new Mesh(new BufferGeometry(), material);
  mesh.name = "head";
  mesh.frustumCulled = mesh.matrixAutoUpdate = false;
  mesh.visible = false;
  return { mesh, material, face, mood, hat, shine, color: material.uniforms.uColor.value as Color };
}
