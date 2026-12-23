/**
 * Movement inside the vertex shader. `swimming` is for everything that comes in numbers: a wave through the body,
 * jaw, fins, eyes and lids, all from three small packs of numbers per instance. `boned` is for the swimmer
 * and the bosses, which need a real skeleton.
 */
import {
  DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, Vector2, Vector3, Vector4,
  type BufferGeometry, type IUniform, type Material, type Matrix4, type ShaderMaterial,
} from "three";
import { toy, type ToyOptions } from "../../kit.ts";

/** Where the moving parts of a body sit. All in the model's own metres, head toward +z. */
export type Build = {
  /** z of the nose, body length, number of waves in the body. */
  nose: number; long: number; waves: number;
  /** Whales and dolphins beat up and down. */
  vertical?: boolean;
  /** Share of the movement that the head keeps. */
  stiff?: number;
  /** Fin joint: distance from the middle, and height. */
  fin?: readonly [number, number];
  /** Jaw joint: y and z. */
  jaw?: readonly [number, number];
  eye?: readonly [number, number, number];
  look?: readonly [number, number, number];
  /** y and z of the middle, and radius, of the ball that a puffer becomes. */
  ball?: readonly [number, number, number];
  /** x and y of the middle of a turning part. It turns around z. */
  hub?: readonly [number, number];
  /** Metres that it sinks after the swimmer has passed, so that a wall never stands between the eye and the swimmer. */
  sink?: number;
};

const PARS = /* glsl */ `
attribute vec4 aRig;
attribute vec4 aPose; // phase, wave, jaw, flap
attribute vec4 aFace; // lid down, lid tilt, look ahead, glow
attribute vec3 aMore; // turn, puff, spin
uniform vec4 uBody; // nose, long, waves, vertical
uniform vec4 uJoint; // fin x, fin y, jaw y, jaw z
uniform vec3 uEye;
uniform vec4 uLook; // xyz, stiff
uniform vec3 uBall;
uniform vec2 uHub;
uniform float uSink;
vec3 around(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
`;
const BEND = /* glsl */ `{
  vec3 p = transformed, n = objectNormal;
  float side = p.x < 0.0 ? -1.0 : 1.0;
  bool thorn = aRig.w < 0.0 && aRig.w > -0.002; // its axis is in aRig.xyz
  if (!thorn && aRig.z > 0.5) {
    vec3 at = vec3(uEye.x * side, uEye.yz), look = normalize(vec3(uLook.x * side, uLook.yz)), o = p - at;
    if (aRig.z < 1.5) { float a = -aFace.z * side; o = around(o, vec3(0.0, 1.0, 0.0), a); n = around(n, vec3(0.0, 1.0, 0.0), a); }
    else {
      vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = around(o, across, aFace.x); n = around(n, across, aFace.x);
      o = around(o, look, aFace.y * side); n = around(n, look, aFace.y * side);
    }
    p = at + o;
  }
  if (!thorn && aRig.x > 0.0) {
    vec3 at = vec3(0.0, uJoint.zw); float a = aPose.z * aRig.x;
    p = at + around(p - at, vec3(1.0, 0.0, 0.0), a); n = around(n, vec3(1.0, 0.0, 0.0), a);
  }
  if (!thorn && aRig.y > 0.0) {
    vec3 at = vec3(uJoint.x * side, uJoint.y, 0.0); float a = aPose.w * aRig.y * side;
    p = at + around(p - at, vec3(0.0, 0.0, 1.0), a); n = around(n, vec3(0.0, 0.0, 1.0), a);
  }
  if (aRig.w > 0.0) {
    vec3 at = vec3(uHub, 0.0); float a = aMore.z * aRig.w;
    p = at + around(p - at, vec3(0.0, 0.0, 1.0), a); n = around(n, vec3(0.0, 0.0, 1.0), a);
  }
  if (thorn) p += aRig.xyz * (uBall.z - 0.05) * aMore.y; // thorns wait deep inside
  else if (aMore.y > 0.0) {
    // Fins, eyes and mouth only move outward. The skin itself becomes round.
    vec3 at = vec3(0.0, uBall.xy), o = p - at; vec3 dir = normalize(o + vec3(0.0, 0.0, 1e-4));
    float hold = aRig.x + aRig.y + aRig.z + abs(aRig.w) > 0.0 ? 1.0 : 0.0;
    float far = length(o);
    p = at + mix(o, dir * mix(uBall.z, max(far, uBall.z * 0.94 + far * 0.12), hold), aMore.y);
    n = normalize(mix(n, dir, aMore.y * 0.85 * (1.0 - hold)));
  }
  float s = clamp((uBody.x - p.z) / uBody.y, 0.0, 1.15);
  float env = mix(uLook.w, 1.0, s * s) * aPose.y;
  float w = 6.2831853 * (aPose.x - s * uBody.z) + min(aRig.w, 0.0) * 1.6;
  float off = (sin(w) * env + aMore.x * s * s) * uBody.y;
  float slope = cos(w) * 6.2831853 * uBody.z * env - sin(w) * 2.0 * s * (1.0 - uLook.w) * aPose.y - aMore.x * 2.0 * s;
  if (uBody.w > 0.5) { p.y += off; n.z -= slope * n.y; } else { p.x += off; n.z -= slope * n.x; }
  if (uSink > 0.0) {
    float past = smoothstep(0.7, 4.2, (modelMatrix * instanceMatrix * vec4(p, 1.0)).z);
    p.y -= uSink * past;
  }
  transformed = p; objectNormal = normalize(n);
  vGlowBoost = aFace.w;
}`;

const NONE = [0, 0] as const;
/** The toy material with a living body. All species share one program. */
export function swimming(build: Build, options: ToyOptions = {}): ShaderMaterial {
  const { fin = NONE, jaw = NONE, eye = [0, 0, 0], look = [1, 0, 1], ball = [0, 0, 1], hub = NONE } = build;
  return toy({
    vertexColors: true, glow: 1, ...options,
    vertex: { pars: PARS, bend: BEND },
    uniforms: {
      uBody: { value: new Vector4(build.nose, build.long, build.waves, build.vertical ? 1 : 0) },
      uJoint: { value: new Vector4(fin[0], fin[1], jaw[0], jaw[1]) },
      uEye: { value: new Vector3(...eye) },
      uLook: { value: new Vector4(...look, build.stiff ?? 0.12) },
      uBall: { value: new Vector3(...ball) },
      uHub: { value: new Vector2(...hub) },
      uSink: { value: build.sink ?? 0 },
    },
  });
}

/** Everything one animal shows in one frame. */
export type Pose = {
  phase: number; wave: number; jaw: number; flap: number;
  lid: number; tilt: number; look: number; glow: number;
  turn: number; puff: number; spin: number;
  r: number; g: number; b: number;
};
export const newPose = (): Pose => ({ phase: 0, wave: 0, jaw: 0, flap: 0, lid: 0, tilt: 0, look: 0, glow: 1, turn: 0, puff: 0, spin: 0, r: 1, g: 1, b: 1 });

const perInstance = (room: number, size: number) => {
  const a = new InstancedBufferAttribute(new Float32Array(room * size), size);
  a.setUsage(DynamicDrawUsage);
  return a;
};

/** Many animals of one species in one draw call. */
export class Shoal {
  readonly mesh: InstancedMesh;
  private pose: InstancedBufferAttribute;
  private face: InstancedBufferAttribute;
  private more: InstancedBufferAttribute;
  private color: InstancedBufferAttribute;
  private n = 0;
  private material: Material;
  readonly room: number;

  constructor(geometry: BufferGeometry, material: Material, room: number) {
    this.room = room;
    this.material = material;
    this.pose = perInstance(room, 4);
    this.face = perInstance(room, 4);
    this.more = perInstance(room, 3);
    this.color = perInstance(room, 3);
    geometry.setAttribute("aPose", this.pose);
    geometry.setAttribute("aFace", this.face);
    geometry.setAttribute("aMore", this.more);
    this.mesh = new InstancedMesh(geometry, material, room);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.instanceColor = this.color;
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
  }

  begin(): void { this.n = 0; }

  /** Adds one animal to this frame. */
  put(place: Matrix4, p: Pose): void {
    if (this.n >= this.room) return;
    const i = this.n++;
    place.toArray(this.mesh.instanceMatrix.array, i * 16);
    this.color.setXYZ(i, p.r, p.g, p.b);
    this.pose.setXYZW(i, p.phase, p.wave, p.jaw, p.flap);
    this.face.setXYZW(i, p.lid, p.tilt, p.look, p.glow);
    this.more.setXYZ(i, p.turn, p.puff, p.spin);
  }

  end(): void {
    this.mesh.count = this.n;
    this.mesh.visible = this.n > 0;
    if (!this.n) return;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.color.needsUpdate = this.pose.needsUpdate = this.face.needsUpdate = this.more.needsUpdate = true;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.material.dispose();
    this.mesh.dispose();
  }
}

/** Own vertex code that runs before the bones, for example to swell a body. */
export type Swell = { pars: string; bend: string; uniforms: Record<string, IUniform> };

/** The toy material on a skeleton. */
export function boned(bones: Matrix4[], options: ToyOptions = {}, swell?: Swell): Material {
  return toy({
    vertexColors: true, glow: 1, ...options,
    vertex: {
      pars: `attribute vec4 aBone, aWeight;\nuniform mat4 uBones[${bones.length}];\n${swell?.pars ?? ""}`,
      bend: `${swell?.bend ?? ""}{
        mat4 m = uBones[int(aBone.x)] * aWeight.x + uBones[int(aBone.y)] * aWeight.y + uBones[int(aBone.z)] * aWeight.z + uBones[int(aBone.w)] * aWeight.w;
        transformed = (m * vec4(transformed, 1.0)).xyz;
        objectNormal = normalize(mat3(m) * objectNormal);
      }`,
    },
    uniforms: { uBones: { value: bones }, ...swell?.uniforms },
  });
}
