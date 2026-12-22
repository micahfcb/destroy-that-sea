/** The moving skin of the puffer: swelling, the mouth, thorns, eyes and fins, all in the vertex shader. */
import { Mesh, Vector4, type BufferGeometry, type Color } from "three";
import { toy } from "../../kit.ts";
import { EYE, MOUTH } from "./shape.ts";

const n = (x: number) => x.toFixed(4);

const pars = /* glsl */ `
attribute vec4 aRig; // kind, and the place where the part is fixed
uniform vec4 uSwell; // puff, mouth, thorns, flap
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uCrown; // where the crown flies, and its turn
uniform vec4 uMore; // swing, plasters, light in the mouth, time
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
/** Where a point of the calm body goes. */
vec3 skinAt(vec3 p) {
  vec2 o = p.xy - vec2(0.0, ${n(MOUTH.y)});
  float d = max(length(o), 1e-4), front = smoothstep(0.25, 0.62, p.z);
  // The mouth pushes the face outward in rings.
  float open = mix(${n(MOUTH.shut)}, ${n(MOUTH.open)}, uSwell.y);
  float to = d < ${n(MOUTH.shut)} ? d * open / ${n(MOUTH.shut)} : d < ${n(MOUTH.reach)} ? open + (d - ${n(MOUTH.shut)}) * (${n(MOUTH.reach)} - open) / ${n(MOUTH.reach - MOUTH.shut)} : d;
  to = mix(d, to, front);
  p.xy = vec2(0.0, ${n(MOUTH.y)}) + o / d * to;
  p.z += (sqrt(max(1.0 - to * to, 0.03)) - sqrt(max(1.0 - d * d, 0.03))) * front * 0.7;
  // Air makes it a ball. The way from the middle stays, only the distance changes.
  float far = length(p);
  vec3 dir = p / max(far, 1e-4);
  float inside = front * (1.0 - smoothstep(${n(MOUTH.shut * 0.7)}, ${n(MOUTH.shut * 1.5)}, d));
  return dir * mix(far, mix(1.0, far, 0.12 + 0.88 * inside), uSwell.x * 0.94);
}`;

const bend = /* glsl */ `{
  float kind = aRig.x;
  vec3 p = transformed, at = aRig.yzw, nn = objectNormal;
  float side = at.x < 0.0 ? -1.0 : 1.0;
  if (kind < 0.5) {
    vec3 q = skinAt(p);
    vec2 o = p.xy - vec2(0.0, ${n(MOUTH.y)});
    bool throat = length(o) < ${n(MOUTH.shut * 1.25)} && p.z > 0.4 && aGlow > 0.4;
    nn = normalize(mix(nn, normalize(q), uSwell.x * (throat ? 0.0 : 0.8)));
    if (throat) vGlowBoost = uMore.z;
    p = q;
  } else {
    vec3 to = skinAt(at), o = p - at;
    if (kind < 1.5) {}
    else if (kind < 2.5) { float grow = mix(0.2, 1.0, uSwell.z); o *= vec3(grow); vGlowBoost = 0.2 + 2.2 * uSwell.z; }
    else if (kind < 3.5) {
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (kind < 4.5) {
      vec3 look = normalize(vec3(${n(EYE.look[0])} * side, ${n(EYE.look[1])}, ${n(EYE.look[2])})), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.5 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.5 * side);
    } else if (kind < 5.5) {
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.85 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.85 * side);
      o.y += 0.1 * max(-uFace.x, 0.0) - 0.07 * max(uFace.y, 0.0); o.z += 0.03;
    } else if (kind < 6.5) { o = aroundIt(o, vec3(0.0, 0.0, 1.0), uSwell.w * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uSwell.w * side); }
    else if (kind < 7.5) { float a = uMore.x * 1.5; o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a); o.x += 0.06 * sin(uMore.w * 9.0 - o.z * 5.0 + o.y * 3.0) * length(o); }
    else if (kind < 8.5) { o = aroundIt(o, normalize(vec3(0.3, 0.1, 1.0)), uCrown.w) + uCrown.xyz; }
    else { float on = clamp(uMore.y - (kind - 9.0), 0.0, 1.0); o = on > 0.0 ? o * (1.0 + 0.5 * sin(on * 3.14159)) : vec3(0.0); }
    p = to + o;
  }
  // The tail end swings.
  float back = smoothstep(0.1, -1.5, p.z);
  p.x += uMore.x * back * back * 0.75;
  transformed = p; objectNormal = normalize(nn);
}`;

/** Everything the body shows in one frame. `part.ts` moves these numbers. */
export type PufferBody = { mesh: Mesh; swell: Vector4; face: Vector4; crown: Vector4; more: Vector4; color: Color; dispose(): void };

export function createBody(geometry: BufferGeometry): PufferBody {
  const swell = new Vector4(), face = new Vector4(), crown = new Vector4(), more = new Vector4();
  const material = toy({
    vertexColors: true, glow: 1, gloss: 0.85, rim: 0xff9a4a, clear: true, vertex: { pars, bend },
    uniforms: { uSwell: { value: swell }, uFace: { value: face }, uCrown: { value: crown }, uMore: { value: more } },
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  return { mesh, swell, face, crown, more, color: material.uniforms.uColor.value as Color, dispose() { geometry.dispose(); material.dispose(); } };
}
