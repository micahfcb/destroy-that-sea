/** The numbers of the game. Every other rule file reads them from here. */
import type { SwimSetup } from "../contract.ts";
import { clamp } from "./maths.ts";

export const HEARTS = 3;
export const SPEED = 11;
/** Seconds of safety after a hit. */
export const SAFE = 1.5;

/** Half sizes of the swimmer against dangers. Smaller than the picture, so that a graze feels lucky. */
export const BODY = { x: 0.45, y: 0.32, z: 0.8 };
/** How near treasure must be. Larger than the picture, so that it never slips past. */
export const GRAB = { coin: 1.15, chest: 1.9, heart: 1.5, clam: 3.2 };
/** Extra reach for popping a trapped animal. Only the body pops, bubbles fly through. */
export const POP_REACH = 1.1;
/** A trapped animal floats no higher than this, in the sunny half and in the dark half. */
export const FLOATS_TO = { sunny: -1.2, dark: -2.5 };

export const TRAP_TIME = 5;
/** The last part of the trapped time, in which the bubble shakes. */
export const WOBBLE_TIME = 1.3;
export const ANGRY_TIME = 2.8;
/** A trapped animal floats along slowly, so there is time to reach it. */
export const TRAP_DRIFT = 3.5;
/** Nothing breaks out nearer than this. It would be a surprise in the face. */
export const ESCAPE_ROOM = 10;
/** A pop sets off trapped animals this near, one after the other. */
export const CHAIN_REACH = 4.6;
/** How many times its pay each animal in a chain brings. The set-up is worth far more than single pops. */
export const CHAIN_PAY = [1, 2, 5, 20, 36, 52, 68, 84];

/**
 * empty: breath that is needed again after running out. wait: seconds after a bubble before breath comes back.
 * heldRefill: breath a second while the button stays down, almost nothing. Letting go is part of shooting well.
 * armor: the same at a boss whose weak part is shut, so who always taps has no breath when it opens.
 * back: breath that a trapped animal gives. miss: breath that a bubble costs on top when it hits nothing that counts.
 */
export const BUBBLE = { speed: 34, life: 1.5, empty: 0.4, wait: 0.3, heldRefill: 0.03, back: 0.09, miss: 0.05, armor: 0.12 };
/**
 * Aim help: how far off the line an animal may be, in metres at the swimmer and more for each metre ahead. Height is
 * hard to judge in the picture, so the help reaches `tall` times as far and bends as much stronger up and down.
 */
export const AIM = { near: 1.6, far: 0.06, shark: 1.2, tall: 2, boss: 1, ring: 20 };
export const SHARK_NEED = 3;

export const PAY = {
  coin: 1, chest: 20, bigChest: 30, fish: 2, shark: 10,
  /** The pearl of a song with two shells, and for each shell more. */
  clam: 75, clamMore: 20, icePearl: 30,
  /** A weakness that was used, on a small animal and on a shark. */
  trick: 8, sharkTrick: 30,
  /** A solved token and gate puzzle, for each level. */
  riddle: [45, 60, 75],
  stage: 5, boss: 15,
};

/**
 * Quiet help after losses, at help = -1. It gives time and clear signs, so it helps who watches and tries,
 * and nobody wins by doing nothing. easier: calmer water and simpler patterns. slower: the swim itself.
 * signs: longer warnings. opens: a boss stays open longer.
 */
export const HELP = { easier: 0.5, harder: 0.15, slower: 0.1, signs: 0.4, opens: 0.2 };
/** How much help there is, from 0 to 1. */
export const gentle = (setup: SwimSetup): number => clamp(-setup.help, 0, 1);
export const routeGentle = (setup: SwimSetup): number => setup.city === "beach" ? 0 : gentle(setup);

/** What the upgrades give one swimmer. */
export type Kit = {
  /** Stiffness of the follow spring, and its top speed in m/s. */
  follow: number; top: number;
  speed: number;
  bubbleR: number; every: number;
  /** Breath for one bubble, and breath back in a second. */
  cost: number; refill: number;
  power: number; trapTime: number;
  /** How strongly a bubble bends toward an animal, in m/s sideways. */
  bend: number;
};

export function kitFor(setup: SwimSetup, citySpeed = SPEED): Kit {
  const f = clamp(setup.upgrades.flippers, 0, 3);
  const b = clamp(setup.upgrades.bubbles, 0, 3);
  return {
    follow: 15 + f * 1.8,
    top: 16 + f * 2.5,
    speed: (citySpeed + f * 0.2) * (1 - HELP.slower * gentle(setup)),
    bubbleR: 0.45 + b * 0.1,
    every: 0.22 - b * 0.02,
    cost: 0.11 - b * 0.012,
    refill: 0.5 + b * 0.07,
    power: b >= 2 ? 1.5 : 1,
    trapTime: TRAP_TIME + b * 0.5,
    bend: 5 + b * 0.8,
  };
}
