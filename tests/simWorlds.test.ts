// What is special in each sea and at each boss: the new idea works, and it is worth it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP, type BossId, type PlainCity, type SwimEvent } from "../src/contract.ts";
import { hunt } from "../src/sim/animals/fish.ts";
import { BOSSES } from "../src/sim/bosses/index.ts";
import { CITIES } from "../src/sim/cities/index.ts";
import type { Placer } from "../src/sim/cities/types.ts";
import { placePattern } from "../src/sim/course.ts";
import { pilot, skipTo, stepSwim } from "../src/sim/index.ts";
import { PAY, SPEED } from "../src/sim/rules.ts";
import type { Critter, Placement, Sea } from "../src/sim/state.ts";
import { newSea, openSea, REST, run } from "./simTools.ts";

function water(city: PlainCity, put: (p: Placer) => void): Sea {
  const course = placePattern({ id: "test", group: "fish", length: 90, place: put }, CITIES[city]!, 100, 0.5, { s: 3 }, SPEED);
  return openSea(course, { themes: [city], city });
}

function until(sea: Sea, is: () => boolean, seconds = 20): void {
  for (let i = 0; i < seconds / STEP; i++) {
    if (is()) return;
    stepSwim(sea, REST, STEP);
  }
  assert.fail("it never happened");
}
const find = (sea: Sea, skin: string): Critter => sea.things.find((c) => c.skin === skin)!;
const at = (sea: Sea, x: number, y: number): void => {
  sea.me.x = sea.wantX = x;
  sea.me.y = sea.wantY = y;
};

/** The fight of one boss in its first stage, at the start of an act. */
function duel(id: BossId, act: string, stage = 0): Sea {
  const sea = newSea({ bosses: [id], seed: 5 });
  skipTo(sea, "boss");
  while (sea.phase === "bossIntro") stepSwim(sea, REST, STEP);
  sea.fight!.turn = stage;
  sea.boss!.stage = stage;
  until(sea, () => {
    sea.me.safe = 9;
    return sea.boss!.act === act;
  }, 40);
  sea.events.length = 0;
  sea.me.safe = 0;
  return sea;
}
const heard = (sea: Sea, type: SwimEvent["type"]): SwimEvent[] => sea.events.filter((e) => e.type === type);

test("ice: a stream carries a resting swimmer to the chest at its end", () => {
  const sea = openSea(placePattern(CITIES.ice!.opening![0], CITIES.ice!, 100, 0.2, { s: 1 }, SPEED), { themes: ["ice"], city: "ice" });
  at(sea, 0, -3);
  until(sea, () => sea.chests === 1);
});

test("ice: of two crossing streams one leads to the chests and one to the ice", () => {
  const cross = CITIES.ice!.patterns.find((p) => p.id === "crossStreams")!;
  const ends = [[-5, -4.5], [5, -2.2]].map(([x, y]) => {
    const sea = openSea(placePattern(cross, CITIES.ice!, 100, 0.2, { s: 1 }, SPEED), { themes: ["ice"], city: "ice" });
    at(sea, x, y);
    until(sea, () => sea.me.z > 175);
    return { chests: sea.chests, hearts: sea.me.hearts };
  });
  assert.deepEqual(ends, [{ chests: 2, hearts: 3 }, { chests: 0, hearts: 2 }]);
});

test("ice: a hunter that is lured into an iceberg is caught, without the swimmer behind it nothing is paid", () => {
  for (const [x, caught] of [[0, true], [6, false]] as const) {
    const sea = water("ice", (p) => {
      p.hazard("iceberg", 10, 0, -5, { a: 2, hx: 1.2, hy: 5.4, hz: 1.2 });
      p.fish(4, 0, -5, { vz: -7, mover: hunt, amp: 0 });
    });
    at(sea, x, -5);
    until(sea, () => sea.me.z > 98);
    assert.equal(sea.events.some((e) => e.type === "clever" && e.trick === "bait"), caught);
  }
});

test("walrus: its armor takes no bubbles, an iceberg on its way breaks it", () => {
  const sea = duel("walrus", "chargeUp");
  const boss = sea.boss!;
  run(sea, 0.8);
  at(sea, boss.x, boss.y);
  stepSwim(sea, { ...REST, shoot: true }, STEP);
  run(sea, 0.7);
  assert.ok(heard(sea, "bounce").length > 0 && heard(sea, "bossHurt").length === 0);
  // Stand where the boss tells that ice is on the line.
  let found = false;
  for (let x = -7.5; x <= 7.5 && !found; x += 0.5) {
    at(sea, x, -5);
    stepSwim(sea, REST, STEP);
    found = boss.data[3] === 1;
  }
  assert.ok(found);
  until(sea, () => boss.act === "tired", 5);
  assert.equal(sea.me.hearts, 3);
  assert.equal(boss.parts[1].state, "open");
});

test("pirate: a key opens the lock with its shape, another lock closes the chance without a hit", () => {
  for (const right of [true, false]) {
    for (let level = 1; level <= 3; level++) {
      const course = placePattern({ id: "test", group: "riddle", length: 99, place: (p) => p.keys(8, 90) }, CITIES.pirate!, 100, 0.5, { s: 3 }, SPEED, { puzzles: { keys: level } });
      const sea = openSea(course, { themes: ["pirate"], city: "pirate", puzzles: { keys: level } });
      const key = sea.things.find((c) => c.skin === "key") ?? course.find((p) => p.skin === "key")!;
      at(sea, key.x, key.y);
      until(sea, () => sea.puzzle !== null);
      assert.ok(!sea.things.some((c) => c.skin === "key" && c.mood !== "gone"), "one key is taken, the others go");
      until(sea, () => sea.things.some((c) => c.skin === "lock") && sea.me.z > 160);
      const locks = sea.things.filter((c) => c.skin === "lock");
      assert.equal(locks.length, [2, 3, 4][level - 1]);
      assert.equal(new Set(locks.map((c) => c.a)).size, locks.length, "every lock has its own shape");
      const fits = locks.filter((c) => c.a === sea.puzzle!.value);
      assert.equal(fits.length, 1);
      const goal = right ? fits[0] : locks.find((c) => c !== fits[0])!;
      at(sea, goal.x, goal.y);
      until(sea, () => sea.puzzle!.over);
      assert.equal(sea.money, right ? PAY.riddle[level - 1] : 0);
      assert.deepEqual([sea.puzzleScore.keys, sea.me.hearts], [right ? 1 : -1, 3]);
    }
  }
});

test("octopus: a bubble holds a rising arm and its blow does not come, an arm that is free hits its band", () => {
  const sea = duel("octopus", "armUp");
  const boss = sea.boss!;
  const arm = boss.parts[boss.data[4] + 1];
  const left = boss.left;
  run(sea, 0.9);
  at(sea, boss.x + arm.x, boss.y + arm.y);
  stepSwim(sea, { ...REST, shoot: true }, STEP);
  until(sea, () => boss.act !== "armUp", 1.2);
  assert.equal(boss.act, "armTrapped");
  assert.equal(arm.state, "trapped");
  assert.equal(boss.left, left, "holding an arm does not hurt the head");
  const free = duel("octopus", "armUp");
  until(free, () => free.boss!.act !== "armSwing" && free.boss!.act !== "armUp", 6);
  assert.equal(free.me.hearts, 2);
});

test("volcano: the beat of a vent can be told ahead, and the vents of a row take turns", () => {
  const { later, step } = CITIES.volcano!.hazards.geyser;
  const sea = water("volcano", (p) => [0, 1, 2].forEach((b) => p.hazard("geyser", 0, b * 5 - 5, -5, { b })));
  until(sea, () => sea.things.length === 3);
  const guess = sea.things.map((c) => later!(c, 2));
  let most = 0, least = 3;
  for (let i = 0; i < 120; i++) {
    stepSwim(sea, REST, STEP);
    const up = sea.things.filter((c) => c.a > 0.5).length;
    most = Math.max(most, up);
    least = Math.min(least, up);
  }
  sea.things.forEach((c, i) => assert.ok(Math.abs(c.a - guess[i]) < 0.05));
  assert.ok(step && most === 1 && least === 0);
});

test("volcano: a group of hot fish is announced once and from afar, whether or not its shoal is quiet", () => {
  for (const quiet of [true, false]) {
    const sea = water("volcano", (p) => { for (let i = 0; i < 3; i++) p.fish(i * 3, i - 1, -8, { skin: "ember", vz: 0, quiet }); });
    until(sea, () => (sea.things[0]?.z ?? 999) - sea.me.z < 36);
    const told = heard(sea, "warn");
    assert.equal(told.length, 1);
    until(sea, () => sea.me.z > 125);
    assert.equal(heard(sea, "warn").length, 1);
  }
});

test("volcano: a hot fish bursts when it is shot, and its shoal is lost", () => {
  const sea = water("volcano", (p) => {
    p.fish(0, 0, -3, { skin: "ember", vz: 0 });
    p.fish(0, 2, -3, { skin: "clown", vz: 0 });
  });
  until(sea, () => (sea.things[0]?.z ?? 999) - sea.me.z < 34);
  const clown = find(sea, "clown");
  at(sea, clown.x, clown.y);
  stepSwim(sea, { ...REST, shoot: true }, STEP);
  until(sea, () => clown.mood === "trapped", 2);
  const ember = find(sea, "ember");
  at(sea, ember.x, ember.y);
  stepSwim(sea, { ...REST, shoot: true }, STEP);
  until(sea, () => ember.mood === "gone", 2);
  assert.equal(clown.mood, "gone");
  assert.equal(sea.money, 0);
  assert.ok(heard(sea, "burst").length === 1 && sea.bubbles.filter((b) => b.foe).length === 3);
});

test("eel: leaving the glowing lane is enough, and rocks from the crack above it open its head", () => {
  const sea = duel("eel", "follow");
  const boss = sea.boss!;
  until(sea, () => boss.data[3] === 1, 3);
  at(sea, boss.data[0] + (boss.data[0] > 0 ? -2.2 : 2.2), sea.me.y);
  until(sea, () => boss.act === "weave", 4);
  assert.equal(sea.me.hearts, 3);
  until(sea, () => boss.data[8] >= 0, 3);
  const crack = boss.parts[1 + boss.data[8]];
  assert.deepEqual(boss.parts.filter((part) => part.state === "open"), [crack]);
  at(sea, boss.x + crack.x, boss.y + crack.y);
  stepSwim(sea, { ...REST, shoot: true }, STEP);
  until(sea, () => boss.act === "stunned", 3);
  assert.equal(boss.parts[0].state, "open");

  const slow = duel("eel", "follow");
  until(slow, () => slow.boss!.act === "weave", 4);
  assert.equal(slow.me.hearts, 2, "who stays in the lane is hit");
});

test("eel: an inactive crack stays shut and the cue goes dark before the eel moves", () => {
  const sea = duel("eel", "weave");
  const boss = sea.boss!;
  until(sea, () => boss.data[8] >= 0, 1);
  const inactive = boss.parts.find((part) => part.name.startsWith("crack") && part.state === "shut")!;
  at(sea, boss.x + inactive.x, boss.y + inactive.y);
  stepSwim(sea, { ...REST, shoot: true }, STEP);
  until(sea, () => boss.data[8] < 0, 3);
  assert.equal(boss.act, "weave");
  assert.ok(boss.actT > 2 && boss.actT < 2.8);
  assert.ok(boss.parts.slice(1).every((part) => part.state === "shut"));
});

test("eel: every second time the sparks are a net: a window for who stays calm, and a wall for who always moves", () => {
  const calm = duel("eel", "sparks", 1);
  // The ring comes first or second, so wait for the net.
  while (calm.boss!.data[9] % 2 === 0) {
    until(calm, () => calm.boss!.act === "weave");
    calm.me.safe = 99;
    until(calm, () => calm.boss!.act === "sparks", 60);
  }
  calm.me.safe = 0;
  const { hearts } = calm.me;
  until(calm, () => calm.boss!.act !== "sparks", 3);
  assert.equal(calm.me.hearts, hearts);
  for (let seed = 1; seed <= 6; seed++) {
    const sea = newSea({ themes: ["volcano"], city: "volcano", bosses: ["eel"], seed, atBoss: 1 });
    while (sea.phase !== "lost" && sea.phase !== "arrival" && sea.time < 400) stepSwim(sea, pilot(sea, "circler"), STEP);
    assert.equal(sea.phase, "lost", `seed ${seed}`);
  }
});

test("robot: the door that goes on with the row of lights is right, and the row can be known", () => {
  for (let seed = 1; seed <= 12; seed++) {
    const level = 1 + (seed % 3);
    const course = placePattern({ id: "test", group: "riddle", length: 140, place: (p) => p.lights(130) }, CITIES.robot!, 100, 0.5, { s: seed }, SPEED, { side: seed % 2 ? 1 : -1, puzzles: { pattern: level } });
    const sea = openSea(course, { themes: ["robot"], city: "robot", puzzles: { pattern: level } });
    until(sea, () => sea.things.some((c) => c.skin === "question" && c.state === 2), 30);
    const row = heard(sea, "puzzle").filter((e) => e.type === "puzzle" && e.what === "show").map((e) => (e as { value: number }).value);
    const lights = sea.things.filter((c) => c.skin === "light").sort((a, b) => a.x - b.x);
    assert.deepEqual(row, lights.map((c) => c.a), "it shows from left to right");
    // The rule of the row: the shortest part that repeats.
    let part = 1;
    while (row.some((v, i) => v !== row[i % part])) part++;
    assert.ok(part <= 3);
    const doors = sea.things.filter((c) => c.skin === "door");
    const right = doors.filter((c) => c.a === row[row.length % part]);
    assert.ok(doors.length === 3 && right.length === 1);
    const goal = seed % 4 ? right[0] : doors.find((c) => c !== right[0])!;
    at(sea, goal.x, -5);
    until(sea, () => sea.puzzle!.over);
    assert.deepEqual([sea.money > 0, sea.me.hearts], [seed % 4 > 0, 3]);
  }
});

test("robot: bars of one row take turns, so one is always off", () => {
  const sea = water("robot", (p) => CITIES.robot!.opening![0].place(p));
  until(sea, () => sea.things.filter((c) => c.skin === "laser").length === 6);
  for (let i = 0; i < 150; i++) {
    stepSwim(sea, REST, STEP);
    const z = Math.min(...sea.things.filter((c) => c.skin === "laser").map((c) => c.z));
    assert.ok(sea.things.filter((c) => c.skin === "laser" && c.z === z && c.a > 0.5).length <= 2);
  }
});

test("roboshark: a caught rocket flies back and counts, a bomb that is shot sends sparks", () => {
  const sea = duel("roboshark", "rocketFire", 1);
  const shootAt = (sea: Sea, skin: string): void => {
    const shot = (skin: string) => sea.bubbles.find((b) => b.foe && b.skin === skin);
    until(sea, () => !!shot(skin), 5);
    const goal = shot(skin)!;
    run(sea, 0.3);
    const time = (goal.z - sea.me.z) / (45 - goal.vz);
    at(sea, goal.x + goal.vx * time, goal.y + goal.vy * time);
    stepSwim(sea, { ...REST, shoot: true }, STEP);
    until(sea, () => goal.skin !== skin || goal.age > 9, 2);
    at(sea, sea.me.x > 0 ? -6 : 6, -9);
  };
  shootAt(sea, "rocket");
  until(sea, () => heard(sea, "bossHurt").some((e) => e.type === "bossHurt" && e.part === "rocket"), 3);
  assert.equal(sea.boss!.data[7], 1);
  const other = duel("roboshark", "rocketFire", 1);
  shootAt(other, "bomb");
  assert.ok(other.bubbles.some((b) => b.skin === "spark"));
});

test("candy: a full jar pays, one gum too many only ends the chance", () => {
  for (const exact of [true, false]) {
    for (let level = 1; level <= 3; level++) {
      const course = placePattern({ id: "test", group: "riddle", length: 110, place: (p) => p.sum(4) }, CITIES.candy!, 100, 0.5, { s: 7 }, SPEED, { puzzles: { sum: level } });
      const sea = openSea(course, { themes: ["candy"], city: "candy", puzzles: { sum: level } });
      const away = (): void => at(sea, 2.4, -9.4);
      away();
      until(sea, () => sea.puzzle !== null);
      const { need } = sea.puzzle!;
      assert.ok(need >= 4 && need <= 10);
      const rows = new Map<number, Placement[]>();
      for (const p of course) if (p.skin === "gum") rows.set(p.z, [...(rows.get(p.z) ?? []), p]);
      // Every way through the rows, one gum or none from each.
      let ways: Placement[][] = [[]];
      for (const row of [...rows.entries()].sort((a, b) => a[0] - b[0]).map((r) => r[1])) ways = ways.flatMap((w) => [w, ...row.map((g) => [...w, g])]);
      const sum = (w: Placement[]): number => w.reduce((n, g) => n + g.a, 0);
      const way = ways.find((w) => (exact ? sum(w) === need : sum(w) > need && sum(w.slice(0, -1)) < need))!;
      for (const gum of way) {
        until(sea, () => gum.z - sea.me.z < 6);
        at(sea, gum.x, gum.y);
        until(sea, () => sea.me.z > gum.z + 1.5);
        away();
      }
      assert.ok(sea.puzzle!.over);
      assert.deepEqual([sea.money, sea.puzzleScore.sum, sea.me.hearts], [exact ? PAY.riddle[level - 1] : 0, exact ? 1 : -1, 3]);
    }
  }
});

test("candy: jelly throws the swimmer away unhurt, and fizz lifts only on its beat", () => {
  const sea = water("candy", (p) => p.hazard("jelly", 0, 0.6, -5, {}));
  at(sea, 0, -5);
  until(sea, () => heard(sea, "bounce").length > 0);
  run(sea, 0.5);
  assert.ok(sea.me.hearts === 3 && sea.me.x < -0.5);
  const fizz = water("candy", (p) => p.hazard("fizz", 0, 0, -5, { hz: 40 }));
  until(fizz, () => (fizz.things[0]?.z ?? 999) - fizz.me.z < 30);
  let asleep = 0, up = 0;
  for (let i = 0; i < 170; i++) {
    at(fizz, 0, -7);
    const awake = fizz.things[0].a > 0.5;
    stepSwim(fizz, REST, STEP);
    if (awake) up = Math.max(up, fizz.me.y + 7);
    else if (fizz.things[0].a < 0.4) asleep = Math.max(asleep, Math.abs(fizz.me.y + 7));
  }
  assert.ok(up > 0.05 && asleep < up / 3, `${up} ${asleep}`);
});

test("gummywhale: it swallows the swimmer, its open heart counts, its shut heart squirts back", () => {
  const sea = duel("gummywhale", "suckIn");
  const boss = sea.boss!, [body, heart] = boss.parts;
  assert.equal(boss.data[0], 0);
  let last = 0;
  until(sea, () => {
    assert.ok(boss.data[0] >= last && boss.data[0] - last < 0.1, "the inside comes without a jump");
    last = boss.data[0];
    return boss.act === "heart";
  }, 5);
  assert.ok(boss.data[0] > 0.9 && body.state === "gone");
  const fire = (): void => {
    at(sea, boss.x, boss.y);
    stepSwim(sea, { ...REST, shoot: true }, STEP);
  };
  fire();
  until(sea, () => sea.bubbles.some((b) => b.foe && b.skin === "juice"), 1);
  assert.equal(heard(sea, "bossHurt").length, 0);
  // Its answer would meet the next bubble on the way.
  for (const b of sea.bubbles) b.age = Infinity;
  until(sea, () => heart.state === "open", 3);
  fire();
  until(sea, () => heard(sea, "bossHurt").length === 1, 1);
});

test("every boss of a plain sea can be beaten by watching, in 45 to 80 s of fight for an average player", (t) => {
  for (const id of Object.keys(BOSSES) as BossId[]) {
    const count = 40;
    const wins: number[] = [];
    for (let seed = 1; seed <= count; seed++) {
      const sea = newSea({ bosses: [id], seed });
      skipTo(sea, "boss");
      const from = sea.time;
      while (sea.phase !== "bossOut" && sea.phase !== "lost" && sea.time < 300) stepSwim(sea, pilot(sea, "average"), STEP);
      if (sea.phase !== "bossOut") continue;
      wins.push(sea.time - from);
    }
    wins.sort((a, b) => a - b);
    const median = (wins[Math.floor((wins.length - 1) / 2)] + wins[Math.floor(wins.length / 2)]) / 2;
    t.diagnostic(`${id}: ${median.toFixed(1)} s at the first try, ${wins.length} of ${count}`);
    assert.ok(wins.length >= count * 0.85 && median >= 45 && median <= 80, `${id}: ${median.toFixed(1)} s, ${wins.length}`);
  }
});
