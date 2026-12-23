// Packs the meshes of a game file (EXT_meshopt_compression): press.mjs <in.glb> <out.glb> [--whole]. Maps stay as they are.
// --whole: shapes lie together in one view for each kind of number, which saves half of the text part. Places become whole numbers, 4000 steps over the largest side, and the node scales them back. For shapes without skin or shape keys.
import { readFileSync, writeFileSync } from "node:fs";
import { MeshoptEncoder } from "../../node_modules/meshoptimizer/index.js";

await MeshoptEncoder.ready;
const file = readFileSync(process.argv[2]), whole = process.argv.includes("--whole"), size = file.readUInt32LE(12), doc = JSON.parse(file.subarray(20, 20 + size)), data = file.subarray(28 + size);
const bytes = (view) => new Uint8Array(data.subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength));
const parts = [], views = [], pad = (n) => (4 - (n % 4)) % 4;
let place = 0, plain = 0;
function store(chunk) {
  const at = place;
  parts.push(chunk, new Uint8Array(pad(chunk.length)));
  place += chunk.length + pad(chunk.length);
  return at;
}
const packed = new Map(); // old view -> new entry
const shared = new Map(), inside = new Map(); // --whole: kind of number -> pieces, old view -> [kind, first row]
function share(kind, view, piece, rows, accessor) {
  const all = shared.get(kind) ?? shared.set(kind, { rows: 0, pieces: [] }).get(kind);
  accessor.byteOffset = all.rows * (piece.byteLength / rows);
  inside.set(view, kind);
  all.pieces.push(new Uint8Array(piece.buffer, piece.byteOffset, piece.byteLength));
  all.rows += rows;
}
for (const mesh of doc.meshes) for (const primitive of mesh.primitives) {
  const triangles = doc.accessors[primitive.indices], old = bytes(doc.bufferViews[triangles.bufferView]);
  const index = Uint32Array.from(triangles.componentType === 5123 ? new Uint16Array(old.buffer, 0, triangles.count) : new Uint32Array(old.buffer, 0, triangles.count));
  // Vertices in the order of their use pack best and draw fastest.
  const [remap, unique] = MeshoptEncoder.reorderMesh(index, true, whole);
  for (const name in primitive.attributes) {
    const a = doc.accessors[primitive.attributes[name]], view = doc.bufferViews[a.bufferView], from = bytes(view);
    let stride = view.byteStride, to = new Uint8Array(unique * stride), filter = "NONE";
    for (let i = 0; i < a.count; i++) if (remap[i] !== 0xffffffff) to.set(from.subarray(i * stride, (i + 1) * stride), remap[i] * stride);
    if (name === "POSITION" && whole) {
      const places = new Float32Array(to.buffer), small = new Int16Array(unique * 4), step = Math.max(...a.max.map((v, k) => v - a.min[k])) / 4000, node = doc.nodes.find((n) => doc.meshes[n.mesh] === mesh);
      if (node.scale || node.skin !== undefined || primitive.targets) throw new Error(`${mesh.name}: cannot be packed with --whole`);
      for (let i = 0; i < unique; i++) for (let k = 0; k < 3; k++) small[i * 4 + k] = Math.round(places[i * 3 + k] / step);
      node.scale = [step, step, step];
      a.componentType = 5122;
      a.min = a.min.map((v) => Math.round(v / step)); a.max = a.max.map((v) => Math.round(v / step));
      to = new Uint8Array(small.buffer); stride = 8;
    } else if (name === "POSITION") { to = MeshoptEncoder.encodeFilterExp(new Float32Array(to.buffer), unique, stride, 14); filter = "EXPONENTIAL"; }
    a.count = unique;
    if (whole) { share(name, a.bufferView, to, unique, a); continue; }
    const chunk = MeshoptEncoder.encodeGltfBuffer(to, unique, stride, "ATTRIBUTES");
    packed.set(a.bufferView, { stride, count: unique, mode: "ATTRIBUTES", filter, chunk, target: 34962 });
  }
  if (triangles.componentType !== 5123) throw new Error(`${mesh.name}: too many vertices for small numbers`);
  const small = new Uint8Array(Uint16Array.from(index).buffer);
  if (whole) { share("index", triangles.bufferView, small, index.length, triangles); continue; }
  const chunk = MeshoptEncoder.encodeGltfBuffer(small, index.length, 2, "TRIANGLES");
  packed.set(triangles.bufferView, { stride: 2, count: index.length, mode: "TRIANGLES", filter: "NONE", chunk, target: 34963 });
}
const old = doc.bufferViews, moved = new Map(), kinds = new Map(); // old view -> its new number
for (const [kind, { rows, pieces }] of shared) {
  const mode = kind === "index" ? "TRIANGLES" : "ATTRIBUTES", all = new Uint8Array(Buffer.concat(pieces)), stride = all.length / rows, first = old.push({}) - 1;
  packed.set(first, { stride, count: rows, mode, filter: "NONE", chunk: MeshoptEncoder.encodeGltfBuffer(all, rows, stride, mode), target: kind === "index" ? 34963 : 34962 });
  kinds.set(kind, first);
}
old.forEach((view, i) => {
  if (inside.has(i)) return;
  moved.set(i, views.length);
  const p = packed.get(i);
  if (!p) { views.push({ buffer: 0, byteOffset: store(bytes(view)), byteLength: view.byteLength }); return; }
  const long = p.stride * p.count, more = p.filter === "NONE" ? {} : { filter: p.filter };
  views.push({ buffer: 1, byteOffset: plain, byteLength: long, ...(p.target === 34962 ? { byteStride: p.stride } : {}), target: p.target,
    extensions: { EXT_meshopt_compression: { buffer: 0, byteOffset: store(p.chunk), byteLength: p.chunk.length, byteStride: p.stride, count: p.count, mode: p.mode, ...more } } });
  plain += long + pad(long);
});
for (const x of [...doc.accessors, ...(doc.images ?? [])]) if (x.bufferView !== undefined) x.bufferView = moved.get(inside.has(x.bufferView) ? kinds.get(inside.get(x.bufferView)) : x.bufferView);
doc.bufferViews = views;
doc.buffers = [{ byteLength: place }, { byteLength: plain, extensions: { EXT_meshopt_compression: { fallback: true } } }];
doc.extensionsUsed = [...new Set([...doc.extensionsUsed, "EXT_meshopt_compression"])];
doc.extensionsRequired = [...new Set([...doc.extensionsRequired, "EXT_meshopt_compression"])];
let text = Buffer.from(JSON.stringify(doc));
text = Buffer.concat([text, Buffer.alloc(pad(text.length), 32)]);
const head = Buffer.alloc(20), mark = Buffer.alloc(8);
head.writeUInt32LE(0x46546c67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + text.length + place, 8); head.writeUInt32LE(text.length, 12); head.writeUInt32LE(0x4e4f534a, 16);
mark.writeUInt32LE(place, 0); mark.writeUInt32LE(0x004e4942, 4);
writeFileSync(process.argv[3], Buffer.concat([head, text, mark, ...parts]));
