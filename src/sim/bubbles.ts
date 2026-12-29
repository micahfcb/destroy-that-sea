/** The swimmer's bubbles, and what bosses throw. */
import { SURFACE } from "../contract.ts";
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
    id: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 0, age: 0, foe: false, target: null, targetId: 0, mine: false, skin: "",
  };
  b.id = ++sea.ids;
  b.age = 0;
  b.vx = b.vy = 0;
  b.target = null;
  b.foe = b.mine = false;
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
      fire(sea, me.x, me.y - 0.05, me.z + 1.3, kit.bubbleR, true);
    } else {
      me.winded = true;
      sea.tapped = 0;
      emit(sea, { type: "empty" });
    }
  }
  if (sea.sinceShot > BUBBLE.wait) me.breath = Math.min(1, me.breath + (shoot ? BUBBLE.heldRefill : kit.refill) * dt);
}

export function fire(sea: Sea, x: number, y: number, z: number, r: number, mine: boolean): void {
  const b = newShot(sea);
  b.mine = mine;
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

/** Who can be helped to: not what is hot, and not what has to be shot from afar on purpose. */
const helpsTo = (c: Critter): boolean => canTrap(c) && c.mood !== "trapped" && !isHot(c) && c.skin !== "puff" && !(c.skin === "angler" && c.a > 0);

/** The nearest animal ahead of a place that is almost in line. */
function inLine(sea: Sea, x: number, y: number, z: number): Critter | null {
  let best: Critter | null = null, least = Infinity;
  for (const c of sea.things) {
    const ahead = c.z - z;
    if (ahead < 0 || ahead > 45 || !helpsTo(c)) continue;
    const side = Math.hypot(c.x - x, (c.y - y) / AIM.tall);
    // A shark is quick, so it takes a better aim than a fish.
    const cone = c.kind === "shark" ? AIM.shark : AIM.near + ahead * AIM.far;
    if (side < cone && ahead + side * 5 < least) {
      least = ahead + side * 5;
      best = c;
    }
  }
  return best;
}

/** A bubble bends a little toward the animal that it was meant for. At an open boss only its height is helped. */
function bend(sea: Sea, b: Shot, dt: number): void {
  let best = b.target && b.target.id === b.targetId && canTrap(b.target) && b.target.mood !== "trapped" && b.target.z > b.z ? b.target : null;
  if (!best) {
    b.target = best = inLine(sea, b.x, b.y, b.z);
    b.targetId = best ? best.id : 0;
  }
  const k = ease(8, dt);
  let vx = 0, vy = 0;
  if (best) {
    const time = Math.max(0.12, (best.z - b.z) / Math.max(10, b.vz - best.vz));
    const most = sea.kit.bend * (best.kind === "shark" ? 0.6 : 1);
    vx = clamp((best.x - b.x) / time + best.vx, -most, most);
    vy = clamp((best.y - b.y) / time + best.vy, -most * AIM.tall, most * AIM.tall);
  } else if (sea.boss) {
    const { boss } = sea;
    // Blue rockets are targets. A bubble already aimed close can meet one as it crosses the lane.
    if (boss.id === "roboshark") {
      for (const rocket of sea.bubbles) {
        const ahead = rocket.z - b.z;
        if (rocket.skin !== "rocket" || ahead <= 0) continue;
        const time = Math.max(0.12, ahead / (b.vz - rocket.vz));
        const x = rocket.x - b.x + rocket.vx * time, y = rocket.y - b.y + rocket.vy * time;
        if (Math.hypot(x, y) > 1.5) continue;
        vx = clamp(x / time, -sea.kit.bend, sea.kit.bend);
        vy = clamp(y / time, -sea.kit.bend, sea.kit.bend);
        break;
      }
    }
    for (const part of boss.parts) {
      const x = boss.x + part.x - b.x, y = boss.y + part.y - b.y, z = boss.z + part.z - b.z;
      if (part.state !== "open" || z < 0 || Math.abs(x) > part.r + 0.5 || Math.abs(y) > AIM.boss) continue;
      const most = sea.kit.bend * AIM.tall;
      vy = clamp(y / Math.max(0.12, z / BUBBLE.speed) + (boss.vy ?? 0), -most, most);
      break;
    }
  }
  b.vx += (vx - b.vx) * k;
  b.vy += (vy - b.vy) * k;
}

/** Where the next bubble goes, for the ring in the picture. */
export function takeAim(sea: Sea): void {
  const { me, aim } = sea;
  const goal = sea.phase === "swim" || sea.phase === "start" ? inLine(sea, me.x, me.y - 0.05, me.z + 1.3) : null;
  aim.id = goal ? goal.id : 0;
  aim.x = goal ? goal.x : me.x;
  aim.y = goal ? goal.y : me.y - 0.05;
  aim.z = goal ? goal.z : me.z + AIM.ring;
}

/** What became of a bubble: it flies on, it did something, or it was wasted. */
type End = "" | "good" | "wasted";

function strikes(sea: Sea, b: Shot): End {
  for (const c of sea.things) {
    if (Math.abs(c.z - b.z) > Math.max(c.hx, c.hz) + 1 || c.mood === "gone") continue;
    if (canTrap(c)) {
      // Bubbles trap, the swimmer pops. So the next bubble never spoils a chain.
      if (c.mood === "trapped" || !shotMeets(c, b, 0.3)) continue;
      if (isHot(c)) {
        burst(c, sea);
        return "wasted";
      }
      if (!takes(c)) return bounce(sea, b);
      c.need -= 1;
      c.slow = 1;
      if (c.need <= 0) {
        trapped(c, sea);
        trap(sea, c);
        if (b.mine) sea.me.breath = Math.min(1, sea.me.breath + BUBBLE.back);
      } else {
        if (c.mood !== "warn" && c.mood !== "attack") {
          c.mood = "slowed";
          c.moodT = 0;
        }
        emit(sea, { type: "slow", id: c.id, kind: c.kind, x: b.x, y: b.y, z: b.z });
      }
      return "good";
    }
    if (c.kind === "shell" && shotMeets(c, b, 0.3)) {
      popShell(sea, c);
      return "good";
    }
    if ((c.kind === "boat" || c.kind === "whale" || c.kind === "hazard") && shotMeets(c, b, -b.r * 0.4)) return bounce(sea, b);
  }
  return bossTakes(sea, b);
}

function bounce(sea: Sea, b: Shot): End {
  emit(sea, { type: "bounce", x: b.x, y: b.y, z: b.z });
  return "wasted";
}

/** What a boss throws pops the bubble and flies on, so nobody can stand still and shoot the way free. A boss file can answer in another way. */
function clears(sea: Sea, b: Shot): End {
  for (const other of sea.bubbles) {
    if (!other.foe || other.age > 4) continue;
    if (Math.abs(other.z - b.z) < 1 && Math.hypot(other.x - b.x, other.y - b.y) < other.r + b.r + 0.2) {
      if (bossAnswers(sea, other, b)) return "good";
      emit(sea, { type: "bounce", x: b.x, y: b.y, z: b.z });
      return "good";
    }
  }
  return "";
}

export function stepBubbles(sea: Sea, dt: number): void {
  const { bubbles, me } = sea;
  let kept = 0;
  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    b.age += dt;
    let done: boolean, end: End = "";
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
      if (done) end = "wasted";
    }
    b.x += b.vx * dt;
    b.y = b.foe ? b.y + b.vy * dt : Math.min(SURFACE, b.y + b.vy * dt);
    b.z += b.vz * dt;
    if (!done && !b.foe) {
      end = strikes(sea, b) || clears(sea, b);
      done = end !== "";
    }
    if (end === "wasted" && b.mine) me.breath = Math.max(0, me.breath - BUBBLE.miss);
    if (done) {
      b.target = null;
      sea.spareShots.push(b);
    } else bubbles[kept++] = b;
  }
  bubbles.length = kept;
}
