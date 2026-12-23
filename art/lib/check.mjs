// Opens game files with three.js as the game would, and says what is in them: check.mjs <file.glb>...
import { readFileSync } from "node:fs";
import { GLTFLoader } from "../../node_modules/three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "../../node_modules/three/examples/jsm/libs/meshopt_decoder.module.js";

globalThis.self = globalThis;
globalThis.createImageBitmap = async () => ({ width: 1, height: 1, close() {} }); // Node cannot open pictures
let bad = 0;
for (const path of process.argv.slice(2)) {
  const file = readFileSync(path), loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene } = await loader.parseAsync(file.buffer.slice(file.byteOffset, file.byteOffset + file.length), "");
  const names = new Map();
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry, p = g.attributes.position, faults = [];
    for (const v of p.array) if (!Number.isFinite(v)) { faults.push("bad place"); break; }
    if (!g.attributes.uv || !g.attributes.normal) faults.push("no map or normals");
    for (let i = 0; i < g.index.count; i++) if (g.index.getX(i) >= p.count) { faults.push("bad index"); break; }
    for (let i = 0; i < g.attributes.uv?.count; i++) if (Math.min(g.attributes.uv.getX(i), g.attributes.uv.getY(i)) < -1e-3 || Math.max(g.attributes.uv.getX(i), g.attributes.uv.getY(i)) > 1.001) { faults.push("outside its map"); break; }
    names.set(o.name, g.index.count / 3);
    if (faults.length) { bad++; console.log(`  ${o.name}: ${faults.join(", ")}`); }
  });
  for (const n of names.keys()) if (!n.endsWith("_far") && !names.has(`${n}_far`)) { bad++; console.log(`  ${n}: no far shape`); }
  console.log(`${path.split("/").pop()}: ${(file.length / 1000).toFixed(0)} kB, ${[...names].filter(([n]) => !n.endsWith("_far")).map(([n, t]) => `${n} ${t}/${names.get(`${n}_far`)}`).join(", ")}`);
}
process.exit(bad ? 1 : 0);
