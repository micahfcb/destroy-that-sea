/** First half of the test page: single models on a turntable, side by side. The parameters are in creatures.ts. */
import { Matrix4, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from "three";
import { Shoal, newPose, swimming } from "../src/scene/creatures/build/bend.ts";
import { loadAnimal } from "../src/scene/creatures/build/sculpted.ts";
import { CAST } from "../src/scene/creatures/cast/index.ts";
import { createFigure, loadFigure } from "../src/scene/creatures/swimmer/figure.ts";
import type { Drive } from "../src/scene/creatures/swimmer/poses.ts";
import { sea } from "../src/scene/kit.ts";
import { addBackdrop, setSea } from "./creatures-sea.ts";

const q = new URLSearchParams(location.search);
const num = (key: string, or: number) => (q.has(key) ? Number(q.get(key)) : or);
const canvas = document.querySelector<HTMLCanvasElement>("#c")!;
const renderer = new WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setScissorTest(true);
const camera = new PerspectiveCamera(32, 1, 0.1, 300);

const VIEWS: Record<string, [number, number]> = {
  front: [0, 0.12], side: [90, 0.08], back: [180, 0.25], top: [40, 1.1], below: [30, -0.8], game: [0, 0.3], q: [35, 0.2], q2: [145, 0.3],
};
type Cell = { scene: Scene; size: number; view: string; name: string; draw(time: number): void };
const built = new Map<string, Shoal>();
const place = new Matrix4();
const pairs = (text: string) => Object.fromEntries(text.split(",").filter(Boolean).map((x) => { const [k, v] = x.split("="); return [k, Number(v)]; }));

async function animal(kind: string, skin: string, pose: string, scene: Scene): Promise<Pick<Cell, "size" | "draw">> {
  const s = CAST[kind][skin];
  const key = `${kind}:${skin}`;
  let shoal = built.get(key);
  if (!shoal) {
    const t = performance.now();
    const model = s.file ? await loadAnimal(s.file, s.light) : s.model!(num("fine", 1));
    shoal = "maps" in model
      ? new Shoal(q.has("far2") && model.far ? model.far : model.near, swimming(s.build, { vertexColors: false, gloss: 1, ...s.look, ...model.maps }), 1)
      : new Shoal(model.geometry(), swimming(s.build, s.look), 1);
    console.log(key, model.triangles, "triangles", Math.round(performance.now() - t), "ms");
    built.set(key, shoal);
  }
  const p = Object.assign(newPose(), { wave: 0.07, lid: kind === "fish" || kind === "pet" ? -0.6 : 0 }, pairs(pose));
  const mine = shoal;
  return {
    size: Math.max(...s.half),
    draw(time) {
      p.phase = time * 0.8;
      mine.begin();
      mine.put(place.makeTranslation(0, -3, 0), p);
      mine.end();
      scene.add(mine.mesh);
    },
  };
}

async function swimmer(look: string, pose: string, scene: Scene): Promise<Pick<Cell, "size" | "draw">> {
  const o = { flip: 0, bub: 0, ...pairs(pose) } as Record<string, number>;
  const t = performance.now();
  await loadFigure(look, o.flip, o.bub);
  const figure = createFigure(look, o.flip, o.bub, num("fine", 1));
  console.log(look, figure.triangles, "triangles", Math.round(performance.now() - t), "ms");
  figure.mesh.position.y = -3 + (o.up ?? 0);
  scene.add(figure.mesh);
  const drive: Drive = { dt: 1 / 60, time: 0, stroke: 0, vx: 0, vy: 0, dive: 0, aim: 0, recoil: 0, tumble: -1, cheer: 0, stand: 0, leap: 0, limp: 0, reduced: false, ...o };
  return {
    size: o.size ?? 0.9,
    draw(time) {
      drive.time = time;
      if (o.stroke === undefined) drive.stroke = (time * 0.9) % 1;
      if (!o.bind) for (let i = 0; i < (q.has("t") ? 40 : 1); i++) figure.moves.pose(figure.skeleton, drive);
      figure.skeleton.solve();
    },
  };
}

const cells: Cell[] = await Promise.all((q.get("cells") ?? "shark:blue:front;shark:blue:side;shark:blue:back;shark:blue:q").split(";").map(async (text): Promise<Cell> => {
  const [kind, skin, view = "q", pose = ""] = text.split(":");
  const scene = new Scene();
  addBackdrop(scene);
  return { scene, view, name: text, ...(await (kind === "swimmer" ? swimmer(skin, pose, scene) : animal(kind, skin, pose, scene))) };
}));

const cols = num("cols", Math.ceil(Math.sqrt(cells.length)));
const rows = Math.ceil(cells.length / cols);
const tags = document.querySelector("#tags")!;
cells.forEach((c, i) => {
  const tag = document.createElement("span");
  tag.textContent = c.name;
  tag.style.left = `${((i % cols) / cols) * 100}%`;
  tag.style.top = `${(Math.floor(i / cols) / rows) * 100}%`;
  tags.append(tag);
});
const aim = new Vector3();
function draw(now: number) {
  const time = q.has("t") ? num("t", 0) : now / 1000;
  const W = innerWidth, H = innerHeight, w = W / cols, h = H / rows;
  renderer.setSize(W, H, false);
  sea.time.value = time;
  cells.forEach((c, i) => {
    const [turn, up] = VIEWS[c.view] ?? [Number(c.view), 0.2];
    const a = (turn * Math.PI) / 180 + (q.has("spin") ? time * 0.6 : 0);
    const far = c.size * num("far", 4);
    camera.position.set(Math.sin(a) * Math.cos(up) * far, Math.sin(up) * far - 3, Math.cos(a) * Math.cos(up) * far);
    camera.lookAt(aim.set(0, -3, 0));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    setSea(num("deep", 0));
    c.draw(time);
    const x = (i % cols) * w, y = H - (Math.floor(i / cols) + 1) * h;
    renderer.setViewport(x, y, w, h);
    renderer.setScissor(x, y, w, h);
    renderer.render(c.scene, camera);
  });
  document.title = "ready";
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
