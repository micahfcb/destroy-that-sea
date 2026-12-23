// Mixed and crazy seas: fair like the plain ones, richer in puzzles, and both bosses take their turns.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP, type BossId, type CityId } from "../src/contract.ts";
import { freshProgress, setupFor } from "../src/game/progress.ts";
import { BOSSES } from "../src/sim/bosses/index.ts";
import { seaOf } from "../src/sim/cities/mixes.ts";
import { layCourse, placePattern, stretchesFor, type Laid } from "../src/sim/course.ts";
import { goalsFor, pilot, skipTo, stepSwim } from "../src/sim/index.ts";
import { SPEED } from "../src/sim/rules.ts";
import type { Sea } from "../src/sim/state.ts";
import { HERE, largestShoal, newSea, openSea, openWay, REST, watchDangers } from "./simTools.ts";

const MIXES: readonly CityId[] = ["fireice", "candypirate", "robovolcano", "crazy"];
const setupOf = (city: CityId, seed: number, level = 0) => setupFor({ ...freshProgress(), crazyLevel: level }, city, seed);

function lay(city: CityId, seed: number, level = 0): Laid {
  const { themes } = setupOf(city, seed, level), sea = seaOf(themes);
  return layCourse({ city: sea, stretches: stretchesFor(themes, sea.length), length: sea.length, speed: SPEED, seed, help: 0, level, shells: 2 });
}

for (const city of MIXES) {
  test(`${city}: whole swims leave an open way, and dangers show themselves in time`, () => {
    for (let seed = 1; seed <= 20; seed++) {
      const setup = setupOf(city, seed, seed % 4 ? 0 : 8);
      const sea = newSea(setup);
      while (sea.phase !== "swim") stepSwim(sea, REST, STEP);
      const [x, y] = HERE[seed % HERE.length];
      assert.ok(openWay(sea, x, y, sea.length - 1) > 0, `seed ${seed}`);
      watchDangers(newSea(setup), seed);
    }
  });

  test(`${city}: puzzles follow each other, there is always something to decide, and the goals are possible`, () => {
    for (let seed = 1; seed <= 60; seed++) {
      const { order, placements } = lay(city, seed);
      const ids = order.filter((o) => o.group === "riddle").map((o) => o.id);
      assert.ok(ids.length >= 2 && new Set(ids).size === ids.length, `seed ${seed}: ${ids}`);
      let last = 60;
      for (const o of order) {
        if (!o.choice) continue;
        assert.ok(o.from - last < 16 * SPEED, `seed ${seed}: nothing to decide before ${o.id} at ${o.from.toFixed(0)}`);
        last = o.from + o.length;
      }
      const songs = placements.filter((p) => p.kind === "clam");
      assert.ok(songs.length >= 2 && !songs[0].back && songs.slice(1).every((p) => p.back), "the known song comes first");
      const need = (id: string): number => goalsFor(setupOf(city, seed)).find((g) => g.id === id)?.need ?? 0;
      assert.ok(placements.filter((p) => p.kind === "chest").length > need("chests"), `seed ${seed}: chests`);
      assert.ok(largestShoal(placements.filter((p) => p.kind === "fish" && p.vz > 2)) >= need("chain"), `seed ${seed}: chain`);
    }
  });
}

test("where two worlds meet, the patterns leave an open way", () => {
  for (const city of MIXES.slice(0, 3)) {
    const { themes, bosses } = setupOf(city, 1), sea = seaOf(themes);
    for (const pattern of sea.patterns) {
      for (let seed = 1; seed <= 12; seed++) {
        const course = placePattern(pattern, sea, 110, (seed % 3) / 2, { s: seed * 977 }, SPEED, { side: seed % 2 ? 1 : -1 });
        const [x, y] = HERE[seed % HERE.length];
        assert.ok(openWay(openSea(course, { themes, bosses }), x, y, 110 + pattern.length + 20) > 0, `${pattern.id}, seed ${seed}`);
      }
    }
  }
});

test("a song that wants the reverse order opens only backwards", () => {
  for (const back of [true, false]) {
    const course = placePattern({ id: "test", group: "song", length: 90, place: (p) => p.song(68) }, seaOf(["beach"]), 60, 0.5, { s: 4 }, SPEED, { shells: 3, back: true });
    const sea = openSea(course);
    while (!sea.things.some((c) => c.kind === "clam" && c.state === 2)) stepSwim(sea, REST, STEP);
    const shells = sea.things.filter((c) => c.kind === "shell").sort((a, b) => (back ? b.phase - a.phase : a.phase - b.phase));
    assert.ok(shells.length === 3 && shells.every((s) => s.back));
    for (const shell of shells) {
      sea.me.x = sea.wantX = shell.x;
      sea.me.y = sea.wantY = shell.y;
      sea.me.z = shell.z - 1;
      stepSwim(sea, REST, STEP);
    }
    assert.deepEqual([sea.clams, sea.me.hearts], [back ? 1 : 0, 3]);
  }
});

test("another try against two bosses only plays the remaining turns", () => {
  const order = ["puffer", "walrus", "puffer", "walrus"] as const;
  for (const [turn, level, stage] of [[0, 0, 0], [1, 0, 0], [2, 0, 2], [3, 0, 2], [0, 3, 1], [1, 3, 1], [2, 3, 2], [3, 3, 2]]) {
    const sea = newSea({ bosses: ["puffer", "walrus"], seed: 2, atBoss: turn, level });
    assert.deepEqual([sea.phase, sea.fight!.turn, sea.boss!.id, sea.boss!.stage, sea.me.hearts], ["bossIntro", turn, order[turn], stage, 3]);
    const met: string[] = [];
    while (!sea.arrived && sea.phase !== "lost" && sea.time < 400) {
      stepSwim(sea, pilot(sea, "strong"), STEP);
      for (const e of sea.events) if (e.type === "bossStage") met.push(e.boss);
      sea.events.length = 0;
    }
    assert.deepEqual(met, order.slice(turn));
  }
});

test("any two bosses can take turns, and the fight ends in good time", () => {
  const ids = Object.keys(BOSSES) as BossId[];
  let sum = 0, count = 0;
  for (const one of ids) {
    for (const two of ids) {
      if (one === two) continue;
      const sea: Sea = newSea({ bosses: [one, two], seed: 3, level: ids.indexOf(one) % 3 });
      skipTo(sea, "boss");
      const from = sea.time, met: string[] = [];
      while (sea.phase !== "arrival" && sea.phase !== "lost" && sea.time < 400) {
        sea.me.hearts = 3;
        stepSwim(sea, pilot(sea, "strong"), STEP);
        for (const e of sea.events) if (e.type === "bossIntro") met.push(e.boss);
        sea.events.length = 0;
        assert.ok(Number.isFinite(sea.me.x + sea.me.y + (sea.boss?.x ?? 0) + (sea.boss?.y ?? 0) + (sea.boss?.z ?? 0)));
      }
      assert.equal(sea.phase, "arrival", `${one} and ${two}`);
      assert.deepEqual(met, [one, two, one, two]);
      sum += sea.time - from;
      count++;
    }
  }
  assert.ok(sum / count < 100, `${(sum / count).toFixed(0)} s`);
});
