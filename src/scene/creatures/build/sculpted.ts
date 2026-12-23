/** Sculpted animals from `public/models`, made by art/cast. Unpacks the numbers that move them. */
import { BufferAttribute, BufferGeometry, Texture } from "three";
import { loadModel, type ModelPart } from "../../models.ts";

const ready = new WeakSet<BufferGeometry>();

/** The file keeps the four moving numbers as a color from -1 to 1: the third is halved, and below 0.5 it is light of its own. */
function unpack(g: BufferGeometry, body: number, eyes: number): void {
  const packed = g.attributes.color;
  if (ready.has(g)) return;
  ready.add(g);
  // Small whole numbers are real colors on the corners: shade and paint over a picture that repeats. The map says what shines.
  if (packed?.array instanceof Uint8Array) {
    const { count } = packed;
    g.setAttribute("aRig", new BufferAttribute(new Float32Array(count * 4), 4));
    g.setAttribute("aGlow", new BufferAttribute(new Float32Array(count).fill(1), 1));
    return;
  }
  if (!packed) { // nothing on it moves
    const { count } = g.attributes.position;
    g.setAttribute("aRig", new BufferAttribute(new Float32Array(count * 4), 4));
    g.setAttribute("aGlow", new BufferAttribute(new Float32Array(count).fill(body), 1));
    return;
  }
  const rig = new Float32Array(packed.count * 4), glow = new Float32Array(packed.count);
  for (let i = 0; i < packed.count; i++) {
    const part = packed.getZ(i) * 2, trail = packed.getW(i), thorn = trail < 0 && trail > -0.002, whole = thorn ? part : Math.round(part);
    rig.set([packed.getX(i), packed.getY(i), whole, trail], i * 4);
    glow[i] = whole === 1 ? eyes : Math.max(body, thorn || whole ? 0 : part * 2.5);
  }
  g.deleteAttribute("color");
  g.setAttribute("aRig", new BufferAttribute(rig, 4));
  g.setAttribute("aGlow", new BufferAttribute(glow, 1));
}

/** The same shape with room for numbers of its own, because `Shoal` hangs its poses on it. */
function own(g: BufferGeometry): BufferGeometry {
  const o = new BufferGeometry();
  o.setIndex(g.index);
  for (const [name, a] of Object.entries(g.attributes)) o.setAttribute(name, a);
  return o;
}

/** Empty pictures, so that a shader with maps can be made before its file is here. */
export const blankMaps = () => ({ map: new Texture(), relief: new Texture() });

export type Sculpted = { near: BufferGeometry; /** For the lowest tier close to the camera, when the file has one: `_mid`. */ mid: BufferGeometry | null; far: BufferGeometry | null; maps: ModelPart["maps"]; triangles: number };
/** Near and far shape of a part, ready for `swimming`. The part has the name of the file when none is given. */
export async function loadAnimal([file, name = file]: readonly [string, string?], [body, eyes]: readonly [number, number] = [0.05, 1]): Promise<Sculpted> {
  const model = await loadModel(file), part = model.part(name), between = model.names.includes(`${name}_mid`) ? model.part(`${name}_mid`).near : null;
  unpack(part.near, body, eyes);
  unpack(part.far, body, eyes);
  if (between) unpack(between, body, eyes);
  return { near: own(part.near), mid: between && own(between), far: part.far === part.near ? null : own(part.far), maps: part.maps, triangles: part.near.index!.count / 3 };
}
