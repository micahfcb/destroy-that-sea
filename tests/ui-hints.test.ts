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

test("a fish that is near brings the shoot picture, although nobody has steered yet", () => {
  const hints = createHints([]);
  assert.equal(play(hints, swim(), 2), "steer");
  assert.equal(play(hints, swim({ things: [thing({})] }), 0.2), "shoot");
});

test("at a boss: dodge once for each fight, shoot until the first hit and again after two openings without one", () => {
  const hints = createHints(["steer", "shoot"]);
  const boss = (act: string, phase = "boss") => swim({ phase, boss: { act, parts: [{ state: act === "inhale" ? "open" : "shut" }] } } as unknown as Partial<Swim>);
  const event = (type: string) => [{ type }] as unknown as SwimEvent[];
  const hurt = event("bossHurt"), round = () => play(hints, boss("puffUp"), 1.5);
  assert.equal(play(hints, boss("puffUp", "bossIntro"), 1.5), null, "nothing hurts in the demonstration");
  assert.equal(play(hints, boss("inhale", "bossIntro"), 2), "now");
  assert.equal(play(hints, boss("idle"), 1), null);
  assert.equal(round(), "dodge");
  assert.equal(play(hints, boss("gulp"), 1), null);
  assert.equal(play(hints, boss("inhale"), 1), "now");
  assert.equal(play(hints, boss("inhale"), 1, hurt), null, "it was understood");
  assert.equal(round(), null, "once is enough");
  for (const shown of [null, null, "now"]) {
    assert.equal(play(hints, boss("inhale"), 1), shown);
    round();
  }
  play(hints, boss("arrive", "bossIntro"), 1, event("bossIntro"));
  assert.equal(round(), "dodge", "a new fight");
  assert.deepEqual(hints.done(), ["steer", "shoot"], "neither is known for good");
});
