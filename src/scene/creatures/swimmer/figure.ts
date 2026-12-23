/** Puts a look, the flippers and the bubble maker into one mesh on one skeleton. */
import { Group, Mesh, type BufferGeometry, type Material } from "three";
import type { LookId } from "../../../contract.ts";
import { loadModel, type ModelPart } from "../../models.ts";
import { boned } from "../build/bend.ts";
import { Model, type V3 } from "../build/model.ts";
import type { Skeleton } from "../build/skeleton.ts";
import { buildKid } from "./body.ts";
import { createSkeleton } from "./bones.ts";
import { hairJoints } from "./hair.ts";
import { Moves } from "./moves.ts";
import { OUTFITS } from "./outfits.ts";
import { TAIL_AT, buildSuit } from "./suits.ts";

export type Figure = { mesh: Group; skeleton: Skeleton; moves: Moves; triangles: number; dispose(): void };

const NONE: V3 = [0, 0.8, 0], RIM = 0x7c4a30;
/** Where the loose hair of a sculpted head swings: left and right behind the crown. */
const CROWN: { a: V3; b: V3 } = { a: [0.05, 0.8, -0.05], b: [-0.05, 0.8, -0.05] };
const SCULPTED = new Set<string>(["wave"]);
const bodies = new Map<string, ModelPart>();
const worn = new Map<string, ModelPart>();

const wear = async (name: string) => { if (!worn.has(name)) worn.set(name, (await loadModel(name)).part(name)); };
/** Loads what a figure needs: the body of the look and the bought things. `createFigure` works only after that. */
export async function loadFigure(look: LookId, flippers: number, bubbles: number): Promise<void> {
  await Promise.all([wear(`flippers${flippers}`), wear(`bubbles${bubbles}`)]);
  if (SCULPTED.has(look) && !bodies.has(look)) bodies.set(look, (await loadModel(`swimmer-${look}`)).part("swimmer"));
}

export function createFigure(look: LookId, flipperLevel: number, bubbleLevel: number, fine: number): Figure {
  const outfit = OUTFITS[look] ?? OUTFITS.wave, body = bodies.get(look), group = new Group(), own: BufferGeometry[] = [], looks: Material[] = [];
  const joints = outfit.suit ? { a: NONE, b: TAIL_AT, back: true, chain: false } : body ? { ...CROWN, chain: false, back: false } : { back: false, ...hairJoints(outfit.hair) };
  const skeleton = createSkeleton(joints);
  let triangles = 0;
  const add = (g: BufferGeometry, look: Material) => { const mesh = new Mesh(g, look); mesh.frustumCulled = false; group.add(mesh); looks.push(look); triangles += g.index!.count / 3; };
  if (body) add(body.near, boned(skeleton.matrices, { ...body.maps, vertexColors: false, glow: 0.12, gloss: 1, rim: RIM, fade: true }));
  else {
    const m = new Model();
    if (outfit.suit) buildSuit(m, outfit, fine); else buildKid(m, outfit, fine);
    const g = m.geometry();
    own.push(g);
    add(g, boned(skeleton.matrices, { gloss: 0.6, rim: RIM, fade: true }));
  }
  for (const name of [`flippers${flipperLevel}`, `bubbles${bubbleLevel}`]) {
    const thing = worn.get(name)!;
    add(thing.near, boned(skeleton.matrices, { ...thing.maps, mask: "glow", vertexColors: false, glow: 1, gloss: 0.55, rim: RIM, fade: true }));
  }
  return { mesh: group, skeleton, moves: new Moves(joints.chain, joints.back), triangles, dispose() { for (const g of own) g.dispose(); for (const l of looks) l.dispose(); } };
}
