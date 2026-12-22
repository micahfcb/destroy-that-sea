/** Test page for the sound: play everything by hand, or measure the real Web Audio graph offline. */
import type { BossId, Phase, PlainCity, Swim, SwimEvent, Thing, UiSound } from "../src/contract.ts";
import { BOSS_SOUNDS } from "../src/audio/bosses/index.ts";
import { CITIES } from "../src/audio/cities/index.ts";
import { Director } from "../src/audio/director.ts";
import { createAudio } from "../src/audio/index.ts";
import { Loader } from "../src/audio/loader.ts";
import { Mixer } from "../src/audio/mixer.ts";
import { Conductor } from "../src/audio/music/conductor.ts";
import { type EffectId, EFFECTS, jobsFor } from "../src/audio/sounds.ts";
import { loudness, peak } from "../src/audio/synth/loudness.ts";
import { RATE } from "../src/audio/synth/strip.ts";
import { MOODS, bands, longestSilence } from "./audio-measure.ts";

const $ = (id: string) => document.getElementById(id)!;
const cities = Object.keys(CITIES) as PlainCity[];
const spot = { x: 3, y: -4, z: 25 };
const shark = { ...spot, id: 1, kind: "shark" as const, skin: "blue" };
const bosses = Object.keys(BOSS_SOUNDS) as BossId[];
let boss: BossId = "puffer";

const swim = {
  setup: { city: "beach", themes: ["beach"], bosses: [boss], level: 0, seed: 1, upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0 },
  phase: "swim", phaseT: 0, time: 0, length: 1000, progress: 0, gloom: 0, theme: "beach", nextTheme: "beach", themeMix: 0,
  me: { x: 0, y: -4, z: 0, vx: 0, vy: 0, speed: 11, hearts: 3, safe: 0, breath: 1, stroke: 0 },
  things: [], bubbles: [], boss: null, pet: null, money: 0, bestChain: 0, retries: 1, events: [], goals: [],
} as Swim;

// ---- by hand ----

const audio = createAudio();
const button = (into: string, name: string, act: () => void) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = act;
  $(into).append(b);
};
const slider = (name: string, max: number, step: number, set: (v: number) => void, start = 0) => {
  const label = document.createElement("label"), input = document.createElement("input");
  Object.assign(input, { type: "range", min: "0", max: String(max), step: String(step), value: String(start) });
  label.append(name, input);
  input.oninput = () => set(Number(input.value));
  $("swim").append(label);
};
const choice = (name: string, options: readonly string[], set: (v: string) => void) => {
  const label = document.createElement("label"), select = document.createElement("select");
  for (const o of options) select.add(new Option(o));
  label.append(name, select);
  select.onchange = () => set(select.value);
  $("swim").append(label);
};

let running: Swim | null = swim, music = true, effects = true, paused = false;
choice("Phase", ["swim", "menu", "start", "bossIntro", "boss", "bossOut", "arrival", "lost"], (v) => {
  running = v === "menu" ? null : swim;
  if (v !== "menu") swim.phase = v as Phase;
});
slider("Gloom", 1, 0.01, (v) => (swim.gloom = v));
slider("Depth in metres", 10, 0.1, (v) => (swim.me.y = -0.35 - v), 4);
choice("Boss", bosses, (v) => { boss = v as BossId; swim.setup.bosses = [boss]; });
slider("Boss stage", 2, 1, (v) => (swim.boss = { x: 0, y: -4, z: 20, stage: v } as Swim["boss"]));
const setCities = (tune: string, other: string) => {
  swim.theme = swim.nextTheme = tune as PlainCity;
  swim.setup.themes = tune === other ? [swim.theme] : [swim.theme, other as PlainCity];
};
let first = "beach", second = "beach";
choice("City", cities, (v) => setCities((first = v), second));
choice("Mixed with", cities, (v) => setCities(first, (second = v)));
choice("Company", ["nobody", "shark", "angry shark", "boat", "whale"], (v) => {
  const kind = v.split(" ").at(-1) as Thing["kind"];
  swim.things = v === "nobody" ? [] : [{ ...shark, kind, x: 4, mood: v.startsWith("angry") ? "attack" : "calm", moodT: 0 } as Thing];
});

/** The acts and hazards that the city workers are asked to use, see the READMEs in src/audio. */
const OWN_ACTS: [BossId, string, boolean][] = [
  ["walrus", "roar", true], ["walrus", "charge", true], ["walrus", "iceCrash", false], ["walrus", "armorCrack", false],
  ["octopus", "armSwing", true], ["octopus", "slam", true], ["octopus", "ink", true], ["octopus", "armTrapped", false],
  ["eel", "chase", true], ["eel", "bite", true], ["eel", "rockFall", true],
  ["roboshark", "launch", true], ["roboshark", "lockOn", true], ["roboshark", "rocketBack", false], ["roboshark", "overload", false],
  ["gummywhale", "swallow", true], ["gummywhale", "squirt", true], ["gummywhale", "heartPop", false], ["gummywhale", "burpOut", false],
];
const HAZARDS = ["buoy", "crack", "iceberg", "cannonball", "rope", "fallingRock", "laserGate", "rotor", "fizzFountain"];

const happen: Record<string, () => SwimEvent[]> = {
  splash: () => [{ type: "splash" }],
  shoot: () => [{ type: "shoot", ...spot, z: 2 }],
  empty: () => [{ type: "empty" }],
  bounce: () => [{ type: "bounce", ...spot }],
  slow: () => [{ ...shark, type: "slow" }],
  trap: () => [{ ...shark, type: "trap" }],
  escape: () => [{ ...shark, type: "escape" }],
  "pop chain of 4": () => [1, 2, 3, 4].map((chain) => ({ ...shark, kind: "fish", type: "pop", chain, money: 5 })),
  "pop shark": () => [{ ...shark, type: "pop", chain: 1, money: 20 }],
  "5 coins": () => [1, 2, 3, 4, 5].map(() => ({ type: "coin", ...spot, money: 1 })),
  chest: () => [{ type: "chest", ...spot, money: 30 }],
  heart: () => [{ type: "heart", ...spot }],
  near: () => [{ type: "near", id: 1, kind: "shark" }],
  "warn shark": () => [{ ...shark, type: "warn" }],
  "warn hazard": () => [{ ...shark, type: "warn", kind: "hazard", skin: "surfboard" }],
  "warn boat": () => [{ ...shark, type: "warn", kind: "boat" }],
  "warn whale": () => [{ ...shark, type: "warn", kind: "whale" }],
  hit: () => [{ type: "hit", by: "shark", ...spot, skin: "blue" }],
  saved: () => [{ type: "saved", by: "puffer" }],
  "boss comes": () => [{ type: "bossIntro", boss }],
  ...Object.fromEntries(["puffUp", "gulp", "curl", "spikes", "inhale", "roll"].map((act, i) =>
    [`boss: ${act}`, () => [{ type: "bossAct", boss, act, tell: i < 3 }] as SwimEvent[]])),
  ...Object.fromEntries(OWN_ACTS.map(([who, act, tell]) => [`${who}: ${act}`, () => [{ type: "bossAct", boss: who, act, tell }] as SwimEvent[]])),
  ...Object.fromEntries(HAZARDS.map((skin) => [`warn ${skin}`, () => [{ ...shark, type: "warn", kind: "hazard", skin }] as SwimEvent[]])),
  ...Object.fromEntries([0, 1, 2, 3].flatMap((tone) => (["sing", "right"] as const).map((what) => [`shell ${tone} ${what}`, () => [{ type: "song", what, tone, ...spot }] as SwimEvent[]]))),
  ...Object.fromEntries((["wrong", "open", "shut"] as const).map((what) => [`shells ${what}`, () => [{ type: "song", what, tone: 0, ...spot }] as SwimEvent[]])),
  clever: () => [{ type: "clever", trick: "rock", ...spot }],
  goal: () => [{ type: "goal", index: 1 }],
  "boss hurt": () => [{ type: "bossHurt", boss, part: "mouth", ...spot }],
  "boss stage": () => [{ type: "bossStage", boss }],
  "boss leaves": () => [{ type: "bossOut", boss }],
  arrive: () => [{ type: "arrive", money: 100 }],
  lost: () => [{ type: "lost", by: "shark", skin: "blue" }],
};
for (const [name, events] of Object.entries(happen)) {
  button("events", name, () => {
    // A chain spreads over time in the game, so it does here.
    if (name.startsWith("pop chain")) events().forEach((e, i) => setTimeout(() => audio.events([e], swim), i * 160));
    else audio.events(events(), swim);
  });
}
let shooting = 0;
button("events", "a song of four shells", () =>
  [0, 2, 1, 3].forEach((tone, i) => setTimeout(() => audio.events([{ type: "song", what: "sing", tone, ...spot }], swim), i * 650)));
button("events", "hold the bubble button", () => {
  clearInterval(shooting);
  shooting = shooting ? 0 : window.setInterval(() => audio.events(happen.shoot(), swim), 1000 / 4.5);
});
for (const s of ["tap", "back", "buy", "no", "open", "win", "count"] as UiSound[]) button("screens", s, () => audio.ui(s));

const buffers = new Map<string, AudioBuffer>();
let drawn = 0, single: AudioContext | null = null;
const started = performance.now();
const loader = new Loader((id, data) => {
  const buffer = new AudioBuffer({ length: data.length, sampleRate: RATE, numberOfChannels: 1 });
  buffer.copyToChannel(data, 0);
  buffers.set(id, buffer);
  drawn = performance.now() - started;
});
loader.load("shared");
for (const set of [...cities, ...bosses]) loader.load(set);
for (const id of [...jobsFor("shared"), ...[...cities, ...bosses].flatMap(jobsFor)].map((job) => job[0]))
  button("sounds", id, () => {
    single ??= new AudioContext();
    const source = single.createBufferSource();
    source.buffer = buffers.get(id) ?? null;
    source.connect(single.destination);
    source.start();
  });

$("start").onclick = () => audio.unlock();
$("music").onclick = () => audio.setMusic((music = !music));
$("effects").onclick = () => audio.setEffects((effects = !effects));
$("pause").onclick = () => audio.pause((paused = !paused));
let last = performance.now();
requestAnimationFrame(function step(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  swim.me.stroke = (swim.me.stroke + dt * 0.9) % 1;
  audio.frame(running, dt);
  requestAnimationFrame(step);
});

// ---- measuring ----

type Result = { name: string; loud: number; rms: number; peak: number; silence: number; voices: number; bands: number[]; load: number };

/** Runs the real desk in an offline context that stops every 0.1 s, as the timer does in the game. */
async function record(name: string, seconds: number, rate: number,
  each: (mixer: Mixer, director: Director, now: number) => void): Promise<Result> {
  const ctx = new OfflineAudioContext(2, seconds * rate, rate), mixer = new Mixer(ctx, buffers), director = new Director(mixer);
  let voices = 0;
  mixer.switches(true, true, true, 0.001);
  each(mixer, director, 0);
  for (let t = 0.1; t < seconds; t += 0.1)
    void ctx.suspend(t).then(() => {
      each(mixer, director, t);
      voices = Math.max(voices, mixer.playing);
      void ctx.resume();
    });
  const start = performance.now(), out = await ctx.startRendering(), load = (performance.now() - start) / (seconds * 1000);
  const left = out.getChannelData(0), right = out.getChannelData(1), mid = left.map((v, i) => (v + right[i]) / 2);
  let sum = 0;
  for (const v of mid) sum += v * v;
  return {
    name, loud: loudness(mid, rate), rms: 10 * Math.log10(sum / mid.length + 1e-12), peak: Math.max(peak(left), peak(right)),
    silence: longestSilence(mid.subarray(rate * 0.7), rate), voices, bands: bands(mid, rate), load,
  };
}

const musicOf = (mood: string, tune: PlainCity = "beach", groove = tune) => {
  const conductor = new Conductor();
  conductor.play(tune, groove);
  Object.assign(conductor.wish, MOODS[mood]);
  Object.assign(conductor.feel, MOODS[mood]);
  return (mixer: Mixer) => conductor.tick(mixer);
};

async function measureAll(rate = 48000): Promise<Result[]> {
  const all: Result[] = [];
  all.push(await record("nothing", 20, rate, () => {}));
  for (const mood of Object.keys(MOODS)) all.push(await record(mood, 30, rate, musicOf(mood)));
  for (const city of cities.slice(1))
    for (const mood of ["beach", "deep", "boss stage 3", "city"]) all.push(await record(`${city}, ${mood}`, 30, rate, musicOf(mood, city)));
  for (const [tune, groove] of [["ice", "volcano"], ["candy", "pirate"], ["robot", "volcano"], ["beach", "robot"]] as [PlainCity, PlainCity][])
    all.push(await record(`${tune} + ${groove}`, 30, rate, musicOf("beach", tune, groove)));
  // The chase: how it sounds far away and close.
  for (const [name, z] of [["eel far", 38], ["eel close", 4]] as const) {
    const chase = { ...swim, boss: { id: "eel", x: 0, y: -4, z, stage: 0, act: "chase", actT: 0, actLong: 5, left: 1 } } as Swim;
    all.push(await record(name, 4, rate, (_m, director) => director.look(chase)));
  }
  for (const [name, events] of Object.entries(happen))
    all.push(await record(name, 4.5, rate, (_m, director, now) => { if (Math.abs(now - 0.5) < 0.01) director.events(events(), { ...swim, setup: { ...swim.setup, themes: cities } }); }));
  // The worst second of the game: boss music, held bubble button, pops, coins and warnings at once.
  const play = musicOf("boss stage 3");
  let i = 0;
  all.push(await record("everything at once", 12, rate, (mixer, director) => {
    play(mixer);
    i++;
    director.look({ ...swim, things: [{ ...shark, kind: "boat", mood: "calm" } as Thing] });
    const names = ["shoot", "coin", "pop shark", "bounce", "trap", "hit", "warn shark", "boss: puffUp", "boss hurt", "chest"];
    director.events([...happen.shoot(), ...(happen[names[i % names.length]]?.() ?? [])], swim);
  }));
  return all;
}

const table = (rows: Result[]) =>
  rows.map((r) => `${r.name.padEnd(20)} loud ${r.loud.toFixed(1)}  rms ${r.rms.toFixed(1)}  peak ${r.peak.toFixed(2)}  silence ${r.silence.toFixed(2)}  voices ${r.voices}  bands ${r.bands.map((b) => Math.round(b * 100)).join("/")}  cost ${(r.load * 100).toFixed(1)}%`).join("\n");

$("measure").onclick = async () => {
  $("out").textContent = "Measuring...";
  $("out").textContent = `All sounds drawn after ${drawn.toFixed(0)} ms\n${table(await measureAll())}`;
};
Object.assign(window, { sound: { audio, swim, table, measureAll, record, buffers, drawnAfter: () => drawn, effects: Object.keys(EFFECTS) as EffectId[] } });
