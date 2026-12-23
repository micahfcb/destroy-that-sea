/**
 * Sculpted models from `public/models/<file>.glb`: made and baked in Blender by the scripts in `art/`.
 *
 *     const rock = await loadModel("reef");          // cached, so ask as often as you like, in `prepare`
 *     const part = rock.part("boulder");             // an object of the file, by its name in Blender
 *     const look = toy({ ...part.maps, gloss: 0.4 }); // color and relief maps, see `toy`
 *     const herd = createCopies(part, look, 40);      // many copies, near and far shape, at most two draw calls
 *
 * Rules for a file: metres, y up, the front looks to +z. An object may have a lighter shape for the distance under the
 * same name with `_far` at the end. The place of an object in the file does not count, so they may stand side by side.
 * Objects that share a material share its maps and can share one `toy`. Skins and shape keys come as plain numbers in
 * `part.skin` and `part.shapes`, for a vertex program of your own.
 */
import {
  Box3, BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter,
  Matrix4, NoColorSpace, Quaternion, RepeatWrapping, SRGBColorSpace, Texture, Vector3, type Color, type Material, type Mesh, type Object3D, type ShaderMaterial, type WebGLRenderer,
} from "three";
import type { Tier } from "../contract.ts";

export type Maps = { map?: Texture; relief?: Texture };
export type Bone = { name: string; /** Place in the list, or -1. */ parent: number; at: Vector3; turn: Quaternion; scale: Vector3; /** From the model at rest into the bone. */ inverse: Matrix4 };
export type ModelPart = {
  name: string;
  near: BufferGeometry;
  /** The light shape for more than about 25 m, or the near one again. */
  far: BufferGeometry;
  maps: Maps;
  /** `near` then has `aBone` and `aWeight`, four of each. */
  skin: Bone[] | null;
  /** Shape keys: how far each corner of `near` moves. */
  shapes: { name: string; move: Float32Array; turn: Float32Array | null }[];
  size: Box3;
};
export type Model = { part(name: string): ModelPart; names: string[]; geometries: Set<BufferGeometry>; textures: Set<Texture> };

// ---------- the file ----------

type Json = {
  nodes?: { name?: string; mesh?: number; skin?: number; children?: number[]; matrix?: number[]; translation?: number[]; rotation?: number[]; scale?: number[] }[];
  meshes?: { extras?: { targetNames?: string[] }; primitives: { attributes: Record<string, number>; indices?: number; material?: number; targets?: Record<string, number>[] }[] }[];
  materials?: { normalTexture?: { index: number }; emissiveTexture?: { index: number }; pbrMetallicRoughness?: { baseColorTexture?: { index: number } } }[];
  textures?: { source?: number; extensions?: { EXT_texture_webp?: { source: number } } }[];
  images?: { bufferView: number; mimeType: string }[];
  skins?: { joints: number[]; inverseBindMatrices?: number }[];
  accessors?: { bufferView?: number; byteOffset?: number; componentType: number; count: number; type: string; normalized?: boolean }[];
  bufferViews?: { byteOffset?: number; byteLength: number; byteStride?: number; extensions?: { EXT_meshopt_compression?: Packed } }[];
};
type Packed = { byteOffset?: number; byteLength: number; byteStride: number; count: number; mode: string; filter?: string };
const KINDS = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array } as const;
const WIDTH: Record<string, number> = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
/** Names of the file and names in the shaders. */
const NAMES: Record<string, string> = { POSITION: "position", NORMAL: "normal", TEXCOORD_0: "uv", COLOR_0: "color", JOINTS_0: "aBone", WEIGHTS_0: "aWeight" };

async function open(file: ArrayBuffer) {
  const head = new DataView(file);
  if (head.getUint32(0, true) !== 0x46546c67) throw new Error("not a GLB file");
  const length = head.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 20, length))) as Json, start = 28 + length;
  // Packed meshes are unpacked first, each view into its own bytes. The unpacker only loads when a file needs it.
  const unpacked = new Map<number, Uint8Array>(), packed = (json.bufferViews ?? []).flatMap((v, i) => (v.extensions?.EXT_meshopt_compression ? [{ i, ...v.extensions.EXT_meshopt_compression }] : []));
  if (packed.length) {
    const { MeshoptDecoder } = await import("three/examples/jsm/libs/meshopt_decoder.module.js");
    await MeshoptDecoder.ready;
    for (const v of packed) {
      const out = new Uint8Array(v.count * v.byteStride);
      MeshoptDecoder.decodeGltfBuffer(out, v.count, v.byteStride, new Uint8Array(file, start + (v.byteOffset ?? 0), v.byteLength), v.mode, v.filter ?? "NONE");
      unpacked.set(v.i, out);
      await breathe();
    }
  }
  function read(index: number): BufferAttribute {
    const a = json.accessors![index], view = json.bufferViews![a.bufferView ?? 0], Kind = KINDS[a.componentType as 5126], width = WIDTH[a.type];
    const own = unpacked.get(a.bufferView ?? 0), from = (own ? 0 : start + (view.byteOffset ?? 0)) + (a.byteOffset ?? 0), row = width * Kind.BYTES_PER_ELEMENT, stride = view.byteStride ?? row, out = new Kind(a.count * width);
    // Each attribute gets its own bytes, so the file itself can be forgotten.
    const bytes = new Uint8Array(out.buffer), all = own ?? new Uint8Array(file);
    if (stride === row) bytes.set(all.subarray(from, from + a.count * row));
    else for (let i = 0; i < a.count; i++) bytes.set(all.subarray(from + i * stride, from + i * stride + row), i * row);
    return new BufferAttribute(out, width, a.normalized ?? false);
  }
  const picture = (index: number) => {
    const t = json.textures![index], image = json.images![t.extensions?.EXT_texture_webp?.source ?? t.source ?? 0], view = json.bufferViews![image.bufferView];
    return new Blob([new Uint8Array(file, start + (view.byteOffset ?? 0), view.byteLength)], { type: image.mimeType });
  };
  return { json, read, picture };
}

// ---------- pictures ----------

let half = false, sharp = 4;
const waiting: Texture[] = [];
/** Lowest tier: relief at half size, which is a quarter of the memory. Counts for files that load from now on. */
export function setModelTier(tier: Tier) { half = tier === "low"; sharp = { low: 2, mid: 4, high: 8 }[tier]; }

/** Color carries the look, so it only shrinks when it is very large. Relief and masks shrink first. */
async function texture(blob: Blob, color: boolean) {
  // The alpha of a map is a mask of its own, so the colors must not be multiplied with it.
  const plain: ImageBitmapOptions = { premultiplyAlpha: "none", colorSpaceConversion: "none" };
  let image = await createImageBitmap(blob, plain);
  if (half && image.width > (color ? 1024 : 256)) {
    const small = await createImageBitmap(blob, { ...plain, resizeWidth: image.width / 2, resizeHeight: image.height / 2, resizeQuality: "medium" }).catch(() => null);
    if (small) { image.close(); image = small; }
  }
  const t = new Texture(image);
  t.flipY = false;
  t.colorSpace = color ? SRGBColorSpace : NoColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.anisotropy = sharp;
  t.needsUpdate = true;
  waiting.push(t);
  return t;
}

let swimming = false;
const held = new Set<{ textures: Iterable<Texture>; enter: () => void }>();
/** Engine only: while someone swims, files are unpacked in small pieces between the frames. */
export function setSwimming(on: boolean) { swimming = on; if (!on && held.size) admitArt(); }
/** Lets the next frame go first. Costs nothing on a loading screen. */
const breathe = () => (swimming ? new Promise<void>((done) => setTimeout(done, 8)) : undefined);
/** True when every loaded map is on the graphics chip. */
export const mapsReady = () => waiting.length === 0;
/** Other art can still be queued when these maps are already on the chip. */
export const materialMapsReady = (material: ShaderMaterial): boolean =>
  !waiting.includes(material.uniforms.uMap?.value) && !waiting.includes(material.uniforms.uRelief?.value);

function admitArt() {
  for (const item of held) {
    if (swimming && [...item.textures].some((texture) => waiting.includes(texture))) continue;
    held.delete(item);
    item.enter();
  }
}

/** Late art is attached only after a calm frame has had a chance to upload its maps. */
function waitForCalm<T>(value: T, textures: Iterable<Texture>): T | Promise<T> {
  if (!swimming) return value;
  return new Promise<T>((done) => { held.add({ textures, enter: () => done(value) }); });
}
/** A texture is an atomic driver call. Never start a second one after spending the slice. */
export function uploadSlice(renderer: WebGLRenderer, ms = 4) {
  const until = performance.now() + ms;
  do {
    const texture = waiting.shift();
    if (!texture) break;
    renderer.initTexture(texture);
  } while (performance.now() < until);
  if (held.size) admitArt();
}

/** Engine only: hands the new maps to the graphics chip, one for each frame, so the loading picture keeps moving. */
export async function uploadMaps(renderer: WebGLRenderer, pause: () => Promise<void>) {
  for (let t = waiting.shift(); t; t = waiting.shift()) { renderer.initTexture(t); await pause(); }
}

// ---------- models ----------

async function get(url: string) {
  for (let turn = 1; ; turn++) {
    try {
      const answer = await fetch(url);
      if (!answer.ok) throw new Error(`${answer.status}`);
      return await answer.arrayBuffer();
    } catch (error) {
      if (turn === 3) throw new Error(`model ${url} did not load`, { cause: error });
      await new Promise((done) => setTimeout(done, turn * 400));
    }
  }
}

async function build(file: ArrayBuffer): Promise<Model> {
  const { json, read, picture } = await open(file), textures = new Map<string, Promise<Texture>>();
  const mapOf = (index: number | undefined, color: boolean) => {
    if (index === undefined) return undefined;
    const key = `${index} ${color}`;
    if (!textures.has(key)) textures.set(key, texture(picture(index), color));
    return textures.get(key);
  };
  const looks = await Promise.all((json.materials ?? []).map(async (m): Promise<Maps> => {
    const [map, relief] = await Promise.all([mapOf(m.pbrMetallicRoughness?.baseColorTexture?.index, true), mapOf(m.normalTexture?.index, false)]);
    return { ...(map && { map }), ...(relief && { relief }) };
  }));

  const nodes = json.nodes ?? [], parents = new Map<number, number>();
  nodes.forEach((n, i) => n.children?.forEach((c) => parents.set(c, i)));
  const local = (i: number) => {
    const n = nodes[i], at = new Vector3(...((n.translation ?? [0, 0, 0]) as [number, number, number])), turn = new Quaternion(...((n.rotation ?? [0, 0, 0, 1]) as [number, number, number, number])), scale = new Vector3(...((n.scale ?? [1, 1, 1]) as [number, number, number]));
    if (n.matrix) new Matrix4().fromArray(n.matrix).decompose(at, turn, scale);
    return { at, turn, scale };
  };
  const skinOf = (index: number): Bone[] => {
    const { joints, inverseBindMatrices } = json.skins![index], bind = inverseBindMatrices === undefined ? null : read(inverseBindMatrices);
    return joints.map((j, k) => ({ name: nodes[j].name ?? `${j}`, parent: joints.indexOf(parents.get(j) ?? -1), ...local(j), inverse: bind ? new Matrix4().fromArray(bind.array, k * 16) : new Matrix4() }));
  };

  const parts = new Map<string, ModelPart>(), light = new Map<string, BufferGeometry>();
  for (const [i, node] of nodes.entries()) {
    if (node.mesh === undefined) continue;
    await breathe();
    const name = node.name ?? `${i}`, mesh = json.meshes![node.mesh], shape = mesh.primitives[0], g = new BufferGeometry();
    if (mesh.primitives.length > 1) console.warn(`models: ${name} has more than one material, only the first is shown`);
    for (const [from, to] of Object.entries(NAMES)) if (shape.attributes[from] !== undefined) g.setAttribute(to, read(shape.attributes[from]));
    if (shape.indices !== undefined) g.setIndex(read(shape.indices));
    if (!g.attributes.normal) g.computeVertexNormals();
    const skin = node.skin === undefined ? null : skinOf(node.skin);
    if (!skin) {
      const { turn, scale } = local(i), p = g.attributes.position;
      // Places packed as small whole numbers cannot hold metres, so they become plain numbers first.
      if (!(p.array instanceof Float32Array)) g.setAttribute("position", new BufferAttribute(Float32Array.from({ length: p.count * 3 }, (_, k) => p.getComponent(Math.floor(k / 3), k % 3)), 3));
      g.applyMatrix4(new Matrix4().compose(new Vector3(), turn, scale)); }
    g.computeBoundingBox();
    if (name.endsWith("_far")) { light.set(name.slice(0, -4), g); continue; }
    const shapes = (shape.targets ?? []).map((t, k) => ({ name: mesh.extras?.targetNames?.[k] ?? `${k}`, move: Float32Array.from(read(t.POSITION).array), turn: t.NORMAL === undefined ? null : Float32Array.from(read(t.NORMAL).array) }));
    parts.set(name, { name, near: g, far: g, maps: looks[shape.material ?? -1] ?? {}, skin, shapes, size: g.boundingBox! });
  }
  for (const [name, g] of light) { const p = parts.get(name); if (p) p.far = g; }
  return {
    names: [...parts.keys()],
    geometries: new Set([...light.values(), ...[...parts.values()].map((part) => part.near)]),
    textures: new Set((await Promise.all(textures.values())).filter((t): t is Texture => !!t)),
    part(name) {
      const p = parts.get(name);
      if (!p) throw new Error(`no model part ${name}, only ${[...parts.keys()].join(", ")}`);
      return p;
    },
  };
}

const maps = new Map<string, Promise<Texture>>(), loadedMaps = new Map<string, Texture>();
/** A picture of its own from `public/models/<name>.webp`, for example the sea floor. `color`: false for relief and masks. */
export function loadMap(name: string, color = true): Promise<Texture> {
  let map = maps.get(name);
  if (!map) {
    map = get(`${import.meta.env.BASE_URL}models/${name}.webp`).then((file) => texture(new Blob([file], { type: "image/webp" }), color)).then((value) => waitForCalm(value, [value]));
    maps.set(name, map);
    void map.then((value) => loadedMaps.set(name, value), () => {});
    map.catch(() => maps.delete(name));
  }
  return map;
}

const known = new Map<string, Promise<Model>>(), arrived = new Map<string, Model>();
const lastUsed = new Map<string, number>();
let gathering: Set<Promise<Model>> | undefined;
/** The file is already here, so a late prop can be there from the first metre. */
export const isLoaded = (file: string) => arrived.has(file);
/** Loads once and stays. Rejects after three tries, and then a later call tries again. */
export function loadModel(file: string): Promise<Model> {
  lastUsed.set(file, performance.now());
  let model = known.get(file);
  if (!model) {
    model = get(`${import.meta.env.BASE_URL}models/${file}.glb`).then(build).then((value) => waitForCalm(value, value.textures));
    known.set(file, model);
    void model.then((value) => { arrived.set(file, value); lastUsed.set(file, performance.now()); }, () => {});
    model.catch(() => { known.delete(file); lastUsed.delete(file); });
  }
  gathering?.add(model);
  return model;
}

/** Some pictures attach their sculpt as soon as the model loads. Wait for their requests before showing them. */
export function modelRequests<T>(build: () => T) {
  const before = gathering, requests = new Set<Promise<Model>>();
  gathering = requests;
  try {
    const picture = build();
    const ready = Promise.allSettled(requests).then((results) => {
      for (const result of results) if (result.status === "rejected") throw result.reason;
    });
    return { picture, ready };
  }
  finally { gathering = before; }
}

function dropTexture(t: Texture) {
  const queued = waiting.indexOf(t);
  if (queued >= 0) waiting.splice(queued, 1);
  t.dispose();
  (t.image as ImageBitmap | undefined)?.close?.();
}

export function texturesOf(root: Object3D): Set<Texture> {
  const used = new Set<Texture>();
  root.traverse((node) => {
    for (const m of [(node as Mesh).material].flat() as (ShaderMaterial | undefined)[]) {
      for (const u of Object.values(m?.uniforms ?? {})) if ((u.value as Texture | null)?.isTexture) used.add(u.value as Texture);
    }
  });
  return used;
}

/** Drops model data only after the owners have detached the parts that referenced it. */
export function trimModelCache(root: Object3D, ground: ReadonlySet<string>) {
  const used = texturesOf(root), positions = new Set<BufferGeometry["attributes"]["position"]>();
  root.traverse((node) => { const g = (node as Mesh).geometry; if (g) positions.add(g.attributes.position); });
  const now = performance.now();
  for (const [name, model] of arrived) {
    if (now - lastUsed.get(name)! < 1500 || [...model.geometries].some((g) => positions.has(g.attributes.position)) || [...model.textures].some((t) => used.has(t))) continue;
    for (const g of model.geometries) g.dispose();
    for (const t of model.textures) dropTexture(t);
    known.delete(name);
    arrived.delete(name);
    lastUsed.delete(name);
  }
  for (const [name, map] of loadedMaps) {
    if (name.startsWith("seabed-") || ground.has(name) || used.has(map)) continue;
    dropTexture(map);
    maps.delete(name);
    loadedMaps.delete(name);
  }
}

/** Disposes resources made by a temporary picture. Models retain ownership of their shared data. */
export function releasePicture(root: Object3D) {
  const sharedGeometry = new Set([...arrived.values()].flatMap((m) => [...m.geometries]));
  const sharedTextures = new Set([...loadedMaps.values(), ...[...arrived.values()].flatMap((m) => [...m.textures])]);
  const geometries = new Set<BufferGeometry>(), materials = new Set<ShaderMaterial>(), textures = new Set<Texture>();
  root.traverse((node) => {
    const mesh = node as InstancedMesh;
    if (mesh.isInstancedMesh) mesh.dispose();
    if (mesh.geometry && !sharedGeometry.has(mesh.geometry)) geometries.add(mesh.geometry);
    for (const material of [mesh.material].flat() as (ShaderMaterial | undefined)[]) {
      if (!material) continue;
      materials.add(material);
      for (const uniform of [material.uniforms?.uMap, material.uniforms?.uRelief]) {
        const texture = uniform?.value as Texture | undefined;
        if (texture?.isTexture && !sharedTextures.has(texture)) textures.add(texture);
      }
    }
  });
  for (const g of geometries) g.dispose();
  for (const m of materials) m.dispose();
  for (const t of textures) dropTexture(t);
  root.clear();
}

// ---------- many copies ----------

/** Beyond this many metres in front of the swimmer the light shape is enough. */
export const FAR = 25;

export type Copies = {
  group: Group;
  /** Every frame: `begin`, `put` each copy, `flush`. Things that stand still need it only when something changes. */
  begin(): void;
  /** Returns false when the room is full. Without `far` the place decides. */
  put(matrix: Matrix4, color?: Color, far?: boolean): boolean;
  flush(): void;
  dispose(): void;
};

/** Many copies of one part. Without a `_far` shape, all of them go into one draw call. */
export function createCopies(part: ModelPart, material: Material, room: number, farMaterial = material): Copies {
  const group = new Group(), two = part.far !== part.near || farMaterial !== material;
  group.name = part.name;
  const make = (g: BufferGeometry, m: Material) => {
    const mesh = new InstancedMesh(g, m, room);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.instanceColor = new InstancedBufferAttribute(new Float32Array(room * 3).fill(1), 3).setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.name = part.name;
    mesh.count = 0;
    group.add(mesh);
    return mesh;
  };
  const near = make(part.near, material), away = two ? make(part.far, farMaterial) : near, meshes = two ? [near, away] : [near];
  return {
    group,
    begin() { for (const m of meshes) m.count = 0; },
    put(matrix, color, far = matrix.elements[14] < -FAR) {
      const mesh = far ? away : near;
      if (mesh.count >= room) return false;
      matrix.toArray(mesh.instanceMatrix.array, mesh.count * 16);
      if (color) color.toArray(mesh.instanceColor!.array, mesh.count * 3); else mesh.instanceColor!.array.fill(1, mesh.count * 3, mesh.count * 3 + 3);
      mesh.count++;
      return true;
    },
    flush() {
      for (const m of meshes) {
        m.visible = m.count > 0;
        for (const [a, width] of [[m.instanceMatrix, 16], [m.instanceColor!, 3]] as const) { a.clearUpdateRanges(); a.addUpdateRange(0, m.count * width); a.needsUpdate = true; }
      }
    },
    dispose() { for (const m of meshes) m.dispose(); },
  };
}
