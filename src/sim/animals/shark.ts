/**
 * Sharks show themselves, circle ahead, take aim, then charge. Each type has one rule and one weakness.
 *
 * - blue: charges in a straight line at the place where the swimmer is when it starts. Bait it into a rock, a buoy or a boat.
 * - tiger: armored in front, bubbles bounce off. After its charge it swims past and rests with its side open.
 * - hammer: charges twice without a break. Then it is tired, and one bubble is enough.
 *
 * state: 0 comes nearer, 1 circles, 2 takes aim (warn), 3 charges and still turns, 4 angry after breaking out,
 * 5 charges in a fixed line, 6 swims past the swimmer to the front (harmless), 7 rests with its side open.
 * a = charges so far. b = bubbles it takes when fresh. aimX, aimY = its place while it takes aim.
 * hidX = the place of the swimmer in the middle of the aim. While it charges, aimX and aimY are the swimmer's place when the line was fixed.
 * phase = the side it circles on, freq = seconds of circling, amp = seconds it lets another shark go first.
 */
import { touches } from "../bodies.ts";
import { HAZARDS } from "../cities/index.ts";
import { clamp, ease, toward } from "../maths.ts";
import { clever, trap } from "../pops.ts";
import { gentle, HELP, PAY, routeGentle } from "../rules.ts";
import { emit, type Critter, type Mover, type Sea } from "../state.ts";
import { setMood, warn } from "../things.ts";

type Type = {
  /** Seconds in which a charge still turns with the swimmer. */
  turns: number;
  armor: boolean;
  charges: number;
  /** Rests after the last charge, with an open side. */
  rests: boolean;
};
const TYPES: Record<string, Type> = {
  blue: { turns: 0, armor: false, charges: 1, rests: false },
  tiger: { turns: 0.3, armor: true, charges: 1, rests: true },
  hammer: { turns: 0.3, armor: false, charges: 2, rests: true },
};
const typeOf = (c: Critter): Type => TYPES[c.skin] ?? TYPES.blue;

const NEAR = 24;
const SHARK_AIM = 1.55;
/** Longer with quiet help. */
export const aimTime = ({ setup }: Pick<Sea, "setup">): number => SHARK_AIM * (1 + HELP.signs * gentle(setup) + 0.45 * routeGentle(setup));
/** How fast the gap closes in a charge, in m/s. */
const CHARGE = 16;
const FIRST_CHARGE = 9.5;
const BEACH_RETURN_CHARGE = 22;
/** It takes aim from the side. To shoot it, the swimmer must get in line with it. */
const AIM_ASIDE = 3.4;
/** Metres that the swimmer must have moved after the line was fixed, to call it a trick. */
const LEFT = 0.8;
const REST_AHEAD = 17;
const REST_TIME = 3;
/** The state with the fixed line, for the fairness test. */
export const FIXED = 5;
const PASSING = 6;
export const RESTING = 7;

function go(c: Critter, state: number): void {
  c.state = state;
  c.stateT = 0;
}

/** Swims to a place beside the path that keeps its distance to the swimmer. */
function hold(c: Critter, sea: Sea, x: number, y: number, ahead: number, rate: number, dt: number): void {
  const k = ease(5, dt);
  c.vx += (clamp((x - c.x) * rate, -9, 9) - c.vx) * k;
  c.vy += (clamp((y - c.y) * rate, -6, 6) - c.vy) * k;
  c.vz += (sea.me.speed + clamp((sea.me.z + ahead - c.z) * 1.6, -20, 14) - c.vz) * k;
}

function turnTo(c: Critter, yaw: number, pitch: number, rate: number, dt: number): void {
  c.yaw += (yaw - c.yaw) * ease(rate, dt);
  c.pitch += (pitch - c.pitch) * ease(rate, dt);
}

function aim(c: Critter, sea: Sea): void {
  const { me } = sea;
  const time = Math.max(0.6, (c.z - me.z) / (me.speed - c.vz));
  c.vx = (me.x - c.x) / time;
  c.vy = (me.y - c.y) / time;
}

function charge(c: Critter, sea: Sea, fast: number): void {
  const speed = sea.setup.first ? FIRST_CHARGE : sea.setup.city === "beach" ? BEACH_RETURN_CHARGE : CHARGE;
  c.vz = sea.me.speed - speed * fast * (1 - 0.27 * routeGentle(sea.setup));
  aim(c, sea);
  setMood(c, "attack");
  c.a += 1;
  c.passed = false;
  go(c, 3);
}

function takeAim(c: Critter, sea: Sea): void {
  warn(sea, c);
  c.aimX = clamp(sea.me.x + (c.x < sea.me.x ? -AIM_ASIDE : AIM_ASIDE), -7, 7);
  go(c, 2);
}

const isHard = (c: Critter): boolean =>
  c.kind === "boat" || c.kind === "whale"
  || (c.kind === "hazard" && (HAZARDS[c.skin]?.touch === "hurt" || HAZARDS[c.skin]?.touch === "wall"));

/**
 * A charge into something hard. It is a trick when the swimmer waited behind that rock while the shark took aim, and left
 * after the line was fixed. Then the shark floats in a bubble. Otherwise it was luck: the shark just sees stars and goes.
 */
function crash(c: Critter, sea: Sea): void {
  for (const other of sea.things) {
    if (!isHard(other) || !touches(other, c.x, c.y, c.z, c.hx * 0.9, c.hy * 0.9, 1)) continue;
    const { me } = sea, room = other.hx + 1.8;
    // hidX is the swimmer in the middle of the aim, aimX when the line was fixed.
    const lured = Math.abs(c.hidX - other.x) < room && Math.abs(c.aimX - other.x) < room && Math.abs(c.aimY - other.y) < other.hy + 1.2;
    if (lured && Math.hypot(me.x - c.aimX, me.y - c.aimY) > LEFT) {
      clever(sea, c, "bait", PAY.sharkTrick);
      trap(sea, c);
    } else {
      emit(sea, { type: "bounce", x: c.x, y: c.y, z: c.z });
      leave(c, sea);
    }
    return;
  }
}

/** What comes after a charge that went past. */
function afterCharge(c: Critter, sea: Sea): void {
  if (c.z > sea.me.z - 5 || !typeOf(c).rests) return;
  setMood(c, "calm");
  c.aimX = c.x < 0 ? -1 : 1;
  go(c, PASSING);
}

function leave(c: Critter, sea: Sea): void {
  c.spent = true;
  c.vx = c.x < 0 ? -7 : 7;
  c.vy = -1;
  c.vz = sea.me.speed + 7;
  c.yaw = c.x < 0 ? -2.4 : 2.4;
}

export const shark: Mover = {
  step(c, sea, dt) {
    const { me } = sea;
    if (c.spent) return;
    // Bubbles slow everything it does: its turns, its patience and its charge.
    const pace = 1 - 0.55 * c.slow;
    c.stateT -= dt * (1 - pace);
    if (c.mood === "slowed" && c.moodT > 0.5) setMood(c, c.state === 4 ? "angry" : "calm");
    // It gets over single bubbles, so it takes a real burst to trap it.
    if (c.slow <= 0 && c.need < c.b && c.state !== RESTING) {
      c.need += 1;
      c.slow = 0.6;
    }
    const side = c.phase;
    switch (c.state) {
      case 0:
        hold(c, sea, side * 5, c.aimY, NEAR, 2, dt);
        turnTo(c, 0, 0, 3, dt);
        if (c.z - me.z < NEAR + 5) go(c, 1);
        break;
      case 1: {
        const turn = c.stateT * 1.9;
        hold(c, sea, side * 5.2 * Math.cos(turn), clamp(me.y + 1.6 * Math.sin(turn * 1.3), -8.6, -1.6), NEAR + 2.5 * Math.sin(turn), 2.6 * pace, dt);
        turnTo(c, clamp(c.vx * 0.28, -1.5, 1.5), 0, 6, dt);
        if (c.stateT > c.freq + c.amp && c.mood !== "slowed") takeAim(c, sea);
        break;
      }
      case 2:
        hold(c, sea, c.aimX, toward(c.y, me.y, 2), NEAR - 1, 1.6 * pace, dt);
        turnTo(c, Math.atan2(me.x - c.x, c.z - me.z), Math.atan2(c.y - me.y, c.z - me.z), 8, dt);
        if (c.stateT < aimTime(sea) * 0.55) c.hidX = me.x;
        if (c.stateT > aimTime(sea)) charge(c, sea, 1);
        break;
      case 3:
      case FIXED:
        if (c.state === 3) {
          aim(c, sea);
          c.aimX = me.x;
          c.aimY = me.y;
          if (c.stateT > typeOf(c).turns) go(c, FIXED);
        }
        if (c.slow > 0) c.vz += (me.speed - 10 - c.vz) * ease(3 * c.slow, dt);
        turnTo(c, Math.atan2(c.vx, -c.vz + me.speed), Math.atan2(-c.vy, me.speed - c.vz), 10, dt);
        afterCharge(c, sea);
        if (!sea.ghost) crash(c, sea);
        break;
      case 4:
        // Angry: it shakes at a fair distance first, then comes faster than before.
        hold(c, sea, c.x, clamp(c.y, -8.6, -1.6), NEAR, 1, dt);
        turnTo(c, Math.sin(c.stateT * 16) * 0.3, 0, 12, dt);
        if (c.stateT > aimTime(sea)) charge(c, sea, 1.25);
        break;
      case PASSING: {
        const again = c.a < typeOf(c).charges;
        const far = again ? NEAR : REST_AHEAD;
        hold(c, sea, c.aimX * 6.6, clamp(me.y, -7, -2.5), far + 1, 3, dt);
        turnTo(c, c.aimX * 2.6, 0, 6, dt);
        if (c.z < me.z + far - 1) break;
        if (again) takeAim(c, sea);
        else {
          c.need = 1;
          go(c, RESTING);
        }
        break;
      }
      case RESTING:
        // It drifts slowly across the way and shows its whole side.
        hold(c, sea, c.aimX * (6.6 - 2.2 * c.stateT), c.y, REST_AHEAD, 1.5, dt);
        turnTo(c, -c.aimX * 1.5, 0, 5, dt);
        if (c.stateT > REST_TIME) leave(c, sea);
    }
  },
  escape(c) {
    go(c, 4);
  },
};

/** The front of an armored shark takes no bubbles. Its side does. */
export function sharkTakes(c: Critter): boolean {
  return !typeOf(c).armor || c.state === RESTING || Math.abs(c.yaw) > 0.7;
}

export function sharkTrapped(c: Critter, sea: Sea): void {
  if (c.state === RESTING) clever(sea, c, c.skin === "tiger" ? "side" : "tired", PAY.sharkTrick);
}
