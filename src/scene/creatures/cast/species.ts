import type { PlainCity } from "../../../contract.ts";
import type { ToyOptions } from "../../kit.ts";
import type { Build } from "../build/bend.ts";
import type { Model, V3 } from "../build/model.ts";

/** One kind of animal, boat or thing: its shape, where its moving parts sit, and the size of its solid body. */
export type Species = {
  build: Build;
  /** Half sizes of the solid body in the model's own metres. The rules' half sizes scale it. */
  half: readonly [number, number, number];
  /** `fine` is 1 for a close look, above 1 for fewer triangles. */
  model(fine: number): Model;
  look?: ToyOptions;
  /** Most of them in one picture. */
  room: number;
  /** A light that it carries. */
  lamp?: V3;
  /** Only in these seas. Without it: in every sea. */
  seas?: readonly PlainCity[];
};
