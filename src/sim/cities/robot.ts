/**
 * Robot: exact and on a beat. Light bars switch in turn, blades turn, doors slide. Look, count, go.
 *
 * Skins: fish clown, tang, puff, angler. shark tiger, hammer, blue. whale hump. boat speed.
 * Hazards (beside the shared ridge), and what `a` and `b` mean:
 * - laser: a bar of light across the way, or from floor to surface. hx, hy say how it lies. a = 0 off, up to 0.4 a thin line
 *   as a sign, 1 on and solid. b = seconds that its beat is moved. All bars keep the same beat.
 * - rotor: four blades that turn around the middle. a = angle of the first blade in radians, b = turn in radians a second.
 * - slider: a steel wall from side to side with a window that slides. a = x of the middle of the window now, b = half width.
 * Tokens and gates: light, question and door, see ../riddles.ts.
 */
import { hunt } from "../animals/fish.ts";
import { lerp, smooth } from "../maths.ts";
import { shove } from "../motion.ts";
import { fork } from "../puzzles.ts";
import { BODY } from "../rules.ts";
import type { Beat, CityRules, HazardRules, Pattern, Placer } from "./types.ts";

const LASER_BEAT = 2.4;
const SIGN = 0.3, ON = 0.55, OFF = 0.95;

function power(h: Beat, later = 0): number {
  const beat = (((h.age + later + h.b) % LASER_BEAT) + LASER_BEAT) % LASER_BEAT / LASER_BEAT;
  const on = ON + 0.10 * h.amp, off = OFF - 0.09 * h.amp;
  return 0.4 * smooth(SIGN, SIGN + 0.05, beat) * (1 - smooth(OFF, 1, beat)) + 0.6 * smooth(on - 0.02, on + 0.02, beat) * (1 - smooth(off - 0.02, off + 0.02, beat));
}

const laser: HazardRules = {
  size: [10, 1.3, 0.3],
  touch: "hurt",
  warnAt: 1.8,
  step(h) {
    h.a = power(h);
  },
  later: power,
  solid: (h) => h.a > 0.5,
};

const BLADE = 0.4;
const rotor: HazardRules = {
  size: [4.3, 4.3, 0.4],
  touch: "hurt",
  warnAt: 2.2,
  step(h, _sea, dt) {
    h.a += h.b * dt;
  },
  later: (h, seconds) => h.a + h.b * seconds,
  solid(h, dx, dy) {
    const far = Math.hypot(dx, dy);
    if (far > h.hx + 0.3) return false;
    if (far < 0.8) return true;
    // The distance to the nearest of the four blades.
    const turn = Math.atan2(dy, dx) - h.a, quarter = Math.PI / 2;
    const off = turn - Math.round(turn / quarter) * quarter;
    return far * Math.abs(Math.sin(off)) < BLADE + BODY.y;
  },
};

const SLIDE_BEAT = 4.4;
/** aimX is the middle of its way, amp how far it slides, phase where it begins. */
const window = (h: Beat, later = 0): number => h.aimX + h.amp * Math.sin(((h.age + later) / SLIDE_BEAT) * Math.PI * 2 + h.phase);
const slider: HazardRules = {
  size: [10, 5.4, 0.8],
  touch: "hurt",
  aIsX: true,
  warnAt: 2.4,
  step(h, _sea, dt) {
    if (h.age <= dt) h.aimX = h.a;
    h.a = window(h);
  },
  later: window,
  solid: (h, dx) => Math.abs(h.x + dx - h.a) > h.b - BODY.x,
  hit: (h, sea) => shove(sea, h.a - sea.me.x, 0),
};

/** Three bars, one above the other, take turns. */
export function bars(p: Placer, z: number, turn: number, quiet = false): void {
  [-8.2, -5, -1.8].forEach((y, i) => p.hazard("laser", z, 0, y, { b: ((i * turn + 9) % 3) * (LASER_BEAT / 3), quiet: quiet || i !== 1 }));
}
/** Three columns of light side by side take turns. */
export function columns(p: Placer, z: number, turn: number, quiet = false): void {
  [-5.2, 0, 5.2].forEach((x, i) => p.hazard("laser", z, x, -5, { hx: 1.9, hy: 5.4, b: ((i * turn + 9) % 3) * (LASER_BEAT / 3), quiet: quiet || i !== 1 }));
}
/** Metres that the row of lights and its doors need. */
export const LIGHTS_WAY = 128;

const opening: Pattern[] = [
  {
    id: "firstBars", group: "hazard", length: 56, choice: "which bar is off when I get there",
    place(p) {
      bars(p, 22, 1);
      bars(p, 48, 1, true);
      p.coins(4, 2, 12, () => 0, () => -4);
    },
  },
  {
    id: "firstLights", group: "riddle", length: LIGHTS_WAY + 4, choice: "how does the row of lights go on",
    place(p) {
      p.coins(8, 6, 40, (t) => 3 * Math.sin(t * 6), () => -5);
      p.lights(LIGHTS_WAY);
      p.coins(6, 52, 84, (t) => -3 * Math.sin(t * 6), () => -6.5);
      p.coins(4, LIGHTS_WAY + 5, LIGHTS_WAY + 14, () => 0, () => -4.6);
    },
  },
];

const hazards: Pattern[] = [
  {
    id: "laserRows", group: "hazard", length: 66, alone: true, choice: "read the turn of the bars",
    place(p) {
      const rows = p.d > 0.55 ? 4 : 3, turn = p.r(0, 1) < 0.5 ? 1 : -1;
      for (let row = 0; row < rows; row++) (row % 2 ? columns : bars)(p, 12 + row * 17, turn, row > 0);
      p.coins(6, 2, 60, (t) => 2 * Math.sin(t * 7), () => -5);
    },
  },
  {
    // Slip between the blades.
    id: "rotorRow", group: "hazard", length: 60,
    place(p) {
      const count = p.d > 0.5 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        p.hazard("rotor", 14 + i * 18, i % 2 ? 3 : -3, -5, { a: i * 0.6, b: (i % 2 ? -1 : 1) * lerp(0.7, 1.3, p.d), quiet: i > 0 });
      }
      p.coins(8, 6, 52, (t) => 5 * Math.cos(t * 5), () => -5);
    },
  },
  {
    id: "sliderPair", group: "hazard", length: 58, from: 0.12,
    place(p) {
      const b = lerp(2.5, 2, p.d);
      p.hazard("slider", 16, 0, -5, { a: p.r(-2, 2), b, amp: lerp(2, 3.4, p.d), phase: p.r(0, 6) });
      p.hazard("slider", 44, 0, -5, { a: p.r(-2, 2), b, amp: lerp(2, 3.8, p.d), phase: p.r(0, 6), quiet: true });
      p.coins(5, 22, 36, (t) => 3 * Math.sin(t * 5), () => -5);
    },
  },
  {
    id: "sliderBars", group: "hazard", length: 60, alone: true, from: 0.35,
    place(p) {
      p.hazard("slider", 16, 0, -5, { a: p.r(-3, 3), b: lerp(2.6, 2.1, p.d), amp: 2, phase: p.r(0, 6) });
      bars(p, 42, 1, true);
      p.fish(54, p.r(-4, 4), -5, { vz: -4, mover: hunt, amp: 2 });
      p.coins(4, 22, 34, () => 0, () => -4);
    },
  },
  {
    id: "rotorFish", group: "fish", length: 54, from: 0.25,
    place(p) {
      p.hazard("rotor", 14, p.r(-2, 2), -5, { b: lerp(0.7, 1, p.d) });
      for (let i = 0; i < 4; i++) p.fish(28 + i * 6, -4.5 + i * 3, p.r(-7, -3), { vz: -4, mover: hunt, amp: 2, quiet: i > 0 });
    },
  },
];

const thinking: Pattern[] = [
  { id: "lightsAndDoors", group: "riddle", length: LIGHTS_WAY + 4, choice: "how does the row of lights go on",
    place(p) {
      p.lights(LIGHTS_WAY);
      p.coins(7, 4, 44, (t) => 4 * Math.sin(t * 6), () => -5);
      p.chest(24, p.r(-5, 5));
      p.fish(36, p.r(-4, 4), -7, { vz: -2 });
      p.coins(5, 58, 86, (t) => 3 * Math.sin(t * 6), () => -7);
    } },
  {
    id: "forkRotor", group: "fork", length: 50, choice: "calm side, or between the blades to the chests",
    place: (all) => fork(all, (p) => {
      p.hazard("rotor", 23, 4.8, -6, { hx: 3.4, hy: 3.4, b: lerp(0.7, 1, p.d) });
      p.chest(29, 3.4);
      p.chest(36, 6);
      p.coins(4, 26, 38, () => 4.6, () => -8.6);
      if (p.d > 0.4) p.fish(38, 4.6, -5.5, { skin: "puff", vz: -0.5 });
    }),
  },
  {
    id: "forkBars", group: "fork", length: 50, choice: "calm side, or chests between bars that take turns",
    place: (all) => fork(all, (p) => {
      for (let i = 0; i < 3; i++) p.hazard("laser", 18 + i * 10, 4.8, i % 2 ? -5 : -8, { hx: 3.2, hy: 1.6, b: i * 0.8, quiet: i > 0 });
      p.chest(23, 5.6);
      p.chest(33, 3.6);
      p.chest(39, 5.4);
    }),
  },
];

export const robot: CityRules = {
  id: "robot",
  length: 1430,
  boss: "roboshark",
  hard: -0.05,
  skins: { fish: ["clown"], shark: ["tiger", "hammer", "blue"], whale: ["hump"], boat: ["speed"] },
  hazards: { laser, rotor, slider },
  patterns: [...hazards, ...thinking],
  without: ["coinRing", "fishWall"],
  opening,
  goals: [{ id: "clam", need: 1 }, { id: "clever", need: 3 }],
  rhythm: {
    shallow: ["chain", "hazard"],
    open: ["fork", "hazard", "song", "fork", "treasure", "fish"],
    deep: ["shark", "fork", "whale", "boat", "riddle", "fork", "chain", "hazard", "shark", "fork", "hazard"],
  },
};
