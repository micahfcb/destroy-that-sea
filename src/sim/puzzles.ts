/**
 * Patterns that ask for a thought: shoals for a chain, forks with a calm and a risky side, sharks with something to
 * hide behind, songs. Every one can be read from afar and can be swum past without a loss.
 */
import { hover, hunt } from "./animals/fish.ts";
import type { Pattern, Placer } from "./cities/types.ts";
import { lerp } from "./maths.ts";

/** Places of a shoal around its middle. All are near enough to each other for a chain. */
const TRIO = [[-1.6, -1], [1.6, -1], [0, 1.5]];
const SQUARE = [[-2, -1.2], [2, -1.2], [-2, 1.4], [2, 1.4]];
const DIAMOND = [[-2.4, 0], [2.4, 0], [0, 1.8], [0, -1.8], [0, 0]];
const FLOWER = [[0, 0], [-2.6, 0.4], [2.6, 0.4], [-1.3, 2.1], [1.3, 2.1], [0, -2.1]];
/** How fast a shoal swims along, so there is time to trap one after the other. */
export const DRIFT = 4.4;
const shapeFor = (d: number): number[][] => (d < 0.45 ? DIAMOND : FLOWER);

/** Trap them one by one, then one pop takes all. */
function shoal(p: Placer, z: number, x: number, y: number, shape: number[][], skin = "clown"): void {
  shape.forEach(([dx, dy], i) => p.fish(z, x + dx, y + dy, { skin, vz: DRIFT, mover: hover, amp: 0.25, freq: 1.4, phase: i, quiet: i > 0 }));
}

const chains: Pattern[] = [
  {
    id: "shoalOne", group: "chain", length: 44, choice: "trap them all first, or pop now",
    place(p) {
      const x = p.r(-3.5, 3.5);
      p.coins(4, 0, 10, () => x, () => -4.5);
      shoal(p, 36, x, -4.8, shapeFor(p.d));
    },
  },
  {
    // Two shoals. The second is worth waiting for: a chain can jump from one to the other.
    id: "shoalTwo", group: "chain", length: 56, from: 0.35, choice: "join two shoals, or take one",
    place(p) {
      p.coins(4, 0, 12, (t) => -2.6 * t, () => -4.5);
      shoal(p, 34, -2.6, -4.5, TRIO);
      shoal(p, 38, 1.6, -5, TRIO, "tang");
      p.coins(4, 44, 54, () => 0, () => -5);
    },
  },
  {
    // A puff in the middle. It swells when it is close, so it comes first.
    id: "shoalPuff", group: "chain", length: 48, from: 0.3, choice: "which one first: the puff swells",
    place(p) {
      const x = p.r(-3, 3);
      shoal(p, 38, x, -4.8, SQUARE);
      p.fish(38, x, -5, { skin: "puff", vz: DRIFT });
      p.coins(4, 0, 10, () => x, () => -4.5);
    },
  },
];

/**
 * A ridge splits the way. The calm side has a few coins, the risky side has the treasure and its guards.
 * The ridge and both sides can be seen for more than 3 s before the choice.
 * The last chest of the risky side is a big one, so the prize shows itself from afar.
 */
export function fork(p: Placer, risky: (p: Placer) => void): void {
  p.hazard("ridge", 28, 0, -5);
  // The line starts in the middle and leads around the rock, so nobody has to swim into it to learn.
  p.coins(6, 2, 36, (t) => -4.5 * Math.min(1, t * 3), () => -4);
  const chests: (readonly [number, number])[] = [];
  risky({ ...p, chest: (z, x) => { chests.push([z, x]); } });
  chests.forEach(([z, x], i) => p.chest(z, x, i === chests.length - 1));
}

const forks: Pattern[] = [
  {
    // Chests under puffs: shoot them from afar, or slip through.
    id: "forkPuffs", group: "fork", length: 48, choice: "calm side or treasure under puffs",
    place: (all) => fork(all, (p) => {
      p.chest(22, 4.5);
      p.chest(35, 5.5);
      p.fish(22, 3.2, -7, { skin: "puff", vz: -0.5 });
      p.fish(33, 6, -6.5, { skin: "puff", vz: -0.5, quiet: true });
      if (p.d > 0.5) p.fish(28, 4.5, -3.5, { skin: "puff", vz: -0.5, quiet: true });
      p.coins(4, 24, 33, () => 4.5, () => -8.8);
    }),
  },
  {
    // A big shoal behind two hunters: rich for a chain.
    id: "forkShoal", group: "fork", length: 48, from: 0.3, choice: "calm side or a rich shoal behind hunters",
    place: (all) => fork(all, (p) => {
      p.fish(16, 3.5, -3, { skin: "tang", vz: -4 });
      p.fish(20, 5.5, -6, { skin: "tang", vz: -4, quiet: true });
      shoal(p, 38, 4.6, -4.8, FLOWER);
      p.chest(24, 3.4);
      p.chest(44, 5);
    }),
  },
  {
    // Three lights in the dark. The true treasure is the one that does not pulse.
    id: "forkLights", group: "fork", length: 48, from: 0.55, choice: "calm side, and which light is treasure",
    place: (all) => fork(all, (p) => {
      p.fish(20, 3, -4, { skin: "angler", a: 1, vz: -0.5, mover: hover, amp: 0.5, freq: 1.3 });
      p.fish(27, 6, -6, { skin: "angler", a: 1, vz: -0.5, mover: hover, amp: 0.5, freq: 1.3, phase: 2, quiet: true });
      p.fish(34, 3.5, -7.5, { skin: "angler", a: 1, vz: -0.5, mover: hover, amp: 0.5, freq: 1.3, phase: 4, quiet: true });
      p.chest(24, 5.5);
      p.chest(37, 4.5);
    }),
  },
];

/** Lone rocks. One of them is always near the line between the swimmer and a shark. */
function rocks(p: Placer, from: number, to: number): void {
  let side = 1;
  for (let z = from; z <= to; z += 11) {
    p.hazard("ridge", z, side * 2.4, -5, { hx: 1.3, hz: 1.3, quiet: true });
    side = -side;
  }
}

const sharks: Pattern[] = [
  {
    id: "sharkBlue", group: "shark", length: 66, from: 0.45, to: 0.68, choice: "bait it into a rock, shoot, or dodge",
    place(p) {
      p.shark(46, { skin: "blue" });
      rocks(p, 26, 59);
      p.coins(5, 0, 20, (t) => 3 * Math.sin(t * 5), () => -5);
    },
  },
  {
    // The armored one. Let it pass, then shoot its side.
    id: "sharkTiger", group: "shark", length: 88, from: 0.58, choice: "save breath for its open side",
    place(p) {
      p.shark(44, { skin: "tiger" });
      p.coins(6, 0, 30, (t) => 3.5 * Math.sin(t * 6), () => -5);
      p.coins(3, 78, 86, () => 0, () => -5);
    },
  },
  {
    // Two blue ones, one after the other, with rocks.
    id: "sharkPair", group: "shark", length: 84, from: 0.72, choice: "bait, shoot or dodge, twice",
    place(p) {
      const wait = lerp(2.4, 1.7, p.d);
      p.shark(46, { skin: "blue" });
      p.shark(46, { skin: "blue", phase: -1, amp: wait });
      rocks(p, 26, 76);
    },
  },
];

const songs: Pattern[] = [
  {
    id: "song", group: "song", length: 86, choice: "remember the order",
    place(p) {
      p.song(68);
      // The way on, while the water is still free of hunters.
      p.coins(5, 78, 90, (t) => 3 * t, () => -5);
    },
  },
];

/** Fish that hunt from both sides end up side by side, which makes a chain. */
const hunters: Pattern = {
  id: "hunterPair", group: "fish", length: 42, from: 0.2, choice: "gather the hunters, or dodge",
  place(p) {
    const count = p.d > 0.5 ? 4 : 3;
    for (let i = 0; i < count; i++) p.fish(30 + i, -6 + (12 * i) / (count - 1), p.r(-7, -2.5), { skin: "tang", vz: -1.5, mover: hunt, amp: 2, quiet: i > 0 });
    p.coins(4, 0, 12, () => 0, () => -4.5);
  },
};

export const PUZZLES: readonly Pattern[] = [...chains, hunters, ...forks, ...sharks, ...songs];
