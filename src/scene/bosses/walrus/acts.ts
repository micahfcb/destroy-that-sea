/**
 * How the walrus king holds himself in each act. Every number is a goal; springs in `body.ts` carry him there, so heavy
 * parts arrive late and swing on. Angles in radians.
 */
export type Stance = {
  /** Body: below 0 he rears up, about -1.4 he lies on his back with his belly to the swimmer. */
  pitch: number; roll: number;
  /** Head against the body: above 0 it nods. `shake` turns it from side to side. */
  nod: number; shake: number;
  /** Paddles: up and down, forward and back, bend of the hand. */
  lift: number; sweep: number; hand: number;
  /** Bend of the hind end: above 0 the tail goes down. */
  tail: number;
  /** Mouth 0 to 1, tongue 0 to 1, size of the cheeks above rest. */
  jaw: number; tongue: number; cheeks: number;
  /** -1 wide open to 1 shut. Brows: -1 sorry to 1 angry. */
  lid: number; brow: number;
  /** How far and how fast he paddles. */
  stroke: number; pace: number;
};
export const PARTS = ["pitch", "roll", "nod", "shake", "lift", "sweep", "hand", "tail", "jaw", "tongue", "cheeks", "lid", "brow", "stroke", "pace"] as const satisfies readonly (keyof Stance)[];

/** At rest: chest out, chin up, eyes half shut. An old king who was woken up. */
const REST: Stance = { pitch: -0.34, roll: 0, nod: 0.26, shake: 0, lift: 0, sweep: 0, hand: 0, tail: 0.3, jaw: 0, tongue: 0, cheeks: 0, lid: 0.3, brow: 0.18, stroke: 0.22, pace: 2.2 };
const but = (o: Partial<Stance>): Stance => ({ ...REST, ...o });

const STANCES: Record<string, Stance> = {
  idle: REST,
  arrive: but({ pitch: -0.5, nod: 0.36, lift: 0.3, lid: 0.42, brow: 0.3, stroke: 0.3, pace: 2 }),
  // The helmet goes down and forward like the head of a bull, the paddles rake the water.
  chargeUp: but({ pitch: -0.12, nod: 0.36, lift: 0.36, sweep: -0.5, hand: -0.4, tail: -0.35, cheeks: 0.22, lid: 0.12, brow: 0.4, stroke: 0.42, pace: 9 }),
  charge: but({ pitch: 0.1, nod: 0.38, lift: -0.3, sweep: -1, hand: -0.5, tail: 0, cheeks: 0.1, lid: 0.3, brow: 0.4, stroke: 0.12, pace: 20 }),
  iceCrash: but({ pitch: -0.2, nod: 0.15, lift: 0.7, sweep: 0.5, hand: 0.5, tail: 0.6, jaw: 0.5, tongue: 0.3, lid: 0.7, brow: -0.5, stroke: 0.1, pace: 14 }),
  armorBreak: but({ pitch: -0.7, nod: 0.3, lift: 1, sweep: 0.3, hand: 0.5, tail: 0.5, jaw: 0.75, lid: -0.9, brow: -1, stroke: 0.35, pace: 16 }),
  tired: but({ pitch: -1.36, nod: 0.98, lift: 0.42, sweep: -0.1, hand: 0.3, tail: 0.5, jaw: 0.4, tongue: 1, lid: 0.55, brow: -0.8, stroke: 0.16, pace: 2.4 }),
  bellow: but({ pitch: -0.78, nod: -0.05, lift: 0.95, sweep: 0.1, hand: 0.35, tail: 0.5, jaw: 1, tongue: 0.25, cheeks: 0.3, lid: 0.35, brow: 0.4, stroke: 0.1, pace: 24 }),
  icicles: but({ pitch: -0.05, nod: 0.24, lift: -0.35, sweep: 0.95, hand: 0.5, tail: -0.1, jaw: 0.3, cheeks: 0.2, lid: 0.1, brow: 0.4, stroke: 0.14, pace: 5 }),
  back: but({ pitch: -0.2, nod: 0.3, lid: 0.35, brow: 0.28, stroke: 0.4, pace: 6 }),
  dizzy: but({ pitch: -1.2, nod: 0.86, roll: 0.2, lift: 0.6, hand: 0.5, tail: 0.5, jaw: 0.5, tongue: 1, lid: 0.2, brow: -1, stroke: 0.22, pace: 3 }),
  // His exit was meant to be stately. Then he slips and spins away on his belly.
  leave: but({ pitch: 0.12, nod: -0.5, lift: 0.75, sweep: 0.1, hand: 0.4, tail: -0.5, jaw: 0.9, tongue: 0.6, lid: -1, brow: -1, stroke: 0.3, pace: 22 }),
};
/** An act without a stance of its own looks calm. */
export const stanceOf = (act: string): Stance => STANCES[act] ?? REST;
