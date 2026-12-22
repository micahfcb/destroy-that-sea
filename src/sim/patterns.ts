/**
 * Patterns that every sea shares. Each is written for one side and mirrored by chance.
 * Heights: -0.35 surface, -5 middle, -10 floor. Widths: -8 to 8. Every pattern leaves a way through.
 */
import { circle, hover, hunt, wave } from "./animals/fish.ts";
import type { Pattern } from "./cities/types.ts";
import { lerp } from "./maths.ts";
import { PUZZLES } from "./puzzles.ts";

const swell = (d: number, from: number, to: number): number => Math.round(lerp(from, to, d));

const treasure: Pattern[] = [
  {
    id: "coinWeave", group: "treasure", length: 40,
    place(p) {
      const y = p.r(-6, -2.5), wide = p.r(3, 5.5);
      p.coins(11, 0, 38, (t) => wide * Math.sin(t * 6.3), (t) => y + 1.2 * Math.sin(t * 3));
    },
  },
  {
    id: "coinDive", group: "treasure", length: 42,
    place(p) {
      const x = p.r(-4, 4), side = p.r(-3, 3);
      p.coins(12, 0, 40, (t) => x + side * t, (t) => -1.5 - 7.5 * Math.sin(t * Math.PI));
    },
  },
  {
    // The rich line runs along the floor under slow fish.
    id: "chestDive", group: "treasure", length: 44, choice: "dive for the chest under guard, or stay high", weight: 1.6,
    place(p) {
      const x = p.r(-5, 5);
      p.coins(7, 0, 26, (t) => x * t, (t) => -2.5 - 6.4 * t);
      p.chest(31, x);
      p.fish(31, x > 0 ? x - 3 : x + 3, -8.2, { vz: -1.5 });
      if (p.d > 0.45) p.fish(38, x, -7, { vz: -2, quiet: true });
    },
  },
  {
    id: "chestPair", group: "treasure", length: 56, choice: "two chests under guard, one or both", from: 0.35,
    place(p) {
      p.chest(12, -5);
      p.fish(12, -2.2, -8.5, { vz: -1.5 });
      p.coins(6, 18, 34, (t) => lerp(-4, 4, t), (t) => -8.5 + 3 * Math.sin(t * Math.PI));
      p.chest(42, 5);
      p.fish(42, 2, -8.5, { vz: -1.5, quiet: true });
      p.fish(50, 5, -6.8, { vz: -3, mover: hunt, amp: 2 });
    },
  },
  {
    id: "coinRing", group: "treasure", length: 30,
    place(p) {
      const x = p.r(-3.5, 3.5), y = p.r(-6.5, -4);
      for (let i = 0; i < 9; i++) p.coin(4 + i * 2.6, x + 2.6 * Math.cos(i * 0.7), y + 2.6 * Math.sin(i * 0.7));
      p.fish(30, x, y, { vz: -2, mover: hunt, amp: 1.5 });
    },
  },
  {
    id: "heartGift", group: "treasure", length: 34, from: 0.5, to: 0.92, weight: 2,
    place(p) {
      const x = p.r(3, 6);
      p.coins(5, 0, 14, (t) => x * t, (t) => -4 - 3 * t);
      p.heart(22, x, -7.5);
      p.fish(24, x - 3, -7, { vz: -2 });
      p.fish(29, x, -5, { vz: -2, quiet: true });
    },
  },
];

const fish: Pattern[] = [
  {
    // A loose line on both sides of the way. Each is its own shot.
    id: "fishTrain", group: "fish", length: 36,
    place(p) {
      const x = p.r(-3, 3), y = p.r(-6.5, -2.5), count = swell(p.d, 3, 5);
      for (let i = 0; i < count; i++) p.fish(8 + i * 5, x + (i % 2 ? 1.6 : -1.6), y, { vz: -3, quiet: i > 0 });
      p.coins(5, 14, 32, () => x + 4.5, () => y);
    },
  },
  {
    // Side by side with one hole.
    id: "fishRow", group: "fish", length: 40,
    place(p) {
      const rows = p.d > 0.55 ? 2 : 1;
      for (let row = 0; row < rows; row++) {
        const hole = Math.round(p.r(0, 4)), y = p.r(-6.5, -2.5);
        for (let i = 0; i < 5; i++) if (i !== hole) p.fish(10 + row * 22, -6.4 + i * 3.2, y, { vz: -3.5, quiet: i > 0 });
        p.coins(3, 8 + row * 22, 14 + row * 22, () => -6.4 + hole * 3.2, () => y);
      }
    },
  },
  {
    id: "fishWave", group: "fish", length: 44, from: 0.12,
    place(p) {
      const y = p.r(-6, -3), count = swell(p.d, 4, 7);
      for (let i = 0; i < count; i++) {
        p.fish(6 + i * 5.5, 0, y + (i % 2) * 1.2, { vz: -4, mover: wave, amp: lerp(3, 4.8, p.d), freq: 1.5, phase: i * 0.7, quiet: i > 0 });
      }
      p.coins(6, 10, 38, () => 0, () => (y > -4.5 ? -8.5 : -1.3));
    },
  },
  {
    // A turning ring. Coins lead through its middle.
    id: "fishCircle", group: "fish", length: 40, from: 0.25,
    place(p) {
      const x = p.r(-3, 3), count = swell(p.d, 5, 7);
      for (let i = 0; i < count; i++) {
        const turn = (i / count) * Math.PI * 2;
        p.fish(18, x, -5, { vz: -3, mover: circle, amp: 3.6, freq: lerp(0.7, 1.2, p.d), phase: turn, quiet: i > 0 });
      }
      p.coins(7, 6, 32, () => x, () => -5);
    },
  },
  {
    // Fast ones, each in its own lane.
    id: "fishDarts", group: "fish", length: 44, from: 0.3,
    place(p) {
      const count = swell(p.d, 3, 5);
      for (let i = 0; i < count; i++) {
        p.fish(8 + i * 8.5, p.r(-5.5, 5.5), p.r(-8, -2), { vz: lerp(-8, -12, p.d) });
      }
      p.coins(6, 6, 40, (t) => 5 * Math.sin(t * 4), (t) => -5 + 2 * Math.cos(t * 4));
    },
  },
  {
    // They line up with the swimmer one after the other: shoot, or step aside at the end.
    id: "fishHunters", group: "fish", length: 46, from: 0.18, weight: 2,
    place(p) {
      const count = swell(p.d, 3, 5);
      for (let i = 0; i < count; i++) {
        p.fish(8 + i * (36 / count), (i % 2 ? 1 : -1) * p.r(2, 5), p.r(-7, -2), { vz: lerp(-3.5, -6, p.d), mover: hunt, amp: lerp(1.6, 2.6, p.d) });
      }
      p.coins(6, 8, 40, (t) => 4 * Math.sin(t * 6), () => -4);
    },
  },
  {
    // Slow lanterns that bob, with room between them.
    id: "fishLanterns", group: "fish", length: 46, from: 0.55, weight: 1.3,
    place(p) {
      const rows = swell(p.d, 2, 3);
      for (let row = 0; row < rows; row++) {
        for (let i = 0; i < 4; i++) {
          p.fish(8 + row * 15, -6 + i * 4 + (row % 2) * 2 - 1, -5 + (i % 2) * 1.5, {
            skin: "angler", vz: -2, mover: hover, a: 1, amp: 1.6, freq: 1.1, phase: i * 1.6 + row, quiet: i > 0,
          });
        }
      }
      p.coins(6, 4, 42, (t) => 2 * Math.sin(t * 9), () => -9);
    },
  },
  {
    // A wall with one window.
    id: "fishWall", group: "fish", length: 40, from: 0.6,
    place(p) {
      const holeX = Math.floor(p.r(0, 3.99)), holeY = Math.floor(p.r(0, 2.99));
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 3; j++) {
          if (i === holeX && j === holeY) continue;
          p.fish(20, -6 + i * 4, -2 - j * 3, { vz: -2.5, quiet: i + j > 0 });
        }
      }
      p.coins(5, 14, 26, () => -6 + holeX * 4, () => -2 - holeY * 3);
    },
  },
];

const boats: Pattern[] = [
  {
    id: "boatOver", group: "boat", length: 44, to: 0.8,
    place(p) {
      const x = p.r(-2.5, 2.5);
      p.boat(20, x, { vz: -5 });
      p.boat(26, x > 0 ? x - 5 : x + 5, { vz: -4, quiet: true });
      p.coins(8, 6, 38, (t) => x * (1 - t), (t) => -2 - 4 * Math.sin(t * Math.PI));
    },
  },
  {
    // It crosses from side to side.
    id: "boatCross", group: "boat", length: 44, to: 0.8,
    place(p) {
      p.boat(18, p.r(-2, 2), { vx: 4, yaw: Math.PI / 2 });
      if (p.d > 0.35) p.boat(34, p.r(-2, 2), { vx: -5, yaw: -Math.PI / 2 });
      p.coins(7, 10, 40, (t) => 4 * Math.sin(t * 5), () => -3.6);
    },
  },
  {
    id: "boatChest", group: "boat", length: 46, choice: "dive for the chest, and stay low for how long", from: 0.25, to: 0.8,
    place(p) {
      const x = p.r(1.5, 5);
      p.boat(16, 0, { vz: -6 });
      p.coins(5, 6, 22, (t) => x * t, (t) => -3 - 6 * t);
      p.chest(28, x);
      p.fish(34, x, -7.5, { vz: -3, mover: hunt, amp: 1.5 });
      p.fish(37, x - 3, -7.5, { vz: -3, quiet: true });
    },
  },
];

const deep: Pattern[] = [
  {
    id: "whaleSide", group: "whale", length: 58, from: 0.45,
    place(p) {
      const x = lerp(5, 3.6, p.d);
      p.whale(26, x, -5);
      p.coins(9, 10, 46, () => x - 7, (t) => -5 + 2.5 * Math.sin(t * 5));
      p.heart(53, x - 6, -5);
    },
  },
  {
    // Above it or below it.
    id: "whaleMiddle", group: "whale", length: 58, from: 0.6,
    place(p) {
      const low = p.r(0, 1) < 0.5;
      p.whale(26, p.r(-1.5, 1.5), low ? -7 : -3.2, { hx: 4.2, amp: 0.4 });
      p.coins(9, 10, 46, (t) => 1.5 * Math.sin(t * 4), () => (low ? -1.8 : -8.6));
      p.heart(53, 0, -5);
    },
  },
];

export const COMMON: readonly Pattern[] = [...treasure, ...fish, ...boats, ...deep, ...PUZZLES];
