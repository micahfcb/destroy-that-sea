/**
 * The one interface between the rules (src/sim), the picture (src/scene), the sound (src/audio)
 * and the screens (src/ui, src/game). Only types and tiny constants live here.
 *
 * Space: metres. x is right, y is up with 0 at the water surface (diving is negative),
 * z is the distance swum from the beach and grows forward. The scene draws forward as -z.
 * Time: seconds. The rules run in fixed steps of STEP, the picture may run at any rate.
 */
export const STEP = 1 / 60;
/** The swim path: the swimmer can reach |x| <= HALF_WIDTH and FLOOR <= y <= SURFACE. */
export const HALF_WIDTH = 8;
export const SURFACE = -0.35;
export const FLOOR = -10;
/** Things appear this far ahead. The scene must show them clearly from about 55 m. */
export const SIGHT = 80;

export type CityId =
  | "beach" | "ice" | "pirate" | "volcano" | "robot" | "candy" // the six cities
  | "fireice" | "candypirate" | "robovolcano" // designed mixes
  | "crazy"; // generated mixes, endless
export type PlainCity = "beach" | "ice" | "pirate" | "volcano" | "robot" | "candy";
export type BossId = "puffer" | "walrus" | "octopus" | "eel" | "roboshark" | "gummywhale";

export type Upgrades = { flippers: 0 | 1 | 2 | 3; bubbles: 0 | 1 | 2 | 3 };
export type PetId = "turtle" | "dolphin" | "puffer";

/** The token and gate puzzles: a key and its lock, a row of lights that goes on, a sum of dots. */
export type PuzzleName = "keys" | "pattern" | "sum";
/** How rich each puzzle is, 1 to 3. Grows with success and falls after a miss. 1 when missing. */
export type PuzzleLevels = Partial<Record<PuzzleName, number>>;

export type SwimSetup = {
  city: CityId;
  /** The plain cities whose places and hazards appear. One for a plain city, two or three for a mix. */
  themes: PlainCity[];
  /** The bosses whose tricks take turns. One for a plain city, two for a mix. */
  bosses: BossId[];
  /** 0 for the first crazy sea, then 1, 2, 3 and so on. 0 elsewhere. */
  level: number;
  seed: number;
  upgrades: Upgrades;
  pet: PetId | null;
  /** -1 gentler, 0 normal, 1 harder. Chosen quietly from recent results. */
  help: number;
  /** Shells in a song puzzle, 2 to 4. Grows with success. 2 when missing. */
  shells?: number;
  puzzles?: PuzzleLevels;
  /** Nothing was won yet: a milder sea with fewer hunters and more room. */
  first?: boolean;
  /** Another try after a boss loss: start with full hearts at this fight turn (0–2 for one boss, 0–3 for two). Missing means from the beach. */
  atBoss?: number;
};

/** One control frame. Movement is relative: how far the finger asked the swimmer to move, in metres. */
export type SwimInput = { dx: number; dy: number; shoot: boolean };

export type Phase =
  | "start" // splash in from the beach, no danger
  | "swim"
  | "bossIntro" // the boss arrives and shows its trick safely
  | "boss"
  | "bossOut" // the boss leaves, money rains
  | "arrival" // the city, no danger
  | "lost";

/** What a moving thing is. `skin` picks the look inside a kind, per city. */
export type Kind = "fish" | "shark" | "whale" | "boat" | "hazard" | "coin" | "chest" | "heart"
  /** A singing shell of a memory puzzle: `a` is its tone 0 to 3, `b` the id of its clam. */
  | "shell"
  /** The giant clam that opens when its shells are popped in the order they sang. `a` is how many are right so far (-1 when it closed for good), `b` how many it needs. Open when they are equal. */
  | "clam"
  /** Something to pick up for a puzzle: a key, a gum with dots. `skin` says what, `a` its symbol or number, `b` its puzzle. */
  | "token"
  /** A door or lock of a puzzle. `skin` says what, `a` the symbol or number it wants or shows, `b` its puzzle. */
  | "gate";

export type Mood =
  | "calm"
  | "warn" // about to do something dangerous. The scene and the sound must make this obvious
  | "attack"
  | "slowed" // took a bubble, needs more
  | "trapped" // floats in a bubble. Can be popped
  | "angry" // broke out
  | "gone"; // popped or collected, removed on a later step

export type Thing = {
  id: number;
  kind: Kind;
  skin: string;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  /** Half sizes of the solid body, for hits and for the size of the model. */
  hx: number; hy: number; hz: number;
  /** Turn around y and x. 0 looks toward the swimmer. */
  yaw: number; pitch: number;
  mood: Mood;
  /** Seconds in this mood. */
  moodT: number;
  /** Bubbles still needed to trap it. Infinity for whales, boats and solid hazards. */
  need: number;
  /** Free numbers for a hazard, for example the phase of a laser gate. The city file documents them. */
  a: number; b: number;
  /** A shell or clam whose song has to be popped in the reverse order. */
  back?: boolean;
};

export type Bubble = {
  id: number;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  r: number;
  age: number;
  /** True for something a boss sends that the swimmer must avoid or send back. */
  foe: boolean;
  /** The look of something that a boss sent, for example "spike" or "icicle". */
  skin?: string;
};

export type BossPart = {
  /** Meaning is per boss, for example "mouth", "arm0", "armor", "heart". */
  name: string;
  /** Relative to the boss. */
  x: number; y: number; z: number;
  r: number;
  /** open: bubbles count here. shut: they bounce off. trapped: held in a bubble. gone: beaten. */
  state: "open" | "shut" | "trapped" | "gone";
  /** 0 to 1, how much is left. */
  left: number;
};

export type Boss = {
  id: BossId;
  /** z is measured like everything else, so the scene places it the same way. */
  x: number; y: number; z: number;
  /** Speed in m/s, so that the scene can draw between two steps: place = p + v * lead. */
  vx?: number; vy?: number; vz?: number;
  yaw: number; pitch: number;
  /** 0, 1, 2. */
  stage: number;
  /** 1 to 0, for the boss bar. */
  left: number;
  /** The current act, for example "circle", "puffUp", "charge". Each boss file lists its acts. */
  act: string;
  /** Seconds in this act, and how long it lasts. */
  actT: number;
  actLong: number;
  /** True while the act is only a warning for the next one. */
  tell: boolean;
  /** Seconds since the boss was last hurt. */
  hurtT: number;
  parts: BossPart[];
  /** Chances to hurt it that passed without a hit, in a row. 0 after a hit or a new stage. From 2 on, picture and sound call. */
  missed?: number;
  /** Free numbers per boss. The boss file documents them. */
  data: number[];
};

export type Swimmer = {
  x: number; y: number; z: number;
  vx: number; vy: number;
  /** Forward speed in m/s. */
  speed: number;
  hearts: number;
  /** Seconds of safety left after a hit. */
  safe: number;
  /** 0 to 1. Shooting uses it, waiting refills it. */
  breath: number;
  /** Out of breath: no bubble comes until the breath is back at about 0.4. Show it on the button. */
  winded?: boolean;
  /** 0 to 1, for the arm and leg cycle. The rules turn it with the real speed. */
  stroke: number;
};

/** What happened in a step. The scene, the sound and the screens react to these. */
export type SwimEvent =
  | { type: "splash" }
  | { type: "shoot"; x: number; y: number; z: number }
  | { type: "empty" } // wanted to shoot without breath
  | { type: "bounce"; x: number; y: number; z: number; by?: "swimmer" } // a bubble hit something it cannot trap, or the swimmer bumped off something soft
  | { type: "slow" | "trap" | "escape"; id: number; kind: Kind; x: number; y: number; z: number }
  | { type: "pop"; id: number; kind: Kind; x: number; y: number; z: number; chain: number; money: number }
  | { type: "coin"; x: number; y: number; z: number; money: number }
  | { type: "chest"; x: number; y: number; z: number; money: number }
  | { type: "heart"; x: number; y: number; z: number }
  | { type: "warn"; id: number; kind: Kind; skin: string; x: number; y: number; z: number }
  | { type: "hit"; by: Kind | "boss"; skin: string; x: number; y: number; z: number }
  | { type: "practiceEnd" }
  | { type: "saved"; by: PetId } // the puffer pet took the hit
  | { type: "near"; id: number; kind: Kind } // a close miss
  /** The shell puzzle: a shell sings its tone, the player pops a right or a wrong one, the clam opens or closes for good. */
  | { type: "song"; what: "sing" | "right" | "wrong" | "open" | "shut"; tone: number; x: number; y: number; z: number; back?: boolean }
  /** An animal was beaten with its own weakness, for example a charge into a rock. */
  | { type: "clever"; trick: string; x: number; y: number; z: number; money?: number }
  /** A hot fish was shot and burst. Sparks fly at the swimmer as foe bubbles with the skin "spark". */
  | { type: "burst"; x: number; y: number; z: number }
  | { type: "goal"; index: number }
  /** A token and gate puzzle. `name` is "keys", "pattern" or "sum", `value` the symbol or number. */
  | { type: "puzzle"; name: string; what: "show" | "take" | "right" | "wrong"; value: number; x: number; y: number; z: number }
  | { type: "bossIntro" | "bossStage" | "bossOut"; boss: BossId }
  | { type: "bossAct"; boss: BossId; act: string; tell: boolean }
  | { type: "bossHurt"; boss: BossId; part: string; x: number; y: number; z: number }
  | { type: "phase"; phase: Phase }
  | { type: "arrive"; money: number }
  | { type: "lost"; by: Kind | "boss"; skin: string };

/** One of three picture goals of a swim. Reaching the city is always the first. */
export type Goal = { id: "arrive" | "chain" | "clam" | "hearts" | "chests" | "clever" | "boss"; need: number; have: number; done: boolean };

export type Swim = {
  setup: SwimSetup;
  phase: Phase;
  phaseT: number;
  time: number;
  /** The opening lessons are still in progress. Bumps cannot take a heart here. */
  practice?: boolean;
  /** Metres from the beach to the boss. The city lies behind the boss. */
  length: number;
  /** 0 at the beach, 1 at the city. For the progress bar. */
  progress: number;
  /** 0 sunny water, 1 the dark glowing deep. Changes slowly and without a jump. */
  gloom: number;
  /** Which theme surrounds the swimmer now, and the next one with its share, for mixed seas. */
  theme: PlainCity;
  nextTheme: PlainCity;
  themeMix: number;
  me: Swimmer;
  things: Thing[];
  bubbles: Bubble[];
  boss: Boss | null;
  /** The pet's own place, near the swimmer. */
  pet: { id: PetId; x: number; y: number; z: number; busy: number; vx?: number; vy?: number; vz?: number } | null;
  money: number;
  bestChain: number;
  /** Always three. Kept for the lifetime of the swim. */
  goals: Goal[];
  /** Where the next bubble goes: the place of the animal that the aim help leads it to (its id), or a point 20 m straight ahead (id 0). */
  aim?: { x: number; y: number; z: number; id: number };
  /** Songs: one more for each opened clam, one less for each that closed. */
  songScore?: number;
  /** The token and gate puzzle that runs now. value: the symbol of the key in the hand, or the dots in the jar so far (-1 nothing yet).
   * need: the symbol or number that is right (-1 when any key is fine). over: solved, missed or gone by. */
  puzzle?: { name: PuzzleName; value: number; need: number; over: boolean } | null;
  /** Like songScore, for each kind of puzzle. */
  puzzleScore?: PuzzleLevels;
  /** Always 0: another try at a boss is a new swim, see SwimSetup.atBoss. */
  retries: number;
  /** Filled by stepSwim. The caller reads it and empties it. */
  events: SwimEvent[];
};

export type LookId = string;
/** Everything that is saved. Money is one total. */
export type Progress = {
  money: number;
  /** Cities that are open, in the order of the route. */
  open: CityId[];
  won: CityId[];
  crazyLevel: number;
  /** Best stars per city as bits: goal 0 is 1, goal 1 is 2, goal 2 is 4. */
  stars: Partial<Record<CityId, number>>;
  /** Shells in the next song puzzle, 2 to 4. */
  shells?: number;
  puzzles?: PuzzleLevels;
  upgrades: Upgrades;
  pets: PetId[];
  pet: PetId | null;
  looks: LookId[];
  look: LookId;
  bubbleLook: LookId;
  /** Quiet difficulty help, see SwimSetup.help. */
  help: number;
  lossesInRow: number;
  winsInRow: number;
  music: boolean;
  effects: boolean;
  /** The bubble button sits on this side. */
  side: "left" | "right";
  seenHints: string[];
};

export type Tier = "low" | "mid" | "high";

/** What the scene shows when nobody swims. */
export type Show =
  /** The swimmer the player chose, with its flippers. */
  | { type: "title"; look: LookId; flippers: number }
  /** The map: a full-screen view of one city, seen from the water. A locked one lies in mist and shadow. */
  | { type: "map"; city: CityId; locked: boolean }
  | { type: "shop"; look: LookId; bubbleLook: LookId; pet: PetId | null; flippers: number; bubbles: number };

/** An extra pointer that the game can request after repeated boss losses. */
export type BossLesson = "ice" | "arm" | "lane" | "crack" | "rocket";

export type GameScene = {
  /** Waits only if the boss's picture still needs assets before the fight. */
  readyBoss(): Promise<void> | null;
  /** Builds and warms up everything one swim needs, in small steps. Resolves when a swim can start without a stutter. */
  prepare(setup: SwimSetup, look: LookId, bubbleLook: LookId, onProgress?: (part: number) => void): Promise<void>;
  /** Draws one frame. `ahead` is the share of a fixed step that has passed, 0 to 1, for smooth movement. */
  draw(swim: Swim, events: readonly SwimEvent[], dt: number, ahead: number, bossLesson?: BossLesson): void;
  show(what: Show, dt: number): void;
  resize(): void;
  /** Metres of swim path for one CSS pixel at the swimmer, so that a finger drag feels the same on every screen. */
  metresPerPixel(): number;
  setReduced(reduced: boolean): void;
  stats(): { tier: Tier; calls: number; triangles: number; dpr: number };
  dispose(): void;
};

export type UiSound = "tap" | "back" | "buy" | "no" | "open" | "win" | "count";
export type GameAudio = {
  /** Call inside the first tap. Safe to call again. */
  unlock(): void;
  frame(swim: Swim | null, dt: number): void;
  events(events: readonly SwimEvent[], swim: Swim): void;
  ui(sound: UiSound): void;
  setMusic(on: boolean): void;
  setEffects(on: boolean): void;
  /** Quiet while the game is paused or hidden. */
  pause(paused: boolean): void;
};
