/** The swimmer's bubbles, and what bosses throw. */
import { SURFACE, type Boss } from "../contract.ts";
import { burst, isHot, takes, trapped } from "./animals/species.ts";
import { shotMeets } from "./bodies.ts";
import { bossAnswers, bossTakes } from "./boss.ts";
import { clamp, ease } from "./maths.ts";
import { trap } from "./pops.ts";
import { popShell } from "./song.ts";
import { AIM, BODY, BUBBLE } from "./rules.ts";
import { emit, type Critter, type Sea, type Shot } from "./state.ts";
import { hurt } from "./things.ts";

const TAP_WAITS = 0.2;
const canTrap = (c: Critter): boolean => (c.kind === "fish" || c.kind === "shark") && c.mood !== "gone";

function newShot(sea: Sea): Shot {
  const b = sea.spareShots.pop() ?? {
    id: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 0, age: 0, foe: false, target: null, targetId: 0, skin: "",
  };
  b.id = ++sea.ids;
  b.age = 0;
  b.vx = b.vy = 0;
  b.target = null;
  b.foe = false;
  b.skin = "";
  sea.bubbles.push(b);
  return b;
}

export function breathe(sea: Sea, shoot: boolean, dt: number): void {
  const { me, kit } = sea;
  if (shoot && !sea.held) sea.tapped = TAP_WAITS;
  sea.held = shoot;
  sea.tapped -= dt;
  sea.nextShot -= dt;
  sea.sinceShot += dt;
  const wants = shoot || sea.tapped > 0;
  // Out of breath: a rest is needed first. With the button held the rest takes much longer.
  if (me.winded && me.breath >= BUBBLE.empty) me.winded = false;
  if (wants && sea.nextShot <= 0 && !me.winded) {
    if (me.breath >= kit.cost) {
      me.breath -= kit.cost;
      sea.nextShot = kit.every;
      sea.sinceShot = 0;
      sea.tapped = 0;
      fire(sea, me.x, me.y - 0.05, me.z + 1.3, kit.bubbleR);
    } else {
      me.winded = true;
      sea.tapped = 0;
      emit(sea, { type: "empty" });
    }
  }
  if (sea.sinceShot > BUBBLE.wait) me.breath = Math.min(1, me.breath + (shoot ? BUBBLE.heldRefill : kit.refill) * dt);
}

export function fire(sea: Sea, x: number, y: number, z: number, r: number): void {
  const b = newShot(sea);
  b.x = x; b.y = y; b.z = z; b.r = r;
  b.vz = sea.me.speed + BUBBLE.speed;
  emit(sea, { type: "shoot", x, y, z });
}

/** Something a boss throws. It arrives at (toX, toY) beside the swimmer after `seconds`. */
export function throwAt(sea: Sea, skin: string, x: number, y: number, z: number, r: number, toX: number, toY: number, seconds: number): Shot {
  const b = newShot(sea);
  b.foe = true;
  b.skin = skin;
  b.x = x; b.y = y; b.z = z; b.r = r;
  b.vx = (toX - x) / seconds;
  b.vy = (toY - y) / seconds;
  // From the normal speed: a swimmer who was slowed by a hit gets faster again and must not meet it too soon.
  b.vz = sea.kit.speed - (z - sea.me.z) / seconds;
  return b;
}

/** A bubble looks for the nearest animal ahead that is almost in line, and bends toward it. At an open boss only its height is helped. */
function bend(sea: Sea, b: Shot, dt: number): void {
  let best = b.target && b.target.id === b.targetId && canTrap(b.target) && b.target.mood !== "trapped" && b.target.z > b.z ? b.target : null;
  if (!best) {
    let least = Infinity;
    for (const c of sea.things) {
      const ahead = c.z - b.z;
      if (ahead < 0 || ahead > 45 || !canTrap(c) || isHot(c) || c.mood === "trapped") continue;
      const side = Math.hypot(c.x - b.x, (c.y - b.y) / AIM.tall);
      // A shark is quick, so it takes a better aim than a fish.
      const cone = c.kind === "shark" ? AIM.shark : AIM.near + ahead * AIM.far;
      if (side < cone && ahead + side * 5 < least) {
        least = ahead + side * 5;
        best = c;
      }
    }
    b.target = best;
    b.targetId = best ? best.id : 0;
  }
  const k = ease(8, dt);
  let vx = 0, vy = 0;
  if (best) {
    const time = Math.max(0.12, (best.z - b.z) / Math.max(10, b.vz - best.vz));
    const most = sea.kit.bend * (best.kind === "shark" ? 0.6 : 1);
    vx = clamp((best.x - b.x) / time + best.vx, -most, most);
    vy = clamp((best.y - b.y) / time + best.vy, -most * AIM.tall, most * AIM.tall);
  } else if (sea.boss) vy = towardOpen(sea, sea.boss, b);
  b.vx += (vx - b.vx) * k;
  b.vy += (vy - b.vy) * k;
}

/** Speed up or down that brings a bubble to the height of an open part. */
function towardOpen(sea: Sea, boss: Boss, b: Shot): number {
  for (const part of boss.parts) {
    const x = boss.x + part.x - b.x, y = boss.y + part.y - b.y, z = boss.z + part.z - b.z;
    if (part.state !== "open" || z < 0 || Math.abs(x) > part.r + 0.5 || Math.abs(y) > AIM.boss) continue;
    const most = sea.kit.bend * AIM.tall;
    return clamp(y / Math.max(0.12, z / BUBBLE.speed) + (boss.vy ?? 0), -most, most);
  }
  return 0;
}

/** True when the bubble is used up. */
function strikes(sea: Sea, b: Shot): boolean {
  for (const c of sea.things) {
    if (Math.abs(c.z - b.z) > Math.max(c.hx, c.hz) + 1 || c.mood === "gone") continue;
    if (canTrap(c)) {
      // Bubbles trap, the swimmer pops. So the next bubble never spoils a chain.
      if (c.mood === "trapped" || !shotMeets(c, b, 0.3)) continue;
      if (isHot(c)) {
        burst(c, sea);
        return true;
      }
      if (!takes(c)) {
        emit(sea, { type: "bounce", x: b.x, y: b.y, z: b.z });
        return true;
      }
      c.need -= 1;
      c.slow = 1;
      if (c.need <= 0) {
        trapped(c, sea);
        trap(sea, c);
      } else {
        if (c.mood !== "warn" && c.mood !== "attack") {
          c.mood = "slowed";
          c.moodT = 0;
        }
        emit(sea, { type: "slow", id: c.id, kind: c.kind, x: b.x, y: b.y, z: b.z });
      }
      return true;
    }
    if (c.kind === "shell" && shotMeets(c, b, 0.3)) {
      popShell(sea, c);
      return true;
    }
    if ((c.kind === "boat" || c.kind === "whale" || c.kind === "hazard") && shotMeets(c, b, -b.r * 0.4)) {
      emit(sea, { type: "bounce", x: b.x, y: b.y, z: b.z });
      return true;
    }
  }
  return bossTakes(sea, b);
}

/** Foe things and bubbles cancel each other, which rewards a good aim. */
function clears(sea: Sea, b: Shot): boolean {
  for (const other of sea.bubbles) {
    if (!other.foe || other.age > 4) continue;
    if (Math.abs(other.z - b.z) < 1 && Math.hypot(other.x - b.x, other.y - b.y) < other.r + b.r + 0.2) {
      if (bossAnswers(sea, other, b)) return true;
      other.age = Infinity;
      emit(sea, { type: "bounce", x: b.x, y: b.y, z: b.z });
      return true;
    }
  }
  return false;
}

export function stepBubbles(sea: Sea, dt: number): void {
  const { bubbles, me } = sea;
  let kept = 0;
  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    b.age += dt;
    let done: boolean;
    if (b.foe) {
      done = b.age > 4 || b.z < me.z - 8;
      if (!done && Math.abs(b.z - me.z) < BODY.z + b.r
        && Math.abs(b.x - me.x) < BODY.x + b.r * 0.8 && Math.abs(b.y - me.y) < BODY.y + b.r * 0.8) {
        hurt(sea, "boss", b.skin, b.x, b.y, b.z);
        done = true;
      }
    } else {
      bend(sea, b, dt);
      done = b.age > BUBBLE.life;
    }
    b.x += b.vx * dt;
    b.y = b.foe ? b.y + b.vy * dt : Math.min(SURFACE, b.y + b.vy * dt);
    b.z += b.vz * dt;
    if (!done && !b.foe) done = strikes(sea, b) || clears(sea, b);
    if (done) {
      b.target = null;
      sea.spareShots.push(b);
    } else bubbles[kept++] = b;
  }
  bubbles.length = kept;
}
