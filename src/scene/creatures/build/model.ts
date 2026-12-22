/** Growing list of vertices for one creature. Every shape of a creature lands in one mesh, so it is one draw call. */
import { BufferAttribute, BufferGeometry, Color } from "three";

export type V3 = readonly [number, number, number];
export type Rgb = readonly [number, number, number];

/** One finished shape. Colors are linear, `glow` is self light from 0 to 1. */
export type Part = {
  pos: number[];
  nor: number[];
  col: number[];
  glow: number[];
  idx: number[];
  /** Four bone numbers and four weights per vertex, only for shapes that follow a skeleton. */
  bone?: number[];
};

/** How a shape moves. x: jaw, y: fin flap, z: 1 eyeball or 2 eyelid, w: spin (above 0) or flutter (below 0). */
export type Rig = readonly [number, number, number, number];
export type RigFn = (x: number, y: number, z: number) => Rig;
export const STILL: Rig = [0, 0, 0, 0];

const scratch = new Color();
const known = new Map<number, Rgb>();
/** A hex color as linear numbers. */
export function rgb(hex: number): Rgb {
  let c = known.get(hex);
  if (!c) {
    scratch.setHex(hex);
    c = [scratch.r, scratch.g, scratch.b];
    known.set(hex, c);
  }
  return c;
}
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
export const clamp = (x: number, lo = 0, hi = 1) => (x < lo ? lo : x > hi ? hi : x);
export const smooth = (lo: number, hi: number, x: number) => {
  const t = clamp((x - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
};
export const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

/** The same shape on the other side. Bones can change their number on the way (left to right). */
export function mirrored(part: Part, otherBone?: (bone: number) => number): Part {
  const pos = part.pos.slice(), nor = part.nor.slice(), idx = part.idx.slice();
  for (let i = 0; i < pos.length; i += 3) { pos[i] = -pos[i]; nor[i] = -nor[i]; }
  for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
  const bone = part.bone?.map((b, i) => (i % 8 < 4 && otherBone ? otherBone(b) : b));
  return { pos, nor, col: part.col, glow: part.glow, idx, bone };
}

export function moved(part: Part, by: V3): Part {
  return { ...part, pos: part.pos.map((p, i) => p + by[i % 3]) };
}

export class Model {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  private glow: number[] = [];
  private rig: number[] = [];
  private bones: number[] = [];
  private weights: number[] = [];
  private idx: number[] = [];

  /** `how` is the movement of the shape, or the number of the bone that carries all of it. */
  add(part: Part, how: Rig | RigFn | number = STILL): this {
    const from = this.pos.length / 3;
    const n = part.pos.length / 3;
    for (let i = 0; i < part.pos.length; i++) { this.pos.push(part.pos[i]); this.nor.push(part.nor[i]); this.col.push(part.col[i]); }
    for (let i = 0; i < n; i++) {
      this.glow.push(part.glow[i]);
      if (typeof how === "number") {
        this.bones.push(how, 0, 0, 0);
        this.weights.push(1, 0, 0, 0);
      } else if (part.bone) {
        for (let j = 0; j < 4; j++) { this.bones.push(part.bone[i * 8 + j]); this.weights.push(part.bone[i * 8 + 4 + j]); }
      } else {
        const r = typeof how === "function" ? how(part.pos[i * 3], part.pos[i * 3 + 1], part.pos[i * 3 + 2]) : how;
        this.rig.push(r[0], r[1], r[2], r[3]);
      }
    }
    for (const i of part.idx) this.idx.push(from + i);
    return this;
  }

  both(part: Part, how: Rig | RigFn = STILL): this {
    return this.add(part, how).add(mirrored(part), how);
  }

  get triangles() { return this.idx.length / 3; }

  geometry(): BufferGeometry {
    const g = new BufferGeometry();
    const n = this.pos.length / 3;
    g.setAttribute("position", new BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute("normal", new BufferAttribute(new Float32Array(this.nor), 3));
    g.setAttribute("color", new BufferAttribute(new Float32Array(this.col), 3));
    g.setAttribute("aGlow", new BufferAttribute(new Float32Array(this.glow), 1));
    if (this.bones.length === n * 4) {
      g.setAttribute("aBone", new BufferAttribute(new Uint8Array(this.bones), 4));
      g.setAttribute("aWeight", new BufferAttribute(new Float32Array(this.weights), 4));
    } else if (this.rig.length === n * 4) {
      g.setAttribute("aRig", new BufferAttribute(new Float32Array(this.rig), 4));
    } else throw new Error("a model mixes bones and simple movement");
    g.setIndex(new BufferAttribute(n > 65535 ? new Uint32Array(this.idx) : new Uint16Array(this.idx), 1));
    g.computeBoundingSphere();
    return g;
  }
}
