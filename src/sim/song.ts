/**
 * The memory puzzle. Two to four shells float ahead and sing a tune, twice. Two shells sing three notes, so one of them
 * sings two times and is popped two times. Three or four shells sing one note each. Popping them in the same
 * order, by bubble or by touch, opens a giant clam with a pearl. A wrong pop closes the clam. It never costs a heart.
 * In mixed seas some songs have `back` set: the same song, but the shells want the reverse order.
 *
 * Shell: a = tone 0 to 3 from left to right, b = id of its clam, mood "warn" while it sings, phase = the notes that are its own, as bits
 * (1 is the first note, 2 the second, 4 the third). amp = seconds until it can be popped again.
 * Clam: a = right pops so far, -1 when it closed for good, b = notes of the tune. a = b means open. amp = shells.
 * Clam movement: state 0 comes nearer, 1 sings, 2 waits for the pops. freq = notes sung so far.
 */
import { lerp, random, shuffle, type Rng } from "./maths.ts";
import { PAY } from "./rules.ts";
import { emit, type Critter, type Mover, type Sea } from "./state.ts";

/** Metres ahead at which the song starts, and at which it has ended. */
const SINGS_AT = 48;
const SUNG_AT = 31;
/** How fast the shells come nearer after the song. Slower than the way, so there is time to act. */
const COMES = 7.5;
const ROUNDS = 2;
const NOTE = 0.62;
export const SHELL_FAR = 78;
/** The clam lies this far behind the shells. */
export const CLAM_BEHIND = 15;

/** After a pop the shell shakes for this long and takes no other bubble, so a quick double tap is no mistake. */
const SHAKES = 0.35;

/** The tones of a tune in their order. */
export function tuneFor(rng: Rng, shells: number): number[] {
  if (shells > 2) return shuffle(rng, Array.from({ length: shells }, (_, i) => i));
  const tune: number[] = [0, 1, 2].map(() => (random(rng) < 0.5 ? 0 : 1));
  // Never the same tone three times.
  if (tune[0] === tune[1] && tune[1] === tune[2]) tune[Math.floor(random(rng) * 3)] = 1 - tune[0];
  return tune;
}
/** The bits for `phase` of a shell. */
export const notesOf = (tune: readonly number[], tone: number): number => tune.reduce((bits, t, i) => (t === tone ? bits | (1 << i) : bits), 0);
const sings = (shell: Critter, note: number): boolean => ((shell.phase >> note) & 1) === 1;

/** Metres that the swimmer swims between the first sight of the shells and the shells themselves. */
export const songWay = (notes: number, speed: number): number =>
  SHELL_FAR - SINGS_AT + (ROUNDS * notes * NOTE + 0.3 + SUNG_AT / COMES) * speed;

function shellsOf(sea: Sea, clam: Critter, use: (shell: Critter) => void): void {
  for (const c of sea.things) if (c.kind === "shell" && c.b === clam.id && c.mood !== "gone") use(c);
}

function tell(sea: Sea, what: "sing" | "right" | "wrong" | "open" | "shut", from: Critter): void {
  emit(sea, { type: "song", what, tone: from.kind === "shell" ? from.a : 0, x: from.x, y: from.y, z: from.z, back: from.back });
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
          if (!sings(s, turn)) return;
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
  step(c, _sea, dt) {
    c.amp = Math.max(0, c.amp - dt);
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
  if (shell.amp > 0) return;
  shell.amp = SHAKES;
  const clam = sea.things.find((c) => c.id === shell.b);
  const note = !clam ? 0 : clam.back ? clam.b - 1 - clam.a : clam.a;
  const right = !!clam && clam.a >= 0 && sings(shell, note);
  // A shell stays as long as one of its notes is still to come.
  if (right) shell.phase &= ~(1 << note);
  if (!right || !shell.phase) {
    shell.mood = "gone";
    shell.moodT = 0;
  }
  if (!clam || clam.a < 0) return;
  if (!right) {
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
export const pearl = (clam: Critter, ice = false): number => PAY.clam + PAY.clamMore * (clam.amp - 2) + (ice ? PAY.icePearl : 0);
