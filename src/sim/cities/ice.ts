/**
 * Ice: the water moves here. Currents carry the swimmer, icebergs hang above and stand below, walls have cracks.
 *
 * Skins: fish clown, tang, puff, angler. shark hammer, blue. whale hump. boat fisher, sail.
 * Hazards (beside the shared ridge), and what `a` and `b` mean:
 * - iceberg: hx, hy, hz say its size. a = 0 hangs from the surface, 1 stands on the floor, 2 a pillar from floor to surface.
 *   Hunters and sharks that swim into it are caught.
 * - current: water that carries. No body. a = m/s to the right, b = m/s up. Several boxes in a row make one stream.
 * - crack: a wall of ice from floor to surface. a = x of the middle of its crack, b = half width of the crack.
 * - split: a wall of ice with a flat crack from side to side. a = y of the middle of the crack, b = half height.
 * - icicle: hangs at the surface, shakes, falls. a = 0 to 1 while it shakes, and stays 1 while it falls.
 */
import { hunt } from "../animals/fish.ts";
import { lerp, toward } from "../maths.ts";
import { push, shove } from "../motion.ts";
import { fork } from "../puzzles.ts";
import { BODY } from "../rules.ts";
import type { CityRules, HazardRules, Pattern, Placer } from "./types.ts";

const iceberg: HazardRules = { size: [1.8, 2.4, 1.8], touch: "hurt", baits: true, warnAt: 1.8 };

const current: HazardRules = {
  size: [2.2, 1.9, 4.2],
  touch: "none",
  aIsX: true,
  inside: (h, sea, dt) => push(sea, h.a, h.b, dt),
};

const crack: HazardRules = {
  size: [10, 5.4, 1.2],
  touch: "hurt",
  aIsX: true,
  warnAt: 2.2,
  solid: (h, dx) => Math.abs(h.x + dx - h.a) > h.b - BODY.x,
  hit: (h, sea) => shove(sea, h.a - sea.me.x, 0),
};

export const split: HazardRules = {
  size: [10, 5.4, 1.2],
  touch: "hurt",
  warnAt: 2.2,
  solid: (h, _dx, dy) => Math.abs(h.y + dy - h.a) > h.b - BODY.y,
  hit: (h, sea) => shove(sea, 0, h.a - sea.me.y),
};

const SHAKE_FROM = 27;
const FALL_FROM = 10;
const icicle: HazardRules = {
  size: [0.6, 1.5, 0.6],
  touch: "hurt",
  roams: 8,
  step(h, sea, dt) {
    const ahead = h.z - sea.me.z;
    if (ahead < SHAKE_FROM) h.a = toward(h.a, 1, dt * 1.6);
    if (ahead < FALL_FROM) h.vy -= 14 * dt;
    if (h.y < -11.5) h.vy = 0;
  },
};

const pillar = { a: 2, hx: 1.2, hy: 5.4, hz: 1.2 };
export const bergAt = (p: Placer, z: number, x: number, low: boolean, quiet = false): void =>
  p.hazard("iceberg", z, x, low ? -7.7 : -2.5, { a: low ? 1 : 0, hx: 2.4, hy: 2.6, hz: 2, quiet });

/** A stream of water from one place to another. A swimmer who lets go is carried along its whole way. */
function stream(p: Placer, z: number, long: number, from: readonly [number, number], to: readonly [number, number]): void {
  const parts = Math.round(long / 6), speed = 11 / long;
  for (let i = 0; i < parts; i++) {
    const t = (i + 0.5) / parts;
    p.hazard("current", z + long * t, lerp(from[0], to[0], t), lerp(from[1], to[1], t), {
      a: (to[0] - from[0]) * speed, b: (to[1] - from[1]) * speed, hz: long / parts / 2 + 0.2, quiet: true,
    });
  }
}

const opening: Pattern[] = [
  {
    // Let go, and the water brings you to the chest.
    id: "firstStream", group: "treasure", length: 62,
    place(p) {
      p.coins(4, 0, 9, () => 0, () => -2.5);
      stream(p, 12, 36, [0, -3], [5, -8.5]);
      p.coins(8, 14, 46, (t) => 5 * t, (t) => -3 - 5.5 * t);
      p.chest(54, 5);
    },
  },
  {
    id: "firstBergs", group: "hazard", length: 46,
    place(p) {
      bergAt(p, 14, 2, false);
      bergAt(p, 34, -2, true);
      p.coins(8, 6, 40, () => 0, (t) => (t < 0.5 ? -7 : -2.8));
    },
  },
];

const hazards: Pattern[] = [
  {
    // Under, over, under. The icebergs are wide, so going around takes longer.
    id: "bergSlalom", group: "hazard", length: 58,
    place(p) {
      const count = p.d > 0.5 ? 4 : 3, first = p.r(0, 1) < 0.5;
      for (let i = 0; i < count; i++) {
        const low = (i % 2 === 0) === first;
        bergAt(p, 10 + i * 14, -2.6, low, i > 0);
        bergAt(p, 10 + i * 14, 2.4, low, true);
      }
      p.coins(10, 6, 10 + (count - 1) * 14, () => 0, (t) => -5.1 + (first ? 1 : -1) * 2.8 * Math.cos(t * (count - 1) * Math.PI));
    },
  },
  {
    id: "icicleRows", group: "hazard", length: 50,
    place(p) {
      const rows = p.d > 0.4 ? 3 : 2;
      for (let row = 0; row < rows; row++) {
        const free = Math.floor(p.r(0, 4.99));
        for (let i = 0; i < 5; i++) if (i !== free) p.hazard("icicle", 10 + row * 15, -6 + i * 3, -1.2, { quiet: i !== (free + 1) % 5 });
        p.coins(3, 5 + row * 15, 13 + row * 15, () => -6 + free * 3, () => -5);
      }
    },
  },
  {
    // The water pushes away from the crack. Start early.
    id: "driftCrack", group: "hazard", length: 56, from: 0.12, choice: "steer against the water, and when",
    place(p) {
      const gap = p.r(2.5, 5);
      stream(p, 4, 30, [2, -5], [-5, -5]);
      p.hazard("crack", 44, 0, -5, { a: gap, b: lerp(2.3, 1.75, p.d) });
      p.coins(5, 30, 48, (t) => lerp(0, gap, Math.min(1, t * 1.5)), () => -5);
    },
  },
  {
    id: "splitWalls", group: "hazard", length: 58, from: 0.15,
    place(p) {
      const high = p.r(-3.4, -2), low = p.r(-8.4, -6.6), first = p.r(0, 1) < 0.5, b = lerp(1.6, 1.25, p.d);
      p.hazard("split", 14, 0, -5, { a: first ? high : low, b });
      p.hazard("split", 40, 0, -5, { a: first ? low : high, b });
      p.coins(9, 8, 44, () => 0, (t) => lerp(first ? high : low, first ? low : high, Math.min(1, Math.max(0, t * 1.6 - 0.3))));
    },
  },
  {
    id: "crackAndFish", group: "hazard", length: 54, from: 0.3,
    place(p) {
      const gap = p.r(-4.5, 4.5);
      p.hazard("crack", 14, 0, -5, { a: gap, b: lerp(2.3, 1.75, p.d) });
      p.coins(4, 8, 20, () => gap, () => -5);
      for (let i = 0; i < 3; i++) p.fish(36 + i * 5, p.r(-5, 5), p.r(-7.5, -2.5), { vz: -4, mover: hunt, amp: 2, quiet: i > 0 });
    },
  },
];

const thinking: Pattern[] = [
  {
    // Two streams cross. The chests lie at the end of one, icebergs at the end of the other. Where must you start?
    id: "crossStreams", group: "riddle", length: 74, choice: "which stream leads to the chests",
    place(p) {
      stream(p, 16, 36, [-5, -4.5], [5, -8.7]);
      stream(p, 16, 36, [5, -2.2], [-5, -2.2]);
      p.chest(56, 5.2);
      p.chest(63, 5.8);
      p.coins(5, 48, 66, () => 5.4, () => -8.6);
      p.hazard("iceberg", 57, -5, -2.6, { a: 0, hx: 2.6, hy: 2.6, hz: 2 });
      p.hazard("iceberg", 64, -3, -5, { ...pillar, quiet: true });
    },
  },
  {
    // The rich side pulls down, under hanging ice.
    id: "forkUndertow", group: "fork", length: 50, choice: "calm side, or the pull down to the chests",
    place: (all) => fork(all, (p) => {
      stream(p, 14, 18, [4.6, -3], [4.6, -8.6]);
      bergAt(p, 30, 4.8, false);
      p.chest(24, 4);
      p.chest(37, 5.6);
      p.coins(4, 25, 36, () => 4.8, () => -8.8);
      if (p.d > 0.4) p.fish(38, 3.6, -6, { skin: "puff", vz: -0.5 });
    }),
  },
  {
    // Two hunters guard the side. Stay behind the ice, and they catch themselves.
    id: "forkBait", group: "fork", length: 50, from: 0.22, choice: "calm side, or bait the hunters into the ice",
    place: (all) => fork(all, (p) => {
      p.hazard("iceberg", 20, 4.4, -5, { ...pillar, hx: 0.9 });
      p.fish(22, 3, -4, { vz: -6, mover: hunt, amp: 3 });
      p.fish(25, 6.5, -6, { vz: -6, mover: hunt, amp: 3, quiet: true });
      p.chest(31, 3);
      p.chest(37, 5.5);
    }),
  },
  {
    id: "baitBergs", group: "fish", length: 56, from: 0.2, weight: 2, choice: "hide behind the ice, or shoot",
    place(p) {
      for (let i = 0; i < 3; i++) {
        p.hazard("iceberg", 12 + i * 15, i % 2 ? 2.8 : -2.8, -5, { ...pillar, quiet: i > 0 });
        p.fish(18 + i * 15, (i % 2 ? -1 : 1) * p.r(1, 4), p.r(-7, -3), { vz: -7, mover: hunt, amp: lerp(2, 3, p.d), quiet: i > 0 });
      }
      p.coins(6, 4, 50, (t) => 3 * Math.sin(t * 8), () => -5);
    },
  },
  {
    // It charges twice, then it is tired. Ice stands ready for it.
    id: "sharkHammer", group: "shark", length: 104, from: 0.5, choice: "bait it into the ice, or wait until it is tired",
    place(p) {
      p.shark(44, { skin: "hammer" });
      for (let i = 0; i < 6; i++) p.hazard("iceberg", 28 + i * 13, i % 2 ? 2.6 : -2.6, -5, { ...pillar, quiet: true });
      p.coins(4, 0, 14, () => 0, () => -5);
    },
  },
];

export const ice: CityRules = {
  id: "ice",
  length: 1150,
  boss: "walrus",
  hard: 0.07,
  skins: { fish: ["clown"], shark: ["hammer", "blue"], whale: ["hump"], boat: ["fisher", "sail"] },
  hazards: { iceberg, current, crack, split, icicle },
  patterns: [...hazards, ...thinking],
  without: ["sharkTiger", "fishWall"],
  opening,
  goals: [{ id: "clever", need: 2 }, { id: "clam", need: 1 }],
  rhythm: {
    shallow: ["hazard", "chain"],
    open: ["riddle", "fork", "hazard", "song", "fork", "fish"],
    deep: ["shark", "fork", "whale", "boat", "chain", "fork", "hazard", "shark", "fork", "riddle"],
  },
};
