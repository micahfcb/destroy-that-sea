/** Builders for smooth, molded scenery: stones, branching tubes, blades. Colors and self light are painted on the vertices. */
import { BufferGeometry, CatmullRomCurve3, Color, Float32BufferAttribute, IcosahedronGeometry, Vector3 } from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clamp, smooth } from "./ease.ts";

type At<T> = (x: number, y: number, z: number, i: number) => T;

const tone = new Color();
/** Shades of gray let the color of each copy through. The result is reused: copy it to keep it. */
export const gray = (v: number) => tone.setRGB(v, v, v);
const from = new Color(), to = new Color();
/** Between two hex colors. The result is reused. */
export const blend = (a: number, b: number, t: number) => tone.lerpColors(from.setHex(a), to.setHex(b), clamp(t));

/** Sets the vertex color, and `aGlow` for the self light. */
export function paint(g: BufferGeometry, color: At<Color>, glow: At<number> = () => 0) {
  const p = g.attributes.position, colors = new Float32Array(p.count * 3), glows = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    color(p.getX(i), p.getY(i), p.getZ(i), i).toArray(colors, i * 3);
    glows[i] = clamp(glow(p.getX(i), p.getY(i), p.getZ(i), i));
  }
  g.setAttribute("color", new Float32BufferAttribute(colors, 3));
  g.setAttribute("aGlow", new Float32BufferAttribute(glows, 1));
  return g;
}

/** One geometry from many painted ones. */
export function join(list: BufferGeometry[]) {
  for (const g of list) for (const name of Object.keys(g.attributes)) if (!["position", "normal", "color", "aGlow"].includes(name)) g.deleteAttribute(name);
  const g = mergeGeometries(list.map((one) => (one.index ? one : mergeVertices(one))));
  for (const one of list) one.dispose();
  return g;
}

/** Soft hills in space, about -1 to 1. */
export const lumps = (x: number, y: number, z: number, seed: number) =>
  (Math.sin(x * 1.3 + 1.7 * Math.sin(y * 0.9 + seed) + seed * 2.1) + Math.sin(y * 1.7 + 1.3 * Math.sin(z * 1.1 + seed * 1.7)) + Math.sin(z * 1.5 + 1.5 * Math.sin(x * 1.2 - seed))) / 3;

/** A stone worn by the sea: lumpy, flat below, radius about 1. */
export function stone(detail: number, seed: number, rough = 0.28, flat = 0.35) {
  const ball = new IcosahedronGeometry(1, detail);
  ball.deleteAttribute("uv"); ball.deleteAttribute("normal");
  const g = mergeVertices(ball), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    // Big lumps and small ones. The fold gives ledges instead of a potato.
    const r = 1 + rough * lumps(x * 1.6, y * 1.6, z * 1.6, seed) + rough * 0.45 * (1 - 2 * Math.abs(lumps(x * 3.4, y * 3.4, z * 3.4, seed + 9)));
    p.setXYZ(i, x * r, Math.max(y * r, -flat) + flat, z * r);
  }
  g.computeVertexNormals();
  return g;
}

/** A round tube through points, with its own thickness at each point and a round end. */
export function tube(points: Vector3[], thick: (t: number) => number, sides: number, rings: number, open = false) {
  const curve = new CatmullRomCurve3(points), pos: number[] = [], index: number[] = [];
  const at = new Vector3(), way = new Vector3(), a = new Vector3(), b = new Vector3(1, 0, 0.01), old = new Vector3();
  const caps = open ? [] : [[0.6, 0.78], [1, 0.03]];
  const total = rings + caps.length;
  for (let j = 0; j <= total; j++) {
    const t = Math.min(j / rings, 1), cap = j > rings ? caps[j - rings - 1] : [0, 1];
    curve.getPoint(t, at); curve.getTangent(t, way);
    // Carry the last side along, so the tube does not twist.
    old.copy(b); a.crossVectors(way, old).normalize(); b.crossVectors(a, way).normalize();
    const r = thick(t) * cap[1];
    at.addScaledVector(way, thick(1) * cap[0]);
    for (let i = 0; i < sides; i++) {
      const w = (i / sides) * Math.PI * 2, c = Math.cos(w) * r, s = Math.sin(w) * r;
      pos.push(at.x + a.x * c + b.x * s, at.y + a.y * c + b.y * s, at.z + a.z * c + b.z * s);
      if (j) {
        const n = (i + 1) % sides, p = (j - 1) * sides, q = j * sides;
        index.push(p + i, q + i, p + n, q + i, q + n, p + n);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A soft leaf: starts at a place, grows along `lean` and bends over. Seen from both sides. */
export function blade(root: Vector3, lean: Vector3, long: number, wide: number, rows: number, face: number) {
  const pos: number[] = [], index: number[] = [];
  const side = new Vector3(Math.cos(face), 0, Math.sin(face));
  for (let j = 0; j <= rows; j++) {
    const t = j / rows, w = wide * smooth(-0.12, 0.35, t) * (1 - t * t * t) + 0.004;
    const x = root.x + lean.x * t * t * long, y = root.y + long * t * (1 - 0.18 * t * Math.hypot(lean.x, lean.z)) + lean.y * t, z = root.z + lean.z * t * t * long;
    pos.push(x - side.x * w, y, z - side.z * w, x + side.x * w, y, z + side.z * w);
    if (j) index.push(j * 2 - 2, j * 2 - 1, j * 2, j * 2, j * 2 - 1, j * 2 + 1);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

