/** Puts a look, the flippers and the bubble maker into one mesh on one skeleton. */
import { Mesh } from "three";
import type { LookId } from "../../../contract.ts";
import { boned } from "../build/bend.ts";
import { Model, type V3 } from "../build/model.ts";
import type { Skeleton } from "../build/skeleton.ts";
import { buildKid } from "./body.ts";
import { createSkeleton } from "./bones.ts";
import { bubbleGear, flippers } from "./gear.ts";
import { hairJoints } from "./hair.ts";
import { Moves } from "./moves.ts";
import { OUTFITS } from "./outfits.ts";
import { TAIL_AT, buildSuit } from "./suits.ts";

export type Figure = { mesh: Mesh; skeleton: Skeleton; moves: Moves; triangles: number; dispose(): void };

const NONE: V3 = [0, 0.8, 0];

export function createFigure(look: LookId, flipperLevel: number, bubbleLevel: number, fine: number): Figure {
  const outfit = OUTFITS[look] ?? OUTFITS.wave;
  const m = new Model();
  const joints = outfit.suit ? { a: NONE, b: TAIL_AT, back: true, chain: false } : { back: false, ...hairJoints(outfit.hair) };
  if (outfit.suit) buildSuit(m, outfit, fine);
  else buildKid(m, outfit, fine);
  const skeleton = createSkeleton(joints);
  flippers(m, flipperLevel, outfit.flippers, fine);
  bubbleGear(m, bubbleLevel);
  const material = boned(skeleton.matrices, { gloss: 0.6, rim: 0xffb27a });
  const mesh = new Mesh(m.geometry(), material);
  mesh.frustumCulled = false;
  return { mesh, skeleton, moves: new Moves(joints.chain, joints.back), triangles: m.triangles, dispose() { mesh.geometry.dispose(); material.dispose(); } };
}
