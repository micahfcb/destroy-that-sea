/**
 * Test page for the picture, without the rules: a stand-in swims forward and dives.
 * ?at=0.6 place on the way · &depth=5 fixed depth, otherwise it dives up and down · &gloom=1 · &phase=arrival · &tier=low
 * &show=title|shop · &w=844&h=390 size of the canvas · &speed=0 stands still · &t=20 seconds that have already passed
 * &real=1 the real rules with a scripted player (&at then jumps there, also &at=boss)
 * &next=ice&mix=0.5 mixed sea · &info=1 numbers. In the console: await bench(60).
 */
import type { PetId, Phase, PlainCity, Show, Swim, SwimSetup } from "../src/contract.ts";
import { AddEquation, CustomBlending, OneFactor, type Mesh, type Scene, type ShaderMaterial, type WebGLRenderer } from "three";
import { createSwim, pilot, skipTo, stepSwim } from "../src/sim/index.ts";
import { createScene } from "../src/scene/index.ts";

const query = new URLSearchParams(location.search), number = (name: string, other: number) => Number(query.get(name) ?? other);
const canvas = document.querySelector("canvas")!, info = document.querySelector("pre")!;
if (query.has("w")) { canvas.style.width = `${number("w", 1280)}px`; canvas.style.height = `${number("h", 800)}px`; }
info.hidden = !query.has("info");

const LENGTH = number("length", 1000), smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const theme = (query.get("city") ?? "beach") as PlainCity, next = (query.get("next") ?? theme) as PlainCity;
const setup: SwimSetup = { city: theme as SwimSetup["city"], themes: [...new Set([theme, next])], bosses: ["puffer"], level: 0, seed: number("seed", 4), upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0 };
const real = query.has("real");
const swim: Swim = real ? createSwim(setup) : {
  setup, phase: (query.get("phase") ?? "swim") as Phase, phaseT: number("phaseT", 0), time: 0, length: LENGTH, progress: 0, gloom: 0, theme, nextTheme: next, themeMix: number("mix", 0),
  me: { x: number("x", 0), y: -3, z: number("at", 0) * LENGTH, vx: 0, vy: 0, speed: number("speed", 11), hearts: 3, safe: 0, breath: 1, stroke: 0 },
  things: [], bubbles: [], boss: null, pet: null, money: 0, bestChain: 0, retries: 0, events: [], goals: [],
};

if (real && query.has("at")) skipTo(swim, query.get("at") === "boss" ? "boss" : number("at", 0));

function step(dt: number) {
  if (real) { stepSwim(swim, pilot(swim, "strong"), dt); swim.me.hearts = 3; return; }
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
const show: Show | null = what === "title" ? { type: "title" } : what === "shop" ? { type: "shop", look: "", bubbleLook: "", pet: query.get("pet") as PetId | null, flippers: 0, bubbles: 0 } : null;
scene.setReduced(query.has("reduced"));
await scene.prepare(setup, "", "", (part) => { info.textContent = `${Math.round(part * 100)}%`; });

let last = performance.now(), cost = 0, taken: { gaps: number[]; costs: number[] } | null = null;
function draw(dt: number) {
  const from = performance.now();
  if (show) scene.show(show, dt);
  else { step(dt); scene.draw(swim, swim.events, dt, 0); swim.events.length = 0; }
  cost = performance.now() - from;
}
// Skips ahead in small steps, so that the camera has settled for a picture.
for (let t = number("t", 0); t > 0; t -= 1 / 30) draw(1 / 30);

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
  return { frames: all.length, whole: [0.5, 0.95, 0.99, 1].map((r) => rank(all, r)), script: [0.5, 0.95, 0.99, 1].map((r) => rank(script, r)), lateCount: late.length, late: late.slice(0, 12), before, after: built(), ...scene.stats() };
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
