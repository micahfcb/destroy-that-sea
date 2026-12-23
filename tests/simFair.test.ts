// Every pattern of every city must leave a way through, and every danger must show itself in time.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP } from "../src/contract.ts";
import { hunt } from "../src/sim/animals/fish.ts";
import { CITIES } from "../src/sim/cities/index.ts";
import type { Placer } from "../src/sim/cities/types.ts";
import { layCourse, placePattern, stretchesFor, type Laid } from "../src/sim/course.ts";
import { stepSwim } from "../src/sim/index.ts";
import { COMMON } from "../src/sim/patterns.ts";
import { PAY, SPEED } from "../src/sim/rules.ts";
import { songWay } from "../src/sim/song.ts";
import { HERE, largestShoal, newSea, openSea, openWay, REST, watchDangers } from "./simTools.ts";


test("the search finds a wall that nobody can pass", () => {
  const wall = { id: "wall", group: "hazard", length: 20, place: (p: Placer) => p.hazard("sandbank", 5, 0, -5, { hy: 9, a: 0, b: 0 }) } as const;
  const beach = CITIES.beach!;
  assert.equal(openWay(openSea(placePattern(wall, beach, 110, 0.5, { s: 1 }, SPEED)), 0, -3, 140), 0);
});

for (const city of Object.values(CITIES)) {
  for (const pattern of [...city.patterns, ...(city.opening ?? []), ...COMMON.filter((p) => !city.without?.includes(p.id))]) {
    test(`${city.id}: ${pattern.id} leaves an open way`, () => {
      for (const d of [0.1, 0.5, 1]) {
        for (let seed = 1; seed <= 6; seed++) {
          const course = placePattern(pattern, city, 110, d, { s: seed * 977 }, SPEED, { side: seed % 2 ? 1 : -1 });
          const [x, y] = HERE[seed % HERE.length];
          const open = openWay(openSea(course, { themes: [city.id], bosses: [city.boss] }), x, y, 110 + pattern.length + 25);
          assert.ok(open > 0, `d ${d}, seed ${seed}, from ${x},${y}`);
        }
      }
    });
  }

  test(`${city.id}: whole swims leave an open way`, () => {
    for (let seed = 1; seed <= 25; seed++) {
      const [x, y] = HERE[seed % HERE.length];
      const sea = newSea({ themes: [city.id], bosses: [city.boss], seed, help: (seed % 3) - 1 });
      while (sea.phase !== "swim") stepSwim(sea, REST, STEP);
      assert.ok(openWay(sea, x, y, sea.length - 1) > 0, `seed ${seed}`);
    }
  });

  test(`${city.id}: every danger is seen 1.2 s ahead, scary ones warn 1.5 s ahead`, () => {
    for (let seed = 1; seed <= 25; seed++) watchDangers(newSea({ themes: [city.id], bosses: [city.boss], seed, help: 1 }), seed);
  });

  test(`${city.id}: no long empty stretch, a calm start, and the deep animals stay in the deep`, () => {
    for (let seed = 1; seed <= 40; seed++) {
      const { placements } = layCourse({
        city, stretches: stretchesFor([city.id], city.length), length: city.length, speed: SPEED, seed, help: 0, level: 0, shells: 2,
      });
      // Where the swimmer meets each thing. Sharks come by their own clock.
      const meets = placements.filter((p) => p.kind !== "shark" && p.kind !== "shell")
        .map((p) => p.z + (p.vz * (p.z - p.at)) / (SPEED - p.vz)).sort((a, b) => a - b);
      // A song fills the time from its first note to its shells.
      for (const p of placements) if (p.kind === "clam") meets.push(p.at + 30, p.at + 60, p.at + songWay(p.b, SPEED));
      meets.sort((a, b) => a - b);
      let before = 0;
      for (const z of [...meets, city.length]) {
        assert.ok(z - before < 50, `seed ${seed}: nothing between ${before.toFixed(0)} and ${z.toFixed(0)}`);
        before = z;
      }
      for (const p of placements) {
        if (p.kind === "shark" || p.kind === "whale") assert.ok(p.z > city.length * 0.42, `seed ${seed}: ${p.kind} at ${p.z}`);
      }
      assert.ok(placements.some((p) => p.kind === "shark") && placements.some((p) => p.kind === "whale") && placements.some((p) => p.kind === "boat"));
    }
  });
}

test("every fork: the last chest is a big one, the risky side has 40 coins more, and its treasure is seen from afar", () => {
  for (const city of Object.values(CITIES)) {
    for (const pattern of [...city.patterns, ...COMMON].filter((p) => p.group === "fork")) {
      const laid = placePattern(pattern, city, 110, 0.5, { s: 7 }, SPEED);
      const worth = (side: number): number => laid.filter((p) => p.x * side > 0)
        .reduce((sum, p) => sum + (p.kind === "coin" ? PAY.coin : p.kind === "chest" ? (p.b ? PAY.bigChest : PAY.chest) : 0), 0);
      const chests = laid.filter((p) => p.kind === "chest").sort((a, b) => a.z - b.z);
      assert.deepEqual(chests.map((c) => c.b), chests.map((_, i) => Number(i === chests.length - 1)), pattern.id);
      assert.ok(worth(1) - worth(-1) >= 40, `${city.id} ${pattern.id}: ${worth(1)} against ${worth(-1)}`);
    }
  }
});

test("hunters keep away from songs and sharks, both edges have rocks, and every seed has its own order", () => {
  for (const city of Object.values(CITIES)) {
    const orders = new Set<string>();
    for (let seed = 1; seed <= 20; seed++) {
      const { order, placements } = layCourse({
        city, stretches: stretchesFor([city.id], city.length), length: city.length, speed: SPEED, seed, help: 0, level: 0, shells: 2,
      });
      orders.add(order.map((o) => o.group).join());
      const quiet = order.filter((o) => o.group === "song" || o.group === "shark");
      for (const p of placements) {
        if (p.mover !== hunt) continue;
        const meet = p.z + (p.vz * (p.z - p.at)) / (SPEED - p.vz);
        assert.ok(!quiet.some((o) => meet > o.from && meet < o.from + o.length + 10), `${city.id}, seed ${seed}: a hunter at ${meet.toFixed(0)}`);
      }
      const rims = placements.filter((p) => p.skin === "ridge" && Math.abs(p.x) > 7);
      assert.ok(rims.some((p) => p.x < 0) && rims.some((p) => p.x > 0));
      // Something other than coins within the first 5 s.
      assert.ok(placements.some((p) => p.kind !== "coin" && p.z + (p.vz * (p.z - p.at)) / (SPEED - p.vz) < 5 * SPEED), city.id);
    }
    assert.ok(orders.size >= 4, `${city.id}: ${orders.size} orders`);
  }
});

for (const city of Object.values(CITIES)) {
  const lay = (seed: number, shells = 2): Laid => layCourse({
    city, stretches: stretchesFor([city.id], city.length), length: city.length, speed: SPEED, seed, help: 0, level: 0, shells,
  });

  test(`${city.id}: the goals are possible in every sea`, () => {
    for (let seed = 1; seed <= 60; seed++) {
      const { placements } = lay(seed, 2 + (seed % 3));
      const chain = city.goals.find((g) => g.id === "chain")?.need ?? 0;
      assert.ok(largestShoal(placements.filter((p) => p.kind === "fish" && p.vz > 2)) >= chain, `seed ${seed}: a chain of ${chain}`);
      const count = (kind: string): number => placements.filter((p) => p.kind === kind).length;
      assert.ok(count("clam") >= 1 && count("shell") === count("clam") * (2 + (seed % 3)));
      assert.ok(count("chest") >= (city.goals.find((g) => g.id === "chests")?.need ?? 0));
    }
  });

  test(`${city.id}: something to decide at least every 15 s, and a fork every half minute`, () => {
    for (let seed = 1; seed <= 60; seed++) {
      const { order } = lay(seed);
      let last = 84, fork = 84;
      for (const o of order) {
        if (o.choice) {
          assert.ok(o.from - last < 15 * SPEED, `seed ${seed}: nothing to decide before ${o.id} at ${o.from.toFixed(0)}`);
          last = o.from + o.length;
        }
        if (o.group !== "fork") continue;
        assert.ok(o.from - fork < 34 * SPEED, `seed ${seed}: long way to the fork at ${o.from.toFixed(0)}`);
        fork = o.from;
      }
      assert.ok(order.filter((o) => o.group === "fork").length >= 3);
    }
  });
}
