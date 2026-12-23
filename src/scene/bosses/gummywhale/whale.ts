/** The moving body of the gummy whale: mouth, cheeks, lids, fins and tail, all in the vertex shader. Sculpt: art/cast/gummywhale.py. */
import { BufferAttribute, BufferGeometry, Mesh, Vector4 } from "three";
import { loadModel, materialMapsReady } from "../../models.ts";
import { gummy, type Gummy } from "./gummy.ts";

/** Kinds of parts and the scale of packed places, as in the sculpt. */
const KIND = { hold: 1, eye: 2, lid: 3, fin: 4 } as const, SIDE = 4;
/** The middle of the mouth, in the model. */
export const MOUTH = { y: -0.2, z: 0.95 } as const;

const pars = /* glsl */ `
attribute vec4 aRig; // kind, and the place where the part is fixed. The skin: above or below the mouth, how deep in it
uniform vec4 uMouth; // open, pointed, cheeks, blown up
uniform vec4 uSwim; // beat, size of the beat, curl to the side, fins
uniform vec4 uFace; // lid, tilt, look x, look y
uniform float uWobble;
const vec3 LOOK = vec3(0.5028, 0.0201, 0.8648);
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
float smileAt(float x) { return -0.23 + 0.3 * pow(abs(x) / 0.8, 2.2); }
/** Where a point of the calm body goes. side: 1 above the mouth, -1 below it, 0 not of the head. deep: 0 at the lips to 1 at the end of the throat. */
vec3 skinAt(vec3 p, float side, float deep) {
  vec3 q = p;
  float dy = p.y - smileAt(p.x), ex = sqrt(max(1.0 - p.x * p.x / 0.74, 0.0)), front = smoothstep(-0.55, 0.5, p.z);
  if (side != 0.0) {
    // Open, the smile becomes a round hole: its corners sink and come together.
    q.y -= uMouth.x * 0.26 * pow(min(abs(p.x) / 0.8, 1.1), 2.2) * front * exp(-dy * dy * 5.0);
    float near = side > 0.0 ? exp(-dy * dy * 4.5) : exp(-dy * dy * 1.1);
    q.y += uMouth.x * near * ex * front * (side > 0.0 ? 0.46 : -0.62) * (1.0 - 0.85 * deep);
    q.z += uMouth.x * near * ex * front * (side > 0.0 ? 0.05 : -0.10);
    q.x *= 1.0 - 0.14 * uMouth.x * exp(-dy * dy * 5.0) * front;
    // For spitting, the lips come together to a tube.
    float lips = exp(-dy * dy * 14.0) * front * uMouth.y;
    q.x *= 1.0 - 0.76 * lips;
    q.y = mix(q.y, -0.2 + dy + side * 0.10 * ex, lips * 0.85);
    q.z += lips * 0.20 + uMouth.y * exp(-dy * dy * 60.0) * front * 0.75 * p.x * p.x; // the corners come forward too, but not the eyes above them
    vec3 cheek = vec3(abs(p.x), p.yz) - vec3(0.74, -0.16, 0.42);
    q += normalize(p + vec3(0.0, 0.05, 0.25)) * 0.36 * uMouth.z * exp(-dot(cheek, cheek) * 4.5);
  }
  vec3 mid = vec3(0.0, -0.05, -0.35), out_ = q - mid;
  float far = length(out_);
  q = mix(q, mid + out_ / max(far, 0.01) * 1.32, uMouth.w * 0.62 * smoothstep(-2.6, -1.0, p.z));
  q += normalize(p + 1e-3) * uWobble * 0.07 * sin(p.z * 7.0 + p.y * 6.0 - uSwim.x * 9.0) * smoothstep(-2.4, -0.4, p.z);
  // The beat runs back through the body and grows toward the flukes.
  float b = max(-0.35 - p.z, 0.0);
  q.y += uSwim.y * b * b * 0.10 * sin(uSwim.x - b * 1.05) + 0.02 * b * b;
  q.x += uSwim.z * b * b * 0.125;
  q.z += abs(uSwim.z) * b * b * 0.03;
  return q;
}`;

const bend = /* glsl */ `{
  float kind = floor(aRig.x * 16.0 + 0.5);
  vec3 p = position, n = objectNormal;
  if (kind < 0.5) {
    float side = p.z > -0.55 ? sign(aRig.y) : 0.0;
    float deep = clamp(aRig.z * 1.3, 0.0, 1.0);
    vec3 a = normalize(cross(n, abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), c = cross(n, a);
    vec3 at = skinAt(p, side, deep), one = skinAt(p + a * 0.02, side, deep) - at, two = skinAt(p + c * 0.02, side, deep) - at;
    transformed = at;
    vec3 now = cross(one, two);
    if (dot(now, now) > 1e-12) objectNormal = normalize(now);
    // Down in the mouth it glows: this is where the way leads.
    float within = smoothstep(0.0, 0.12, aRig.z);
    vec3 cheek = vec3(abs(p.x), p.yz) - vec3(0.74, -0.16, 0.42);
    // Before it spits, the juice shines in its cheeks and behind its lips.
    vLit = mix(1.0 + 0.9 * uMouth.z * exp(-dot(cheek, cheek) * 5.0), 0.12 + (1.6 * uMouth.x + 1.4 * uMouth.y * uMouth.z) * deep * deep, within);
    vBare = max(within, smoothstep(0.35, 0.0, abs(p.y - smileAt(p.x))) * smoothstep(0.3, 0.7, p.z));
  } else {
    vec3 at = aRig.yzw * ${SIDE}.0, o = p - at;
    float side = p.x < 0.0 ? -1.0 : 1.0;
    // The file mirrors the corners but not the place.
    at.x = abs(at.x) * side; o = p - at;
    if (kind > ${KIND.fin}.0 - 0.5) {
      float a = uSwim.w * (0.65 + 0.35 * dot(o, o)) * side, sweep = 0.16 * sin(uSwim.x * 0.5 + 1.0) * side;
      o = aroundIt(aroundIt(o, vec3(0.0, 0.0, 1.0), a), vec3(0.0, 1.0, 0.0), sweep); n = aroundIt(aroundIt(n, vec3(0.0, 0.0, 1.0), a), vec3(0.0, 1.0, 0.0), sweep);
    } else {
      vBare = 1.0;
      vec3 look = LOOK * vec3(side, 1.0, 1.0);
      if (kind > ${KIND.lid}.0 - 0.5) {
        vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
        o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * side); n = aroundIt(aroundIt(n, across, uFace.x), look, uFace.y * side);
      } else if (kind > ${KIND.eye}.0 - 0.5) {
        vSolid = 1.0;
        o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w); n = aroundIt(aroundIt(n, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      }
    }
    transformed = skinAt(at, 1.0, 0.0) + o;
    objectNormal = n;
  }
}`;

export type WhaleBody = {
  mesh: Mesh; look: Gummy;
  mouth: Vector4; swim: Vector4; face: Vector4; wobble: { value: number }; flash: { value: number };
  load(): Promise<void>;
  /** True when the sculpt is here and on the graphics chip. */
  ready(): boolean;
  dispose(): void;
};

/** Turns the packed numbers of a file into `aRig`. */
export function unpack(g: BufferGeometry): void {
  const packed = g.attributes.color;
  if (!packed) return;
  g.deleteAttribute("color");
  g.setAttribute("aRig", new BufferAttribute(Float32Array.from({ length: packed.count * 4 }, (_, i) => packed.getComponent(i >> 2, i & 3)), 4));
}

export function createWhale(): WhaleBody {
  const mouth = new Vector4(), swim = new Vector4(), face = new Vector4(), wobble = { value: 0 }, flash = { value: 0 };
  const look = gummy({
    maps: true, sugar: 0.9, bubbles: 0.55, vertex: { pars, bend },
    uniforms: { uMouth: { value: mouth }, uSwim: { value: swim }, uFace: { value: face }, uWobble: wobble, uFlash: flash },
  });
  const mesh = new Mesh(new BufferGeometry(), look);
  mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.name = "whale";
  let here = false;
  return {
    mesh, look, mouth, swim, face, wobble, flash,
    async load() {
      const { near, maps } = (await loadModel("boss-gummywhale")).part("boss-gummywhale");
      unpack(near);
      mesh.geometry = near;
      look.uniforms.uMap.value = maps.map; look.uniforms.uRelief.value = maps.relief;
      here = true;
    },
    ready: () => here && materialMapsReady(look),
    dispose() { look.dispose(); },
  };
}
