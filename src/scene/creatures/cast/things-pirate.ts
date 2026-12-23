/** Things that came with the pirate sea: wreck, mast, barrel, cannonball, net; token key, gate lock. Sizes and free numbers are described in src/sim/cities/pirate.ts. */
import { Euler, Matrix4, Quaternion, Vector3 } from "three";
import type { Kind, Thing } from "../../../contract.ts";
import { smooth } from "../../ease.ts";
import { glows, lamps, sea } from "../../kit.ts";
import { ball, key, lock, rise, shackle, SYMBOL_LIGHT } from "./pirateModels.ts";
import type { Species, Spot } from "./species.ts";

const { atan2, cos, hypot, max, sin } = Math;
const still = { nose: 1, long: 2, waves: 0 };
const place = new Matrix4(), part = new Matrix4(), at = new Vector3(), size = new Vector3(), way = new Quaternion(), turn = new Euler(0, 0, 0, "YXZ");
const FIRE = 0xff7a1e, DANGER = 0xff3a18, LANTERN = 0xffa43c;

/** Built from the parts of the ships, see art/pirate/things.py. The windows and lamps in the picture shine. */
const timber = (name: string, room: number, sink = 0): Pick<Species, "build" | "file" | "look" | "room" | "seas"> => ({
  build: { ...still, sink }, file: ["pirate-world", name], look: { vertexColors: true, mask: "glow", glow: 1.3, gloss: 0.6, rim: 0x4a3c80, fade: sink > 0 }, room, seas: ["pirate"],
});
/** How deep the root of a shape lies under its middle, as in art/pirate/build.py. */
const ROOT = { hull: 20, spar: 6.6, boom: 7 };

/** The hull stands around its hole. In a divided way there is a shorter hull for each side. */
function wreck(t: Thing, { z, frame, put }: Spot): void {
  const short = t.hx < 8, { a: x, b: y } = t;
  place.makeTranslation(x, y - ROOT.hull, z);
  put(place, short ? (t.x > 0 ? "hazard:wreckRight" : "hazard:wreckLeft") : undefined);
  // Warm light behind the hole says from far away where the way goes on. It is gone before the swimmer is in it.
  const near = 1 - smooth(-7, -1, z), beat = 0.92 + 0.08 * sin(frame.time * 5.1) * sin(frame.time * 3.3 + t.id), dark = sea.gloom.value;
  glows.add(x, y, z - 2.6, 3.1, LANTERN, (0.42 + 0.3 * dark) * near * beat);
  glows.add(x, y, z - 2.4, 1.7, 0xffdc8a, (0.3 + 0.25 * dark) * near * beat);
  const lit = 1 - smooth(-2, 0.6, z);
  for (const side of [-1, 1]) glows.add(x + side * 3.05, y + 1.25, z + 2.25, 1, LANTERN, (0.3 + 0.45 * dark) * lit * beat);
  lamps.add(x, y, z + 3, 9, LANTERN, (1 + 1.1 * dark) * lit);
}

function mast(t: Thing, { x, y, z, put }: Spot): void {
  const lies = t.a === 1 || t.hx > t.hy;
  if (lies) place.makeScale(t.hx / 9, 1, t.hz / 0.45).setPosition(x, y - ROOT.boom, z);
  else place.makeScale(t.hx / 0.45, t.hy / 5.4, t.hz / 0.45).setPosition(x, y - (ROOT.spar * t.hy) / 5.4, z);
  put(place, lies ? "hazard:mastLies" : undefined);
}

/** The rope is tied to a beam above the water, so the barrel leans while it swings. */
const TIED = 5, SWING_WIDE = 3.6;
function barrel(t: Thing, { x, y, z, frame, put }: Spot): void {
  const off = t.a * SWING_WIDE, lean = atan2(off, TIED - y);
  place.makeRotationZ(lean).setPosition(x, y, z);
  put(place);
  // It ends at the surface: the rest is in the air.
  const long = (0.25 - y) / cos(lean) - 1.5;
  if (long > 0) put(part.makeScale(1, long, 1).setPosition(0, 1.5, 0).premultiply(place), "hazard:barrelRope");
  // A red shine around it, so that it stands out from the dark as early as from the light.
  glows.add(x, y, z - 1.6, 2.1, DANGER, (0.2 + 0.28 * sea.gloom.value) * (0.85 + 0.15 * sin(frame.time * 4 + t.id)) * (1 - smooth(0, 2.5, z)));
}

/**
 * While it still aims, the ball is dark iron with a thin glow. When its line is fixed it turns red-hot, drags fire, and red
 * sparks run ahead of it to the place where it will pass.
 */
function cannonball(t: Thing, { x, y, z, frame, pose, put }: Spot): void {
  const hot = t.a === 1, on = 1 - smooth(0.5, 3, z), beat = 0.85 + 0.15 * sin(frame.time * 23 + t.id);
  pose.glow = hot ? 2.6 * beat : 0.7;
  pose.r = hot ? 3.4 : 1; pose.g = hot ? 0.9 : 1; pose.b = hot ? 0.5 : 1;
  turn.set(-atan2(t.vy, hypot(t.vx, t.vz)), atan2(t.vx, -t.vz), 0);
  put(place.compose(at.set(x, y, z), way.setFromEuler(turn), size.setScalar(1)));
  const fly = (back: number, wide: number, color: number, power: number) => glows.add(x - (t.vx * back) / -t.vz, y - (t.vy * back) / -t.vz + rise(back), z - back, wide, color, power * on);
  fly(0, hot ? 1.9 : 1.1, hot ? DANGER : FIRE, hot ? 0.75 * beat : 0.3);
  for (let i = 1; i <= 7; i++) fly(i * (hot ? 0.95 : 0.7), (hot ? 1.05 : 0.6) * (1 - i * 0.1), FIRE, (hot ? 0.6 : 0.22) * (1 - i / 8));
  if (!hot || z > -3) return;
  const time = -z / (frame.swim.me.speed - t.vz);
  for (let i = 0; i < 6; i++) {
    const f = ((i + frame.time * 5) % 6) / 6;
    glows.add(x + t.vx * time * f, y + t.vy * time * f, z * (1 - f), 0.34, DANGER, 0.85 * smooth(0, 0.12, f) * (1 - smooth(0.8, 1, f)));
  }
}

const net = (t: Thing, { x, y, z, put }: Spot): void => put(place.makeScale(t.hx / 2.4, t.hy / 2.6, 1).setPosition(x, y, z));

const symbolOf = (t: Thing) => ((t.a % 4) + 4) % 4;
/** Taken: it grows for a blink and is gone. */
const left = (t: Thing) => (t.mood === "gone" ? max(0, 1 + 3 * t.moodT - 40 * t.moodT * t.moodT) : 1);

function drawKey(t: Thing, { x, y, z, frame, put }: Spot): void {
  const symbol = symbolOf(t), k = left(t) * (1 - smooth(2.2, 6, z)) * 1.12;
  if (k <= 0.02) return;
  // It never turns so far that its symbol cannot be read.
  turn.set(0, 0.5 * sin(frame.time * 1.7 + t.id), 0.1 * sin(frame.time * 1.3 + t.id * 2));
  put(place.compose(at.set(x, y, z), way.setFromEuler(turn), size.setScalar(k)), `token:key${symbol}`);
  glows.add(x, y + 0.2, z - 1.6, 1.7 * k, SYMBOL_LIGHT[symbol], 0.22 + 0.1 * sea.gloom.value);
}

/** Seconds that the bow needs to spring open, and how the open lock swings. */
const opened = new Map<number, number>();
function drawLock(t: Thing, { x, y, z, frame, put }: Spot): void {
  const symbol = symbolOf(t), { puzzle } = frame.swim, solved = puzzle?.name === "keys" && puzzle.over && puzzle.need === t.a && z > -1.6;
  if (solved && !opened.has(t.id)) { if (opened.size > 8) opened.clear(); opened.set(t.id, frame.time); }
  const open = solved ? smooth(0, 0.16, frame.time - opened.get(t.id)!) : 0, k = left(t) * (1 - smooth(2.2, 6, z));
  if (k <= 0.02) return;
  turn.set(0, 0.16 * sin(frame.time * 1.1 + t.id), 0.04 * sin(frame.time * 1.5 + t.id) + 0.12 * open * sin(frame.time * 24));
  put(place.compose(at.set(x, y + 0.08 * sin(frame.time * 1.6 + t.id), z), way.setFromEuler(turn), size.setScalar(k)), `gate:lock${symbol}`);
  put(part.makeRotationY(-2.2 * open).setPosition(-0.6, 0.45 + 0.42 * open, 0).premultiply(place), "gate:shackle");
  glows.add(x, y - 0.3, z - 1.8, (2.3 + 2 * open) * k, open ? 0xffd860 : SYMBOL_LIGHT[symbol], 0.16 + 0.1 * sea.gloom.value + 0.6 * open);
}

const metal = { gloss: 1, rim: 0xffc86a } as const, SYMBOLS = [0, 1, 2, 3];
const token = { build: still, half: [0.65, 0.65, 0.65], look: metal, room: 6 } as const, gate = { build: still, half: [1.3, 1.3, 0.5], look: metal, room: 6 } as const;

export const pirateThings: Partial<Record<Kind, Record<string, Species>>> = {
  hazard: {
    wreck: { ...timber("hull", 4, 18), half: [10, 5.4, 1.4], draw: wreck },
    wreckRight: { ...timber("hull_right", 3, 18), half: [5.7, 5.4, 1.4], draw: wreck },
    wreckLeft: { ...timber("hull_left", 3, 18), half: [5.7, 5.4, 1.4], draw: wreck },
    mast: { ...timber("spar", 16), half: [0.45, 5.4, 0.45], draw: mast },
    mastLies: { ...timber("boom", 8), half: [9, 0.45, 0.45], draw: mast },
    barrel: { ...timber("barrel", 12), half: [0.8, 0.9, 0.8], draw: barrel },
    barrelRope: { ...timber("rope", 12), half: [0.1, 0.5, 0.1], draw: barrel },
    net: { ...timber("net", 4), half: [2.4, 2.6, 0.3], draw: net },
    cannonball: { build: still, half: [0.6, 0.6, 0.6], model: ball, look: { gloss: 0.8, rim: FIRE }, room: 8, seas: ["pirate"], draw: cannonball },
  },
  // Keys and locks also come up in mixed seas, so they need no file.
  token: { key: { ...token, model: key(0), draw: drawKey }, ...Object.fromEntries(SYMBOLS.map((s) => [`key${s}`, { ...token, model: key(s) }])) },
  gate: { lock: { ...gate, model: lock(0), draw: drawLock }, ...Object.fromEntries(SYMBOLS.map((s) => [`lock${s}`, { ...gate, model: lock(s) }])), shackle: { ...gate, model: shackle } },
};
