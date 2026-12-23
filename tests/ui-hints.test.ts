import assert from "node:assert/strict";
import { test } from "node:test";
import type { Swim, SwimEvent, Thing } from "../src/contract.ts";
import { createHints } from "../src/game/hints.ts";

const STILL = { dx: 0, dy: 0 };
const thing = (part: Partial<Thing>) => ({ kind: "fish", skin: "clown", mood: "calm", x: 0, y: -3, z: 25, hz: 1, ...part }) as Thing;
const swim = (part: Partial<Swim> = {}) => ({ phase: "swim", phaseT: 5, me: { z: 0, y: -3 }, things: [], ...part }) as unknown as Swim;
const pop = (chain: number) => ({ type: "pop", chain }) as SwimEvent;

function play(hints: ReturnType<typeof createHints>, sea: Swim, seconds: number, events: SwimEvent[] = [], moved = STILL) {
  let last = hints.update(sea, moved, events, 0.1);
  for (let t = 0.1; t < seconds; t += 0.1) last = hints.update(sea, STILL, [], 0.1);
  return last.hint;
}

test("each trick shows when it matters and goes once it is done", () => {
  const hints = createHints([]);
  assert.equal(play(hints, swim(), 0.6), "steer");
  assert.equal(play(hints, swim(), 1, [], { dx: 4, dy: 0 }), null);
  const fish = swim({ things: [thing({})] });
  assert.equal(play(hints, fish, 1), "shoot");
  assert.equal(play(hints, fish, 1, [{ type: "shoot", x: 0, y: 0, z: 0 }]), null);
  const caught = swim({ things: [thing({ mood: "trapped" })] });
  assert.equal(play(hints, caught, 1), "pop");
  assert.equal(play(hints, caught, 1, [pop(1)]), null);
  assert.deepEqual(new Set(hints.done()), new Set(["steer", "shoot", "pop"]));
});

test("a fish that is near teaches the shot, also before the child has steered", () => {
  const hints = createHints([]), near = swim({ things: [thing({})] });
  assert.equal(play(hints, swim(), 0.6), "steer");
  assert.equal(play(hints, near, 0.2), "shoot", "it does not wait for the other picture");
  assert.equal(play(hints, near, 0.6, [{ type: "shoot", x: 0, y: 0, z: 0 }]), "steer", "and steering is still taught after it");
});

test("two animals side by side explain the chain, far apart they do not", () => {
  const hints = createHints(["steer", "shoot", "pop"]);
  assert.equal(play(hints, swim({ things: [thing({ mood: "trapped" }), thing({ mood: "trapped", x: 7 })] }), 1), null);
  const pair = swim({ things: [thing({ mood: "trapped" }), thing({ mood: "trapped", x: 2 })] });
  assert.equal(play(hints, pair, 1), "chain");
  assert.equal(play(hints, pair, 1, [pop(2)]), null);
});

test("the shell song says listen, then same order, until the clam opens", () => {
  const hints = createHints(["steer", "shoot", "pop", "dive", "chain", "fork"]);
  const song = (what: "sing" | "right" | "open" | "shut") => [{ type: "song", what, tone: 0, x: 0, y: 0, z: 0 }] as SwimEvent[];
  assert.equal(play(hints, swim(), 1, song("sing")), "listen");
  assert.equal(play(hints, swim(), 1.5), "song");
  assert.equal(play(hints, swim(), 1.5, song("shut")), null);
  assert.equal(hints.done().includes("song"), false, "a closed clam means it is shown again");
  play(hints, swim(), 1, song("sing"));
  play(hints, swim(), 1, song("open"));
  assert.equal(hints.done().includes("song"), true);
});

test("tricks from an earlier visit stay known", () => {
  assert.equal(play(createHints(["steer", "shoot"]), swim({ things: [thing({})] }), 2), null);
});

test("at a boss: dodge once in each fight, shoot until the first hit and again after two chances without one", () => {
  const hints = createHints(["steer", "shoot"]);
  const boss = (act: string, missed = 0, phase = "boss", name = "mouth") =>
    swim({ phase, boss: { act, missed, parts: [{ name, state: act === "inhale" ? "open" : "shut" }] } } as unknown as Partial<Swim>);
  const event = (type: string) => [{ type }] as unknown as SwimEvent[];
  assert.equal(play(hints, boss("puffUp", 0, "bossIntro"), 1.5), null, "nothing hurts in the demonstration");
  assert.equal(play(hints, boss("inhale", 0, "bossIntro"), 2), "now");
  assert.equal(play(hints, boss("idle"), 1), null);
  assert.equal(play(hints, boss("puffUp"), 1.5), "dodge");
  assert.equal(play(hints, boss("inhale"), 0.2), "now", "an open mouth does not wait");
  assert.equal(play(hints, boss("inhale"), 1, event("bossHurt")), null, "it was understood");
  assert.equal(play(hints, boss("puffUp"), 1.5), null, "once is enough");
  assert.equal(play(hints, boss("inhale", 1), 1), null);
  assert.equal(play(hints, boss("inhale", 2), 1), "now");
  assert.equal(play(hints, boss("inhale", 2, "boss", "arm"), 2), null, "a bubble does not hurt an arm");
  play(hints, boss("arrive", 0, "bossIntro"), 1, event("bossIntro"));
  assert.equal(play(hints, boss("puffUp"), 1.5), "dodge", "a new fight");
  assert.deepEqual(hints.done(), ["steer", "shoot"], "neither is known for good");
  assert.equal(play(createHints(["steer", "shoot"]), boss("inhale"), 1), "now", "another try is a new swim");
});

const KNOWN = ["steer", "shoot", "pop", "dive", "chain", "fork"];

test("a new thing of a sea is told once, when it comes near", () => {
  const hints = createHints(KNOWN), stream = (z: number) => swim({ things: [thing({ kind: "rock" as Thing["kind"], skin: "current", z })] });
  assert.equal(play(hints, stream(70), 1), null, "too far away to matter");
  assert.equal(play(hints, stream(40), 1), "stream");
  assert.equal(play(hints, stream(40), 2), null, "read");
  assert.equal(hints.done().includes("stream"), true);
  assert.equal(play(createHints(hints.done()), stream(40), 1), null, "and never told again");
});

test("a shark that takes aim says hide, but only when there is something to hide behind", () => {
  const shark = thing({ kind: "shark", skin: "blue", mood: "warn", z: 30 }), rock = thing({ kind: "rock" as Thing["kind"], skin: "ridge", z: 20, hx: 2 });
  assert.equal(play(createHints(KNOWN), swim({ things: [shark] }), 1), null);
  assert.equal(play(createHints(KNOWN), swim({ things: [shark, rock] }), 1), "hide");
});

test("the trick of a boss is told until the first hit, and again after two chances without one", () => {
  const hints = createHints(KNOWN);
  const boss = (act: string, missed = 0) => swim({ phase: "boss", boss: { act, missed, parts: [] } } as unknown as Partial<Swim>);
  assert.equal(play(hints, boss("chargeUp"), 1), "ice");
  assert.equal(play(hints, boss("idle"), 1), null);
  assert.equal(play(hints, boss("chargeUp"), 1), "ice", "it has not worked yet");
  assert.equal(play(hints, boss("chargeUp"), 1, [{ type: "bossHurt" }] as unknown as SwimEvent[]), null, "it was understood");
  assert.equal(play(hints, boss("chargeUp", 2), 1), "ice");
});
