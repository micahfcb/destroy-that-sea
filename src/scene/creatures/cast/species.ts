import type { Matrix4, ShaderMaterial } from "three";
import type { PlainCity, Thing } from "../../../contract.ts";
import type { ToyOptions } from "../../kit.ts";
import type { Maps } from "../../models.ts";
import type { Frame } from "../../parts.ts";
import type { Build, Pose } from "../build/bend.ts";
import type { Model, V3 } from "../build/model.ts";

/** Where a thing with its own `draw` stands in this frame. The object is used again for the next thing. */
export type Spot = {
  /** Its middle in the picture. z grows toward the eye, the swimmer is at 0. */
  x: number; y: number; z: number;
  frame: Frame;
  /** The movement of the next copies: turn, jaw, glow, color and so on. Kept from frame to frame. */
  pose: Pose;
  /** Draws one copy of this species, or of another one by its "kind:skin". `ahead` picks the near or the far shape. */
  put(place: Matrix4, name?: string, ahead?: number): void;
};

/** One kind of animal, boat or thing: its shape, where its moving parts sit, and the size of its solid body. */
export type Species = {
  build: Build;
  /** Half sizes of the solid body in the model's own metres. The rules' half sizes scale it. */
  half: readonly [number, number, number];
  /** A sculpted model: file, and the part when the file has several. `model` is then only a stand-in while a late file is on its way. */
  file?: readonly [string, string?];
  /** Loads only after a swim has begun, so that the first start is quick. */
  late?: true;
  /** Light of its own for a sculpted body, and for its eyes: it keeps the colors clear against the sun. [0.05, 1] when missing. */
  light?: readonly [number, number];
  /** `fine` is 1 for a close look, above 1 for fewer triangles. */
  model?(fine: number): Model;
  look?: ToyOptions;
  /** Most of them in one picture. */
  room: number;
  /** A light that it carries. */
  lamp?: V3;
  /** Heat around its whole body, slowly beating: half size in the model's metres and color. */
  halo?: { size: number; color: number };
  /** A material of its own instead of `toy`, for clear and flowing things. Each copy comes with `instanceMatrix`, `instanceColor`, `aPose`, `aFace` and `aMore`. */
  skin?(maps: Maps): ShaderMaterial;
  /** Places its parts itself, for things whose free numbers `a` and `b` say where they are. Without it one copy fills the box of the rules. */
  draw?(t: Thing, spot: Spot): void;
  /** Only in these seas. Without it: in every sea. */
  seas?: readonly PlainCity[];
};
