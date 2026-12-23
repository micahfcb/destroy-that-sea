/**
 * Test page for one boss in the finished picture, with the true rules and a scripted player.
 *   ?boss=walrus · &city=ice · &tier=low · &hand=strong|average|weak · &seed=3
 * It waits. In the console:
 *   await film("chargeUp:1.2,charge:0.5,2/tired:1", 3)   one sheet, 3 pictures in a row. "2/tired:1" is stage 2, act tired, 1 s after its start
 *   await strip("charge", 0, 1.4, 8, 4)                  one act as 8 pictures from 0 to 1.4 s
 *   await around("idle", 0.2, [0, 40, 90])               the boss alone from these sides
 *   await film("!bossHurt:0.1,!bounce:0.05")             0.1 s after an event of the rules instead of an act
 *   await fight()                                        whole fights, one won and one lost, with every error that they caused
 *   await cost()                                          triangles and draw calls of the boss alone, the most of a whole fight
 *   play()                                                runs by itself
 * Both sheets come back as text of a JPEG.
 */
import { CylinderGeometry, Mesh, PerspectiveCamera, Vector3, type Object3D, type Scene, type WebGLRenderer } from "three";
import type { BossId, PlainCity, Swim, SwimSetup } from "../src/contract.ts";
import { createScene } from "../src/scene/index.ts";
import { toy } from "../src/scene/kit.ts";
import { createSwim, pilot, skipTo, stepSwim } from "../src/sim/index.ts";

const query = new URLSearchParams(location.search), canvas = document.querySelector("canvas")!;
const boss = (query.get("boss") ?? "walrus") as BossId, city = (query.get("city") ?? "ice") as PlainCity, hand = (query.get("hand") ?? "strong") as "strong";
let stageScene!: Scene, renderer!: WebGLRenderer;
const tools = new EventTarget();
Object.defineProperty(window, ["", "THREE_DEVTOOLS", ""].join("__"), { value: tools });
tools.addEventListener("observe", (event) => { const { detail } = event as CustomEvent; if (detail.isScene) stageScene = detail; else renderer = detail; });

const setup = (stage?: number): SwimSetup => ({
  city, themes: [city], bosses: [boss], level: 0, seed: Number(query.get("seed") ?? 3), upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0,
  ...(stage !== undefined && { atBoss: stage as 0 }),
});
const scene = await createScene(canvas);
await scene.prepare({ ...setup(), atBoss: 0 }, "", "");
let swim: Swim = createSwim(setup());

/** Stand-ins for the icebergs, only while the city has none of its own. */
const ice = toy({ color: 0x9fd8ec, gloss: 1, grain: 0.3, rim: 0x9ff4ff }), bergs = Array.from({ length: 6 }, (_, i) => {
  const g = new CylinderGeometry(0.8, 1, 2, 7, 6), p = g.attributes.position;
  for (let k = 0; k < p.count; k++) { const a = Math.round(p.getY(k) * 3) * 2.1 + i, r = 0.85 + 0.15 * Math.sin(a + Math.atan2(p.getZ(k), p.getX(k)) * 2); p.setX(k, p.getX(k) * r); p.setZ(k, p.getZ(k) * r); }
  g.deleteAttribute("uv");
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  const m = new Mesh(flat, ice);
  m.visible = false; m.frustumCulled = false;
  return m;
});
if (!query.has("noice")) stageScene.add(...bergs);
function standIns() {
  const all = swim.things.filter((t) => t.kind === "hazard" && t.skin === "iceberg" && t.mood !== "gone");
  bergs.forEach((m, i) => { const t = all[i]; m.visible = !!t; if (t) { m.position.set(t.x, t.y, swim.me.z - t.z); m.scale.set(t.hx, t.hy, t.hz); } });
}

let mortal = false, shooting = false, player: "strong" | "average" | "weak" = hand;
/** How long ago each event was. */
const since = new Map<string, number>();
function step(dt = 1 / 60) {
  const input = pilot(swim, player);
  if (shooting && swim.boss?.act !== "tired") input.shoot = swim.time % 0.3 < 0.15;
  stepSwim(swim, input, dt);
  if (!mortal) swim.me.hearts = 3;
  for (const [name, t] of since) since.set(name, t + dt);
  for (const e of swim.events) if (e.type !== "bounce" || (e.by !== "swimmer" && swim.boss && Math.hypot(e.x - swim.boss.x, e.y - swim.boss.y, e.z - swim.boss.z) < 4)) since.set(e.type, 0);
  standIns();
  scene.draw(swim, swim.events, dt, 0);
  swim.events.length = 0;
}
const rest = () => new Promise<void>((done) => { const c = new MessageChannel(); c.port1.onmessage = () => done(); c.port2.postMessage(0); });
/** Swims on until this act of this stage is this old. A new fight begins when the moment has passed. */
async function seek(stage: number | null, act: string, at: number) {
  since.clear();
  shooting = act === "!bounce";
  const found = () => act[0] === "!" ? swim.boss && (stage === null || swim.boss.stage === stage) && (since.get(act.slice(1)) ?? -1) >= at : swim.boss && swim.boss.act === act && (stage === null || swim.boss.stage === stage) && swim.boss.actT >= at && swim.boss.actT < at + 0.12;
  for (let i = 0; i < 9000; i++) {
    step();
    if (found()) return true;
    if (swim.phase === "arrival" || swim.phase === "lost" || swim.boss === null && i > 1500) begin(stage ?? 0);
    if (i % 120 === 0) await rest();
  }
  return false;
}
function begin(stage?: number) { swim = createSwim(setup(stage)); if (stage === undefined) skipTo(swim, "boss"); }
begin();

function sheet(count: number, cols: number) {
  const s = document.createElement("canvas"), w = count === 1 ? 1280 : Math.round(2000 / cols), h = Math.round(w * 0.625);
  s.width = w * Math.min(cols, count); s.height = h * Math.ceil(count / cols);
  const g = s.getContext("2d")!;
  return { s, add(i: number, name: string) {
    const x = (i % cols) * w, y = Math.floor(i / cols) * h;
    scene.draw(swim, [], 0, 0);
    g.drawImage(canvas, x, y, w, h);
    g.fillStyle = "#fff"; g.font = "15px system-ui"; g.fillText(name, x + 8, y + 18);
  } };
}
async function film(list: string, cols = 3) {
  const all = list.split(","), { s, add } = sheet(all.length, cols);
  for (const [i, text] of all.entries()) {
    const [a, b] = text.split("/"), stage = b === undefined ? null : Number(a), [act, at] = (b ?? a).split(":");
    if (stage !== null && swim.boss?.stage !== stage) begin(stage);
    const ok = await seek(stage, act, Number(at));
    add(i, `${ok ? "" : "NOT FOUND "}${text}`);
  }
  return s.toDataURL("image/jpeg", 0.9);
}
async function strip(act: string, from: number, to: number, count: number, cols = 4, stage: number | null = null) {
  const { s, add } = sheet(count, cols);
  if (stage !== null) begin(stage);
  await seek(stage, act, from);
  for (let i = 0; i < count; i++) {
    add(i, `${swim.boss?.act} ${swim.boss?.actT.toFixed(2)}`);
    for (let t = (to - from) / Math.max(1, count - 1); t > 0; t -= 1 / 60) step(Math.min(t, 1 / 60));
  }
  return s.toDataURL("image/jpeg", 0.9);
}
/** The boss alone from other sides: the same moment, a camera of its own. turns: degrees, 0 is the front. */
async function around(act: string, at: number, turns: number[], cols = 3, stage: number | null = null, wide = 6, up = 0.12) {
  const all = document.createElement("canvas"), w = Math.round(1800 / cols), h = Math.round(w * 0.9), g = all.getContext("2d")!;
  all.width = w * cols; all.height = h * Math.ceil(turns.length / cols);
  if (act) await seek(stage, act, at);
  const { boss: b, me } = swim, camera = new PerspectiveCamera(30, 1280 / 800, 0.1, 200), aim = new Vector3(b!.x, b!.y, me.z - b!.z);
  turns.forEach((turn, i) => {
    scene.draw(swim, [], 0, 0);
    const a = turn * Math.PI / 180, far = wide / 2 / Math.tan(Math.PI / 12);
    camera.position.set(aim.x + Math.sin(a) * Math.cos(up) * far, aim.y + Math.sin(up) * far, aim.z + Math.cos(a) * Math.cos(up) * far);
    camera.lookAt(aim);
    camera.updateMatrixWorld();
    renderer.setRenderTarget(null);
    renderer.render(stageScene, camera);
    g.drawImage(canvas, 90 * canvas.width / 1280, 0, canvas.width - 180 * canvas.width / 1280, canvas.height, (i % cols) * w, Math.floor(i / cols) * h, w, h);
  });
  return all.toDataURL("image/jpeg", 0.92);
}
const faults: string[] = [];
addEventListener("error", (e) => faults.push(e.message));
addEventListener("unhandledrejection", (e) => faults.push(String(e.reason)));
for (const name of ["error", "warn"] as const) { const old = console[name]; console[name] = (...all: unknown[]) => { faults.push(`${name}: ${all.join(" ").slice(0, 300)}`); old(...all); }; }
/** One fight from the first act to a win, and one without any skill until the last heart is gone. */
async function fight() {
  const out: unknown[] = [], shown = () => { let on = false; stageScene.traverseVisible((o) => { on ||= o.name === boss; }); return on; };
  for (const [who, dies] of [["strong", false], ["weak", true]] as const) {
    player = who; mortal = dies; faults.length = 0;
    begin(dies ? 2 : undefined);
    const acts = new Set<string>(), t0 = performance.now();
    let i = 0, met = false;
    for (; i < 60 * 240; i++) {
      if (dies) swim.me.hearts = Math.min(swim.me.hearts, 1);
      step();
      if (swim.boss) { met = true; acts.add(swim.boss.act); }
      if (swim.phase === "lost" || (met && !swim.boss)) break;
      if (i % 120 === 0) await rest();
    }
    const phase = swim.phase;
    for (let k = 0; k < 90; k++) step();
    out.push({ who, phase, seconds: Math.round(i / 60), acts: [...acts].join(" "), bossLeft: !!swim.boss, stillDrawn: shown(), msPerStep: +((performance.now() - t0) / (i + 90)).toFixed(2), faults: [...new Set(faults)].slice(0, 5) });
  }
  // Another fight right after a loss must begin clean.
  begin(0); step();
  out.push({ again: swim.boss?.act, drawn: shown(), faults: faults.length });
  player = hand; mortal = false;
  return JSON.stringify(out);
}
/** The most of a whole fight, counted from what the boss shows. */
async function cost() {
  let group: Object3D | undefined;
  stageScene.traverse((o) => { if (o.name === boss) group = o; });
  const most = { calls: 0, triangles: 0, act: "" };
  for (let stage = 0; stage < 3; stage++) {
    begin(stage);
    for (let i = 0; i < 60 * 45 && swim.phase !== "arrival"; i++) {
      step();
      if (i % 15 || !group?.visible) continue;
      let calls = 0, triangles = 0;
      group.traverseVisible((o) => {
        const m = o as Mesh & { count?: number };
        if (!m.isMesh || m.count === 0) return;
        const g = m.geometry as Mesh["geometry"] & { instanceCount?: number };
        calls++;
        const many = m.count ?? (Number.isFinite(g.instanceCount) ? g.instanceCount! : 1);
        triangles += ((g.index?.count ?? g.attributes.position?.count ?? 0) / 3) * many;
      });
      if (triangles > most.triangles) { most.triangles = triangles; most.act = swim.boss?.act ?? ""; }
      most.calls = Math.max(most.calls, calls);
      if (i % 120 === 0) await rest();
    }
  }
  return JSON.stringify({ boss: most, all: scene.stats() });
}
function play() { let last = performance.now(); requestAnimationFrame(function loop(now) { step(Math.min(0.05, (now - last) / 1000)); last = now; requestAnimationFrame(loop); }); }
Object.assign(window, { film, strip, around, cost, fight, play, step, seek, begin, scene, renderer, stageScene, swim: () => swim, ready: true });
document.title = "ready";
