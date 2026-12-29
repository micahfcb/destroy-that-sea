/**
 * Candy: nothing here is as hard as it looks. Jelly throws you on, syrup holds you, fizz lifts you on a beat.
 *
 * Skins: fish clown, tang, puff, angler, ember. shark hammer, blue. whale hump. boat fisher, sail, speed.
 * Hazards (beside the shared ridge), and what `a` and `b` mean:
 * - jelly: a wobbling ball. A touch throws the swimmer away and costs nothing. a = squash 0 to 1.
 * - syrup: a cloud of sticky syrup. Steering is thick inside it.
 * - fizz: a fountain from the floor to the surface. a = 0 off, up to 0.4 small bubbles as a sign, 1 it lifts strongly.
 *   It never hurts. b = seconds that its beat is moved.
 * - lollipop: a thin stick with a hard round top. a = y of the middle of the top. b = radius of the top.
 * - wafer: a wall with one round hole (radius HOLE from pirate.ts). a = x, b = y of the hole.
 * Tokens and gates: gum and jar, see ../riddles.ts.
 */
import { hunt } from "../animals/fish.ts";
import { lerp, smooth } from "../maths.ts";
import { push } from "../motion.ts";
import { fork } from "../puzzles.ts";
import { ROW_WAY } from "../riddleLay.ts";
import { BODY } from "../rules.ts";
import { wreck } from "./pirate.ts";
import type { Beat, CityRules, HazardRules, Pattern, Placer } from "./types.ts";

const FIZZ_BEAT = 2.8;
const LIFT = 8;

const jelly: HazardRules = {
  size: [1.5, 1.5, 1.5],
  touch: "bounce",
  step(h) {
    h.a = h.spent ? Math.max(0, h.a - 0.03) : 0.15 + 0.15 * Math.sin(h.age * 3 + h.b);
    if (h.spent) h.vx *= 0.96;
  },
  solid: (h, dx, dy, dz) => Math.hypot(dx, dy, dz) < h.hx + 0.35,
};

const syrup: HazardRules = { size: [3, 3, 4], touch: "stick", warnAt: 1.8 };

function foam(h: Beat, later = 0): number {
  const beat = (((h.age + later + h.b) % FIZZ_BEAT) + FIZZ_BEAT) % FIZZ_BEAT / FIZZ_BEAT;
  return 0.4 * smooth(0.35, 0.42, beat) * (1 - smooth(0.93, 1, beat)) + 0.6 * smooth(0.53, 0.58, beat) * (1 - smooth(0.9, 0.95, beat));
}
const fizz: HazardRules = {
  size: [1.8, 5.2, 3.2],
  touch: "none",
  step(h) {
    h.a = foam(h);
  },
  later: foam,
  inside: (h, sea, dt) => { if (h.a > 0.5) push(sea, 0, LIFT, dt); },
};

const lollipop: HazardRules = {
  size: [1.7, 5.4, 0.4],
  touch: "hurt",
  solid(h, dx, dy) {
    const y = h.y + dy;
    return (Math.abs(dx) < 0.2 + BODY.x * 0.7 && y < h.a) || Math.hypot(dx, y - h.a) < h.b + 0.3;
  },
};

const wafer: HazardRules = { ...wreck };

export const pop = (p: Placer, z: number, x: number, y: number, quiet = false): void =>
  p.hazard("lollipop", z, x, -5, { a: y, b: 1.4, quiet });

/** Gums in rows, and something to dodge between them. The jar swims ahead all the time. */
function sweets(p: Placer): void {
  p.sum(4);
  p.coins(3, 8, 16, () => 0, () => -8);
}
const SWEETS_WAY = 4 * ROW_WAY + 6;

const opening: Pattern[] = [
  {
    id: "firstJelly", group: "hazard", length: 48,
    place(p) {
      p.hazard("jelly", 14, -1, -4);
      p.hazard("jelly", 26, 2.5, -6, { quiet: true });
      p.hazard("jelly", 38, -2, -3.5, { quiet: true });
      p.coins(8, 6, 44, (t) => 3.4 * Math.sin(t * 6), () => -4.5);
    },
  },
  { id: "firstSum", group: "riddle", length: SWEETS_WAY, choice: "which gums fill the jar exactly", place: sweets },
];

const hazards: Pattern[] = [
  {
    // Lollipops stand between jelly: a careless bounce ends at a stick.
    id: "jellyWood", group: "hazard", length: 60, alone: true,
    place(p) {
      const rows = p.d > 0.5 ? 5 : 4;
      for (let row = 0; row < rows; row++) {
        const z = 8 + row * 11, side = row % 2 ? 1 : -1;
        p.hazard("jelly", z, side * 1.5 + p.r(-1, 1), p.r(-6.5, -3), { b: row, quiet: row > 0 });
        pop(p, z + 5, side * -3.4, p.r(-7, -3), row > 0);
        pop(p, z + 5, side * 4.8, p.r(-7, -3), true);
      }
      p.coins(8, 6, 54, (t) => 3 * Math.sin(t * 9), () => -8.6);
    },
  },
  {
    id: "fizzRow", group: "hazard", length: 58, weight: 2, choice: "ride the fountain up, or slip past while it sleeps",
    place(p) {
      for (const x of [-5.2, -1.7, 1.8, 5.3]) p.hazard("fizz", 14, x, -5, { b: 0.6, quiet: true });
      p.hazard("wafer", 30, 0, -5, { a: p.r(-3, 3), b: -2.8 });
      for (const x of [-3.4, 0, 3.4]) p.hazard("fizz", 44, x, -5, { b: 1.8 + x * 0.1, quiet: true });
      for (let i = 0; i < 3; i++) p.fish(52, -4 + i * 4, -2.4, { vz: -2, quiet: i > 0 });
      p.coins(5, 34, 54, () => 0, () => -8);
    },
  },
  {
    id: "waferPair", group: "hazard", length: 60, from: 0.12, alone: true,
    place(p) {
      const x = p.r(2, 4.8), high = p.r(-3.6, -2.8), low = p.r(-7.6, -6.4);
      p.hazard("wafer", 14, 0, -5, { a: -x, b: low });
      p.hazard("jelly", 28, 0, -5, { hx: 1.7, hy: 1.7, hz: 1.7, quiet: true });
      p.hazard("wafer", 42, 0, -5, { a: x, b: high, quiet: true });
      p.coins(8, 8, 46, (t) => -x * Math.cos(t * Math.PI), (t) => lerp(low, high, t));
    },
  },
  {
    // The syrup is in the way of the short line. Thick arms meet quick hunters.
    id: "syrupRun", group: "hazard", length: 54, weight: 2, choice: "through the syrup to the coins, or around it", from: 0.15,
    place(p) {
      const x = p.r(-3, 3);
      p.hazard("syrup", 18, x, -5, { hx: 3.4, hz: 7 });
      p.coins(9, 11, 27, () => x, () => -5);
      const count = p.d > 0.5 ? 3 : 2;
      for (let i = 0; i < count; i++) p.fish(24 + i * 9, x + (i % 2 ? 3 : -3), -4 - i, { vz: -4, mover: hunt, amp: 2.4, quiet: i > 0 });
    },
  },
  {
    id: "lollipopRow", group: "hazard", length: 66, from: 0.2, alone: true,
    place(p) {
      for (let row = 0; row < 5; row++) {
        const shift = p.r(-1, 1);
        for (const x of [-6, -2, 2, 6]) pop(p, 8 + row * 13, x + shift + (row % 2) * 2, row % 2 ? -7 : -3, row > 0 || x !== -2);
      }
      p.coins(8, 4, 62, (t) => 2 * Math.sin(t * 8), (t) => -5 - 3 * Math.cos(t * 9));
    },
  },
];

const thinking: Pattern[] = [
  {
    id: "sumAndSticks", group: "riddle", length: SWEETS_WAY, choice: "which gums fill the jar exactly",
    place(p) {
      sweets(p);
      for (let row = 0; row < 3; row++) pop(p, 19 + (row + 1) * ROW_WAY - 6, row % 2 ? 2.4 : -2.4, -5, row > 0);
    },
  },
  {
    id: "forkSyrup", group: "fork", length: 50, choice: "calm side, or chests in the syrup with hunters about",
    place: (all) => fork(all, (p) => {
      p.hazard("syrup", 27, 5, -8, { hx: 2.8, hy: 2.4, hz: 9 });
      p.chest(22, 4);
      p.chest(29, 6.2);
      p.chest(35, 4.2);
      p.fish(25, 5, -4, { vz: -5, mover: hunt, amp: 2.5 });
      if (p.d > 0.4) p.fish(36, 4, -6, { vz: -5, mover: hunt, amp: 2.5, quiet: true });
    }),
  },
  {
    // The fountain throws you up to hot fish, or it sleeps, and the chest is yours.
    id: "forkFizz", group: "fork", length: 50, choice: "calm side, or over a sleeping fountain to the chests",
    place: (all) => fork(all, (p) => {
      p.hazard("fizz", 23, 4.8, -5, { hx: 2.8, hz: 3, b: 0.4 });
      p.hazard("fizz", 35, 4.8, -5, { hx: 2.8, hz: 3, b: 1.8, quiet: true });
      p.chest(24, 4);
      p.chest(36, 5.6);
      p.fish(28, 4, -2, { skin: "ember", vz: -0.6 });
      p.fish(38, 6, -2.2, { skin: "ember", vz: -0.6, quiet: true });
      p.coins(5, 22, 38, () => 4.8, () => -8.8);
    }),
  },
  {
    id: "sharkSweets", group: "shark", length: 90, from: 0.5, choice: "bait it, shoot, or dodge, with jelly in the way",
    place(p) {
      p.coins(4, 4, 21, (t) => -2 * t, () => -4.8);
      p.shark(44, {});
      for (let i = 0; i < 6; i++) p.hazard("ridge", 27 + i * 11, i % 2 ? 2.8 : -2.8, -5, { hx: 1.2, hz: 1.2, quiet: true });
      for (let i = 0; i < 3; i++) p.hazard("jelly", 32 + i * 22, 0, -5, { quiet: true });
    },
  },
];

export const candy: CityRules = {
  id: "candy",
  length: 1520,
  boss: "gummywhale",
  hard: -0.02,
  skins: { fish: ["clown", "clown", "ember"], shark: ["hammer", "blue"], whale: ["hump"], boat: ["fisher", "sail", "speed"] },
  hazards: { jelly, syrup, fizz, lollipop, wafer },
  patterns: [...hazards, ...thinking],
  without: ["sharkTiger", "sharkBlue", "coinRing"],
  opening,
  goals: [{ id: "chain", need: 4 }, { id: "hearts", need: 2 }],
  rhythm: {
    shallow: ["chain", "hazard"],
    open: ["fork", "hazard", "song", "fork", "hazard", "riddle"],
    deep: ["fork", "shark", "boat", "whale", "fork", "hazard", "riddle", "chain", "fork", "hazard", "hazard", "treasure"],
  },
};
