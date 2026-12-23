/** What makes one city's sea look different. A city worker writes one of these and adds it to `index.ts`. */
import type { BufferGeometry, Object3D } from "three";
import type { PlainCity } from "../../contract.ts";
import type { ToyOptions } from "../kit.ts";
import type { ModelPart } from "../models.ts";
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
  grade: Grade;
};

/** The finish of one moment, like the grade of a film. */
export type Grade = {
  /** Brightness (1 as it is), contrast 0 to 1, strength of color (1 as it is), darkness of the corners 0 to 1. */
  exposure: number; contrast: number; color: number; corners: number;
  /** Tint of the shade (added) and of the light (multiplied). */
  shade: Light; shine: Light;
  /** How much the sunlight gathers in pools, and how strong the net of light on the ground is, 0 to 1. */
  pools: number; net: number;
  /** How fast the water swallows the distance: 0.015 leaves half of a thing at 55 m. */
  haze: number;
  /** Bloom: how much light spills, and how bright a place must be for it, 0 to 1. */
  spill: number; from: number;
};

export type Ground = {
  sand: number; rock: number;
  /** The same two in the deep. */
  nightSand: number; nightRock: number;
  /** Two colors of the living dust that lights up in the dark. */
  dust: [number, number];
  /** For dark ground: how much brighter it is in the sunny part on the lowest tier, which has no spilling light. 0.5 is half as bright again. */
  lift?: number;
  /** 0 smooth to 1 strong ripples in the sand. */
  ripples: number;
  /** A painted ground of this city instead of the sand: a picture in public/models, 4.8 m wide, with its height in alpha. */
  map?: string;
  /** Only for a `map` that is no kind of sand: it is never softened, no sea shells lie on it, and this color dusts the rock instead of sand. */
  crumbs?: number;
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

/** One copy in the sea. What is left out has a plain value. */
export type Placing = {
  /** Width and height, 1 as sculpted. `tall` is `size` when missing. */
  size?: number; tall?: number;
  yaw?: number; tilt?: number;
  /** Multiplies the width alone, in the model's own x. */
  thin?: number;
  /** Metres that it stands above the ground, or below it. */
  up?: number;
  /** A fixed height instead, for things that do not stand on the ground. */
  y?: number;
  /** Multiplies the color of the model. */
  color?: number;
  /** 0 always there, 1 from `mid` on, 2 only on `high`. */
  rank?: 0 | 1 | 2;
};
/** False when it was left out: its model is not there, or the place belongs to the other sea of a mix. */
export type Put = (prop: string, x: number, z: number, how?: Placing) => boolean;

/** One kind of scenery: one sculpted model, at most two draw calls, many copies. */
export type Prop = {
  /** File and part in public/models. When it is missing, the sea stays without it. */
  file: string; part: string;
  look: Omit<ToyOptions, "map" | "relief">;
  /** Builds the shape in code instead of loading it: `file` is then "code" and `part` its own name. `far` asks for the light shape. */
  make?(far: boolean): BufferGeometry;
  /** Changes the loaded shape, for example icing on a ship. The copy of a shape costs no download. */
  dress?(part: ModelPart, far: boolean): BufferGeometry;
  /** Loads after the swim has begun. Its copies then appear far ahead only. The place must also work without it. */
  late?: boolean;
  /** The most copies in view. */
  room: number;
  /** Small things are not drawn farther away than this many chunks of 16 m. */
  reach?: number;
  /** A soft light over each copy when it has woken up: height above the root, radius (both for size 1), strength, color. */
  halo?: { up: number; radius: number; strength: number; color: number };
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

/** How the two seas of a designed mix become one. Only the look of the mix itself has this. */
export type Mix = {
  /** Share of the water that each sea takes from the other, everywhere. */
  keep: number;
  /** How strong the lava still runs under the ground of the other sea, 0 to 1. */
  lava?: number;
  /** The two seas as this mix wants them, where they differ from the plain ones. */
  seas?: Partial<Record<PlainCity, CityLook>>;
  /** Kinds that only this mix has. Only the `props` of it count. `put("own")` places them. */
  own?: CityLook;
  /**
   * What each sea has of the other, and what stands where they meet. `put` has the props of both by city. `side` is 0 in the
   * middle of a stretch. Where they meet each sea fills one side by itself, and `side` is the one of `other`. In the middle of a stretch `other` is the sea that comes next.
   */
  guests(spot: Spot, r: Rand, put: (city: PlainCity | "own") => Put, here: PlainCity, side: -1 | 0 | 1, other: PlainCity): void;
};

export type CityLook = {
  id: PlainCity;
  /** Three moments of one slow change: gloom 0, 0.5 and 1. */
  water: { sunny: Water; dusk: Water; deep: Water };
  ground: Ground;
  /** Share of the surface that lies under ice: sunny, dusk, deep, and before the city. Light falls through the cracks. */
  ceiling?: readonly [number, number, number, number];
  props: Record<string, Prop>;
  /**
   * Fills one chunk. Compose, do not scatter: a view has one large thing, a few middle ones that lean on it, small ones at
   * its foot, and an empty rest beside it. Keep all of it outside |x| > 9 or lower than y = -10.6: the way of the
   * swimmer belongs to the rules. `r` gives the same numbers for the same chunk of the same swim.
   */
  compose(spot: Spot, r: Rand, put: Put): void;
  /**
   * Builds the rock that the rules put into the way (hazard `ridge`), long or as a lone pillar. x and z of `put` count from
   * its middle, `half` is its half size. `has` tells whether a
   * late prop is there. It must fill that box and not stick out by more than a soft coral: it hurts.
   */
  ridge?(half: { x: number; y: number; z: number }, r: Rand, put: Put, has: (prop: string) => boolean): void;
  skyline(): Skyline;
  mix?: Mix;
  /** Something that moves by itself all over this sea, for example lava light or falling snow. */
  extra?(): ScenePart;
};
