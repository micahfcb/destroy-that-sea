/**
 * Second half of the test page: the real engine with things that stand where the address says. Parameters:
 *   things  "kind:skin:x:y:ahead:mood:more" separated by ";", more is "a=1,b=2,t=0.5,yaw=1.5,hx=2,vx=1"
 *   boss    an act of the puffer boss, "puffUp" or "all" to run through a whole fight · at  seconds into the act
 *   events  "pop:x:y:ahead:chain" or any event of the contract, fired once each `every` seconds
 *   gloom   0 to 1 · zoom, lookx, looky  closer look · tier · look, bubble, pet, flip, bub · x, y  place of the swimmer
 *   real    the true rules with a scripted player from this share of the way on
 *   film    this many pictures of one swim in a sheet, `gap` seconds apart, `cols` in a row
 *   t       seconds that have passed already · still  draws only one frame · reduced
 */
import type { Kind, Mood, PetId, Phase, Swim, SwimEvent, SwimSetup, Thing } from "../src/contract.ts";
import type { PerspectiveCamera } from "three";
import { Object3D } from "three";
import { createSwim, pilot, skipTo, stepSwim } from "../src/sim/index.ts";
import { createBosses } from "../src/scene/bosses/index.ts";
import { createCreatures } from "../src/scene/creatures/index.ts";
import { createEngine } from "../src/scene/engine.ts";
import type { ScenePart } from "../src/scene/parts.ts";
import { actOf, bossAt } from "./creatures-boss.ts";

const SIZE: Partial<Record<Kind, readonly [number, number, number]>> = {
  fish: [0.55, 0.6, 0.9], shark: [0.95, 0.95, 2.6], whale: [3, 2.6, 8], boat: [1.7, 1.5, 4.5], coin: [0.4, 0.4, 0.15], chest: [0.8, 0.65, 0.6],
  heart: [0.5, 0.5, 0.3], shell: [0.75, 0.75, 0.5], clam: [2, 1.1, 1.6],
};
const HAZARD: Record<string, readonly [number, number, number]> = {
  surfboard: [0.75, 0.3, 2], beachball: [1.25, 1.25, 1.25], buoy: [0.9, 5, 0.9], sandbank: [10, 5, 1.3], ridge: [0.7, 5.6, 13],
};
const pairs = (text = "") => Object.fromEntries(text.split(",").filter(Boolean).map((x) => { const [k, v] = x.split("="); return [k, Number(v)]; }));

export async function stage(canvas: HTMLCanvasElement, q: URLSearchParams): Promise<void> {
  const num = (key: string, or: number) => (q.has(key) ? Number(q.get(key)) : or);
  const setup: SwimSetup = {
    city: "beach", themes: ["beach"], bosses: ["puffer"], level: 0, seed: num("seed", 4), pet: q.get("pet") as PetId | null, help: 0,
    upgrades: { flippers: num("flip", 0) as 0, bubbles: num("bub", 0) as 0 },
  };
  const real = q.has("real"), swim: Swim = createSwim(setup), { me } = swim;
  if (real) skipTo(swim, q.get("real") === "boss" ? "boss" : num("real", 0));
  else { me.x = num("x", 0); me.y = num("y", -4); me.z = num("z", 240); swim.phase = (q.get("phase") ?? "swim") as Phase; swim.gloom = num("gloom", 0); swim.length = 1000; swim.things = []; me.speed = num("speed", 0); }
  const from = me.z;

  const things = (q.get("things") ?? "").split(";").filter(Boolean).map((text, i): Thing => {
    const [kind, skin, x, y, ahead, mood = "calm", more] = text.split(":"), o = pairs(more) as Record<string, number>;
    const [hx, hy, hz] = kind === "hazard" ? HAZARD[skin] : SIZE[kind as Kind]!;
    return { id: i + 1, kind: kind as Kind, skin, x: +x, y: +y, z: from + +ahead, vx: 0, vy: 0, vz: 0, hx, hy, hz, yaw: 0, pitch: 0, mood: mood as Mood, moodT: o.t ?? 0, need: 3, a: 0, b: 3, ...o };
  });
  const events = (q.get("events") ?? "").split(";").filter(Boolean).map((text) => {
    const [type, x, y, ahead, more] = text.split(":"), [name, what] = type.split(".");
    const n = Number(more ?? 1);
    return { type: name, what, x: +x, y: +y, z: from + +ahead, id: 1, kind: q.get("kind") ?? "fish", chain: n, money: n * 4, tone: n, index: 0, by: "puffer", trick: "puff", boss: "puffer", skin: "" } as unknown as SwimEvent;
  });

  let camera: PerspectiveCamera | null = null;
  const lens: ScenePart = {
    group: new Object3D(), prepare() {}, setTier() {}, dispose() {},
    update(frame) {
      camera = frame.camera as PerspectiveCamera;
      const zoom = num("zoom", 1);
      if (zoom === 1) return;
      camera.setViewOffset(innerWidth, innerHeight, innerWidth * (0.5 - 0.5 / zoom + num("lookx", 0) / 2), innerHeight * (0.5 - 0.5 / zoom - num("looky", 0) / 2), innerWidth / zoom, innerHeight / zoom);
    },
  };
  const parts = [lens, ...createCreatures(), ...createBosses()];
  const scene = createEngine(canvas, parts);
  if (q.has("tier")) for (const part of parts) part.setTier(q.get("tier") as "low");
  scene.setReduced(q.has("reduced"));
  for (const part of parts) {
    const prepare = part.prepare.bind(part);
    part.prepare = async (...a) => { const t = performance.now(); await prepare(...a); console.log(part.group.name, Math.round(performance.now() - t), "ms"); };
  }
  const before = performance.now();
  await scene.prepare(setup, q.get("look") ?? "", q.get("bubble") ?? "");
  console.log("prepared in", Math.round(performance.now() - before), "ms");

  let clock = 0, next = num("first", 0.02);
  const every = num("every", 1e9);
  function draw(dt: number) {
    if (q.get("show") === "shop") return scene.show({ type: "shop", look: q.get("look") ?? "", bubbleLook: q.get("bubble") ?? "", pet: setup.pet, flippers: setup.upgrades.flippers, bubbles: setup.upgrades.bubbles }, dt);
    if (q.get("show") === "title") return scene.show({ type: "title" }, dt);
    if (real) { stepSwim(swim, pilot(swim, (q.get("hand") ?? "strong") as "strong"), dt); if (!q.has("mortal")) me.hearts = 3; }
    else {
      clock += dt;
      swim.time = clock;
      me.z += me.speed * dt;
      me.stroke = (clock * 0.9) % 1;
      swim.themeMix = 0;
      for (const t of things) { t.moodT += dt; t.x += t.vx * dt; t.y += t.vy * dt; }
      swim.things = things.filter((t) => t.mood !== "gone" || t.moodT < 0.35);
      if (setup.pet) swim.pet = { id: setup.pet, x: me.x + 1.6, y: me.y + 0.3, z: me.z + 0.6, busy: num("busy", 0), vx: 0, vy: 0, vz: me.speed };
      if (q.has("boss")) swim.boss = bossAt(swim.boss, me, ...actOf(q.get("boss")!, num("at", 0) + clock), dt, num("stage", 0));
      if (clock >= next) { next += every; swim.events.push(...events); }
    }
    scene.draw(swim, swim.events, dt, 0);
    swim.events.length = 0;
  }
  for (let t = num("t", 1); t > 0; t -= 1 / 60) draw(1 / 60);
  const stats = () => ({ ...scene.stats(), z: Math.round(me.z) });
  /** What the creatures alone add to the picture: the same moment with and without them. */
  function share() {
    draw(0);
    const all = scene.stats(), before = parts.map((p) => p.update);
    for (const part of parts) { part.group.visible = false; if (part !== lens) part.update = () => { part.group.visible = false; }; }
    draw(0);
    const rest = scene.stats();
    parts.forEach((part, i) => { part.group.visible = true; part.update = before[i]; });
    return { calls: all.calls - rest.calls, triangles: all.triangles - rest.triangles };
  }
  /** Swims for some seconds and keeps the largest share, and how long the creatures alone need in script. */
  function most(seconds: number) {
    const best = { calls: 0, triangles: 0, script: 0, worst: 0, frames: 0 }, mine = parts.filter((p) => p !== lens);
    let spent = 0;
    for (const part of mine) { const update = part.update.bind(part); part.update = (f) => { const t = performance.now(); update(f); spent += performance.now() - t; }; }
    for (let t = 0; t < seconds; t += 1 / 60) {
      spent = 0;
      draw(1 / 60);
      best.frames++; best.script += spent; best.worst = Math.max(best.worst, spent);
      if (best.frames % 20) continue;
      const s = share();
      best.calls = Math.max(best.calls, s.calls); best.triangles = Math.max(best.triangles, s.triangles);
    }
    return { ...best, script: +(best.script / best.frames).toFixed(3), worst: +best.worst.toFixed(2), z: Math.round(me.z), tier: scene.stats().tier };
  }
  Object.assign(window, { stats, swim, draw, parts, share, most });
  if (q.has("most")) document.querySelector("#tags")!.innerHTML = `<span style="left:0;top:0;background:#000">${JSON.stringify(most(num("most", 20)))}</span>`;
  if (q.has("film")) {
    const count = num("film", 12), cols = num("cols", 4), sheet = document.createElement("canvas"), rows = Math.ceil(count / cols);
    sheet.width = innerWidth; sheet.height = innerHeight;
    sheet.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh";
    const g = sheet.getContext("2d")!, w = innerWidth / cols, h = innerHeight / rows;
    for (let i = 0; i < count; i++) {
      for (let t = num("gap", 0.4); t > 0; t -= 1 / 60) draw(1 / 60);
      g.drawImage(canvas, (i % cols) * w, Math.floor(i / cols) * h, w, h);
    }
    document.body.append(sheet);
    document.title = "ready";
    return;
  }
  let last = performance.now();
  if (!q.has("still")) requestAnimationFrame(function loop(now) { draw(Math.min(0.05, (now - last) / 1000)); last = now; requestAnimationFrame(loop); });
  document.title = "ready";
}
