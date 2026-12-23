// Fewer triangles for a mesh, by meshoptimizer: node simplify.mjs <in> <out>
// in: uint32 vertices, triangles, wanted triangles, numbers per vertex (0: none) | float32 weight | places | numbers | triangles
// out: uint32 triangles as vertex numbers. The vertices stay where they were.
import { readFileSync, writeFileSync } from "node:fs";
import { MeshoptSimplifier as simplifier } from "../../node_modules/meshoptimizer/meshopt_simplifier.module.js";

await simplifier.ready;
simplifier.useExperimentalFeatures = true;
const file = readFileSync(process.argv[2]), bytes = file.buffer.slice(file.byteOffset, file.byteOffset + file.length);
const [vertices, triangles, wanted, numbers] = new Uint32Array(bytes, 0, 4), [weight] = new Float32Array(bytes, 16, 1);
let at = 20;
const take = (Kind, count) => { const a = new Kind(bytes, at, count); at += count * 4; return a; };
const places = take(Float32Array, vertices * 3), extra = take(Float32Array, vertices * numbers), index = take(Uint32Array, triangles * 3);
const [out] = numbers
  ? simplifier.simplifyWithAttributes(index, places, 3, extra, numbers, Array(numbers).fill(weight), null, wanted * 3, 1, [])
  : simplifier.simplify(index, places, 3, wanted * 3, 1, ["Prune"]);
writeFileSync(process.argv[3], new Uint8Array(out.buffer, out.byteOffset, out.byteLength));
