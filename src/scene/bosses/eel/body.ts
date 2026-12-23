/** The moving skin of the eel: the face and the bending of the body, all in the vertex shader. */
import { BufferGeometry, Mesh, Vector3, Vector4, type Color } from "three";
import { toy } from "../../kit.ts";
import { loadModel, materialMapsReady, type Model } from "../../models.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";
import { assemble, EYE, HEAD, JAW, KIND, SPINE } from "./shape.ts";
import type { Spine } from "./spine.ts";

const n = (x: number) => x.toFixed(4);
const vec = (v: readonly number[]) => `vec3(${v.map(n).join(", ")})`;
/** True in the shader for the kinds up to this one. */
const upTo = (kind: number) => `kind < ${n(kind + 0.5)}`;

const pars = /* glsl */ `
attribute vec4 aRig; // kind, then the place where the part is fixed. For the body: its place on the spine
uniform vec4 uSpot[${SPINE}], uTurn[${SPINE}];
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uPose; // upper jaw, lower jaw, tongue, gills
uniform vec4 uMore; // light, broken locks, seconds since the haircut left, time
uniform vec4 uGlow3; // light in the mouth, squint, pulse, wave of the haircut
uniform vec3 uSquash;
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
`;

const bend = /* glsl */ `{
  float kind = aRig.x;
  vec3 p = transformed, nn = objectNormal;
  if (kind > ${n(KIND.body - 0.5)}) {
    float s = min(aRig.y, ${n(SPINE - 1.001)});
    int i = int(s);
    float f = s - float(i), g = 1.0 - f;
    vec4 a = uSpot[i], b = uSpot[i + 1], q0 = uTurn[i], q1 = uTurn[i + 1];
    vec4 q = normalize(q0 * g + q1 * (dot(q0, q1) < 0.0 ? -f : f));
    float far = length(b.xyz - a.xyz);
    vec3 out0 = turned(q0, vec3(0.0, 0.0, -far)), out1 = turned(q1, vec3(0.0, 0.0, -far));
    vec3 middle = a.xyz * (1.0 + 2.0 * f) * g * g + out0 * f * g * g + b.xyz * f * f * (3.0 - 2.0 * f) - out1 * f * f * g;
    // The comb on its back runs in waves of its own.
    float comb = smoothstep(1.12, 1.6, p.y);
    p.x += comb * 0.16 * sin(uMore.w * 6.0 - s * 1.7);
    float beat = 0.5 + 0.5 * sin(uMore.w * 5.0 - s * 0.9);
    p = middle + turned(q, vec3(p.xy * mix(a.w, b.w, f) * (1.0 + 0.05 * uGlow3.z * beat), 0.0));
    nn = turned(q, nn);
    vGlowBoost = uMore.x * (0.65 + 0.9 * beat * beat);
  } else {
    vec3 at = aRig.yzw, o = p - at;
    float side = at.x < 0.0 ? -1.0 : 1.0, lower = 0.0;
    vGlowBoost = uMore.x;
    if (${upTo(KIND.skull)}) {}
    else if (${upTo(KIND.jaw)}) lower = 1.0;
    else if (${upTo(KIND.mouth)}) { lower = aRig.y; vGlowBoost = uGlow3.x; }
    else if (${upTo(KIND.eye)}) {
      vGlowBoost = 1.0;
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z - uGlow3.y * side), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z - uGlow3.y * side), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (${upTo(KIND.lid)}) {
      vGlowBoost = 1.0;
      vec3 look = normalize(${vec(EYE.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.45 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.45 * side);
    } else if (${upTo(KIND.brow)}) {
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.55 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.55 * side);
      o.y += 0.16 * max(-uFace.x, 0.0) - 0.06 * max(uFace.y, 0.0);
    } else if (${upTo(KIND.side)}) {
      float a = -uPose.w * side + 0.12 * sin(uMore.w * 7.0 + p.y * 3.0) * side;
      o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a);
    } else if (${upTo(KIND.quiff)}) {
      // Weight and swing: the tip comes later than the root.
      float a = uGlow3.w * (0.5 + 0.5 * length(o));
      o = aroundIt(o, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
      float gone = uMore.z;
      if (gone > 0.0) o = aroundIt(o, normalize(vec3(1.0, 0.3, 0.2)), gone * 5.0) + vec3(0.5, 2.4 - 1.0 * gone, 1.0) * gone;
    } else if (kind < ${n(KIND.tongue - 0.5)}) {
      // One lock breaks off after each lost stage and tumbles away.
      float gone = clamp(uMore.y - (kind - ${n(KIND.lock)}), 0.0, 1.0), a = uGlow3.w * 0.6;
      o = aroundIt(o, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
      if (gone > 0.0) o = aroundIt(o, normalize(vec3(0.4, 0.2, 1.0)), gone * 8.0) * (1.0 - gone * gone) + vec3(side * 1.6, 1.4 - 2.4 * gone, 0.8) * gone;
    } else if (${upTo(KIND.tongue)}) {
      // It hangs out over the lip.
      lower = 1.0;
      float tip = smoothstep(0.3, 1.1, p.z);
      o.z += uPose.z * (0.16 + 0.34 * tip); o.y += uPose.z * (0.10 * tip - 0.62 * tip * tip * tip);
      o.x += 0.05 * tip * uPose.z * sin(uMore.w * 5.0);
    } else { float a = 0.14 * sin(uMore.w * 2.6 + length(o) * 3.0) * length(o); o.y += a; }
    p = at + o;
    // The jaws. The nape stays with the neck.
    float a = mix(-uPose.x, uPose.y, lower) * smoothstep(-0.95, -0.2, p.z), c = cos(a), s = sin(a);
    p = ${vec(JAW)} + aroundIt(p - ${vec(JAW)}, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
    p *= uSquash; nn = normalize(nn / uSquash);
    p = uSpot[0].xyz + turned(uTurn[0], p * ${n(HEAD)}); nn = turned(uTurn[0], nn);
  }
  transformed = p; objectNormal = normalize(nn);
}`;

/** Everything the body shows in one frame. `part.ts` moves these numbers. */
export type EelBody = {
  mesh: Mesh; face: Vector4; pose: Vector4; more: Vector4; glow: Vector4; squash: Vector3; color: Color;
  /** The self light of everything that glows on him. */
  fire: { value: number };
  /** The light along his edge. */
  rim: Color;
  /** Fetches the sculpt. The shader is ready before. Gives back the file, because the stones are in it too. */
  load(): Promise<Model>;
  /** True when the sculpt can be shown. */
  ready(): boolean;
  setLight(light: boolean): void;
  dispose(): void;
};

export function createBody(spine: Spine): EelBody {
  const face = new Vector4(), pose = new Vector4(), more = new Vector4(1, 0, 0, 0), glow = new Vector4(), squash = new Vector3(1, 1, 1);
  const material = toy({
    ...blankMaps(), mask: "glow", glow: 1.15, gloss: 0.7, rim: 0xff7a34, clear: true, vertex: { pars, bend },
    uniforms: { uSpot: { value: spine.spots }, uTurn: { value: spine.turns }, uFace: { value: face }, uPose: { value: pose }, uMore: { value: more }, uGlow3: { value: glow }, uSquash: { value: squash } },
  });
  const mesh = new Mesh(new BufferGeometry(), material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  let model: Model | null = null, light = false;
  function build() {
    if (!model) return;
    mesh.geometry.dispose();
    mesh.geometry = assemble(model, light);
  }
  return {
    mesh, face, pose, more, glow, squash, color: material.uniforms.uColor.value as Color, fire: material.uniforms.uGlow as { value: number }, rim: material.uniforms.uRimColor.value as Color,
    async load() {
      const file = await loadModel("boss-eel"), { maps } = file.part("eel-head");
      model = file;
      build();
      material.uniforms.uMap.value = maps.map;
      material.uniforms.uRelief.value = maps.relief;
      return file;
    },
    ready: () => model !== null && materialMapsReady(material),
    setLight(next) { if (next !== light) { light = next; build(); } },
    dispose() { mesh.geometry.dispose(); material.dispose(); },
  };
}
