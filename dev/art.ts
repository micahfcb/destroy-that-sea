/**
 * Takes the pictures of everything alive for the screens (fish, sharks, whale, boats, pets, shells, looks, boss) from the
 * models that swim in the game, so that a picture and its model can never differ. Open /dev/art.html with the dev server.
 * Each picture is a link: a click saves it, and it belongs into public/ui. Do this again after a model has changed.
 *   ?only=look-wave,boss-puffer   just these
 */
import { Matrix4, PerspectiveCamera, Scene, WebGLRenderer, type Object3D } from "three";
import type { Boss, Swimmer } from "../src/contract.ts";
import { createPuffer } from "../src/scene/bosses/puffer/part.ts";
import { Shoal, newPose, swimming } from "../src/scene/creatures/build/bend.ts";
import { loadAnimal } from "../src/scene/creatures/build/sculpted.ts";
import { CAST } from "../src/scene/creatures/cast/index.ts";
import { LOOKS } from "../src/scene/creatures/looks.ts";
import { createFigure, loadFigure } from "../src/scene/creatures/swimmer/figure.ts";
import { sea } from "../src/scene/kit.ts";
import type { Frame } from "../src/scene/parts.ts";
import { bossAt } from "./creatures-boss.ts";
import { setSea } from "./creatures-sea.ts";

const SIZE = 1024, DEEP = -3;
const only = new URLSearchParams(location.search).get("only")?.split(",");
const wanted = (name: string) => !only || only.includes(name);
const canvas = document.createElement("canvas");
const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(SIZE, SIZE, false);
renderer.setClearColor(0, 0);

const board = (size: number) => { const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d", { willReadFrequently: true })!; g.imageSmoothingQuality = "high"; return [c, g] as const; };

/** The square around everything that is drawn, with a little air. */
function around(): [x: number, y: number, wide: number] {
  const [, g] = board(SIZE);
  g.drawImage(canvas, 0, 0);
  const { data } = g.getImageData(0, 0, SIZE, SIZE);
  let left = SIZE, right = 0, top = SIZE, low = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 9) continue;
    const at = i >> 2, x = at % SIZE, y = Math.floor(at / SIZE);
    left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); low = Math.max(low, y);
  }
  const wide = Math.max(right - left, low - top) * 1.04;
  return [(left + right - wide) / 2, (top + low - wide) / 2, wide];
}

type View = { turn: number; up: number; /** Metres that fit into the picture. */ high: number; y?: number; whole?: boolean; size?: number; quality?: number };
/** From far away through a long lens, because near things fade out in the game. */
async function shoot(name: string, thing: Object3D, { turn, up, high, y = DEEP, whole = true, size = 160, quality = 0.8 }: View) {
  const lens = whole ? 32 : 8, far = high / 2 / Math.tan((lens * Math.PI) / 360), a = (turn * Math.PI) / 180;
  const scene = new Scene().add(thing), camera = new PerspectiveCamera(lens, 1, 0.1, 300);
  camera.position.set(Math.sin(a) * Math.cos(up) * far, y + Math.sin(up) * far, Math.cos(a) * Math.cos(up) * far);
  camera.lookAt(0, y, 0);
  setSea(0);
  sea.time.value = 2;
  sea.caustics.value = 0.3;
  renderer.render(scene, camera);
  const [x, top, wide] = whole ? around() : [0, 0, SIZE], [small, g] = board(size);
  g.drawImage(canvas, x, top, wide, wide, 0, 0, size, size);
  const link = document.createElement("a"), image = new Image();
  image.src = link.href = small.toDataURL("image/webp", quality);
  link.download = `${name}.webp`;
  link.append(image, name);
  document.body.append(link);
}

const place = new Matrix4().makeTranslation(0, DEEP, 0);
for (const kind of ["fish", "shark", "whale", "boat", "pet", "shell"]) {
  for (const [skin, s] of Object.entries(CAST[kind])) {
    const name = `${kind}-${skin}`;
    if (!wanted(name)) continue;
    const model = s.file ? await loadAnimal(s.file, s.light) : s.model!(1.4);
    const shoal = "maps" in model
      ? new Shoal(model.near, swimming(s.build, { vertexColors: false, gloss: 1, ...s.look, ...model.maps }), 1)
      : new Shoal(model.geometry(), swimming(s.build, s.look), 1);
    shoal.begin();
    shoal.put(place, Object.assign(newPose(), { wave: 0.07, lid: kind === "fish" || kind === "pet" ? -0.6 : 0, phase: 1.3 }));
    shoal.end();
    await shoot(name, shoal.mesh, { turn: kind === "shell" ? 0 : 48, up: 0.22, high: Math.max(...s.half) * 3.6 });
  }
}
for (const { id } of LOOKS) {
  if (!wanted(`look-${id}`)) continue;
  await loadFigure(id, 0, 0);
  const figure = createFigure(id, 0, 0, 1.4);
  const stand = { dt: 1 / 60, time: 1, stroke: 0, vx: 0, vy: 0, dive: 0, aim: 0, recoil: 0, tumble: -1, cheer: 0, stand: 1, leap: 0, limp: 0, reduced: false };
  for (let i = 0; i < 60; i++) figure.moves.pose(figure.skeleton, stand);
  figure.skeleton.solve();
  figure.mesh.position.y = DEEP;
  await shoot(`look-${id}`, figure.mesh, { turn: 20, up: 0.05, high: 1.02, y: -2.39, whole: false });
}
if (wanted("boss-puffer")) {
  const view = createPuffer(), me = { x: 0, y: DEEP, z: 0, speed: 0 } as Swimmer;
  await view.prepare();
  await view.load();
  let boss: Boss | null = null;
  for (let i = 0; i < 90; i++) {
    boss = Object.assign(bossAt(boss, me, "spikes", i / 60, 1 / 60, 0), { x: 0, y: DEEP, z: 0 });
    view.update(boss, { swim: { me, boss, bubbles: [], things: [] }, x: 0, y: DEEP, z: 0, lead: 0, dt: 1 / 60, time: 1 + i / 60, reduced: true, show: null } as unknown as Frame);
  }
  // Only the body, without the bubbles and signs around it.
  view.group.children.forEach((child, i) => { child.visible = i === 0; });
  await shoot("boss-puffer", view.group, { turn: 18, up: 0.1, high: 7.5, size: 320, quality: 0.76 });
}
document.title = "ready";
