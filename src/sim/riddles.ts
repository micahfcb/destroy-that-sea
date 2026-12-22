/**
 * The token and gate puzzles. Each is a bonus: a wrong answer or none costs nothing but the bonus.
 * Symbols are 0 circle, 1 triangle, 2 square, 3 star. How a puzzle is laid out is in riddleLay.ts.
 *
 * - keys: three keys (token "key"). The first that is touched is taken. Locks (gate "lock") come some seconds later.
 *   The lock with the same symbol opens.
 * - pattern: a row of lights (token "light") goes on one after the other and ends with a question mark (token "question").
 *   Three doors (gate "door") follow. The door whose symbol goes on with the row is right.
 * - sum: a jar (gate "jar", a = dots it wants) swims ahead. Gums (token "gum", a = 1 to 4 dots) come in rows.
 *   Exactly full opens it. One gum too many breaks it.
 *
 * mood of a light is "warn" while it goes on, and it stays lit afterwards. Every token and gate has b = the id of its puzzle.
 */
import type { PuzzleName } from "../contract.ts";
import { clamp, lerp } from "./maths.ts";
import { PAY } from "./rules.ts";
import { emit, type Critter, type Mover, type Riddle, type Sea } from "./state.ts";

export const LIGHT_FAR = 78;
/** The doors stand this far behind the row of lights. */
export const DOORS_BEHIND = 20;
const SHOWS_AT = 44;
const SHOWN_AT = 30;
const COMES = 9;
const BEAT = 0.5;
const JAR_AHEAD = 22;
const TOKEN_REACH = 1.25;
const LOCK_REACH = 1.7;
/** Half the way between two doors. Every place in the path belongs to a door. */
const DOOR_WIDE = 3.1;

/** Metres that the swimmer swims between the first sight of the lights and the doors. */
export const lightWay = (count: number, speed: number): number =>
  LIGHT_FAR - SHOWS_AT + (count * BEAT + 0.4 + (SHOWN_AT + DOORS_BEHIND) / COMES) * speed;

const levelOf = (sea: Sea, name: PuzzleName): number => clamp(Math.round(sea.setup.puzzles?.[name] ?? 1), 1, PAY.riddle.length);

function start(sea: Sea, id: number, name: PuzzleName, value: number, need: number): Riddle {
  return (sea.puzzle = { id, name, value, need, over: false });
}

function tell(sea: Sea, name: PuzzleName, what: "show" | "take" | "right" | "wrong", value: number, c: Critter): void {
  emit(sea, { type: "puzzle", name, what, value, x: c.x, y: c.y, z: c.z });
}

function solve(sea: Sea, puzzle: Riddle, right: boolean, c: Critter): void {
  puzzle.over = true;
  if (sea.ghost) return;
  sea.puzzleScore[puzzle.name] = (sea.puzzleScore[puzzle.name] ?? 0) + (right ? 1 : -1);
  tell(sea, puzzle.name, right ? "right" : "wrong", c.a, c);
  if (!right) return;
  const money = PAY.riddle[levelOf(sea, puzzle.name) - 1];
  sea.money += money;
  emit(sea, { type: "chest", x: c.x, y: c.y, z: c.z, money });
}

const vanish = (c: Critter): void => {
  c.mood = "gone";
  c.moodT = 0;
};

/** The swimmer is at a token. */
function take(sea: Sea, c: Critter): void {
  let { puzzle } = sea;
  if (c.skin === "key") {
    if (puzzle?.id === c.b) return;
    start(sea, c.b, "keys", c.a, c.a);
    tell(sea, "keys", "take", c.a, c);
    for (const other of sea.things) if (other.kind === "token" && other.b === c.b) vanish(other);
    return;
  }
  if (c.skin !== "gum" || !puzzle || puzzle.id !== c.b || puzzle.over) return;
  vanish(c);
  const full = puzzle.value + c.a;
  if (full > puzzle.need) return solve(sea, puzzle, false, c);
  puzzle.value = full;
  tell(sea, "sum", "take", c.a, c);
  if (full === puzzle.need) solve(sea, puzzle, true, sea.things.find((g) => g.kind === "gate" && g.b === c.b) ?? c);
}

export function touchToken(sea: Sea, c: Critter): void {
  const { me } = sea;
  if (c.skin === "light" || c.skin === "question" || Math.abs(c.z - me.z) > 1.2) return;
  if (Math.hypot(c.x - me.x, c.y - me.y) < TOKEN_REACH) take(sea, c);
}

export function touchGate(sea: Sea, c: Critter): void {
  const { me, puzzle } = sea;
  if (c.skin === "jar" || c.spent || !puzzle || puzzle.over || puzzle.id !== c.b || Math.abs(c.z - me.z) > 1) return;
  const here = c.skin === "door" ? Math.abs(c.x - me.x) < DOOR_WIDE : Math.hypot(c.x - me.x, c.y - me.y) < LOCK_REACH;
  if (!here) return;
  c.spent = true;
  solve(sea, puzzle, c.a === puzzle.need, c);
}

const still: Mover = { step() {} };

/** A small bob, so that it looks alive. */
export const tokenMover: Mover = {
  step(c) {
    c.vy = 0.3 * Math.cos(c.age * 1.8 + c.phase);
  },
};

/**
 * Locks learn at their first step which key was taken, so that exactly one of them fits.
 * phase = place in the row, amp = how many there are, freq = the place that will fit.
 */
export const lockMover: Mover = {
  step(c, sea, dt) {
    if (c.age > dt * 1.5 || sea.puzzle?.id !== c.b) return;
    c.a = (sea.puzzle.value + ((c.phase - c.freq + c.amp) % c.amp)) % 4;
  },
};

/** The question mark leads its lights and doors. state 0 comes nearer, 1 shows the row, 2 comes on. amp = lights, freq = lit so far. */
const questionMover: Mover = {
  step(c, sea) {
    const ahead = c.z - sea.me.z;
    const beat = lerp(BEAT, 0.7, Math.max(0, -sea.setup.help));
    if (c.state === 0 && ahead < SHOWS_AT) {
      c.state = 1;
      c.stateT = 0;
      start(sea, c.b, "pattern", -1, c.a);
    }
    if (c.state === 1) {
      const long = c.amp * beat + 0.4;
      c.vz = sea.me.speed - (SHOWS_AT - SHOWN_AT) / long;
      if (c.freq < c.amp && c.stateT > c.freq * beat) {
        for (const light of sea.things) {
          if (light.b !== c.b || light.skin !== "light" || light.phase !== c.freq) continue;
          light.mood = "warn";
          light.moodT = 0;
          tell(sea, "pattern", "show", light.a, light);
        }
        c.freq += 1;
      }
      if (c.stateT > long) c.state = 2;
    }
    if (c.state === 2) c.vz = sea.puzzle?.id === c.b && !sea.puzzle.over ? sea.me.speed - COMES : 0;
    for (const o of sea.things) if (o.b === c.b && o !== c && (o.kind === "token" || o.kind === "gate")) o.vz = c.vz;
  },
};

/** The jar keeps its distance until it is full, broken, or the last gum has gone by (`amp` metres after it began). */
const jarMover: Mover = {
  step(c, sea) {
    const { me } = sea;
    if (c.state === 0 && c.z - me.z < JAR_AHEAD) {
      c.state = 1;
      c.aimX = me.z + c.amp;
      start(sea, c.b, "sum", 0, c.a);
      tell(sea, "sum", "show", c.a, c);
    }
    if (c.state !== 1) return;
    c.vz = me.speed;
    const running = sea.puzzle?.id === c.b && !sea.puzzle.over;
    if (running && me.z < c.aimX) return;
    if (running) sea.puzzle!.over = true;
    c.state = 2;
    c.vz = 0;
  },
};

export const RIDDLE_MOVER: Record<string, Mover> = {
  key: tokenMover, gum: tokenMover, light: still, question: questionMover, lock: lockMover, door: still, jar: jarMover,
};
