/**
 * Beach: the first sea. Warm shallows with buoys, balls, boards and sandbanks, then the deep.
 *
 * Skins: fish clown, tang, puff, angler (deep, glows). shark blue, tiger (hammer waits for a later city). whale hump.
 * boat fisher, sail, speed. What each animal does is in ../animals/species.ts and ../animals/shark.ts.
 * Hazards (beside the shared ridge), and what `a` and `b` mean:
 * - sandbank: a wall of sand from the floor almost to the surface. a = x of the middle of its gap, b = half width of the gap.
 * - surfboard: lies at the surface and plunges on a beat. a = how deep it is now, 0 to 1, and a little below 0
 *   while it lifts its nose just before it plunges. b = seconds that its beat is moved.
 * - beachball: bounces between surface and depth. A touch bumps the swimmer away and costs nothing. a = squash 0 to 1.
 * - buoy: floats at the top (y + hy) with a chain down to the floor. a = sway in metres at the top.
 */
import { smooth } from "../maths.ts";
import { shove } from "../motion.ts";
import { fork } from "../puzzles.ts";
import { BODY } from "../rules.ts";
import type { CityRules, HazardRules, Pattern } from "./types.ts";

const BOARD_BEAT = 3.2;
const BOARD_DEEP = 5;
const BALL_BEAT = 2.6;

const sandbank: HazardRules = {
  size: [10, 5, 1.3],
  touch: "hurt",
  aIsX: true,
  warnAt: 2.2,
  solid: (h, dx) => Math.abs(h.x + dx - h.a) > h.b - BODY.x,
  hit: (h, sea) => shove(sea, h.a - sea.me.x, 0),
};

const surfboard: HazardRules = {
  size: [0.75, 0.3, 2],
  touch: "hurt",
  roams: BOARD_DEEP,
  step(h, _sea, dt) {
    const beat = ((h.age + h.b) % BOARD_BEAT) / BOARD_BEAT;
    // Rests, lifts its nose as a sign, dives, comes back up.
    h.a = smooth(0.38, 0.66, beat) * (1 - smooth(0.72, 0.98, beat)) - 0.08 * smooth(0.15, 0.3, beat) * (1 - smooth(0.36, 0.42, beat));
    const y = -0.25 - h.a * BOARD_DEEP;
    h.vy = (y - h.y) / dt;
    if (h.age <= dt) h.vy = 0;
    h.pitch = Math.max(-0.7, Math.min(0.7, -h.vy * 0.09));
  },
};

const beachball: HazardRules = {
  size: [1.25, 1.25, 1.25],
  touch: "bounce",
  step(h, _sea, dt) {
    const beat = ((h.age + h.b) % BALL_BEAT) / BALL_BEAT;
    const drop = Math.sin(beat * Math.PI);
    h.a = Math.max(0, 1 - drop * 5);
    const y = -0.9 - 5.5 * drop;
    h.vy = h.age <= dt ? 0 : (y - h.y) / dt;
    h.pitch = h.age * 1.5;
  },
  solid: (_h, dx, dy, dz) => dx * dx + dy * dy + dz * dz < 1.6 * 1.6,
};

const buoy: HazardRules = {
  size: [0.9, 5, 0.9],
  touch: "hurt",
  step(h) {
    h.a = 0.25 * Math.sin(h.age * 1.3 + h.b);
  },
  solid: (h, dx, dy) => Math.abs(dx) < (dy > h.hy - 1.6 ? 0.8 : 0.22) + BODY.x,
};

const opening: Pattern[] = [
  {
    id: "firstCoins", group: "treasure", length: 48,
    place(p) {
      p.coins(5, 0, 12, () => 0, () => -2.5);
      // Something to shoot within the first seconds, beside the line.
      p.fish(16, -2, -2.8, { skin: "clown", vz: -1 });
      p.coins(5, 17, 29, (t) => 1.5 + 3 * t, () => -2.5);
      p.coins(5, 35, 48, (t) => 1 - 4.5 * t, (t) => -2.5 - 1.5 * t);
    },
  },
  {
    id: "firstFish", group: "fish", length: 52, choice: "trap both, then pop one",
    place(p) {
      p.coins(3, 0, 6, () => 0, () => -3.5);
      p.fish(20, 0, -3.5, { skin: "clown", vz: -1.2 });
      // Two side by side, close enough that one pop takes both.
      p.fish(46, -1.3, -3.8, { skin: "clown", vz: 1 });
      p.fish(46, 1.3, -3.8, { skin: "clown", vz: 1, quiet: true });
    },
  },
  {
    id: "firstDive", group: "treasure", length: 40,
    place(p) {
      p.coins(8, 2, 28, (t) => -2 * t, (t) => -3 - 5.8 * t);
      p.chest(33, -2);
    },
  },
];

const patterns: Pattern[] = [
  {
    id: "buoyLine", group: "hazard", length: 42,
    place(p) {
      const count = p.d > 0.5 ? 5 : 4;
      for (let i = 0; i < count; i++) p.hazard("buoy", 6 + i * 9, i % 2 ? 2.2 : -2.2, -5, { b: i, quiet: i > 0 });
      p.coins(9, 6, 6 + (count - 1) * 9, (t) => 3 * Math.cos(t * (count - 1) * Math.PI), () => -4);
    },
  },
  {
    id: "ballBounce", group: "hazard", length: 46, to: 0.6,
    place(p) {
      for (let i = 0; i < 4; i++) p.hazard("beachball", 8 + i * 10, -4.5 + ((i * 2) % 4) * 3 + p.r(-1, 1), -1, { b: i * 0.7, vz: -1.5, quiet: i > 0 });
      p.coins(8, 8, 40, (t) => -4 + 8 * t, (t) => -4 - 3 * Math.sin(t * 6));
    },
  },
  {
    id: "boardPlunge", group: "hazard", length: 48,
    place(p) {
      const rows = p.d > 0.4 ? 3 : 2;
      for (let row = 0; row < rows; row++) {
        for (let i = 0; i < 3; i++) p.hazard("surfboard", 10 + row * 14, -5 + i * 5 + (row % 2) * 1.5, -0.25, { b: i * 1.05 + row * 0.5, quiet: i > 0 });
      }
      p.coins(8, 6, 42, (t) => 4 * Math.sin(t * 6), () => -2.6);
    },
  },
  {
    // Boards plunge over the chests. Their beat can be read.
    id: "forkBoards", group: "fork", length: 48, to: 0.75, choice: "calm side or chests under plunging boards",
    place: (all) => fork(all, (p) => {
      for (let i = 0; i < 3; i++) p.hazard("surfboard", 18 + i * 9, 3.2 + (i % 2) * 2.6, -0.25, { b: i * 1.2, quiet: i > 0 });
      p.chest(22, 5.5);
      p.chest(33, 3.5);
      p.coins(5, 22, 34, (t) => 5.5 - 2 * t, () => -7);
    }),
  },
  {
    // One gap after the other, on changing sides.
    id: "bankGaps", group: "hazard", length: 56, from: 0.15,
    place(p) {
      const wide = 2.9 - p.d * 0.7, first = p.r(2.5, 4.5);
      p.hazard("sandbank", 12, 0, -7, { a: -first, b: wide });
      p.hazard("sandbank", 40, 0, -7, { a: first, b: wide });
      p.coins(9, 8, 44, (t) => first * -Math.cos(t * Math.PI), () => -5);
    },
  },
  {
    id: "bankAndFish", group: "hazard", length: 50, from: 0.3,
    place(p) {
      const gap = p.r(-4, 4);
      p.hazard("sandbank", 14, 0, -7, { a: gap, b: 2.8 });
      p.coins(4, 8, 20, () => gap, () => -6);
      const y = p.r(-6, -3);
      for (let i = 0; i < 3; i++) p.fish(34 + i * 4, -4 + i * 4, y, { vz: -3, quiet: i > 0 });
    },
  },
];

export const beach: CityRules = {
  id: "beach",
  length: 1045,
  boss: "puffer",
  hard: 0.2,
  // One swim here is short, and the first one of all is milder anyway.
  gifts: [],
  skins: {
    fish: ["clown"],
    shark: ["blue", "tiger"],
    whale: ["hump"],
    boat: ["fisher", "sail", "speed"],
  },
  hazards: { sandbank, surfboard, beachball, buoy },
  patterns,
  opening,
  goals: [{ id: "chain", need: 4 }, { id: "clam", need: 1 }],
  rhythm: {
    shallow: ["chain"],
    open: ["fork", "hazard", "song", "fork"],
    deep: ["shark", "chain", "whale", "boat", "fork", "shark", "hazard"],
  },
};
