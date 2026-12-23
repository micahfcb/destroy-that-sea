/**
 * Icing poured over a finished model: a thick soft blanket on everything that looks up, with tongues that ran down over its
 * edges. It is made from the shape itself, so one ship can be plain in one sea and a cake in another, without a download.
 */
import { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, type Texture } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ModelPart } from "../models.ts";
import { random } from "../random.ts";
import { blend } from "../shapes.ts";

export type Pour = {
  /** Metres between two points of the blanket. The tongues at its edge are as far apart. */
  cell: number;
  /** Only what is higher than this gets icing. */
  from: number;
  thick: number;
  /** Longest tongue in metres. */
  drip: number;
  color: number;
  /** The icing keeps inside this box: x0, x1, z0, z1. */
  box?: readonly [number, number, number, number];
};

/** Highest point of the shape over each point of a grid. Empty places are NaN. */
function heights(g: BufferGeometry, { cell, from, box }: Pour) {
  g.computeBoundingBox();
  const { min, max } = g.boundingBox!, [x0, x1, z0, z1] = box ?? [min.x, max.x, min.z, max.z];
  const wide = Math.ceil((x1 - x0) / cell) + 1, long = Math.ceil((z1 - z0) / cell) + 1, top = new Float32Array(wide * long).fill(NaN);
  const p = g.attributes.position, index = g.index!, at = (i: number) => { const k = index.getX(i); return [p.getX(k), p.getY(k), p.getZ(k)]; };
  for (let i = 0; i < index.count; i += 3) {
    const [ax, ay, az] = at(i), [bx, by, bz] = at(i + 1), [cx, cy, cz] = at(i + 2), area = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
    // Seen from above. What looks down or stands upright holds no icing.
    if (area < 1e-6 || Math.max(ay, by, cy) < from) continue;
    const steep = Math.hypot((by - ay) * (cz - az) - (bz - az) * (cy - ay), area, (bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
    if (area / steep < 0.35) continue;
    for (let u = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - x0) / cell)); u <= Math.min(wide - 1, (Math.max(ax, bx, cx) - x0) / cell); u++) {
      for (let w = Math.max(0, Math.ceil((Math.min(az, bz, cz) - z0) / cell)); w <= Math.min(long - 1, (Math.max(az, bz, cz) - z0) / cell); w++) {
        const x = x0 + u * cell, z = z0 + w * cell, s = ((z - az) * (cx - ax) - (x - ax) * (cz - az)) / area, t = ((bz - az) * (x - ax) - (bx - ax) * (z - az)) / area;
        if (s < 0 || t < 0 || s + t > 1) continue;
        const y = ay + s * (by - ay) + t * (cy - ay), k = w * wide + u;
        if (y > from && !(top[k] > y)) top[k] = y;
      }
    }
  }
  return { top, wide, long, x0, z0 };
}

/** Corners and faces of the blanket, without color. */
export function blanket(g: BufferGeometry, pour: Pour, seed = 7): BufferGeometry {
  const { cell, thick, drip } = pour, { top, wide, long, x0, z0 } = heights(g, pour), r = random(seed);
  const step = Math.max(1.1, cell * 1.4), pos: number[] = [], faces: number[] = [], corner = new Int32Array(top.length).fill(-1);
  // One soft skin: each point takes over a part of its neighbors on the same level.
  const soft = top.map((y, k) => {
    let sum = y * 2, n = 2;
    for (const d of [-1, 1, -wide, wide]) if (Math.abs(top[k + d] - y) < step) { sum += top[k + d]; n++; }
    // A lone point is a rope or a nail.
    return n > 3 ? sum / n : NaN;
  });
  const cornerOf = (k: number) => {
    if (corner[k] < 0) { corner[k] = pos.length / 3; pos.push(x0 + (k % wide) * cell, soft[k] + thick * (0.75 + 0.25 * Math.sin(k * 1.7)), z0 + Math.floor(k / wide) * cell); }
    return corner[k];
  };
  const edges = new Map<string, [number, number]>();
  const edge = (a: number, b: number) => { if (!edges.delete(`${b} ${a}`)) edges.set(`${a} ${b}`, [a, b]); };
  for (let w = 0; w < long - 1; w++) for (let u = 0; u < wide - 1; u++) {
    const k = w * wide + u, four = [k, k + wide, k + wide + 1, k + 1], ys = four.map((i) => soft[i]);
    if (ys.some(Number.isNaN) || Math.max(...ys) - Math.min(...ys) > step) continue;
    const [a, b, c, d] = four.map(cornerOf);
    faces.push(a, b, c, a, c, d);
    edge(a, b); edge(b, c); edge(c, d); edge(d, a);
  }
  // Around the rim: which corners follow each other, and which way is out.
  const next = new Map<number, number>(), before = new Map<number, number>();
  for (const [a, b] of edges.values()) { next.set(a, b); before.set(b, a); }
  const rim = [...next.keys()].filter((a) => before.has(a));
  // The rim of the grid has steps like a stair. Twice the middle of the neighbors makes it round.
  for (let turn = 0; turn < 2; turn++) {
    const moved = rim.map((a) => [0, 2].map((i) => (pos[before.get(a)! * 3 + i] + pos[next.get(a)! * 3 + i] + 2 * pos[a * 3 + i]) / 4));
    rim.forEach((a, k) => { [pos[a * 3], pos[a * 3 + 2]] = moved[k]; });
  }
  const skirt = new Map<number, number>();
  for (const [k, a] of rim.entries()) {
    const b = before.get(a)! * 3, c = next.get(a)! * 3, dx = pos[c] - pos[b], dz = pos[c + 2] - pos[b + 2], long = Math.hypot(dx, dz) || 1, ox = -dz / long, oz = dx / long;
    const down = drip * (k % 2 ? 0.16 + 0.16 * r() : 0.4 + 0.6 * r()), [x, y, z] = [pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2]];
    skirt.set(a, pos.length / 3);
    for (const [out, low] of [[0.8, 0.35], [1, 1.1], [0.7, 1.2 + down / thick]]) pos.push(x + ox * out * thick, y - low * thick, z + oz * out * thick);
  }
  for (const [a, b] of edges.values()) {
    const p = skirt.get(a), q = skirt.get(b);
    if (p === undefined || q === undefined) continue;
    faces.push(a, p, q, a, q, b);
    for (let i = 0; i < 2; i++) faces.push(p + i, p + i + 1, q + i + 1, p + i, q + i + 1, q + i);
  }
  const out = new BufferGeometry();
  out.setAttribute("position", new Float32BufferAttribute(pos, 3));
  out.setIndex(faces);
  out.computeVertexNormals();
  return out;
}

/** One bright place of a baked picture: where it is, its color and its alpha. All icing takes its color from there, so that it needs no material of its own. */
type Bright = { u: number; v: number; color: Color; alpha: number };
const found = new WeakMap<Texture, Bright | null>();
function bright(map: Texture): Bright | null {
  if (found.has(map)) return found.get(map)!;
  const image = map.image as ImageBitmap, canvas = document.createElement("canvas"), pen = canvas.getContext("2d", { willReadFrequently: true });
  let best: Bright | null = null, most = 0;
  canvas.width = image.width; canvas.height = image.height;
  pen?.drawImage(image, 0, 0);
  const data = pen?.getImageData(0, 0, image.width, image.height).data;
  // A canvas forgets colors where alpha is low, so only clear places count.
  for (let y = 2; data && y < image.height - 2; y += 2) for (let x = 2; x < image.width - 2; x += 2) {
    const k = (y * image.width + x) * 4, least = Math.min(data[k], data[k + 1], data[k + 2]) + data[k] * 0.1;
    if (data[k + 3] < 90 || least <= most) continue;
    most = least;
    best = { u: (x + 0.5) / image.width, v: (y + 0.5) / image.height, color: new Color().setRGB(data[k] / 255, data[k + 1] / 255, data[k + 2] / 255, "srgb"), alpha: data[k + 3] / 255 };
  }
  found.set(map, best);
  return best;
}

/** `tint` colors the model itself, and may change with the place. */
export function iced(part: ModelPart, far: boolean, pour: Pour | null, tint: (x: number, y: number, z: number) => readonly [number, number, number]): BufferGeometry {
  const body = (far ? part.far : part.near).clone(), { position, color } = body.attributes, rgb = new Float32Array(position.count * 4).fill(1);
  for (let i = 0; i < position.count; i++) { const t = tint(position.getX(i), position.getY(i), position.getZ(i)); for (let k = 0; k < 3; k++) rgb[i * 4 + k] = color.getComponent(i, k) * t[k]; }
  body.setAttribute("color", new BufferAttribute(rgb, 4));
  const light = part.maps.map && bright(part.maps.map);
  if (!pour || !light) return body;
  body.setAttribute("aGlow", new Float32BufferAttribute(new Float32Array(position.count).fill(1), 1));
  // The light shape of a model has holes that its full shape has not, so both are poured from the full one.
  const cream = blanket(part.near, far ? { ...pour, cell: pour.cell * 1.9 } : pour), n = cream.attributes.position.count;
  const uv = new Float32Array(n * 2), tone = new Float32Array(n * 4).fill(1), glow = new Float32Array(n).fill(0.1 / light.alpha), up = cream.attributes.normal;
  for (let i = 0; i < n; i++) {
    uv[i * 2] = light.u; uv[i * 2 + 1] = light.v;
    // Thinner and darker where it runs down.
    const c = blend(0xd06a8c, pour.color, 0.45 + 0.55 * Math.min(1, Math.max(0, up.getY(i) * 1.6 + 0.2)));
    tone[i * 4] = c.r / Math.max(light.color.r, 0.05); tone[i * 4 + 1] = c.g / Math.max(light.color.g, 0.05); tone[i * 4 + 2] = c.b / Math.max(light.color.b, 0.05);
  }
  cream.setAttribute("uv", new BufferAttribute(uv, 2));
  cream.setAttribute("color", new BufferAttribute(tone, 4));
  cream.setAttribute("aGlow", new BufferAttribute(glow, 1));
  return mergeGeometries([body, cream]);
}
