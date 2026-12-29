/**
 * Pirate: threads you through sunken ships. Holes, masts, swinging barrels, cannonballs, and more chests than anywhere.
 *
 * Skins: fish clown, tang, puff, angler. shark tiger, hammer. whale hump. boat sail.
 * Hazards (beside the shared ridge), and what `a` and `b` mean:
 * - wreck: the hull of a ship across the whole way, with one round hole to swim through (radius HOLE). a = x, b = y of the hole.
 * - mast: a beam. hx, hy say how it lies: tall and thin stands, wide and flat lies across the way. a = 0 stands, 1 lies.
 * - barrel: swings on a rope from the surface. The box is the barrel. a = swing -1 to 1, b = seconds that its beat is moved.
 * - cannonball: flies in from far ahead. It aims while it is far away and keeps its line for the last 30 m. a = 1 when the line is fixed.
 * - net: a soft net of rope. It holds the swimmer back for a moment and costs nothing. a, b are free.
 * Tokens and gates: key and lock, see ../riddles.ts.
 */
import { lerp } from "../maths.ts";
import { shove } from "../motion.ts";
import { fork } from "../puzzles.ts";
import { BODY, routeGentle } from "../rules.ts";
import type { CityRules, HazardRules, Pattern, Placer } from "./types.ts";

export const HOLE = 2.1;
const SWING_BEAT = 3.4;
const SWING_WIDE = 3.6;

export const wreck: HazardRules = {
  size: [10, 5.4, 1.4],
  touch: "hurt",
  aIsX: true,
  warnAt: 2.4,
  solid: (h, dx, dy) => Math.hypot(h.x + dx - h.a, h.y + dy - h.b) > HOLE - 0.35,
  hit: (h, sea) => shove(sea, h.a - sea.me.x, h.b - sea.me.y),
};

const mast: HazardRules = { size: [0.39, 5.4, 0.45], touch: "hurt" };

const barrel: HazardRules = {
  size: [0.8, 0.9, 0.8],
  touch: "hurt",
  step(h, _sea, dt) {
    const turn = ((h.age + h.b) / SWING_BEAT) * Math.PI * 2;
    if (h.age <= dt) h.x += SWING_WIDE * Math.sin(turn);
    h.a = Math.sin(turn);
    h.vx = SWING_WIDE * Math.cos(turn) * ((Math.PI * 2) / SWING_BEAT);
  },
};

const AIMS_UNTIL = 33;
const cannonball: HazardRules = {
  size: [0.6, 0.6, 0.6],
  touch: "hurt",
  warnAt: 1.8,
  step(h, sea) {
    const ahead = h.z - sea.me.z;
    if (ahead < AIMS_UNTIL + 8 * routeGentle(sea.setup) || h.a === 1) {
      h.a = 1;
      return;
    }
    const time = ahead / (sea.me.speed - h.vz);
    h.vx = (sea.me.x + h.amp - h.x) / time;
    h.vy = (sea.me.y + h.freq - h.y) / time;
  },
};

const net: HazardRules = { size: [2.4, 2.6, 0.3], touch: "stick" };

const hull = (p: Placer, z: number, x: number, y: number, quiet = false): void =>
  p.hazard("wreck", z, 0, -5, { a: x, b: y, quiet });

/** Cannonballs, one after the other. Each aims at the place where the swimmer is, so a steady move is enough. */
function salvo(p: Placer, from: number, count: number, every: number): void {
  for (let i = 0; i < count; i++) p.hazard("cannonball", from + i * every, p.r(-6, 6), -1, { vz: -10, quiet: i > 0 });
}

const opening: Pattern[] = [
  {
    id: "firstWreck", group: "hazard", length: 52,
    place(p) {
      hull(p, 24, 0, -5);
      p.coins(6, 10, 32, () => 0, () => -5);
      p.chest(43, 2);
    },
  },
  {
    // A key now, its lock in a moment.
    id: "firstKeys", group: "riddle", length: 88, choice: "keep the shape of the key in mind",
    place(p) {
      p.keys(8, 68);
      p.coins(6, 20, 40, (t) => 3 * Math.sin(t * 6), () => -5);
      p.hazard("mast", 34, 2.8, -5);
      p.hazard("mast", 46, -3, -5, { quiet: true });
    },
  },
];

const hazards: Pattern[] = [
  {
    id: "wreckRow", group: "hazard", length: 60, from: 0.12,
    place(p) {
      const x = p.r(1.5, 4.5), high = p.r(-3.6, -2.8), low = p.r(-7.6, -6.4);
      hull(p, 14, -x, high);
      hull(p, 42, x, low, true);
      p.coins(9, 8, 46, (t) => -x * Math.cos(t * Math.PI), (t) => lerp(high, low, t));
    },
  },
  {
    // A wood of masts: some stand, some lie.
    id: "mastWood", group: "hazard", length: 54,
    place(p) {
      const rows = p.d > 0.5 ? 4 : 3;
      for (let row = 0; row < rows; row++) {
        const z = 10 + row * 13;
        if (row % 2) p.hazard("mast", z, 0, p.r(-7, -3), { a: 1, hx: 9, hy: 0.45, quiet: true });
        else for (const x of [-5, -0.5, 4]) p.hazard("mast", z, x + p.r(-1, 1), -5, { quiet: x !== -0.5 });
      }
      p.coins(8, 5, 46, (t) => 2.2 * Math.cos(t * 7), (t) => -5 + 3 * Math.sin(t * 7));
    },
  },
  {
    id: "barrelSwing", group: "hazard", length: 52,
    place(p) {
      const rows = p.d > 0.45 ? 4 : 3;
      for (let row = 0; row < rows; row++) {
        for (const x of [-4, 4]) p.hazard("barrel", 10 + row * 12, x, row % 2 ? -3.2 : -6, { b: row * 0.8 + (x > 0 ? 1.7 : 0), quiet: x > 0 });
      }
      p.coins(8, 6, 44, () => 0, (t) => -4.6 + 2 * Math.cos(t * 9));
    },
  },
  {
    id: "broadside", group: "hazard", length: 52, from: 0.2,
    place(p) {
      p.boat(46, 0, { vz: -2, skin: "sail", quiet: true });
      salvo(p, 8, p.d > 0.55 ? 5 : 4, 9);
      p.coins(7, 6, 46, (t) => 4 * Math.sin(t * 6), () => -5);
    },
  },
  {
    // Through the hole, and the guns wait behind it.
    id: "wreckGuns", group: "hazard", length: 56, from: 0.4,
    place(p) {
      const x = p.r(-4, 4), y = p.r(-7, -3.5);
      hull(p, 14, x, y);
      p.coins(4, 6, 20, () => x, () => y);
      salvo(p, 30, p.d > 0.6 ? 3 : 2, 10);
    },
  },
];

const thinking: Pattern[] = [
  {
    // The way between key and lock keeps the hands busy, so the shape must stay in the head.
    id: "keysAndMasts", group: "riddle", length: 122, choice: "which key, and which lock was it",
    place(p) {
      p.keys(8, 100);
      for (const x of [-4.5, 1]) p.hazard("mast", 30, x, -5, { quiet: x > 0 });
      const y = p.r(-6.5, -3.5), hole = p.r(-3.5, 3.5);
      p.heart(45, hole, y);
      hull(p, 56, hole, y);
      p.fish(74, -3, -4, { vz: -3 });
      p.fish(80, 3, -6, { vz: -3, quiet: true });
      p.coins(5, 62, 86, (t) => 3 * Math.sin(t * 5), () => -5);
    },
  },
  {
    // Around the wreck, or through it for the treasure in its belly.
    id: "forkHold", group: "fork", length: 52, choice: "around the wreck, or through its holes to the treasure",
    place: (all) => fork(all, (p) => {
      p.hazard("wreck", 18, 6.4, -5, { hx: 5.7, a: 4.6, b: -7 });
      p.hazard("wreck", 40, 6.4, -5, { hx: 5.7, a: 4.6, b: -4, quiet: true });
      p.chest(25, 3.6);
      p.chest(32, 5.8);
      p.coins(4, 20, 38, () => 4.6, (t) => -7 - 1.5 * Math.sin(t * 3));
      if (p.d > 0.45) p.fish(33, 4, -4.5, { skin: "puff", vz: -0.5 });
    }),
  },
  {
    id: "forkBarrels", group: "fork", length: 50, choice: "calm side, or chests under swinging barrels",
    place: (all) => fork(all, (p) => {
      for (let i = 0; i < 3; i++) p.hazard("barrel", 19 + i * 9, 4.8, -7.4 + (i % 2) * 2.4, { b: i * 1.1, quiet: i > 0 });
      p.chest(23, 6);
      p.chest(32, 3.4);
      p.chest(38, 5);
    }),
  },
  {
    // Nets are soft but they hold. With a hunter behind you is no time to lose.
    id: "netVault", group: "treasure", length: 54, choice: "through the net to two chests, or around it", from: 0.15, weight: 2,
    place(p) {
      const x = p.r(2, 4.5);
      p.hazard("net", 18, x, -7.4, { hx: 3 });
      p.chest(23, x - 1.2);
      p.chest(29, x + 1.4);
      p.coins(5, 6, 24, (t) => x * t, (t) => -4 - 4 * t);
      p.fish(40, x, -6.5, { vz: -3 });
      if (p.d > 0.5) p.fish(44, x - 3, -7.5, { vz: -3, quiet: true });
    },
  },
  {
    id: "sharkMasts", group: "shark", length: 92, from: 0.5, choice: "bait it into a mast, or wait for its weak moment",
    place(p) {
      p.shark(44, {});
      for (let i = 0; i < 5; i++) p.hazard("mast", 27 + i * 12.5, i % 2 ? 2.6 : -2.6, -5, { hx: 0.8, hz: 0.8, quiet: true });
      p.coins(4, 0, 14, () => 0, () => -5);
    },
  },
];

export const pirate: CityRules = {
  id: "pirate",
  length: 1250,
  boss: "octopus",
  hard: 0.12,
  skins: { fish: ["clown"], shark: ["tiger", "hammer"], whale: ["hump"], boat: ["sail"] },
  hazards: { wreck, mast, barrel, cannonball, net },
  patterns: [...hazards, ...thinking],
  without: ["coinRing", "fishWall", "sharkPair"],
  opening,
  goals: [{ id: "chests", need: 8 }, { id: "chain", need: 4 }],
  rhythm: {
    shallow: ["hazard", "chain"],
    open: ["treasure", "fork", "hazard", "song", "fork", "riddle"],
    deep: ["shark", "fork", "whale", "boat", "chain", "fork", "treasure", "riddle", "fork", "hazard", "shark"],
  },
};
