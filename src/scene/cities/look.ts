/** What makes one city's sea look different. A city worker writes one of these and adds it to `index.ts`. */
import type { BufferGeometry, Object3D } from "three";
import type { PlainCity, Tier } from "../../contract.ts";
import type { ToyOptions } from "../kit.ts";
import type { Frame, ScenePart } from "../parts.ts";
import type { Rand } from "../random.ts";

/** A color and how strong it is. Lights may be stronger than 1. */
export type Light = readonly [hex: number, strength: number];

/** The colors of the water at one moment of the way down. */
export type Water = {
  /** Seen when looking up, level and down. `mid` is also the haze, so it fills most of the screen. */
  top: Light; mid: Light; low: Light;
  /** The glow around the sun, later the moon. */
  sun: Light;
  skyTop: Light; skyLow: Light;
  /** Light on things: from above, from below, and the main light. */
  above: Light; below: Light; key: Light;
};

export type Ground = {
  sand: number; rock: number;
  /** The same two in the deep. */
  nightSand: number; nightRock: number;
  /** Two colors of the living dust that lights up in the dark. */
  dust: [number, number];
  /** 0 smooth to 1 strong ripples in the sand. */
  ripples: number;
};

/** Where a chunk of scenery lies. */
export type Spot = {
  /** The chunk covers z to z + long, in metres from the beach. */
  z: number; long: number;
  /** 0 at the beach, 1 at the boss, more behind it. */
  share: number;
  /** 0 shallow, 1 deep. The sea floor uses the same number. */
  deep: number;
  floorAt(x: number, z: number): number;
};

export type Placed = {
  x: number; y: number; z: number;
  yaw: number; tilt: number;
  /** Width and height. */
  size: number; tall: number;
  color: number;
};

/**
 * One kind of scenery: one shape, one draw call, many copies.
 * Keep it outside |x| > 9, or lower than y = -10.6: the way of the swimmer belongs to the rules.
 */
export type Prop = {
  name: string;
  /** `detail` is 0, 1 or 2 for low, mid and high. Root at y = 0. */
  shape(detail: number): BufferGeometry;
  look: ToyOptions;
  /** Copies in one chunk of 16 m. */
  count: Record<Tier, number>;
  /** Puts one copy somewhere in the chunk, or returns false to leave it out. */
  place(out: Placed, r: Rand, spot: Spot, index: number): boolean;
  /** A soft light over each copy when it has woken up: height above the root, radius (both for size 1), strength. */
  halo?: { up: number; radius: number; strength: number };
};

/** The city at the end. The engine moves it: from a far shine on the horizon to right in front. */
export type Skyline = {
  /** Stands on the water line at y = 0, with its front at z = 0, about 90 m wide. */
  group: Object3D;
  /** Color of its lights on the water at night. */
  light: Light;
  /** `distance` in metres to the front of the city, `night` 0 to 1. */
  update(frame: Frame, distance: number, night: number): void;
};

export type CityLook = {
  id: PlainCity;
  /** Three moments of one slow change: gloom 0, 0.5 and 1. */
  water: { sunny: Water; dusk: Water; deep: Water };
  ground: Ground;
  props: Prop[];
  skyline(): Skyline;
  /** Something that moves by itself all over this sea, for example lava light or falling snow. */
  extra?(): ScenePart;
};
