/**
 * The memory puzzle. Two to four shells float ahead and sing one after the other, twice. Popping them in the same
 * order, by bubble or by touch, opens a giant clam with a pearl. A wrong pop closes the clam. It never costs a heart.
 *
 * Shell: a = tone 0 to 3 from left to right, b = id of its clam, mood "warn" while it sings, phase = its place in the order.
 * Clam: a = right pops so far, -1 when it closed for good, b = how many it needs. a = b means open.
 * Clam movement: state 0 comes nearer, 1 sings, 2 waits for the pops. freq = notes sung so far.
 */
import { lerp } from "./maths.ts";
import { PAY } from "./rules.ts";
import { emit, type Critter, type Mover, type Sea } from "./state.ts";

/** Metres ahead at which the song starts, and at which it has ended. */
const SINGS_AT = 48;
const SUNG_AT = 31;
/** How fast the shells come nearer after the song. Slower than the way, so there is time to act. */
const COMES = 9;
const ROUNDS = 2;
const NOTE = 0.62;
export const SHELL_FAR = 78;
/** The clam lies this far behind the shells. */
export const CLAM_BEHIND = 15;

/** Metres that the swimmer swims between the first sight of the shells and the shells themselves. */
export const songWay = (count: number, speed: number): number =>
  SHELL_FAR - SINGS_AT + (ROUNDS * count * NOTE + 0.3 + SUNG_AT / COMES) * speed;

function shellsOf(sea: Sea, clam: Critter, use: (shell: Critter) => void): void {
  for (const c of sea.things) if (c.kind === "shell" && c.b === clam.id && c.mood !== "gone") use(c);
}

function tell(sea: Sea, what: "sing" | "right" | "wrong" | "open" | "shut", from: Critter): void {
  emit(sea, { type: "song", what, tone: from.kind === "shell" ? from.a : 0, x: from.x, y: from.y, z: from.z });
}

export const clamMover: Mover = {
  step(clam, sea) {
    const ahead = clam.z - CLAM_BEHIND - sea.me.z;
    // With quiet help the song is slower.
    const beat = lerp(NOTE, 0.85, Math.max(0, -sea.setup.help));
    const long = ROUNDS * clam.b * beat + 0.3;
    if (clam.state === 0 && ahead < SINGS_AT) {
      clam.state = 1;
      clam.stateT = 0;
    }
    if (clam.state === 1) {
      clam.vz = sea.me.speed - (SINGS_AT - SUNG_AT) / long;
      // It stops singing when the player begins.
      if (clam.stateT > clam.freq * beat && clam.freq < ROUNDS * clam.b && clam.a === 0) {
        const turn = clam.freq % clam.b;
        shellsOf(sea, clam, (s) => {
          if (s.phase !== turn) return;
          s.mood = "warn";
          s.moodT = 0;
          tell(sea, "sing", s);
        });
        clam.freq += 1;
      }
      if (clam.stateT > long) clam.state = 2;
    }
    if (clam.state === 2) {
      clam.vz = ahead > -2 ? sea.me.speed - COMES : 0;
      // The shells have gone by, so the chance is over.
      if (ahead < -2 && clam.a >= 0 && clam.a < clam.b) shut(sea, clam);
    }
    shellsOf(sea, clam, (s) => { s.vz = clam.vz; });
  },
};

export const shellMover: Mover = {
  step(c) {
    c.vy = 0.35 * Math.cos(c.age * 1.6 + c.a);
    if (c.mood === "warn" && c.moodT > 0.45) {
      c.mood = "calm";
      c.moodT = 0;
    }
  },
};

function shut(sea: Sea, clam: Critter): void {
  clam.a = -1;
  if (!sea.ghost) sea.songScore -= 1;
  tell(sea, "shut", clam);
}

/** A bubble or the swimmer touched a shell. */
export function popShell(sea: Sea, shell: Critter): void {
  shell.mood = "gone";
  shell.moodT = 0;
  const clam = sea.things.find((c) => c.id === shell.b);
  if (!clam || clam.a < 0) return;
  if (shell.phase !== clam.a) {
    tell(sea, "wrong", shell);
    shut(sea, clam);
    return;
  }
  clam.a += 1;
  tell(sea, "right", shell);
  if (clam.a < clam.b) return;
  sea.clams += 1;
  sea.songScore += 1;
  tell(sea, "open", clam);
}

export const isOpen = (clam: Critter): boolean => clam.a === clam.b;
/** A longer song hides a bigger pearl. */
export const pearl = (clam: Critter): number => PAY.clam + PAY.clamMore * (clam.b - 2);
