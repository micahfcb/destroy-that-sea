/**
 * Test page for the picture, without the rules: a stand-in swims forward and dives.
 * ?at=0.6 place on the way · &depth=5 fixed depth, otherwise it dives up and down · &gloom=1 · &phase=arrival · &tier=low
 * &show=title|shop|map (map: &city=ice&locked=1) · &w=844&h=390 size of the canvas · &speed=0 stands still · &t=20 seconds that have already passed
 * &real=1 the real rules with a scripted player (&at then jumps there, also &at=boss) · &boss=octopus
 * &calm=1 the player does nothing, so that every film moment plays to its end
 * &look=storm another swimmer
 * &find=coin&gap=-1 swims on until a coin is that far ahead (&near metres to the side)
 * &real=1&at=boss&mouth=20&depth=3 the boss holds its mouth open that far ahead, at the height of the swimmer
 * &real=1&at=boss&stage=2&open=0.6 the fight as played, 0.6 s after the mouth opened in stage 2
 * &late=1 the large pieces only load during the swim, as in the game
 * &city=fireice a designed mix, with &theme=ice&next=volcano&mix=0.5 for one place of it · &next=ice&mix=0.5 any other mixed sea · &info=1 numbers. In the console: await bench(60).
 */
import type { BossId, CityId, PetId, Phase, PlainCity, Show, Swim, SwimSetup } from "../src/contract.ts";
import { AddEquation, CustomBlending, Group, Matrix4, OneFactor, Vector3, type Mesh, type Scene, type ShaderMaterial, type WebGLRenderer } from "three";
import { freshProgress, setupFor, themesOf } from "../src/game/progress.ts";
import { createSwim, pilot, skipTo, stepSwim } from "../src/sim/index.ts";
import { createScene } from "../src/scene/index.ts";
import { toy } from "../src/scene/kit.ts";
import { createCopies, loadModel } from "../src/scene/models.ts";

const query = new URLSearchParams(location.search), number = (name: string, other: number) => Number(query.get(name) ?? other);
const canvas = document.querySelector("canvas")!, info = document.querySelector("pre")!;
if (query.has("w")) { canvas.style.width = `${number("w", 1280)}px`; canvas.style.height = `${number("h", 800)}px`; }
info.hidden = !query.has("info");

const LENGTH = number("length", 1000), smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const city = (query.get("city") ?? "beach") as CityId, mix = themesOf(city), mixed = mix.length > 1;
const theme = (mixed ? query.get("theme") ?? mix[0] : city) as PlainCity, next = (query.get("next") ?? theme) as PlainCity;
// A designed mix brings its own themes and its two bosses, as in the game.
const setup: SwimSetup = mixed ? setupFor({ ...freshProgress(), won: ["beach"] }, city, number("seed", 4))
  : { city, themes: [...new Set([theme, next])], bosses: [(query.get("boss") ?? "puffer") as BossId], level: 0, seed: number("seed", 4), upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0 };
const real = query.has("real");
const swim: Swim = real ? createSwim(setup) : {
  setup, phase: (query.get("phase") ?? "swim") as Phase, phaseT: number("phaseT", 0), time: 0, length: LENGTH, progress: 0, gloom: 0, theme, nextTheme: next, themeMix: number("mix", 0),
  me: { x: number("x", 0), y: -3, z: number("at", 0) * LENGTH, vx: 0, vy: 0, speed: number("speed", 11), hearts: 3, safe: 0, breath: 1, stroke: 0 },
  things: [], bubbles: [], boss: null, pet: null, money: 0, bestChain: 0, retries: 0, events: [], goals: [],
};

if (real && query.has("at")) skipTo(swim, query.get("at") === "boss" ? "boss" : number("at", 0));

let held = false;
function step(dt: number) {
  if (held && swim.boss) {
    const { me, boss } = swim;
    me.y = -number("depth", 3); me.x = number("x", 0); me.vx = me.vy = 0; me.z += me.speed * dt; me.stroke = (me.stroke + dt * 0.8) % 1;
    swim.time += dt;
    Object.assign(boss, { act: "inhale", tell: false, actT: boss.actT + dt, x: me.x, y: me.y, z: me.z + number("mouth", 20), vx: 0, vy: 0, vz: me.speed, yaw: 0, pitch: 0 });
    boss.data[1] = 1;
    for (const part of boss.parts) if (part.name === "mouth") part.state = "open";
    return;
  }
  if (real) { stepSwim(swim, query.has("calm") ? { dx: 0, dy: 0, shoot: false } : pilot(swim, "strong"), dt); swim.me.hearts = 3; return; }
  const { me } = swim, oldX = me.x, oldY = me.y;
  swim.time += dt;
  swim.phaseT += dt;
  me.z += me.speed * dt;
  me.stroke = (swim.time * 0.8) % 1;
  me.x = query.has("x") ? number("x", 0) : Math.sin(swim.time * 0.5) * 5;
  // Goes up to the surface and down to the ground every 16 seconds.
  me.y = query.has("depth") ? -number("depth", 3) : -5.2 + Math.cos(swim.time * 0.39) * 4.85;
  if (swim.phase === "arrival") me.y += (-0.35 - me.y) * smooth(0, 2, swim.phaseT);
  if (dt > 0) { me.vx = (me.x - oldX) / dt; me.vy = (me.y - oldY) / dt; }
  swim.progress = Math.min(1, me.z / LENGTH);
  swim.gloom = query.has("gloom") ? number("gloom", 0) : smooth(0.3, 0.75, swim.progress);
}

// three.js tells development tools about each scene and renderer. The overdraw picture needs both.
let stageScene!: Scene, renderer!: WebGLRenderer;
// The name is put together, because the publish check reads two underscores around capitals as an unfilled template word.
const tools = new EventTarget();
Object.defineProperty(window, ["", "THREE_DEVTOOLS", ""].join("__"), { value: tools });
tools.addEventListener("observe", (event) => {
  const { detail } = event as CustomEvent;
  if (detail.isScene) stageScene = detail; else renderer = detail;
});

const scene = await createScene(canvas), what = query.get("show");
const show: Show | null = what === "map" ? { type: "map", city: (query.get("city") ?? "beach") as CityId, locked: query.has("locked") } : what === "title" ? { type: "title", look: "", flippers: 0 } : what === "shop" ? { type: "shop", look: "", bubbleLook: "", pet: query.get("pet") as PetId | null, flippers: 0, bubbles: 0 } : null;
scene.setReduced(query.has("reduced"));
// ?model=reef,boulder puts a part of a file from public/models beside the swimmer, near and far. Without a name: all parts in a row.
if (query.has("model")) {
  const [file, one] = query.get("model")!.split(","), model = await loadModel(file), row = new Group(), size = number("size", 1);
  (one ? [one, one, one] : model.names).forEach((name, i, all) => {
    const part = model.part(name), look = toy({ ...part.maps, mask: (query.get("mask") ?? "gloss") as "gloss", gloss: number("gloss", 0.5), through: number("through", 0), wakes: query.has("wakes"), glow: number("glow", 0) }), copies = createCopies(part, look, 1);
    const wide = part.size.max.x - part.size.min.x, x = one ? [-2.4, 2.4, 0][i] * wide * size : (i - (all.length - 1) / 2) * number("gap", 3), z = one ? [-3, -3, -30][i] : -3;
    copies.begin(); copies.put(new Matrix4().makeRotationY(number("turn", 0)).scale(new Vector3(size, size, size)).setPosition(x, number("y", -4), z)); copies.flush();
    row.add(copies.group);
  });
  stageScene.add(row);
}
// ?late=1 loads as the game does: the second half of the pieces only comes while the swim runs.
if (!query.has("late")) await Promise.all(["reef-rocks", "reef-deep"].map((file) => loadModel(file).catch(() => null)));
await scene.prepare(setup, query.get("look") ?? "", "", (part) => { info.textContent = `${Math.round(part * 100)}%`; });

let last = performance.now(), cost = 0, taken: { gaps: number[]; costs: number[] } | null = null;
function draw(dt: number) {
  const from = performance.now();
  if (show) scene.show(show, dt);
  else { step(dt); scene.draw(swim, swim.events, dt, 0); swim.events.length = 0; }
  cost = performance.now() - from;
}
if (query.has("mouth")) {
  for (let i = 0; i < 1200 && (!swim.boss || swim.phase !== "boss"); i++) { stepSwim(swim, { dx: 0, dy: 0, shoot: false }, 1 / 60); swim.me.hearts = 3; }
  swim.events.length = swim.bubbles.length = swim.things.length = 0;
  swim.boss!.actT = 0;
  held = true;
}
// Skips ahead in small steps, so that the camera has settled for a picture.
for (let t = number("t", 0); t > 0; t -= 1 / 30) draw(1 / 30);
// Swims on until something of this kind or skin is this near, for pictures of things that pass.
if (query.has("stage")) {
  // The scripted player fights until the boss opens its mouth in this stage, then a little longer.
  let open = 0;
  for (let i = 0; i < 12000 && open < number("open", 0.6); i++) {
    draw(1 / 60);
    const { boss } = swim;
    open = boss && boss.stage === number("stage", 0) && boss.parts.some((part) => part.state === "open") ? open + 1 / 60 : 0;
  }
}
if (query.has("find")) {
  const name = query.get("find"), gap = number("gap", 3);
  for (let i = 0; i < 6000 && !swim.things.some((t) => (t.kind === name || (t as { skin?: string }).skin === name) && t.z - swim.me.z < gap && Math.abs(t.x - swim.me.x) < number("near", 3)); i++) draw(1 / 60);
}

let frames = 0;
requestAnimationFrame(function loop(now) {
  const gap = now - last;
  last = now;
  if (!query.has("still")) draw(Math.min(0.05, gap / 1000));
  taken?.gaps.push(gap);
  taken?.costs.push(cost);
  if (frames++ % 20 === 0 && !info.hidden) info.textContent = `${JSON.stringify(scene.stats())}  gap ${gap.toFixed(1)} ms  script ${cost.toFixed(2)} ms  z ${swim.me.z.toFixed(0)}  gloom ${swim.gloom.toFixed(2)}`;
  requestAnimationFrame(loop);
});

/** Swims for some seconds and tells how even the frames were. */
async function bench(seconds: number) {
  taken = { gaps: [], costs: [] };
  await new Promise((done) => setTimeout(done, seconds * 1000));
  const { gaps, costs } = taken;
  taken = null;
  const rank = (list: number[], share: number) => +[...list].sort((a, b) => a - b)[Math.floor((list.length - 1) * share)].toFixed(2);
  return { frames: gaps.length, gap: { middle: rank(gaps, 0.5), p99: rank(gaps, 0.99), worst: rank(gaps, 1) }, script: { middle: rank(costs, 0.5), p99: rank(costs, 0.99), worst: rank(costs, 1) }, over20: gaps.filter((g) => g > 20).length, ...scene.stats() };
}
/** Draws frames back to back and waits for the graphics chip after each: the full cost of a frame, also in a hidden tab. */
async function cost60(seconds: number, every = 1 / 60) {
  const gl = canvas.getContext("webgl2")!, pixel = new Uint8Array(4), all: number[] = [], script: number[] = [], late: string[] = [];
  const built = () => `${renderer.info.programs?.length} programs, ${renderer.info.memory.geometries} shapes, ${renderer.info.memory.textures} pictures`, before = built();
  const rest = () => new Promise<void>((done) => { const c = new MessageChannel(); c.port1.onmessage = () => done(); c.port2.postMessage(0); });
  for (let t = 0; t < seconds; t += every) {
    const from = performance.now();
    draw(every);
    script.push(performance.now() - from);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    const ms = performance.now() - from;
    all.push(ms);
    if (ms > 16) late.push(`${ms.toFixed(1)} ms at z ${swim.me.z.toFixed(0)}`);
    await rest();
  }
  const rank = (list: number[], share: number) => +[...list].sort((a, b) => a - b)[Math.floor((list.length - 1) * share)].toFixed(2);
  return { frames: all.length, whole: [0.5, 0.95, 0.99, 1].map((r) => rank(all, r)), script: [0.5, 0.95, 0.99, 1].map((r) => rank(script, r)), lateCount: late.length, late: late.sort((a, b) => parseFloat(b) - parseFloat(a)).slice(0, 12), before, after: built(), ...scene.stats() };
}
/**
 * How many times each pixel is worked on, for solid and for see-through things. Every surface adds one step of gray.
 * Load the page again afterwards: this ruins the materials.
 */
function overdraw() {
  const STEP = 12, meshes: Mesh[] = [];
  stageScene.traverse((o) => { if ((o as Mesh).isMesh) meshes.push(o as Mesh); });
  for (const { material } of meshes) {
    const m = material as ShaderMaterial;
    m.fragmentShader = `void main() { gl_FragColor = vec4(vec3(${STEP}.0 / 255.0), 1.0); }`;
    Object.assign(m, { blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, needsUpdate: true });
  }
  renderer.setClearColor(0, 1);
  const count = (which: (m: ShaderMaterial) => boolean) => {
    for (const mesh of meshes) mesh.layers.set(which(mesh.material as ShaderMaterial) ? 0 : 5);
    draw(0);
    const gl = renderer.getContext(), { width, height } = canvas, data = new Uint8Array(width * height * 4);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, data);
    let sum = 0, most = 0;
    for (let i = 0; i < data.length; i += 4) { sum += data[i]; most = Math.max(most, data[i]); }
    return { layers: +(sum / STEP / (data.length / 4)).toFixed(2), most: most / STEP };
  };
  return { solid: count((m) => !m.transparent), clear: count((m) => m.transparent), ...scene.stats() };
}
/** A picture of the canvas as text. Works in a hidden tab, where a screenshot may wait forever. */
function snap() {
  draw(0);
  return canvas.toDataURL("image/jpeg", 0.92);
}
Object.assign(window, { snap, bench, cost60, overdraw, stageScene, scene, swim, ready: true });

/** Looks for scenery inside the space of the swimmer, corner by corner, at the places of the picture now. Ridges are meant to be there. */
Object.assign(window, { inTheWay() {
  const found: Record<string, number[]> = {}, at = new Vector3(), m = new Matrix4();
  stageScene.traverse((o) => {
    const mesh = o as Mesh & { count: number; instanceMatrix?: { array: Float32Array } };
    if (!mesh.instanceMatrix || o.parent?.parent?.name !== "scenery" || ["ridge", "pillar"].includes(o.name)) return;
    const p = mesh.geometry.attributes.position;
    for (let i = 0; i < mesh.count; i++) {
      m.fromArray(mesh.instanceMatrix.array, i * 16);
      let most = 0, z = 0;
      for (let k = 0; k < p.count; k += 2) {
        at.fromBufferAttribute(p as never, k).applyMatrix4(m);
        if (Math.abs(at.x) < 8.7 && at.y > -10.3) { const deep = Math.min(8.7 - Math.abs(at.x), at.y + 10.3); if (deep > most) { most = deep; z = -at.z; } }
      }
      if (most > 0.05) { const f = (found[o.name] ??= [0, 0, 0]); f[0]++; if (most > f[1]) { f[1] = Math.round(most * 100) / 100; f[2] = Math.round(z); } }
    }
  });
  return JSON.stringify(found);
} });
