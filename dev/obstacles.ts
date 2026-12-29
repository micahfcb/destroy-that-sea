/** Studio portraits of the actual obstacle parts. Select names with ?only=rotor,laser. */
import { Euler, Matrix4, OrthographicCamera, Quaternion, Scene, Vector3, WebGLRenderer } from "three";
import type { PlainCity, Thing } from "../src/contract.ts";
import { beach } from "../src/scene/cities/beach.ts";
import { candy } from "../src/scene/cities/candy.ts";
import { ice } from "../src/scene/cities/ice.ts";
import type { Placing } from "../src/scene/cities/look.ts";
import { pirate } from "../src/scene/cities/pirate.ts";
import { robot } from "../src/scene/cities/robot.ts";
import { volcano } from "../src/scene/cities/volcano.ts";
import { newPose, type Pose } from "../src/scene/creatures/build/bend.ts";
import { loadAnimal } from "../src/scene/creatures/build/sculpted.ts";
import { CAST } from "../src/scene/creatures/cast/index.ts";
import type { Species } from "../src/scene/creatures/cast/species.ts";
import { Herd } from "../src/scene/creatures/life/herd.ts";
import { glows, lamps, sea } from "../src/scene/kit.ts";
import type { Frame } from "../src/scene/parts.ts";
import { random } from "../src/scene/random.ts";
import { HAZARDS } from "../src/sim/cities/index.ts";
import { createSwim } from "../src/sim/index.ts";
import { setSea } from "./creatures-sea.ts";

const SIZE = 768, OUTPUT = 200;
const cities = { beach, ice, pirate, robot, volcano, candy };
const swim = createSwim({ city: "beach", themes: ["beach"], bosses: ["puffer"], seed: 1, level: 0, upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0 });
const renderer = new WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(SIZE, SIZE);
renderer.setClearColor(0, 0);
const camera = new OrthographicCamera(-40, 40, 40, -40, 0.1, 300);
const frame: Frame = { swim, camera, x: 0, y: -5, z: 0, lead: 0, time: 2, dt: 1 / 60, reduced: true, show: null };
const samples = new Map<string, Herd>();
const still = { nose: 1, long: 2, waves: 0 };
type Piece = { key: string; matrix: Matrix4; pose: Pose; species?: Species };
type Portrait = {
  turn?: number; up?: number; light?: number; fit?: number; alpha?: number; cutBlack?: boolean; feather?: boolean;
  pose?: Partial<Thing>;
};

const VIEWS: Record<string, Portrait> = {
  // Front enough to preserve the opening. Turn more where an object has no fixed passage.
  sandbank: { turn: 12, fit: .94, pose: { b: 3.2, hy: 4.1 } },
  crack: { turn: 14, fit: .92, pose: { b: 3.25 } },
  split: { turn: 12, up: .02, fit: .91, pose: { a: -4, b: 2.5 } },
  crust: { turn: 11, up: .035, fit: .91, pose: { a: -4.8, b: 2.5 } },
  slider: { turn: 15, fit: .92, pose: { b: 3.2 } },
  wreck: { turn: 7, up: -.025, fit: 1.5, feather: true, pose: { a: 0, b: -4, z: -8 } },
  wafer: { turn: 16, up: .08, fit: .92, pose: { b: -5.7, z: -8 } },
  laser: { turn: 16, up: .16, fit: .89, pose: { hx: 5.2, hy: 1.3, a: 1 } },
  "laser-open": { turn: 16, up: .16, fit: .89, pose: { hx: 5.2, hy: 1.3, a: 0 } },
  rotor: { turn: 18, up: .11, fit: .79, pose: { a: Math.PI / 4, b: 1 } },
  geyser: { turn: 28, up: .19, pose: { a: 0.95, hx: 1.55, hy: 4.6, y: -6.4 } },
  fizz: { turn: 24, up: .16, pose: { a: .94 } },
  smoke: { turn: 26, up: .17, light: 1.65 },
  current: { turn: 54, up: .22, alpha: 2.2, fit: .72, pose: { a: 2.2, b: .9 } },
  heatStream: { turn: 28, up: .05, light: 1.28, cutBlack: true, pose: { b: 4, hy: 5, hz: 2 } },
  syrup: { turn: 35 },
  surfboard: { turn: 50, up: .89, pose: { yaw: -.22 } },
  buoy: { turn: 32, up: .15 },
  iceberg: { turn: 37, pose: { id: 2 } },
  icicle: { turn: 33, fit: .7, pose: { a: .24 } },
  barrel: { turn: 23, up: .16, fit: .72, pose: { y: -3.5, a: 0 } },
  "barrel-open": { turn: 23, up: .16, fit: .72, pose: { x: -1.05, y: -3.16, a: -.76 } },
  cannonball: { turn: -4, pose: { vx: -3, vy: .4, vz: -9, a: 1 } },
  net: { turn: 22, up: .18, light: 1.26 },
  jelly: { turn: 30, up: .32, pose: { id: 4 } },
  lollipop: { turn: 26, up: .22, pose: { a: -4, b: 1.4 } },
  door: { turn: 25, up: .17, pose: { a: 3, hx: 2.4, hy: 4.6, hz: .4 } },
  lock: { turn: 31, up: .16, pose: { a: 2 } },
  jar: { turn: 23, up: .22, pose: { a: 3 } },
};

function obstacle(name: string, view: Portrait): Piece[] {
  const skin = name.replace(/-open$/, "");
  const kind = CAST.gate[skin] ? "gate" : "hazard";
  const key = `${kind}:${skin}`, species = CAST[kind][skin], [hx, hy, hz] = HAZARDS[skin]?.size ?? species.half;
  const thing: Thing = { id: 1, kind, skin, x: 0, y: -5, z: 0, vx: 0, vy: 0, vz: 0, hx, hy, hz, yaw: 0, pitch: 0, mood: "calm", moodT: 0, need: Infinity, a: 0, b: 1, ...view.pose };
  const pose = newPose(), pieces: Piece[] = [];
  const { x, y, z } = thing, place = new Matrix4();
  const put = (matrix: Matrix4, part = key) => pieces.push({ key: part, matrix: matrix.clone(), pose: { ...pose } });
  if (species.draw) species.draw(thing, { x, y, z, pose, frame, put });
  else if (skin === "sandbank") {
    // As in the swim, two copies put their straight edges against the gap.
    for (const side of [-1, 1]) put(place.makeRotationY(side === 1 ? 0 : Math.PI)
      .multiply(new Matrix4().makeScale(.53, thing.hy / 5, 1)).setPosition(side * thing.b, y - thing.hy, 0));
  } else put(place.makeRotationY(thing.yaw).setPosition(x, y, z));
  return skin === "rotor" ? pieces.filter((part) => part.key === key) : pieces;
}

function ridge(theme: PlainCity): Piece[] {
  const pieces: Piece[] = [], city = cities[theme], place = new Matrix4(), q = new Quaternion();
  const put = (name: string, x: number, z: number, options: Placing = {}) => {
    const prop = city.props[name];
    if (!prop) return false;
    const { y = 0, up = 0, size = 1, tall = size, thin = 1, yaw = 0, tilt = 0 } = options;
    const matrix = place.compose(new Vector3(x, y + up, z), q.setFromEuler(new Euler(tilt, yaw, 0, "YXZ")),
      new Vector3(size * thin, tall, size)).clone();
    const species: Species = { build: still, half: [1, 1, 1], room: 12, file: [prop.file, prop.part], look: prop.look };
    pieces.push({ key: `prop:${theme}:${name}`, matrix, pose: newPose(), species });
    return true;
  };
  city.ridge?.({ x: 1.2, y: 5.4, z: theme === "pirate" ? 4.1 : 1.5 }, random(4), put, (name) => !!city.props[name]);
  return pieces;
}

function studio(view: Portrait) {
  setSea(0.32);
  sea.fog.value.set(.002, .001, 240);
  sea.caustics.value = 0.36;
  sea.time.value = frame.time;
  sea.lightTop.value.multiplyScalar(1.12);
  sea.lightLow.value.multiplyScalar(1.24);
  sea.lightKey.value.multiplyScalar(1.26);
  sea.keyDir.value.set(-.45, .7, .55).normalize();
  sea.rim.value = 0.28;
  sea.curve.value.set(view.light ?? 1.17, 0.16, 1.10, 0);
  sea.screen.value.setScalar(1 / SIZE);
  sea.me.value.set(0, -5, 0);
  sea.lamp.value.set(0, -3, 7, 0.45);
  // Warm and close enough to bring out relief in the real textures.
  lamps.clear();
  glows.clear();
  lamps.add(-6, 4, 7, 24, 0xffe3bf, .4);
  lamps.add(6, -1, 8, 17, 0xa2e9ff, .3);
}

function canvas(w: number) {
  const pane = document.createElement("canvas");
  pane.width = pane.height = w;
  return pane.getContext("2d", { willReadFrequently: w === SIZE })!;
}

function bounds(view: Portrait): readonly [number, number, number] {
  const ctx = canvas(SIZE);
  ctx.drawImage(renderer.domElement, 0, 0);
  const { data } = ctx.getImageData(0, 0, SIZE, SIZE);
  let left = SIZE, top = SIZE, right = 0, bottom = 0;
  for (let i = 0; i < SIZE * SIZE; i++) {
    if (data[i * 4 + 3] < (view.alpha ? 8 : 20)) continue;
    const x = i % SIZE, y = Math.floor(i / SIZE);
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  if (right <= left || bottom <= top) throw new Error("Nothing drew");
  const width = Math.max(right - left, bottom - top) / (view.fit ?? .80);
  return [(left + right - width) / 2, (top + bottom - width) / 2, width];
}

function encode(view: Portrait): string {
  const result = canvas(OUTPUT);
  result.imageSmoothingQuality = "high";
  result.drawImage(renderer.domElement, 0, 0, OUTPUT, OUTPUT);
  if (view.alpha || view.cutBlack || view.feather) {
    const pixels = result.getImageData(0, 0, OUTPUT, OUTPUT);
    const { data } = pixels;
    for (let i = 0; i < data.length; i += 4) {
      // The additive lift normally shines over the sea. Make the black between its threads transparent.
      if (view.cutBlack) {
        const light = Math.max(data[i], data[i + 1], data[i + 2]);
        if (light < 5) { data[i + 3] = 0; continue; }
        data[i + 3] *= Math.pow(light / 255, .76);
        for (let j = i; j < i + 3; j++) data[j] *= 255 / light;
      } else {
        const x = (i / 4) % OUTPUT, edge = Math.min(x, OUTPUT - 1 - x);
        data[i + 3] *= view.feather ? Math.min(1, edge / 14) : view.alpha ?? 1;
      }
    }
    result.putImageData(pixels, 0, 0);
  }
  let quality = .84, data = result.canvas.toDataURL("image/webp", quality);
  while (data.length > 20_000 && quality > .44) data = result.canvas.toDataURL("image/webp", (quality -= .08));
  return data;
}

const pictures: Record<string, string> = {};
Object.assign(window, { pictures });
const query = new URLSearchParams(location.search).get("only")?.split(",");
const names = query && [...new Set(query.flatMap((name) => name.endsWith("-open") ? [name.replace(/-open$/, ""), name] : [name]))];
const all = [...Object.keys(HAZARDS), "door", "jar", "lock", "laser-open", "barrel-open", ...Object.keys(cities).map((city) => `ridge-${city}`)].filter((name) => name !== "ridge");
const frames = new Map<string, readonly [number, number, number]>();
for (const name of names ?? all) {
  try {
    const view = VIEWS[name] ?? {};
    studio(view);
    const scene = new Scene(), parts = name.startsWith("ridge-") ? ridge(name.slice(6) as PlainCity) : obstacle(name, view);
    const active = new Set<Herd>();
    for (const { key, matrix, pose, species } of parts) {
      let herd = samples.get(key);
      if (!herd) {
        const [kind, skin] = key.split(":");
        const model = species ?? CAST[kind][skin];
        herd = new Herd(model, model.file ? await loadAnimal(model.file, model.light) : undefined);
        samples.set(key, herd);
      }
      if (!active.has(herd)) { active.add(herd); herd.begin(); scene.add(herd.group); }
      herd.put(matrix, pose, 0);
    }
    for (const herd of active) herd.end();
    lamps.flush();
    const turn = (view.turn ?? 34) * Math.PI / 180, up = view.up ?? .23;
    // Thick walls start sinking as they pass z = 0. Keep the wreck and wafer on the approach side.
    const depth = view.pose?.z ?? 0;
    camera.position.set(Math.sin(turn) * Math.cos(up) * 53, Math.sin(up) * 53 - 5, Math.cos(turn) * Math.cos(up) * 53 + depth);
    camera.lookAt(0, -5, depth);
    camera.clearViewOffset();
    const solid = name.replace(/-open$/, "");
    if (!frames.has(solid)) {
      renderer.render(scene, camera);
      frames.set(solid, bounds(view));
    }
    const [left, top, wide] = frames.get(solid)!;
    // Render again with the portrait filling the canvas to preserve small details.
    const half = wide * 40 / SIZE;
    camera.left = camera.bottom = -half;
    camera.right = camera.top = half;
    const x = (left + wide / 2 - SIZE / 2) * 80 / SIZE, y = (SIZE / 2 - top - wide / 2) * 80 / SIZE;
    camera.updateMatrixWorld();
    camera.translateX(x);
    camera.translateY(y);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    const data = encode(view);
    camera.left = camera.bottom = -40;
    camera.right = camera.top = 40;
    camera.updateProjectionMatrix();
    pictures[name] = data;
    const link = document.createElement("a"), image = new Image();
    image.src = link.href = data;
    link.download = `obstacle-${name}.webp`;
    link.append(image, name);
    document.querySelector("main")!.append(link);
  } catch (error) { console.error(name, error); }
}
document.title = "ready";
