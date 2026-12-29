// The swim itself: following the finger, bubbles, hits, treasure, pets, the parts of a swim.
import { test } from "node:test";
import assert from "node:assert/strict";
import { HALF_WIDTH, STEP, SURFACE, type SwimEvent, type SwimInput } from "../src/contract.ts";
import { CITIES, HAZARDS } from "../src/sim/cities/index.ts";
import type { Placer } from "../src/sim/cities/types.ts";
import { placePattern } from "../src/sim/course.ts";
import { createSwim, pilot, skipTo, stepSwim } from "../src/sim/index.ts";
import { CHAIN_PAY, HEARTS, PAY, SAFE, SPEED } from "../src/sim/rules.ts";
import type { Placement, Sea } from "../src/sim/state.ts";
import { hurt, send } from "../src/sim/things.ts";
import { newSea, openSea, REST, run, setup } from "./simTools.ts";

const things = (place: (p: Placer) => void): Placement[] =>
  placePattern({ id: "test", group: "fish", length: 50, place }, CITIES.beach!, 60, 0.5, { s: 3 }, SPEED);
const names = (events: SwimEvent[]): string[] => events.map((e) => e.type);
const moveBy = (dx: number, dy = 0): (() => SwimInput) => {
  let first = true;
  return () => {
    const out = first ? { dx, dy, shoot: false } : REST;
    first = false;
    return out;
  };
};

test("the same seed and input give the same swim", () => {
  const play = (seed: number): string => {
    const swim = createSwim(setup({ seed }));
    const seen: SwimEvent[] = [];
    for (let i = 0; i < 60 * 60; i++) {
      stepSwim(swim, pilot(swim, "average"), STEP);
      seen.push(...swim.events);
      swim.events.length = 0;
    }
    return JSON.stringify([seen, swim.me, swim.things.map((t) => [t.id, t.x, t.y, t.z])]);
  };
  assert.equal(play(5), play(5));
  assert.notEqual(play(5), play(6));
});

test("opening bumps warn without costing a heart, then ordinary hits take over", () => {
  const sea = openSea([], { first: true });
  const hit = () => hurt(sea, "fish", "clown", sea.me.x, sea.me.y, sea.me.z);
  assert.equal(sea.practice, true);
  assert.equal(hit(), true);
  assert.equal(sea.me.hearts, HEARTS);
  assert.deepEqual(names(sea.events), ["hit"]);
  run(sea, (sea.practiceEnd - sea.me.z) / sea.me.speed + 3);
  assert.equal(sea.practice, false);
  assert.equal(sea.events.filter((e) => e.type === "practiceEnd").length, 1);
  assert.equal(hit(), true);
  assert.equal(sea.me.hearts, HEARTS - 1);
  assert.equal(newSea({ first: true, atBoss: 0 }).practice, false);
  assert.equal(newSea().practice, false);
});

test("a finger movement of 3 m is followed in about 0.25 s, without overshoot, on every flipper level", () => {
  const reach: number[] = [];
  for (const flippers of [0, 1, 2, 3] as const) {
    for (const [dx, dy] of [[3, 0], [-3, 0], [0, -3], [0.4, 0], [7, -5]]) {
      const sea = openSea([], { upgrades: { flippers, bubbles: 0 } });
      const { x, y } = sea.me;
      const input = moveBy(dx, dy);
      const whole = Math.hypot(dx, dy);
      let took = 0, most = 0;
      for (let i = 1; i <= 120; i++) {
        stepSwim(sea, input(), STEP);
        const part = ((sea.me.x - x) * dx + (sea.me.y - y) * dy) / (whole * whole);
        assert.ok(part >= most - 1e-4, "it never swings back");
        most = Math.max(most, part);
        if (!took && part >= 0.9) took = i * STEP;
      }
      assert.ok(most < 1.001 && most > 0.999, `ends at the goal, was ${most}`);
      if (whole === 3) assert.ok(took <= 0.27, `flippers ${flippers}: took ${took.toFixed(2)} s`);
      if (dx === 3) reach.push(took);
    }
  }
  assert.ok(reach[0] >= 0.18, "it still has weight");
  assert.ok(reach[3] < reach[0], "flippers can be felt");
});

test("the hand can rest, push against the edge without a debt, and jitter without trembling", () => {
  const sea = openSea();
  run(sea, 1, moveBy(2));
  const held = sea.me.x;
  run(sea, 1);
  assert.ok(Math.abs(sea.me.x - held) < 0.01, "lifting the finger holds the place");
  run(sea, 1, { dx: 1, dy: 0, shoot: false });
  assert.equal(sea.wantX, HALF_WIDTH);
  run(sea, 0.5, moveBy(-2));
  assert.ok(sea.me.x < HALF_WIDTH - 1.9, "it turns back at once");

  // A steady drag that arrives only in every second step.
  const drag = openSea();
  const speeds: number[] = [];
  for (let i = 0; i < 60; i++) {
    stepSwim(drag, { dx: i % 2 ? 0.2 : 0, dy: 0, shoot: false }, STEP);
    if (i > 30) speeds.push(drag.me.vx);
  }
  assert.ok(Math.max(...speeds) - Math.min(...speeds) < 0.8, "the speed stays even");
  run(drag, 0.2, { dx: NaN, dy: Infinity, shoot: false });
  assert.ok(Number.isFinite(drag.me.x) && Number.isFinite(drag.me.y));
});

test("a fish takes one bubble, a touch pops it, and it pays", () => {
  const sea = openSea(things((p) => p.fish(0, 0, -2.5, { vz: 0 })));
  while (sea.things.length === 0 || sea.things[0].z - sea.me.z > 25) run(sea, STEP);
  run(sea, 3 * STEP, { ...REST, shoot: true });
  run(sea, 0.9);
  assert.equal(sea.things[0].mood, "trapped");
  run(sea, 2.5);
  assert.deepEqual(names(sea.events).filter((n) => n !== "near"), ["shoot", "trap", "pop"]);
  assert.equal(sea.money, PAY.fish);
  assert.equal(sea.me.hearts, 3);
});

test("trapped animals near each other pop in a chain that pays more and more", () => {
  const sea = openSea(things((p) => { for (let i = 0; i < 4; i++) p.fish(i * 3, 0, -2.5, { vz: 0 }); }));
  while (sea.things.length < 4 || sea.things[0].z - sea.me.z > 12) run(sea, STEP);
  for (const c of sea.things) { c.mood = "trapped"; c.moodT = 0; }
  run(sea, 2.5);
  const pops = sea.events.filter((e) => e.type === "pop");
  assert.deepEqual(pops.map((e) => e.chain), [1, 2, 3, 4]);
  assert.equal(sea.money, PAY.fish * CHAIN_PAY.slice(0, 4).reduce((a, b) => a + b));
  assert.ok(sea.money > 5 * 4 * PAY.fish, "far more than four single pops");
  assert.equal(sea.bestChain, 4);
});

test("a bubble flies through a trapped animal and takes the next one", () => {
  const sea = openSea(things((p) => { p.fish(0, 0, -2.5, { vz: 0 }); p.fish(6, 0, -2.5, { vz: 0 }); }));
  while (sea.things.length < 2 || sea.things[0].z - sea.me.z > 20) run(sea, STEP);
  sea.things[0].mood = "trapped";
  sea.things[0].moodT = 0;
  run(sea, STEP, { ...REST, shoot: true });
  run(sea, 0.8);
  assert.deepEqual(sea.things.map((c) => c.mood), ["trapped", "trapped"]);
  assert.ok(!names(sea.events).includes("pop"));
});

test("aim help: an error of 2 m in height still hits at a normal distance, and the picture is told where", () => {
  for (const off of [2, -2]) {
    const sea = openSea(things((p) => p.fish(0, 0, -5 + off, { vz: 0 })));
    sea.me.y = sea.wantY = -5;
    while (sea.things.length === 0 || sea.things[0].z - sea.me.z > 20) run(sea, STEP);
    assert.equal(sea.aim?.id, sea.things[0].id);
    run(sea, STEP, { ...REST, shoot: true });
    run(sea, 0.8);
    assert.equal(sea.things[0].mood, "trapped");
  }
  const empty = openSea();
  run(empty, STEP);
  assert.deepEqual([empty.aim?.id, empty.aim!.z - empty.me.z > 15], [0, true]);
});

test("a trapped animal floats less high in the dark than in the sun", () => {
  for (const [place, low, high] of [[0.1, -2.2, -1.1], [0.7, -10, -2.4]] as const) {
    const sea = newSea();
    skipTo(sea, place);
    const fish = send(sea, "fish", "clown", { y: -3.2, z: sea.me.z + 40 });
    fish.mood = "trapped";
    run(sea, 2.5);
    assert.ok(fish.y > low && fish.y < high, `${place}: ${fish.y.toFixed(1)}`);
  }
});

test("a trap gives breath back, a miss takes more", () => {
  const costs = (fish: boolean): number => {
    const sea = openSea();
    if (fish) send(sea, "fish", "clown", { y: sea.me.y, z: sea.me.z + 14 });
    const { breath } = sea.me;
    run(sea, STEP, { ...REST, shoot: true });
    // Breath does not come back by itself while the button stays down, or nearly not.
    let least = 1;
    for (let i = 0; i < 100; i++) {
      sea.nextShot = 9;
      stepSwim(sea, { ...REST, shoot: true }, STEP);
      least = sea.me.breath;
    }
    return breath - least;
  };
  assert.ok(costs(true) < 0.06, `${costs(true)}`);
  assert.ok(costs(false) > costs(true) + 0.1, `${costs(false)}`);
});

test("a trapped animal that nobody pops breaks out angry", () => {
  const sea = openSea(things((p) => p.fish(25, 0, -2.5, { vz: 0 })));
  while (sea.things.length === 0) run(sea, STEP);
  const fish = sea.things[0];
  fish.mood = "trapped";
  fish.moodT = 0;
  run(sea, 5.1);
  assert.equal(fish.mood, "angry");
  assert.ok(names(sea.events).includes("escape"));
});

test("a shark needs three bubbles, or two with strong ones", () => {
  for (const [bubbles, need] of [[0, 3], [2, 2]] as const) {
    const sea = openSea(things((p) => p.shark(0)), { upgrades: { flippers: 0, bubbles } });
    while (sea.things.length === 0) run(sea, STEP);
    assert.equal(sea.things[0].need, need);
  }
});

test("breath runs out while shooting and comes back while waiting. Holding the button is much slower", () => {
  const sea = openSea();
  run(sea, 3, { ...REST, shoot: true });
  const first = names(sea.events).filter((n) => n === "shoot").length;
  assert.ok(names(sea.events).includes("empty") && sea.me.winded);
  assert.ok(first >= 8 && first <= 11, `${first} bubbles`);
  run(sea, 2.4);
  assert.ok(sea.me.breath > 0.95 && !sea.me.winded);
  const count = (input: () => SwimInput): number => {
    const s = openSea();
    run(s, 30, input);
    return names(s.events).filter((n) => n === "shoot").length;
  };
  let t = 0;
  const bursts = count(() => ({ ...REST, shoot: (t += STEP) % 3.4 < 1.6 }));
  assert.ok(bursts > 3 * count(() => ({ ...REST, shoot: true })), "bursts give far more bubbles");
});

test("holding the button forever is clearly worse than shooting well", () => {
  const play = (hold: boolean): { won: number; money: number; time: number } => {
    const sum = { won: 0, money: 0, time: 0 };
    for (let seed = 1; seed <= 40; seed++) {
      const swim = createSwim(setup({ seed }));
      while (swim.phase !== "lost" && swim.phase !== "arrival" && swim.time < 400) {
        const input = pilot(swim, "weak");
        stepSwim(swim, hold ? { ...input, shoot: true } : input, STEP);
        swim.events.length = 0;
      }
      if (swim.phase === "arrival") sum.won++;
      sum.money += swim.money;
      sum.time += swim.time;
    }
    return sum;
  };
  const well = play(false), held = play(true);
  assert.ok(held.won < well.won * 0.7, `won ${held.won} against ${well.won}`);
  assert.ok(held.money < well.money * 0.9, `money ${held.money} against ${well.money}`);
});

test("one hit costs one heart, then there is safety. No thing ever costs two", () => {
  for (let seed = 1; seed <= 25; seed++) {
    const sea = newSea({ seed });
    let last = -9;
    while (sea.phase !== "lost" && sea.phase !== "arrival" && sea.time < 200) {
      const before = sea.me.hearts;
      stepSwim(sea, REST, STEP);
      const hits = sea.events.filter((e) => e.type === "hit").length;
      if (hits) {
        assert.equal(hits, 1);
        assert.ok(sea.time - last >= SAFE - STEP, `seed ${seed}: hits ${(sea.time - last).toFixed(2)} s apart`);
        last = sea.time;
        assert.ok(sea.me.hearts === before - 1);
      }
      sea.events.length = 0;
    }
  }
  const wide = openSea(things((p) => p.boat(0, 0, { hz: 40 })));
  wide.wantY = wide.me.y = SURFACE;
  run(wide, 14);
  assert.equal(names(wide.events).filter((n) => n === "hit").length, 1, "a very long boat hits once");
});

test("hazards can bounce, stick, push and stay harmless", () => {
  const add = (skin: string, rules: (typeof HAZARDS)[string]): Sea => {
    HAZARDS[skin] = rules;
    const sea = openSea(things((p) => p.hazard(skin, 0, 0.3, -2.5)));
    run(sea, 4);
    delete HAZARDS[skin];
    return sea;
  };
  const ball = add("testBall", { size: [1, 1, 1], touch: "bounce" });
  assert.equal(ball.me.hearts, 3);
  assert.ok(ball.me.x < -2, "thrown to the side");
  assert.ok(ball.events.some((e) => e.type === "bounce" && e.by === "swimmer"));
  let slowest = 1;
  add("testSyrup", { size: [2, 2, 4], touch: "stick", inside: (_h, sea) => { slowest = sea.sticky; } });
  assert.ok(slowest > 0);
  const stream = add("testStream", { size: [2, 2, 4], touch: "none", inside: (_h, sea, dt) => { sea.wantY += 3 * dt; } });
  assert.ok(stream.me.y > -2 && stream.me.hearts === 3 && !names(stream.events).includes("warn"));
});

test("treasure is collected, and the pets help", () => {
  const course = (): Placement[] => things((p) => { p.chest(0, 3.8); p.coin(10, -3.5, -2.5); p.fish(30, 0, -2.5, { vz: 0 }); });
  const alone = openSea(course());
  alone.wantY = -9;
  run(alone, 3);
  assert.equal(alone.money, 0);
  const turtle = openSea(course(), { pet: "turtle" });
  turtle.wantY = -9;
  run(turtle, 3);
  assert.equal(turtle.money, PAY.chest);
  const dolphin = openSea(course(), { pet: "dolphin" });
  run(dolphin, 4);
  assert.ok(names(dolphin.events).includes("trap"));
  const puffer = openSea(course(), { pet: "puffer" });
  run(puffer, 6.5);
  assert.ok(names(puffer.events).includes("saved"));
  assert.equal(puffer.me.hearts, 3);
  assert.equal(puffer.pet?.busy, -1);
});

test("light and progress never jump, and skipTo lands where it should", () => {
  const sea = newSea({ seed: 2 });
  let gloom = 0, progress = 0;
  while (!sea.arrived && sea.phase !== "lost" && sea.time < 300) {
    stepSwim(sea, pilot(sea, "strong"), STEP);
    assert.ok(Math.abs(sea.gloom - gloom) < 0.006, `gloom ${gloom} to ${sea.gloom}`);
    assert.ok(sea.progress >= progress);
    gloom = sea.gloom;
    progress = sea.progress;
    sea.events.length = 0;
  }
  assert.ok(sea.arrived && sea.progress > 0.99);

  const half = newSea({ seed: 2 });
  skipTo(half, 0.6);
  assert.ok(Math.abs(half.me.z / half.length - 0.6) < 0.01);
  assert.equal(half.phase, "swim");
  assert.ok(half.things.length > 5 && half.me.hearts === 3 && half.gloom > 0.8);
  const boss = newSea({ seed: 2 });
  skipTo(boss, "boss");
  assert.equal(boss.phase, "bossIntro");
  assert.ok(boss.boss);
});
