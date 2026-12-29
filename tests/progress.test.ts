// Money, cities, shop, quiet help, and saved data that is old or broken.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STEP, type CityId, type Progress } from "../src/contract.ts";
import { afterLoss, afterWin, canOpen, cityPrice, cleanProgress, freshProgress, nextCity, openCity, ROUTE, setupFor, shoreTreasure, swimReward } from "../src/game/progress.ts";
import { buy, BUBBLE_LOOK_IDS, canBuy, ITEMS, LOOK_IDS, owned, priceOf, shopPurse, wear, type Item } from "../src/game/shop.ts";
import { BUBBLE_LOOKS, FIRST_BUBBLE, FIRST_LOOK, LOOKS } from "../src/scene/creatures/looks.ts";
import { goalsFor, retryGoalsFor, watchGoals } from "../src/sim/goals.ts";
import { createSwim, pilot, stepSwim } from "../src/sim/index.ts";
import { clever, trap } from "../src/sim/pops.ts";
import type { Critter, Sea } from "../src/sim/state.ts";

const item = (kind: Item["kind"], id: string): Item => ITEMS.find((i) => i.kind === kind && i.id === id)!;
const rich = (): Progress => ({ ...freshProgress(), money: 5000 });

test("a city opens after the one before is won and paid", () => {
  let p = freshProgress();
  assert.equal(nextCity(p), "ice");
  const early = { ...p, money: 9999 };
  assert.equal(openCity(early, "ice"), early, "the beach must be won first");
  p = afterWin(p, "beach", 250);
  assert.ok(canOpen(p, "ice") && !canOpen(p, "pirate"));
  const q = openCity(p, "ice");
  assert.deepEqual(q.open, ["beach", "ice"]);
  assert.equal(q.money, 250 - cityPrice("ice"));
  assert.equal(openCity(q, "ice"), q, "only once");
  assert.equal(nextCity({ ...p, open: [...ROUTE] }), null);
});

test("the first beach win pays for the next city with its shore treasure", () => {
  const wins = (skill: "weak" | "average"): number[] => {
    const out: number[] = [];
    for (let seed = 1; seed <= 25; seed++) {
      const swim = createSwim(setupFor(freshProgress(), "beach", seed));
      let won = false;
      while (!won && swim.phase !== "lost") {
        stepSwim(swim, pilot(swim, skill), STEP);
        won = swim.events.some((e) => e.type === "arrive");
        swim.events.length = 0;
      }
      if (won) out.push(swim.money);
    }
    return out;
  };
  for (const skill of ["weak", "average"] as const) {
    const p = freshProgress(), earned = wins(skill);
    assert.ok(earned.length > 0);
    for (const money of earned) assert.ok(canOpen(afterWin(p, "beach", money + shoreTreasure(p, "beach", money)), "ice"));
  }
});

test("the shop: levels, looks, pets, and never below zero", () => {
  let p = rich();
  const flippers = item("flippers", "flippers");
  const prices: (number | null)[] = [];
  for (let i = 0; i < 4; i++) {
    prices.push(priceOf(p, flippers));
    p = buy(p, flippers);
  }
  assert.equal(p.upgrades.flippers, 3);
  assert.equal(prices[3], null);
  assert.ok(owned(p, flippers));
  assert.equal(p.money, 5000 - prices.reduce<number>((sum, n) => sum + (n ?? 0), 0));

  p = buy(rich(), item("look", "robot"));
  assert.equal(p.look, "robot");
  assert.equal(buy(p, item("look", "robot")), p, "bought only once");
  p = buy(p, item("pet", "turtle"));
  assert.equal(p.pet, "turtle");
  assert.equal(wear(p, item("pet", "turtle")).pet, null, "a second tap sends it home");
  assert.equal(wear(p, item("look", "dino")), p, "not owned");
  const poor = { ...freshProgress(), money: 5 };
  for (const i of ITEMS) assert.ok(buy(poor, i).money >= 0 && (priceOf(poor, i) === null || buy(poor, i) === poor));
  for (const id of ["wave", "coral", "mint", "sunny", "berry", "storm", "clear"]) assert.ok(freshProgress().looks.includes(id));
});

test("the shop sells exactly the looks that the picture can draw", () => {
  assert.deepEqual([...LOOK_IDS].sort(), LOOKS.map((l) => l.id).sort());
  assert.deepEqual([...BUBBLE_LOOK_IDS].sort(), BUBBLE_LOOKS.map((l) => l.id).sort());
  for (const l of LOOKS) assert.equal(item("look", l.id).price > 0, l.suit, l.id);
  assert.equal(freshProgress().look, FIRST_LOOK);
  assert.equal(freshProgress().bubbleLook, FIRST_BUBBLE);
});

test("quiet help follows recent results", () => {
  let p = freshProgress();
  const after: number[] = [];
  for (let i = 0; i < 4; i++) after.push((p = afterLoss(p, 10)).help);
  assert.deepEqual(after, [0, -0.6, -1, -1]);
  assert.equal(p.money, 40, "coins of a lost swim are kept");
  p = afterWin(p, "beach", 100);
  assert.equal(p.help, 0);
  for (let i = 0; i < 5; i++) p = afterWin(p, "beach", 0);
  assert.equal(p.help, 1);
  assert.deepEqual(p.won, ["beach"]);
});

test("a win from the boss on opens the next city, and nothing is paid twice", () => {
  const lost = afterLoss(freshProgress(), 170, "beach");
  const swim = createSwim({ ...setupFor(lost, "beach", 3), atBoss: 1 });
  let won = false;
  while (!won && swim.phase !== "lost") {
    stepSwim(swim, pilot(swim, "strong"), STEP);
    won = swim.events.some((e) => e.type === "arrive");
    swim.events.length = 0;
  }
  assert.ok(won);
  const p = afterWin(lost, "beach", swim.money, swim.goals, swim.songScore, swim.puzzleScore);
  assert.equal(p.money, 170 + swim.money);
  assert.deepEqual([p.shells, p.puzzles], [lost.shells, lost.puzzles]);
  assert.ok(p.won.includes("beach") && canOpen(p, "ice"));
});

test("only until the first win the sea is milder", () => {
  assert.equal(setupFor(freshProgress(), "beach", 1).first, true);
  assert.equal(setupFor(afterLoss(freshProgress(), 10), "beach", 1).first, true);
  assert.equal(setupFor(afterWin(freshProgress(), "beach", 10), "beach", 1).first, false);
});

test("every city has a setup, and crazy seas change with the seed and the level", () => {
  const p = freshProgress();
  for (const city of ROUTE) {
    const s = setupFor(p, city, 7);
    assert.ok(s.themes.length >= 1 && s.bosses.length === Math.min(2, s.themes.length), city);
    assert.equal(new Set(s.themes).size, s.themes.length);
  }
  const seen = new Set<string>();
  for (let seed = 0; seed < 60; seed++) seen.add(setupFor({ ...p, crazyLevel: seed % 6 }, "crazy", seed).themes.join());
  assert.ok(seen.size > 25, `${seen.size} different seas`);
  assert.deepEqual(setupFor(p, "crazy", 9), setupFor(p, "crazy", 9));
  assert.equal(afterWin(p, "crazy", 1).crazyLevel, 1);
});

test("each kind of puzzle gets richer after a right answer and simpler after a wrong one, from 1 to 3", () => {
  let p = freshProgress();
  for (let i = 0; i < 4; i++) p = afterWin(p, "pirate", 0, [], 0, { keys: 2, sum: 1 });
  assert.deepEqual(p.puzzles, { keys: 3, sum: 3 });
  p = afterLoss(p, 0, "pirate", [], 0, { keys: -1, pattern: -1 });
  assert.deepEqual(p.puzzles, { keys: 2, sum: 3, pattern: 1 });
  assert.deepEqual(cleanProgress({ puzzles: { keys: 9, sum: "x", moon: 2 } }).puzzles, { keys: 3 });
});

test("saved data that is missing, old or broken is repaired", () => {
  for (const bad of [null, undefined, 4, "x", [], {}, { money: "much", open: 7, upgrades: null, looks: [3], seenHints: {} }]) {
    assert.deepEqual(cleanProgress(bad), freshProgress());
  }
  const p = cleanProgress({
    money: -5.5, open: ["pirate", "moon"], won: ["ice"], upgrades: { flippers: 9, bubbles: 1.7 }, pets: ["dolphin", "cat"], pet: "turtle",
    looks: ["dino", "wig"], look: "dino", bubbleLook: "gold", help: 77, lossesInRow: 3, side: "up", music: false, crazyLevel: NaN, extra: 1,
  });
  assert.deepEqual(p, {
    ...freshProgress(), open: ["beach", "ice", "pirate"], won: ["ice"], upgrades: { flippers: 3, bubbles: 1 }, pets: ["dolphin"],
    looks: [...freshProgress().looks, "dino"], look: "dino", help: -1, lossesInRow: 3, music: false,
  });
  const good = buy(afterWin(rich(), "beach" as CityId, 300), item("bubbleLook", "gold"));
  assert.deepEqual(cleanProgress(JSON.parse(JSON.stringify(good))), good);
});

test("all nine first unlocks leave enough to buy a power upgrade and still open the next city once", () => {
  let p = freshProgress();
  assert.equal(shoreTreasure(p, "beach", 86), 320 - 86);
  for (const [i, city] of ROUTE.slice(0, -1).entries()) {
    const next = ROUTE[i + 1];
    // Exercise the guarantee with neither enough cash from earlier wins nor a base-price upgrade every time.
    p = { ...p, money: 0, upgrades: { flippers: 3, bubbles: (i % 3) as 0 | 1 | 2 } };
    const bubbles = item("bubbles", "bubbles"), price = priceOf(p, bubbles)!;
    const coins = shoreTreasure(p, city, 5);
    assert.ok(coins >= 40);
    p = afterWin(p, city, 5 + coins);
    assert.deepEqual(shopPurse(p), { fare: cityPrice(next), saved: cityPrice(next), spendable: price }, city);
    p = buy(p, bubbles);
    assert.equal(p.upgrades.bubbles, i % 3 + 1, city);
    assert.ok(canOpen(p, next), next);
    assert.equal(shoreTreasure(p, city, 5), 0, "only the first win has a treasure");
    p = openCity(p, next);
    assert.equal(p.money, 0);
    assert.equal(openCity(p, next), p, "Open charges once");
  }
  assert.equal(shoreTreasure(p, "crazy", 5), 0);
  assert.ok(shoreTreasure({ ...freshProgress(), money: 900 }, "beach", 5) === 40);
});

test("either upgrade can be bought first, and the second cannot touch the fare", () => {
  const flippers = item("flippers", "flippers"), bubbles = item("bubbles", "bubbles");
  for (const [first, second] of [[flippers, bubbles], [bubbles, flippers]]) {
    const win = afterWin(freshProgress(), "beach", 320);
    assert.ok(canBuy(win, first));
    const bought = buy(win, first);
    assert.equal(bought.money, 200);
    assert.equal(canBuy(bought, second), false);
    assert.equal(buy(bought, second), bought);
    assert.ok(canOpen(bought, "ice"));
  }
});

test("cosmetics and pets can spend the surplus but never the fare", () => {
  const gold = item("bubbleLook", "gold"), turtle = item("pet", "turtle");
  const tight = afterWin(freshProgress(), "beach", 330);
  for (const thing of [gold, turtle]) {
    assert.equal(canBuy(tight, thing), false);
    assert.equal(buy(tight, thing), tight);
  }
  const opened = openCity(tight, "ice");
  assert.deepEqual(shopPurse(opened), { fare: 0, saved: 0, spendable: 130 });
  const stocked = afterWin(freshProgress(), "beach", 730);
  const bought = buy(buy(stocked, gold), turtle);
  assert.equal(bought.money, 200);
  assert.equal(bought.bubbleLook, "gold");
  assert.equal(bought.pet, "turtle");
});

test("a stranded old save recovers exactly the missing fare after its first swim with a pickup", () => {
  const old = cleanProgress({ won: ["beach"], open: ["beach"], money: 80, upgrades: { flippers: 1, bubbles: 1 } });
  assert.deepEqual(shopPurse(old), { fare: 200, saved: 80, spendable: 0 });
  assert.equal(swimReward(old, "beach", false, 0, 0).earned, 0);
  const banked = { ...old, money: 85 };
  const reward = swimReward(banked, "beach", false, 5, 5);
  assert.deepEqual(reward, { earned: 115, money: 120, treasure: 0 });
  const recovered = afterLoss(banked, reward.earned, "beach");
  assert.equal(recovered.money, 200);
  assert.ok(canOpen(recovered, "ice"));
  assert.equal(swimReward(recovered, "beach", false, 9, 0).earned, 9);
  assert.equal(swimReward(old, "beach", false, 130, 0).earned, 130, "normal earnings can close the gap too");
});

test("zero, one or two route stars survive two boss losses and a win without repeating a payout", () => {
  for (const count of [0, 1, 2]) {
    let progress = freshProgress();
    let setup = setupFor(progress, "beach", 4);
    let goals = goalsFor(setup).map((g, i) => ({ ...g, done: i > 0 && i <= count }));
    for (const money of [170, 10]) {
      progress = afterLoss(progress, money, setup.city, goals);
      const retry = { ...setupFor(progress, setup.city, setup.seed), atBoss: 1 };
      goals = retryGoalsFor(retry, setup, goals);
      assert.deepEqual(goals.map((g) => g.done), [false, count >= 1, count >= 2]);
      setup = retry;
    }
    const swim = createSwim(setup);
    goals.forEach((g, i) => { if (g.done) Object.assign(swim.goals[i], { have: g.have, done: true }); });
    while (swim.phase !== "lost" && !swim.events.some((e) => e.type === "arrive") && swim.time < 150) {
      swim.events.length = 0;
      stepSwim(swim, pilot(swim, "strong"), STEP);
    }
    assert.deepEqual(swim.goals.map((g) => g.done), [true, count >= 1, count >= 2]);
    const reward = swimReward(progress, setup.city, true, swim.money, 0);
    progress = afterWin(progress, setup.city, reward.earned + reward.treasure, swim.goals);
    assert.equal(progress.money, 180 + swim.money + reward.treasure);
    assert.equal(progress.stars.beach, (1 << (count + 1)) - 1);
  }
});

test("a boss checkpoint with full hearts still cannot earn the full-swim hearts star", () => {
  const setup = setupFor(freshProgress(), "candy", 1);
  const next = { ...setup, atBoss: 1 };
  const goals = goalsFor(setup).map((g) => ({ ...g, done: g.id === "hearts" }));
  assert.equal(retryGoalsFor(next, setup, goals).find((g) => g.id === "hearts")?.done, false);
  const sea = createSwim(next) as Sea;
  sea.arrived = true;
  watchGoals(sea);
  assert.equal(sea.me.hearts, 3);
  assert.equal(sea.goals.find((g) => g.id === "hearts")?.done, false);
});

test("trick goals count each accepted trick once and ignore an ordinary clownfish trap", () => {
  const setup = setupFor(freshProgress(), "ice", 1);
  const sea = createSwim(setup) as Sea;
  const animal = { kind: "fish", x: 0, y: 0, z: 20 } as Critter;
  const goal = sea.goals.find((g) => g.id === "clever")!;
  const count = () => (goal as ReturnType<typeof goalsFor>[number]).count;
  trap(sea, animal);
  watchGoals(sea);
  assert.equal(count(), 0);
  clever(sea, animal, "puff", 0);
  watchGoals(sea);
  watchGoals(sea);
  assert.equal(count(), 1);
  clever(sea, { ...animal, kind: "shark" }, "bait", 0);
  watchGoals(sea);
  assert.equal(count(), goal.need);
  assert.ok(goal.done);
  assert.equal(sea.events.filter((e) => e.type === "goal").length, 1);
});
