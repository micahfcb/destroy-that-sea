import assert from "node:assert/strict";
import { test } from "node:test";
import type { BossId, PlainCity, Swim, SwimEvent, Swimmer, Thing } from "../src/contract.ts";
import { BOSS_SOUNDS, isQuiet, signalFor } from "../src/audio/bosses/index.ts";
import { CITIES } from "../src/audio/cities/index.ts";
import { Director } from "../src/audio/director.ts";
import { HazardEars } from "../src/audio/hazards.ts";
import type { Loops } from "../src/audio/loops.ts";
import type { Mixer } from "../src/audio/mixer.ts";
import { dangerNear, dressFor } from "../src/audio/music/feel.ts";
import { placeOf, placeOfWarning } from "../src/audio/place.ts";
import { EFFECTS } from "../src/audio/sounds.ts";
import { Tunes } from "../src/audio/tunes.ts";
import { RESTING, sharkTakes } from "../src/sim/animals/shark.ts";
import { CITIES as RULES } from "../src/sim/cities/index.ts";
import { placePattern } from "../src/sim/course.ts";
import { stepSwim } from "../src/sim/index.ts";
import { SPEED } from "../src/sim/rules.ts";
import { openSea } from "./simTools.ts";
import { DETAIL, FADE, NORMAL, Voices, WARNING } from "../src/audio/voices.ts";

test("a warning always finds a voice, a detail never pushes a warning out", () => {
  const voices = new Voices(3), pushed: number[] = [], push = (i: number) => void pushed.push(i);
  const old = voices.take(0, 0, 9, NORMAL, push);
  voices.take(0, 0.1, 9, NORMAL, push);
  voices.take(0, 0.2, 9, NORMAL, push);
  assert.equal(voices.take(1, 1, 9, DETAIL, push), -1);
  assert.notEqual(voices.take(1, 1, 9, WARNING, push), -1);
  assert.deepEqual(pushed, [old], "the oldest of the least important goes");
  assert.equal(voices.playing(1 + FADE), 3);
  for (let i = 0; i < 2; i++) assert.notEqual(voices.take(2, 2, 9, WARNING, push), -1);
  assert.equal(voices.take(3, 3, 9, NORMAL, push), -1);
  assert.equal(voices.playing(10), 0);
});

test("every act of a boss has its own signal, and always the same one", () => {
  const acts = ["puffUp", "breatheIn", "spikes", "charge", "circle", "stomp", "weak", "sing"];
  for (const boss of ["puffer", "walrus", "octopus", "eel", "roboshark", "gummywhale"] as BossId[]) {
    const signals = acts.map((act) => JSON.stringify(signalFor(boss, act).beats));
    assert.equal(new Set(signals).size, acts.length, boss);
    assert.equal(signals[3], JSON.stringify(signalFor(boss, "charge").beats));
  }
  assert.equal(signalFor("walrus", "weak").beats[0][0], "signOpen", "an open boss invites, it does not warn");
  assert.ok(isQuiet("idle") && !isQuiet("roll"));
});

/** A director with a mixer that writes down what it plays. */
function stage() {
  const book = notebook();
  return { ...book, director: new Director(book.mixer), heard: (id: string) => book.played.filter((p) => p.id === id).length };
}

test("the puffer calls when two open mouths went by, beside its normal sound", () => {
  const { director, heard } = stage(), open: SwimEvent = { type: "bossAct", boss: "puffer", act: "inhale", tell: false };
  const calls = [undefined, 0, 1, 2, 3].map((missed) => {
    director.events([open], swim({ phase: "boss", boss: { missed, x: 0, y: 0, z: 120 } as Swim["boss"] }));
    return heard("puffer:call");
  });
  assert.deepEqual(calls, [0, 0, 0, 1, 2]);
  assert.equal(heard("signOpen"), 5);
});

test("a reversed song says so before its first note, and only once", () => {
  for (const back of [true, false]) {
    const { desk, director, played } = stage(), lay = placePattern(
      { id: "test", group: "song", length: 86, place: (p) => p.song(70) }, RULES.beach!, 100, 0.5, { s: 3 }, SPEED, { shells: 3, back },
    ), sea = openSea(lay);
    let turned = -9, sung = -9;
    for (let i = 0; i < 60 * 25 && sea.phase === "swim"; i++) {
      stepSwim(sea, { dx: 0, dy: 0, shoot: false }, 1 / 60);
      desk.now += 1 / 60;
      const before = played.length;
      director.events(sea.events, sea);
      sea.events.length = 0;
      if (i % 6 === 0) director.look(sea);
      for (const { id } of played.slice(before)) {
        if (id === "songTurns") { assert.equal(turned, -9); turned = desk.now; }
        if (/shell\d/.test(id) && sung < 0) sung = desk.now;
      }
    }
    assert.ok(sung > 0);
    if (back) assert.ok(sung - turned >= 1.2 && sung - turned < 2, `${(sung - turned).toFixed(2)} s before`);
    else assert.equal(turned, -9);
  }
});

test("a symbol keeps its pitch, and the last dot of a full jar is the last dot of its number", () => {
  const { desk, played, mixer } = notebook(), tunes = new Tunes(mixer);
  const say = (name: string, what: "show" | "take" | "right" | "wrong", value: number, filled = 0, need = 0) => {
    const before = played.length;
    desk.now += 1;
    tunes.puzzle({ type: "puzzle", name, what, value, x: 0, y: 0, z: 0 }, 0, filled, need);
    return played.slice(before);
  };
  const key = say("keys", "take", 2);
  tunes.key = 5; // the music moves on before the lock comes
  desk.now += 9;
  const lock = say("keys", "right", 2);
  assert.equal(lock[0].rate, key[0].rate);
  assert.deepEqual(lock.map((p) => p.id), ["symbol", "puzzleRight"]);
  assert.equal(new Set([0, 1, 2, 3].map((v) => say("pattern", "show", v)[0].rate)).size, 4);
  desk.now += 9;
  const shown = say("sum", "show", 5), first = say("sum", "take", 2, 2, 5), second = say("sum", "take", 3, 5, 5);
  assert.deepEqual([shown.length, first.length, second.length], [5, 2, 3]);
  assert.deepEqual([...first, ...second], shown);
  assert.deepEqual(say("sum", "wrong", 4, 3, 5).map((p) => p.id), ["dot", "dot", "puzzleWrong"]);
});

test("a real tiger shark calls only while a bubble counts at its open side", () => {
  const { desk, director, played } = stage(), sea = openSea(placePattern(
    { id: "test", group: "fish", length: 90, place: (p) => p.shark(40, { skin: "tiger" }) }, RULES.beach!, 100, 0.5, { s: 3 }, SPEED,
  ));
  let open = 0;
  for (let i = 0; i < 60 * 25 && !sea.things.some((t) => t.kind === "shark" && t.spent); i++) {
    stepSwim(sea, { dx: i % 120 < 60 ? 0.12 : -0.12, dy: 0, shoot: false }, 1 / 60);
    sea.me.hearts = 3;
    sea.events.length = 0;
    desk.now += 1 / 60;
    if (i % 6) continue;
    const before = played.length;
    director.look(sea);
    if (!played.slice(before).some((p) => p.id === "sharkOpen")) continue;
    open++;
    const tiger = sea.things.find((t) => t.kind === "shark")!;
    assert.equal(tiger.state, RESTING);
    assert.ok(sharkTakes(tiger));
  }
  assert.ok(open >= 2 && open <= 5, `called ${open} times`);
});

test("a hot fish warns and bursts with its own sounds", () => {
  const { director, heard } = stage(), at = { x: 0, y: -4, z: 120 }, sea = swim({});
  director.events([{ type: "warn", id: 1, kind: "fish", skin: "clown", ...at }, { type: "warn", id: 2, kind: "fish", skin: "ember", ...at }, { type: "burst", ...at }], sea);
  assert.deepEqual([heard("hazardWarning"), heard("emberWarning"), heard("emberBurst"), heard("pop")], [1, 1, 1, 0]);
});

test("the acts of the README find their own sounds, and every sound exists", () => {
  const acts: [BossId, string, string][] = [
    ["walrus", "roar", "walrus:roar"], ["walrus", "charge", "walrus:charge"], ["walrus", "iceCrash", "walrus:crash"], ["walrus", "armorCrack", "walrus:crack"],
    ["octopus", "armSwing", "octopus:swing"], ["octopus", "slam", "octopus:slam"], ["octopus", "ink", "octopus:ink"], ["octopus", "armTrapped", "octopus:held"],
    ["eel", "chase", "eel:chase"], ["eel", "bite", "eel:bite"], ["eel", "rockFall", "eel:rocks"],
    ["roboshark", "launch", "roboshark:rocket"], ["roboshark", "lockOn", "roboshark:aim"], ["roboshark", "rocketBack", "roboshark:back"], ["roboshark", "overload", "roboshark:overload"],
    ["gummywhale", "swallow", "gummywhale:swallow"], ["gummywhale", "squirt", "gummywhale:squirt"], ["gummywhale", "heartPop", "gummywhale:heartpop"], ["gummywhale", "burpOut", "gummywhale:burp"],
  ];
  for (const [boss, act, sound] of acts) assert.equal(signalFor(boss, act).beats[0][0], sound, act);
  for (const [boss, { sounds, acts: cues, hurt, hum, call }] of Object.entries(BOSS_SOUNDS)) {
    const used = [...cues.flatMap((c) => c.beats.map((b) => b[0])), ...(hurt ?? []).map((h) => h[1]), ...(hum ?? []).map((h) => h.sound), ...(call ? [call.sound] : [])];
    for (const id of used) assert.ok(id in sounds || id in EFFECTS, `${boss}: ${id}`);
    for (const id of Object.keys(sounds)) assert.ok(used.includes(id), `${id} never plays`);
  }
});

test("a hazard is never mistaken for one of another city in a mixed sea", () => {
  const skins: [PlainCity, string, string][] = [
    ["pirate", "cannonball", "cannonball"], ["pirate", "rope", "rope"], ["ice", "current", "current"], ["ice", "crack", "crack"],
    ["volcano", "fallingRock", "rock"], ["volcano", "hotStream", "stream"], ["robot", "laserGate", "laser"], ["robot", "rotor", "rotor"],
    ["candy", "jelly", "jelly"], ["candy", "syrup", "syrup"], ["candy", "fizzFountain", "fizz"], ["beach", "buoy", "buoy"],
  ];
  for (const [home, skin, name] of skins)
    for (const [city, music] of Object.entries(CITIES))
      assert.equal(music.hazards?.find((h) => h.skin.test(skin))?.name, city === home ? name : undefined, `${skin} in ${city}`);
  for (const skin of ["beachball", "surfboard", "sandbank"])
    for (const music of Object.values(CITIES)) assert.ok(!music.hazards?.some((h) => h.skin.test(skin)), skin);
});

/** A mixer that only writes down what it is asked to play. */
function notebook() {
  const played: { id: string; rate: number }[] = [], desk = {
    now: 0, has: () => true, duck() {}, depth() {}, loop: () => null,
    play(id: string, _bus: string, _rank: number, _gain = 1, rate = 1) { played.push({ id, rate }); return 1; },
  };
  return { desk, played, mixer: desk as unknown as Mixer };
}

test("the city reveal sounds once when the swimmer rises into the arrival shot", () => {
  const { director, heard } = stage();
  const sea = swim({ phase: "arrival", phaseT: 1.2 });
  director.look(sea);
  sea.phaseT = 1.4;
  sea.me.y = -2;
  director.look(sea);
  assert.equal(heard("cityReveal"), 0);
  sea.me.y = -0.4;
  director.look(sea);
  director.look(sea);
  assert.equal(heard("cityReveal"), 1);
  director.quiet();
  director.look(sea);
  assert.equal(heard("cityReveal"), 2);
});

test("rapid pops vary their body and keep a separate, rising bell", () => {
  const { desk, director, played } = stage(), sea = swim({});
  for (const chain of [1, 2, 3]) {
    director.events([{ type: "pop", id: chain, kind: "fish", x: 0, y: 0, z: 0, chain, money: 0 }], sea);
    desk.now += 0.1;
  }
  assert.deepEqual(played.filter(({ id }) => /^pop[12]?$/.test(id)).map(({ id }) => id), ["pop", "pop1", "pop2"]);
  const bells = played.filter(({ id }) => id === "popNote").map(({ rate }) => rate);
  assert.equal(bells.length, 3);
  assert.ok(bells[0] < bells[1] && bells[1] < bells[2]);
});

test("shells keep their voices in one song, and a right answer repeats the voice", () => {
  const { desk, played, mixer } = notebook(), tunes = new Tunes(mixer);
  const say = (what: "sing" | "right" | "wrong" | "open", tone: number) => tunes.song({ type: "song", what, tone, x: 0, y: 0, z: 0 }, 0);
  tunes.key = 2;
  for (const tone of [0, 3]) say("sing", tone);
  tunes.key = 5; // the music changes city in the middle of the song
  desk.now = 3;
  say("right", 3);
  assert.deepEqual(played.map((p) => p.id), ["shell0", "shell3", "shell3", "shellRight"]);
  assert.equal(played[2].rate, played[1].rate);
});

test("a chain climbs without its last note and gets it when the chain is over", () => {
  const { desk, played, mixer } = notebook(), tunes = new Tunes(mixer);
  const rates = [1, 2, 3, 4, 5, 6, 7].map((n) => tunes.pop(n));
  assert.ok(rates.every((r, i) => i === 0 || (r > rates[i - 1] && Math.abs(Math.log2(r) % 1) > 0.05)), "climbs, never home");
  desk.now = 0.25;
  tunes.look();
  assert.equal(played.length, 0, "the chain can still go on");
  desk.now = 1.5;
  tunes.look();
  tunes.look();
  assert.deepEqual(played.map((p) => p.id), ["chainEnd"]);
  tunes.pop(1);
  desk.now = 4;
  tunes.look();
  assert.equal(played.length, 1, "a single pop is no chain");
});

test("a laser gate is heard on its beat, and jelly once for each bounce", () => {
  const { played, mixer } = notebook(), ears = new HazardEars(mixer), loops = { play() {} } as unknown as Loops;
  const gate = thing({ kind: "hazard", skin: "laserGate", id: 5, a: 0, hx: 1, hy: 1, hz: 1 });
  const jelly = thing({ kind: "hazard", skin: "jelly", id: 6, a: 0, z: 100, hx: 1, hy: 1, hz: 1 });
  const sea = swim({ things: [gate, jelly], setup: { themes: ["robot", "candy"] } as Swim["setup"] });
  assert.ok(ears.bounced(jelly.x, jelly.y, jelly.z, sea));
  for (const a of [0, 0.6, 1, 0.2, 0.9]) { gate.a = a; ears.look(sea, loops); }
  assert.deepEqual(played.map((p) => p.id), ["candy!jelly.touch", "robot!laser.beat", "robot!laser.beat"]);
});

const me = { x: 0, y: -4, z: 100 } as Swimmer;
const thing = (more: Partial<Thing>) => ({ kind: "shark", mood: "calm", x: 0, y: -4, z: 120, ...more }) as Thing;
const swim = (more: Partial<Swim>) => ({ phase: "swim", gloom: 0, me, things: [], ...more }) as Swim;

test("sound comes from the right side, and distance never hides a warning", () => {
  assert.ok(placeOf(5, -4, 105, me).side > 0.4);
  assert.ok(placeOf(-5, -4, 105, me).side < -0.4);
  assert.ok(placeOf(0, -4, 170, me).gain < 0.15);
  assert.ok(placeOfWarning(0, -4, 170, me).gain >= 0.8);
});

test("danger grows when a shark is near or angry, and a trapped one is none", () => {
  const near = (t: Thing) => dangerNear(swim({ things: [t] }));
  assert.ok(near(thing({ z: 110 })) > near(thing({ z: 150 })));
  assert.ok(near(thing({ mood: "attack" })) > near(thing({})));
  assert.equal(near(thing({ mood: "trapped" })), 0);
  assert.equal(near(thing({ z: 90 })), 0);
});

test("the mood follows the swim and does not flicker at the edge of the dark", () => {
  assert.equal(dressFor(null, "boss"), "menu");
  assert.equal(dressFor(swim({ gloom: 0.45 }), "sun"), "sun");
  assert.equal(dressFor(swim({ gloom: 0.45 }), "deep"), "deep");
  assert.equal(dressFor(swim({ phase: "boss" }), "deep"), "boss");
  assert.equal(dressFor(swim({ phase: "lost" }), "boss"), "rest");
});
