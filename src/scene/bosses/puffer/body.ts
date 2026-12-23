/** The moving skin of the puffer: swelling, the mouth, thorns, eyes and fins, all in the vertex shader. */
import { BufferGeometry, Mesh, Vector4, type Color } from "three";
import { toy } from "../../kit.ts";
import { loadModel, materialMapsReady } from "../../models.ts";
import { blankMaps } from "../../creatures/build/sculpted.ts";
import { EYE, KIND, MOUTH, unpack } from "./shape.ts";

const n = (x: number) => x.toFixed(4);
const vec = (v: readonly number[]) => `vec3(${v.map(n).join(", ")})`;
/** True in the shader for the kinds up to this one. */
const upTo = (kind: number) => `kind < ${n(kind + 0.5)}`;

const pars = /* glsl */ `
attribute vec4 aRig; // kind, and the place where the part is fixed
uniform vec4 uSwell; // puff, mouth, thorns, flap
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uCrown; // where the crown flies, and its turn
uniform vec4 uMore; // swing, broken horns, light in the mouth, time
uniform float uWobble;
const vec3 MOUTH = ${vec(MOUTH.way)};
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
/** How the last point of skinAt turned. */
vec3 turnAxis; float turnBy;
/** Where a point of the calm body goes. The mouth opens as a cone: lips keep their form, the face behind them makes room. */
vec3 skinAt(vec3 p, float soft) {
  float far = max(length(p), 1e-4), angle = acos(clamp(dot(p / far, MOUTH), -1.0, 1.0)), open = mix(${n(MOUTH.shut)}, ${n(MOUTH.open)}, uSwell.y), rim = open + ${n(MOUTH.lip - MOUTH.shut)};
  float to = angle < ${n(MOUTH.shut)} ? angle * open / ${n(MOUTH.shut)} : angle < ${n(MOUTH.lip)} ? open + angle - ${n(MOUTH.shut)}
    : angle < ${n(MOUTH.reach)} ? rim + (angle - ${n(MOUTH.lip)}) * (${n(MOUTH.reach)} - rim) / ${n(MOUTH.reach - MOUTH.lip)} : angle;
  turnAxis = cross(MOUTH, p); float size = length(turnAxis);
  turnAxis = size > 1e-4 ? turnAxis / size : vec3(1.0, 0.0, 0.0);
  turnBy = to - angle;
  p = aroundIt(p, turnAxis, turnBy);
  // Air makes it a ball. The way from the middle stays, only the distance changes. Lips stay thick.
  float skin = soft * smoothstep(${n(MOUTH.lip * 0.9)}, ${n(MOUTH.lip * 1.7)}, angle);
  p *= mix(1.0, (1.0 + (far - 1.0) * 0.15) / far, uSwell.x * 0.94 * skin);
  // A bubble on the shut body: rings run over it as over a pudding.
  return p * (1.0 + soft * uWobble * 0.075 * sin(to * 9.0 - uMore.w * 30.0));
}`;

const bend = /* glsl */ `{
  float kind = aRig.x;
  vec3 p = transformed, at = aRig.yzw, nn = objectNormal;
  float side = at.x < 0.0 ? -1.0 : 1.0;
  if (${upTo(KIND.skin)} || kind > ${n(KIND.throat - 0.5)}) {
    float soft = ${upTo(KIND.skin)} ? 1.0 : 0.0, angle = acos(clamp(dot(normalize(p), MOUTH), -1.0, 1.0));
    p = skinAt(p, soft);
    nn = aroundIt(nn, turnAxis, turnBy);
    nn = normalize(mix(nn, normalize(p), uSwell.x * 0.75 * soft * smoothstep(${n(MOUTH.lip)}, ${n(MOUTH.lip * 2)}, angle)));
    nn -= cross(turnAxis, normalize(p)) * (soft * uWobble * 0.6 * cos((angle + turnBy) * 9.0 - uMore.w * 30.0));
    // The edge of the throat ends inside the lips, so that no water shows between them.
    if (soft < 0.5) { vGlowBoost = uMore.z; p = aroundIt(p, turnAxis, 0.07 * smoothstep(0.7, 0.95, length(p))); }
  } else {
    vec3 to = skinAt(at, 1.0), o = p - at;
    float tilt = turnBy;
    if (${upTo(KIND.hold)}) {}
    else if (${upTo(KIND.thorn)}) { o *= mix(0.22, 1.0, uSwell.z); vGlowBoost = 0.3 + 2.4 * uSwell.z; }
    else if (${upTo(KIND.eye)}) {
      tilt *= 0.3;
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (${upTo(KIND.lid)}) {
      tilt *= 0.3;
      vec3 look = normalize(${vec(EYE.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.5 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.5 * side);
    } else if (${upTo(KIND.brow)}) {
      tilt *= 0.4;
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.7 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.7 * side);
      o.y += 0.1 * max(-uFace.x, 0.0) - 0.05 * max(uFace.y, 0.0); o.z += 0.05;
    } else if (${upTo(KIND.side)}) { o = aroundIt(o, vec3(0.0, 0.0, 1.0), uSwell.w * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uSwell.w * side); }
    else if (${upTo(KIND.tail)}) { float a = uMore.x * 1.5; o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a); o.x += 0.06 * sin(uMore.w * 9.0 - o.z * 5.0 + o.y * 3.0) * length(o); }
    else if (kind < ${n(KIND.tooth - 0.5)}) {
      // One horn of the crown breaks off after each lost stage and tumbles away.
      float gone = kind > ${n(KIND.crown + 0.5)} ? clamp(uMore.y - (kind - ${n(KIND.prong)}), 0.0, 1.0) : 0.0;
      if (gone > 0.0) { vec3 off = vec3(sign(kind - ${n(KIND.prong + 0.5)}), 0.8 - 1.6 * gone, 0.6); o = aroundIt(o, normalize(vec3(0.4, 0.2, 1.0)), gone * 7.0) * (1.0 - gone * gone) + off * gone * 1.6; }
      tilt *= 0.6;
      // It is hard, so it keeps its size while the skin below it swells.
      o *= mix(1.0, 0.6, uSwell.x);
      o = aroundIt(o, normalize(vec3(0.3, 0.1, 1.0)), uCrown.w) + uCrown.xyz;
      nn = aroundIt(nn, normalize(vec3(0.3, 0.1, 1.0)), uCrown.w);
    } else o *= 1.0 + 1.1 * uSwell.y;
    p = to + aroundIt(o, turnAxis, tilt); nn = aroundIt(nn, turnAxis, tilt);
  }
  // The tail end swings.
  float back = smoothstep(0.1, -1.5, p.z);
  p.x += uMore.x * back * back * 0.75;
  transformed = p; objectNormal = normalize(nn);
}`;

/** Everything the body shows in one frame. `part.ts` moves these numbers. */
export type PufferBody = {
  mesh: Mesh; swell: Vector4; face: Vector4; crown: Vector4; more: Vector4; wobble: { value: number }; color: Color;
  /** Fetches the sculpt. The shader is ready before. */
  load(): Promise<void>;
  /** True when the sculpt can be shown. */
  ready(): boolean;
  dispose(): void;
};

export function createBody(): PufferBody {
  const swell = new Vector4(), face = new Vector4(), crown = new Vector4(), more = new Vector4(), wobble = { value: 0 };
  const material = toy({
    ...blankMaps(), glow: 1, gloss: 0.9, rim: 0x8a4a2a, clear: true, vertex: { pars, bend },
    uniforms: { uSwell: { value: swell }, uFace: { value: face }, uCrown: { value: crown }, uMore: { value: more }, uWobble: wobble },
  });
  const mesh = new Mesh(new BufferGeometry(), material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  let here = false;
  return {
    mesh, swell, face, crown, more, wobble, color: material.uniforms.uColor.value as Color,
    async load() {
      const { near, maps } = (await loadModel("boss-puffer")).part("boss-puffer");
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
