// Planning, noticing and remembering must pay, and zoning out must not.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP, type BossId, type SwimEvent } from "../src/contract.ts";
import { FIXED, RESTING } from "../src/sim/animals/shark.ts";
import { BOSSES } from "../src/sim/bosses/index.ts";
import { CITIES } from "../src/sim/cities/index.ts";
import type { Placer } from "../src/sim/cities/types.ts";
import { placePattern } from "../src/sim/course.ts";
import { createSwim, goalsFor, pilot, skipTo, stepSwim, type Skill } from "../src/sim/index.ts";
import { PAY, SPEED } from "../src/sim/rules.ts";
import { pearl } from "../src/sim/song.ts";
import type { Critter, Placement, Sea } from "../src/sim/state.ts";
import { newSea, openSea, REST, run, setup } from "./simTools.ts";

const place = (put: (p: Placer) => void, shells = 2, seed = 3): Placement[] =>
  placePattern({ id: "test", group: "fish", length: 90, place: put }, CITIES.beach!, 100, 0.5, { s: seed }, SPEED, { shells });

const find = (sea: Sea, kind: string): Critter | undefined => sea.things.find((c) => c.kind === kind);

/** Runs until something is true, and fails when it never is. */
function until(sea: Sea, is: () => boolean, seconds = 20): void {
  for (let i = 0; i < seconds / STEP; i++) {
    if (is()) return;
    stepSwim(sea, REST, STEP);
  }
  assert.fail("it never happened");
}

const at = (c: Critter, sea: Sea): void => {
  sea.me.x = sea.wantX = c.x;
  sea.me.y = sea.wantY = c.y;
};
const shoot = (sea: Sea): void => { stepSwim(sea, { ...REST, shoot: true }, STEP); stepSwim(sea, REST, STEP); };

for (const shells of [2, 3, 4]) {
  test(`a song of ${shells} shells: right order opens the clam in time, a wrong pop closes it without a hit`, () => {
    for (let seed = 1; seed <= 6; seed++) {
      const sung = (sea: Sea): { tones: number[]; clam: Critter } => {
        until(sea, () => find(sea, "clam")?.state === 2);
        const heard = sea.events.filter((e): e is Extract<SwimEvent, { type: "song" }> => e.type === "song" && e.what === "sing").map((e) => e.tone);
        const notes = shells === 2 ? 3 : shells;
        assert.equal(heard.length, notes * 2, "it sings twice");
        const tones = heard.slice(0, notes);
        assert.deepEqual(heard.slice(notes), tones);
        assert.equal(new Set(tones).size, shells, "two shells sing three notes, more shells one each");
        return { tones, clam: find(sea, "clam")! };
      };
      const shell = (sea: Sea, tone: number): Critter => sea.things.find((c) => c.kind === "shell" && c.a === tone && c.mood !== "gone")!;

      const good = openSea(place((p) => p.song(70), shells, seed));
      const { tones, clam } = sung(good);
      const start = good.time;
      for (const [i, tone] of tones.entries()) {
        const goal = shell(good, tone);
        run(good, 0.35);
        at(goal, good);
        shoot(good);
        until(good, () => clam.a === i + 1, 2);
        assert.equal(goal.mood === "gone", !tones.includes(tone, i + 1), "a shell stays while it has a note left");
      }
      assert.ok(good.time - start < 4, "there is time for a calm player");
      assert.equal(clam.a, clam.b);
      good.wantX = clam.x;
      good.wantY = clam.y;
      until(good, () => clam.spent);
      assert.equal(good.money, pearl(clam));
      assert.equal(good.me.hearts, 3);
      assert.equal(good.songScore, 1);

      const bad = openSea(place((p) => p.song(70), shells, seed));
      const wrong = sung(bad);
      at(shell(bad, wrong.tones.find((t) => t !== wrong.tones[0])!), bad);
      shoot(bad);
      run(bad, 6);
      assert.equal(wrong.clam.a, -1);
      assert.deepEqual([bad.money, bad.me.hearts, bad.songScore], [0, 3, -1]);
    }
  });
}

test("a puff can be shot from afar and not when it has swollen", () => {
  for (const [far, works] of [[32, true], [15, false]] as const) {
    const sea = openSea(place((p) => p.fish(0, 0, -2.5, { skin: "puff", vz: 0 })));
    until(sea, () => (find(sea, "fish")?.z ?? 999) - sea.me.z < far);
    shoot(sea);
    run(sea, 0.8);
    const events = sea.events.map((e) => e.type);
    assert.equal(events.includes("trap"), works);
    assert.equal(events.includes("clever"), works);
    assert.equal(events.includes("bounce"), !works);
  }
});

test("a light in the dark takes one bubble from afar, two when it has shown itself", () => {
  const sea = openSea(place((p) => p.fish(0, 0, -2.5, { skin: "angler", a: 1, vz: 0 })));
  until(sea, () => (find(sea, "fish")?.z ?? 999) - sea.me.z < 36);
  shoot(sea);
  run(sea, 1);
  assert.equal(find(sea, "fish")!.mood, "trapped");
  assert.equal(sea.money, PAY.trick);
  const near = openSea(place((p) => p.fish(0, 0, -2.5, { skin: "angler", a: 1, vz: 0 })));
  until(near, () => find(near, "fish")?.a === 0);
  assert.equal(find(near, "fish")!.need, 2);
});

test("a blue shark charges where the swimmer was. Only who hid behind the rock and left in time is paid for the bait", () => {
  const sea = openSea(place((p) => p.shark(40, { skin: "blue" })));
  until(sea, () => find(sea, "shark")?.state === FIXED);
  sea.wantX = sea.me.x - 4;
  run(sea, 1.4);
  assert.equal(sea.me.hearts, 3, "a step aside is enough");

  for (const leaves of [true, false]) {
    const trap = openSea(place((p) => p.shark(40, { skin: "blue" })));
    until(trap, () => find(trap, "shark")?.state === FIXED);
    const baited = find(trap, "shark")!;
    // A rock on its line, where the two will meet.
    const rock = place((p) => p.hazard("ridge", 0, 0, -5, { hx: 1.3, hz: 1.3 }))[0];
    rock.z = trap.me.z + 15;
    const contact = (baited.z - rock.z) / -baited.vz;
    rock.x = baited.x + baited.vx * contact;
    rock.at = 0;
    trap.course = [rock];
    trap.next = 0;
    if (leaves) trap.wantX = trap.me.x - 2;
    run(trap, contact + 0.15);
    assert.equal(trap.events.some((e) => e.type === "clever" && e.trick === "bait"), leaves);
    assert.equal(baited.mood === "trapped" || baited.mood === "gone", leaves);
  }
});

test("a tiger shark: bubbles bounce off its front, one is enough while it rests", () => {
  const sea = openSea(place((p) => p.shark(40, { skin: "tiger" })));
  until(sea, () => find(sea, "shark")?.state === 2 && find(sea, "shark")!.stateT > 0.6);
  const shark = find(sea, "shark")!;
  at(shark, sea);
  shoot(sea);
  run(sea, 0.8);
  assert.ok(sea.events.some((e) => e.type === "bounce"));
  assert.equal(shark.need, 3);
  sea.wantX = sea.me.x > 0 ? -5 : 5;
  until(sea, () => {
    if (shark.state === FIXED && shark.stateT < 0.05) sea.wantX = sea.me.x > 0 ? sea.me.x - 5 : sea.me.x + 5;
    return shark.state === RESTING && shark.stateT > 0.5;
  });
  assert.equal(sea.me.hearts, 3);
  // Aim a little ahead of its slow drift.
  sea.me.x = sea.wantX = shark.x + shark.vx * 0.4;
  sea.me.y = sea.wantY = shark.y;
  shoot(sea);
  run(sea, 0.8);
  assert.ok(sea.events.some((e) => e.type === "clever" && e.trick === "side"));
});

test("three goals, the same for every seed of a city, and each is told once", () => {
  const goals = goalsFor(setup({ seed: 1 }));
  assert.equal(goals.length, 3);
  assert.equal(goals[0].id, "arrive");
  assert.deepEqual(goalsFor(setup({ seed: 77, help: -1 })), goals);
  const sea = newSea({ seed: 4 });
  const told: number[] = [];
  while (!sea.arrived && sea.phase !== "lost") {
    stepSwim(sea, pilot(sea, "strong"), STEP);
    for (const e of sea.events) if (e.type === "goal") told.push(e.index);
    sea.events.length = 0;
  }
  assert.deepEqual([...told].sort(), sea.goals.map((g, i) => (g.done ? i : -1)).filter((i) => i >= 0));
  assert.ok(sea.goals[0].done);
});

function swims(skill: Skill, count: number, button: "" | "hold" | "tap" = "", boss?: BossId): { won: number; money: number; time: number } {
  let won = 0, money = 0, time = 0;
  for (let seed = 1; seed <= count; seed++) {
    const swim = createSwim(setup({ seed, ...(boss ? { bosses: [boss] } : {}) }));
    if (boss) skipTo(swim, "boss");
    while (swim.phase !== "arrival" && swim.phase !== "lost" && swim.time < 500) {
      const input = pilot(swim, skill);
      stepSwim(swim, button ? { ...input, shoot: button === "hold" || swim.time % 0.4 < 0.08 } : input, STEP);
      swim.events.length = 0;
    }
    if (swim.phase === "arrival") won++;
    money += swim.money;
    time += swim.time;
  }
  return { won: won / count, money: money / count, time: time / count };
}

test("who mashes wins under 5%, who plans earns at least 1.6 times as much as who only shoots", (t) => {
  const masher = swims("masher", 100), shooter = swims("shooter", 150), planner = swims("planner", 150);
  t.diagnostic(`masher won ${(masher.won * 100).toFixed(0)}%, planner ${planner.money.toFixed(0)} against shooter ${shooter.money.toFixed(0)}`);
  assert.ok(masher.won < 0.05);
  assert.ok(planner.money >= 1.6 * shooter.money);
});

test("only being careful is possible, but poor", (t) => {
  const careful = swims("careful", 150), average = swims("average", 150);
  t.diagnostic(`careful won ${(careful.won * 100).toFixed(0)}% with ${careful.money.toFixed(0)}, average ${(average.won * 100).toFixed(0)}% with ${average.money.toFixed(0)}`);
  assert.ok(careful.won > 0.08 && careful.won < average.won * 0.6);
  assert.ok(careful.money < average.money * 0.6);
});

test("tapping at the puffer all the time brings nothing: who waits for the mouth is as fast", (t) => {
  const waits = swims("average", 20, "", "puffer"), taps = swims("average", 20, "tap", "puffer");
  t.diagnostic(`waiting ${waits.time.toFixed(0)} s, tapping ${taps.time.toFixed(0)} s`);
  assert.ok(taps.time > waits.time * 0.97 && taps.won <= waits.won);
});

for (const id of Object.keys(BOSSES) as BossId[]) {
  test(`${id}: watching wins, constant shooting, mashing and tapping in one place do not`, (t) => {
    const watch = swims("average", 40, "", id).won, hold = swims("average", 40, "hold", id).won, mash = swims("masher", 20, "", id).won;
    const tap = swims("tapper", 20, "", id).won;
    t.diagnostic(`${id}, average player from the boss on: ${(watch * 100).toFixed(0)}% won, with the button held ${(hold * 100).toFixed(0)}%, tapping in one place ${(tap * 100).toFixed(0)}%, masher ${(mash * 100).toFixed(0)}%`);
    assert.ok(hold < watch * 0.6);
    assert.ok(tap < 0.1);
    assert.ok(mash < 0.1);
  });
}
