/**
 * Volcano: the sea has a pulse. Hot water lifts, vents erupt in turn, rocks sink, and some fish must not be shot.
 *
 * Skins: fish clown, tang, puff, angler and ember (see ../animals/species.ts). shark blue, hammer. whale hump. boat fisher, speed.
 * Hazards (beside the shared ridge), and what `a` and `b` mean:
 * - geyser: a vent in the floor with a column up to the surface. a = 0 asleep, up to 0.4 it bubbles as a sign, 1 it erupts
 *   and is solid. b = seconds that its beat is moved. Every vent keeps the same beat, so the turn of a row can be learned.
 * - heatStream: hot water that lifts. No body. a = 0, b = m/s up.
 * - rock: sinks slowly from the surface. Its box is round. a = how it turns, in radians.
 * - crust: a wall of black stone with a flat glowing crack from side to side. a = y of the middle, b = half height.
 * - smoke: a dark cloud. It only hides what is behind it.
 */
import { hunt } from "../animals/fish.ts";
import { lerp, smooth } from "../maths.ts";
import { push } from "../motion.ts";
import { DRIFT, fork } from "../puzzles.ts";
import { split } from "./ice.ts";
import type { Beat, CityRules, HazardRules, Pattern, Placer } from "./types.ts";

const VENT_BEAT = 3;
/** Shares of the beat: when it begins to bubble, erupts, and stops. */
const SIGN = 0.45, UP = 0.685, DOWN = 0.93;

function heat(h: Beat, later = 0): number {
  const beat = (((h.age + later + h.b) % VENT_BEAT) + VENT_BEAT) % VENT_BEAT / VENT_BEAT;
  const up = UP + 0.10 * h.amp, down = DOWN - 0.06 * h.amp;
  return 0.4 * smooth(SIGN, SIGN + 0.06, beat) * (1 - smooth(DOWN, 1, beat)) + 0.6 * smooth(up - 0.03, up + 0.03, beat) * (1 - smooth(down - 0.03, down + 0.03, beat));
}

const geyser: HazardRules = {
  size: [1.5, 5.4, 0.9],
  touch: "hurt",
  baits: true,
  warnAt: 1.8,
  step(h) {
    h.a = heat(h);
  },
  later: heat,
  solid: (h) => h.a > 0.5,
};

const heatStream: HazardRules = { size: [2.4, 5, 5], touch: "none", inside: (h, sea, dt) => push(sea, 0, h.b, dt) };

const rock: HazardRules = {
  size: [1.15, 1.15, 1.15],
  touch: "hurt",
  roams: 1,
  step(h, _sea, dt) {
    h.a += dt * 0.9;
  },
  solid: (h, dx, dy, dz) => Math.hypot(dx, dy, dz) < h.hx + 0.45,
};

const crust: HazardRules = { ...split };
const smoke: HazardRules = { size: [4, 3, 3], touch: "none" };

/** Three vents side by side take turns. Which one sleeps when you are there? */
export function vents(p: Placer, z: number, turn: number, quiet = false): void {
  [-5.2, 0, 5.2].forEach((x, i) => p.hazard("geyser", z, x, -5, { hx: 1.8, b: ((i * turn + 9) % 3) * (VENT_BEAT / 3), quiet: quiet || i !== 1 }));
}
export const sink = (p: Placer, z: number, x: number, y: number, quiet = false): void =>
  p.hazard("rock", z, x, y, { vy: -1.7, quiet });

const opening: Pattern[] = [
  {
    // The water lifts, and the coins hang high.
    id: "firstLift", group: "treasure", length: 50,
    place(p) {
      p.coins(5, 0, 14, (t) => 1.5 * t, (t) => -3 - 4 * t);
      p.hazard("heatStream", 24, 1.5, -5, { b: 5 });
      p.coins(9, 18, 40, () => 1.5, (t) => -7 + 6 * Math.min(1, t * 2.2));
    },
  },
  {
    id: "firstVents", group: "hazard", length: 62, choice: "which vent sleeps when I get there",
    place(p) {
      // One vent alone shows its beat. Then three take turns.
      p.hazard("geyser", 22, 0, -5, { hx: 1.8 });
      vents(p, 54, 1, true);
      p.coins(4, 4, 14, () => 0, () => -5);
    },
  },
];

const hazards: Pattern[] = [
  {
    id: "ventRows", group: "hazard", length: 66, alone: true, choice: "read the turn of the vents",
    place(p) {
      const rows = p.d > 0.5 ? 3 : 2, turn = p.r(0, 1) < 0.5 ? 1 : -1;
      for (let row = 0; row < rows; row++) vents(p, 18 + row * 22, turn, row > 0);
      p.coins(6, 2, 60, (t) => 4 * Math.sin(t * 7), () => -5);
    },
  },
  {
    id: "rockRain", group: "hazard", length: 54,
    place(p) {
      const count = p.d > 0.5 ? 7 : 6;
      for (let i = 0; i < count; i++) sink(p, 8 + i * (40 / count), ((i * 3) % 5) * 2.8 - 5.6 + p.r(-0.8, 0.8), p.r(-7.5, -2.5), i > 0);
      p.coins(7, 6, 48, (t) => 4 * Math.sin(t * 7), (t) => -5 + 2 * Math.cos(t * 5));
    },
  },
  {
    // The hot water pushes up, and the crack is low. Or the other way: ride it up in time.
    id: "liftCrust", group: "hazard", length: 60, from: 0.1, choice: "against the lift, or let it carry",
    place(p) {
      const low = p.r(0, 1) < 0.5, y = low ? p.r(-8.2, -6.8) : p.r(-3, -2);
      for (const x of [-5, 0, 5]) p.hazard("heatStream", 20, x, -5, { b: lerp(3, 4.5, p.d), hx: 2.6, hz: 10, quiet: true });
      p.hazard("crust", 44, 0, -5, { a: y, b: lerp(1.65, 1.3, p.d) });
      p.coins(6, 28, 48, () => 0, (t) => lerp(-5, y, Math.min(1, t * 1.6)));
    },
  },
  {
    id: "crustPair", group: "hazard", length: 56, from: 0.25,
    place(p) {
      const high = p.r(-3.4, -2), low = p.r(-8.4, -6.8), first = p.r(0, 1) < 0.5, b = lerp(1.6, 1.25, p.d);
      p.hazard("crust", 14, 0, -5, { a: first ? high : low, b });
      p.hazard("crust", 40, 0, -5, { a: first ? low : high, b });
      p.coins(8, 8, 44, () => 0, (t) => lerp(first ? high : low, first ? low : high, Math.min(1, Math.max(0, t * 1.6 - 0.3))));
    },
  },
  {
    id: "smokeFish", group: "fish", length: 50, from: 0.2,
    place(p) {
      p.hazard("smoke", 18, p.r(-3, 3), -5, { hx: 5 });
      for (let i = 0; i < 4; i++) p.fish(24 + i * 6, -5 + i * 3.3, p.r(-7, -3), { skin: "ember", vz: -3, quiet: i > 0 });
      p.coins(5, 4, 44, (t) => 3 * Math.sin(t * 5), () => -8.6);
    },
  },
];

const thinking: Pattern[] = [
  {
    // A hot one swims in the shoal. Hold back: one careless bubble, and all of them are gone.
    id: "shoalEmber", group: "chain", length: 47, weight: 2, choice: "which ones to shoot, and which one not",
    place(p) {
      const x = p.r(-3, 3);
      p.coins(4, 0, 10, () => x, () => -4.5);
      const cool = [[-2.4, -1], [2.4, -1], [-1.5, 1.6], [1.5, 1.6], ...(p.d > 0.5 ? [[0, -2.4]] : [])];
      cool.forEach(([dx, dy], i) => p.fish(38, x + dx, -4.8 + dy, { skin: "clown", vz: DRIFT, quiet: i > 0 }));
      p.fish(36, x, -4.8, { skin: "ember", vz: DRIFT, quiet: true });
    },
  },
  {
    id: "forkVents", group: "fork", length: 50, choice: "calm side, or chests between vents that take turns",
    place: (all) => fork(all, (p) => {
      for (let i = 0; i < 3; i++) {
        p.hazard("geyser", 19 + i * 9, i % 2 ? 5.9 : 3, -5, { hx: 1.4, b: i, quiet: i > 0 });
      }
      p.chest(24, 3.4);
      p.chest(33, 5.8);
      p.chest(39, 3.6);
    }),
  },
  {
    // Hot guards. Shooting them is the mistake.
    id: "forkEmbers", group: "fork", length: 48, choice: "calm side, or past hot guards without a shot",
    place: (all) => fork(all, (p) => {
      p.fish(20, 3.4, -7, { skin: "ember", vz: -0.8 });
      p.fish(27, 6, -5.5, { skin: "ember", vz: -0.8, quiet: true });
      p.fish(34, 3.6, -7.4, { skin: "ember", vz: -0.8, quiet: true });
      if (p.d > 0.4) p.fish(37, 6, -4, { vz: -5, mover: hunt, amp: 2.5, quiet: true });
      p.chest(24, 5.4);
      p.chest(38, 5);
      p.coins(5, 22, 36, () => 4.8, () => -9);
    }),
  },
  {
    // The turn of the vents, long enough to learn it. The last row has the chests.
    id: "ventSong", group: "riddle", length: 92, choice: "learn the turn: where will the next hole be",
    place(p) {
      // A wrong guess costs a heart here, so there are only two rows at first, with more time between them.
      const rows = p.d > 0.6 ? 3 : 2;
      for (let row = 0; row < rows; row++) vents(p, 22 + (row * 48) / (rows - 1), 1, row > 0);
      p.heart(34, 0, -4.7);
      p.chest(82, -5);
      p.chest(82, 0);
      p.chest(82, 5);
      p.coins(4, 0, 12, () => 0, () => -5);
    },
  },
  {
    id: "sharkVents", group: "shark", length: 88, from: 0.5, choice: "bait it into the rocks, shoot, or dodge",
    place(p) {
      p.shark(44, {});
      for (let i = 0; i < 6; i++) p.hazard("ridge", 26 + i * 11, i % 2 ? 2.6 : -2.6, -5, { hx: 1.3, hz: 1.3, quiet: true });
      p.coins(4, 0, 14, () => 0, () => -5);
    },
  },
];

export const volcano: CityRules = {
  id: "volcano",
  length: 1340,
  boss: "eel",
  hard: 0,
  skins: { fish: ["clown", "clown", "ember"], shark: ["blue", "hammer"], whale: ["hump"], boat: ["fisher", "speed"] },
  hazards: { geyser, heatStream, rock, crust, smoke },
  patterns: [...hazards, ...thinking],
  without: ["sharkTiger", "fishWall", "coinRing", "sharkBlue"],
  opening,
  goals: [{ id: "clever", need: 4 }, { id: "hearts", need: 2 }],
  rhythm: {
    shallow: ["hazard", "chain"],
    open: ["riddle", "fork", "hazard", "song", "fork", "fish"],
    deep: ["shark", "fork", "whale", "boat", "chain", "fork", "hazard", "riddle", "fork", "treasure", "shark"],
  },
};
