import type { SwimEvent } from "../contract.ts";
import { SHELL_TONES } from "./effects/puzzle.ts";
import type { Mixer } from "./mixer.ts";
import { BIG, NORMAL } from "./voices.ts";

/** Half tones for coins in a row: every step sounds finished. */
const COINS = [0, 2, 4, 7, 9, 12, 14, 16];
/** For pops in a chain: a full scale that leaves out its last note, the high C. The end of the chain sings it. */
const POPS = [0, 2, 4, 5, 7, 9, 11, 14, 16, 17, 19];
/** Coins closer together than this, in seconds, count as a row. */
const ROW = 0.9;
/** The pops of one chain follow each other within a quarter of a second. After this pause the chain is over. */
const CHAIN_OVER = 0.35;
/** A shell song counts as over after this many seconds, and may then follow a new key of the music. */
const SONG_OVER = 8;
/** The four symbols, in half tones: circle, triangle, square, star. */
const SYMBOLS = [0, 4, 7, 12];
/** The dots in a jar climb these half tones. The jar shows its number first, so its last dot sounds like the last one of that. */
const DOTS = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const DOT_EVERY = 0.12;
/** Lights of one row follow each other faster than this. */
const NEW_PUZZLE = 3;
type Riddle = Extract<SwimEvent, { type: "puzzle" }>;
type Song = Extract<SwimEvent, { type: "song" }>;

/** All sounds that are notes of a small melody, so they ring in the key of the music. */
export class Tunes {
  /** Half tones of the music above C. */
  key = 0;
  private mixer: Mixer;
  private row = 0;
  private lastCoin = -9;
  private chain = 0;
  private lastPop = -9;
  private songKey = 0;
  /** When the last dot of a gum has sounded. */
  private dotsOver = 0;
  private lastSong = -99;
  private puzzleKey = 0;
  private lastPuzzle = -99;

  constructor(mixer: Mixer) {
    this.mixer = mixer;
  }

  get pitch(): number { return rate(this.key); }

  coin(): void {
    const now = this.mixer.now;
    this.row = now - this.lastCoin < ROW ? this.row + 1 : 0;
    // Coins of one moment ring one after another like a run on a harp.
    const at = Math.max(now, this.lastCoin + 0.055);
    if (at - now > 0.4) return;
    this.lastCoin = at;
    // After the top step it swings between the last two, so a long row never gets shrill.
    const step = this.row < COINS.length ? this.row : COINS.length - 1 - (this.row % 2);
    this.mixer.play("coin", "sea", NORMAL, 0.9, rate(COINS[step] + this.key), 0, at - now);
  }

  /** The speed for the pop with this number in its chain. */
  pop(chain: number): number {
    if (chain <= 1) this.endChain(); // the next one began before the pause was over
    this.chain = chain;
    this.lastPop = this.mixer.now;
    return rate(POPS[Math.min(Math.max(chain, 1), POPS.length) - 1] + this.key);
  }

  /** A few times a second: a chain that is over gets its last note. */
  look(): void {
    if (this.mixer.now - this.lastPop > CHAIN_OVER) this.endChain();
  }
  private endChain(): void {
    if (this.chain > 1) {
      this.mixer.play("chainEnd", "sea", BIG, Math.min(1, 0.6 + this.chain * 0.1), this.pitch);
      this.mixer.duck(0.62, 0.34);
    }
    this.chain = 0;
  }

  /** The shells. Their voices never change during one song, because the player has to remember them. */
  song({ what, tone }: Song, side: number): void {
    const { mixer } = this, now = mixer.now;
    if (now - this.lastSong > SONG_OVER) this.songKey = this.key;
    this.lastSong = now;
    const key = rate(this.songKey), shell = Math.max(0, Math.min(SHELL_TONES.length - 1, tone));
    const say = (id: string, gain = 1, speed = key) => mixer.play(id, "warning", BIG, gain, speed, side);
    // The music steps far back, so that the song is easy to hear and to keep in mind.
    mixer.duck(0.18, what === "open" ? 1.5 : 1, 0.6);
    if (what === "sing") say(`shell${shell}`);
    else if (what === "right") {
      say(`shell${shell}`);
      say("shellRight", 1, (key * SHELL_TONES[shell]) / SHELL_TONES[1]);
    } else say(what === "wrong" ? "shellWrong" : what === "open" ? "clamOpen" : "clamShut");
  }

  /** Before the first note of a song that wants the reverse order. */
  turn(side: number): void {
    this.mixer.play("songTurns", "warning", BIG, 1, rate(this.key), side);
    this.mixer.duck(0.25, 1.2, 0.6);
  }

  /** Keys, rows of lights and sums. A symbol or a number always has the same pitch within one puzzle. `filled` is what the jar holds now. */
  puzzle({ name, what, value }: Riddle, side: number, filled = 0, need = 0): void {
    const { mixer } = this, now = mixer.now;
    if ((what === "show" || (name === "keys" && what === "take")) && now - this.lastPuzzle > NEW_PUZZLE) this.puzzleKey = this.key;
    this.lastPuzzle = now;
    const say = (id: string, halfTones = 0, after = 0, gain = 1) =>
      mixer.play(id, "warning", BIG, gain, rate(halfTones + this.puzzleKey), side, after);
    let said = 0;
    if (name !== "sum") {
      say("symbol", SYMBOLS[value] ?? 0);
      if (what === "take") say("keyTake", 0, 0.08);
      said = 0.3;
    } else {
      // A gum that is too much fills the jar to its rim first.
      const from = what === "show" ? 0 : what === "take" ? filled - value : filled;
      const to = what === "show" ? value : what === "wrong" ? need : filled;
      for (let i = Math.max(0, from); i < Math.min(to, DOTS.length); i++, said += DOT_EVERY) say("dot", DOTS[i], said);
      // The dots of the last gum came with its own event, a moment ago.
      if (what === "right") said = this.dotsOver - now;
      this.dotsOver = now + said;
    }
    if (what === "right") say("puzzleRight", 0, Math.max(0, said));
    if (what === "wrong") say("puzzleWrong", 0, said);
    mixer.duck(0.3, Math.max(0.4, said) + (what === "right" ? 0.7 : 0), 0.65);
  }

  forget(): void {
    this.lastPuzzle = -99;
    this.chain = 0;
    this.lastSong = -99;
  }
}

const rate = (halfTones: number) => 2 ** (halfTones / 12);
