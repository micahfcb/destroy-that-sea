/**
 * Takes the pictures of everything alive for the screens (fish, sharks, whale, boats, pets, shells, looks, boss) from the
 * models that swim in the game, so that a picture and its model can never differ. Open /dev/art.html with the dev server.
 * Each picture is a link: a click saves it, and it belongs into public/ui. Do this again after a model has changed.
 *   ?only=look-wave,boss-puffer   just these
 *   ?only=boss-puffer&size=1024   large, for the app icon (art/ui/icon.py)
 */
import { Matrix4, PerspectiveCamera, Scene, WebGLRenderer, type Object3D } from "three";
import type { BossId, PlainCity } from "../src/contract.ts";
import { createEel } from "../src/scene/bosses/eel/part.ts";
import { createGummywhale } from "../src/scene/bosses/gummywhale/part.ts";
import { createOctopus } from "../src/scene/bosses/octopus/part.ts";
import { createPuffer } from "../src/scene/bosses/puffer/part.ts";
import { createRoboshark } from "../src/scene/bosses/roboshark/part.ts";
import type { BossView } from "../src/scene/bosses/view.ts";
import { createWalrus } from "../src/scene/bosses/walrus/part.ts";
import { Shoal, newPose, swimming } from "../src/scene/creatures/build/bend.ts";
import { loadAnimal } from "../src/scene/creatures/build/sculpted.ts";
import { CAST } from "../src/scene/creatures/cast/index.ts";
import { LOOKS } from "../src/scene/creatures/looks.ts";
import { createFigure, loadFigure } from "../src/scene/creatures/swimmer/figure.ts";
import { sea } from "../src/scene/kit.ts";
import { uploadMaps } from "../src/scene/models.ts";
import type { Frame } from "../src/scene/parts.ts";
import { setSea } from "./creatures-sea.ts";
import { createSwim, pilot, stepSwim } from "../src/sim/index.ts";

const SIZE = 1024, DEEP = -3;
const ask = new URLSearchParams(location.search), only = ask.get("only")?.split(","), large = Number(ask.get("size"));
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

type View = { turn: number; up: number; /** Metres that fit into the picture. */ high: number; /** The middle of the picture. */ x?: number; y?: number; z?: number; whole?: boolean; size?: number; quality?: number; /** More light than in the deep, for a small picture on dark glass. */ light?: number };
/** From far away through a long lens, because near things fade out in the game. */
async function shoot(name: string, thing: Object3D, { turn, up, high, x = 0, y = DEEP, z = 0, whole = true, size = 160, quality = 0.8, light = 1 }: View) {
  const lens = whole ? 32 : 8, far = high / 2 / Math.tan((lens * Math.PI) / 360), a = (turn * Math.PI) / 180;
  const scene = new Scene().add(thing), camera = new PerspectiveCamera(lens, 1, 0.1, 300);
  camera.position.set(x + Math.sin(a) * Math.cos(up) * far, y + Math.sin(up) * far, z + Math.cos(a) * Math.cos(up) * far);
  camera.lookAt(x, y, z);
  setSea(0);
  sea.time.value = 2;
  sea.caustics.value = 0.3;
  renderer.render(scene, camera);
  const [left, top, wide] = whole ? around() : [0, 0, SIZE], [small, g] = board(large || size);
  g.filter = `brightness(${light}) saturate(1.08)`;
  g.drawImage(canvas, left, top, wide, wide, 0, 0, small.width, small.height);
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
  await shoot(`look-${id}`, figure.mesh, { turn: 20, up: 0.05, high: 1.02, y: -2.39, whole: false, size: 256 });
}
/** The bosses play their true fight up to a good moment, then stand still for the picture. `high` is metres. */
const BOSSES: Partial<Record<BossId, { city: PlainCity; view: () => BossView; act: string; at: number; high: number; turn: number; up?: number; /** Its body in the group. The rest is bubbles, lanes and signs. */ body: readonly number[]; light?: number }>> = {
  puffer: { city: "beach", view: createPuffer, act: "spikes", at: 1.4, high: 8, turn: 18, body: [0], light: 1.35 },
  walrus: { city: "ice", view: createWalrus, act: "idle", at: 0.2, high: 9, turn: 24, body: [0], light: 1.4 },
  octopus: { city: "pirate", view: createOctopus, act: "idle", at: 0.2, high: 14, turn: 14, body: [0, 1], light: 1.5 },
  eel: { city: "volcano", view: createEel, act: "weave", at: 1.2, high: 20, turn: 30, body: [1], light: 1.35 },
  roboshark: { city: "robot", view: createRoboshark, act: "idle", at: 0.3, high: 10, turn: 30, body: [0], light: 1.5 },
  gummywhale: { city: "candy", view: createGummywhale, act: "suckIn", at: 0.5, high: 19, turn: 26, body: [1] },
};
for (const [id, { city, view: create, act, at, high, turn, up = 0.1, body, light }] of Object.entries(BOSSES)) {
  if (!wanted(`boss-${id}`)) continue;
  const view = create(), dt = 1 / 60;
  view.setTier("high");
  await view.prepare();
  await view.load();
  const swim = createSwim({ city, themes: [city], bosses: [id as BossId], level: 0, seed: 3, upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0, atBoss: 0 });
  await uploadMaps(renderer, () => Promise.resolve());
  const camera = new PerspectiveCamera();
  for (let i = 0; i < 6000 && !(swim.boss?.act === act && swim.boss.actT >= at); i++) {
    stepSwim(swim, pilot(swim, "strong"), dt);
    swim.me.hearts = 3;
    swim.events.length = 0;
    if (swim.boss) view.update(swim.boss, { swim, x: swim.me.x, y: swim.me.y, z: swim.me.z, lead: 0, dt, time: swim.time, camera, reduced: true, show: null } as Frame);
  }
  const boss = swim.boss!;
  view.group.children.forEach((child, i) => { child.visible = body.includes(i); });
  await shoot(`boss-${id}`, view.group, { turn, up, high, x: boss.x, y: boss.y, z: swim.me.z - boss.z, size: 320, quality: 0.76, light });
}
document.title = "ready";
