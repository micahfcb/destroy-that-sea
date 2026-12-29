/** Puts a look, the flippers and the bubble maker into one mesh on one skeleton. */
import { Group, Mesh, type BufferGeometry, type Material, type ShaderMaterial } from "three";
import type { LookId } from "../../../contract.ts";
import { isLoaded, loadModel, type ModelPart } from "../../models.ts";
import { boned } from "../build/bend.ts";
import type { V3 } from "../build/model.ts";
import type { Skeleton } from "../build/skeleton.ts";
import { createSkeleton } from "./bones.ts";
import { createSwimmerRoom } from "./occlusion.ts";
import { Moves } from "./moves.ts";
import { OUTFITS, type Hair } from "./outfits.ts";

export type Figure = { mesh: Group; skeleton: Skeleton; moves: Moves; triangles: number; room: ReturnType<typeof createSwimmerRoom>; dispose(): void };

const NONE: V3 = [0, 0.8, 0], TAIL_AT: V3 = [0, -0.03, -0.1], RIM = 0x7c4a30;
/** Where the hair of a sculpted head swings, see `swing` in art/cast/kidhair.py. Short hair: left and right behind the crown. */
const CROWN: { a: V3; b: V3; chain: boolean } = { a: [0.05, 0.8, -0.05], b: [-0.05, 0.8, -0.05], chain: false };
const TAILS: Partial<Record<Hair, typeof CROWN>> = {
  ponytail: { a: [0, 0.855, -0.243], b: [0, 0.6, -0.41], chain: true },
  puffs: { a: [0.127, 0.901, -0.052], b: [-0.127, 0.901, -0.052], chain: false },
  braids: { a: [0.181, 0.65, -0.07], b: [-0.181, 0.65, -0.07], chain: false },
};
/** Looks with lamps: the alpha of their color says what shines, for the others it says how glossy a place is. */
const LAMPS = new Set<string>(["robot"]);
const bodies = new Map<string, ModelPart>();
const worn = new Map<string, ModelPart>();

const knownLook = (look: LookId): LookId => Object.hasOwn(OUTFITS, look) ? look : "wave";
const wear = async (name: string) => { if (!worn.has(name) || !isLoaded(name)) worn.set(name, (await loadModel(name)).part(name)); };
/** Loads what a figure needs: the body of the look and the bought things. `createFigure` works only after that. */
export async function loadFigure(look: LookId, flippers: number, bubbles: number): Promise<void> {
  const name = knownLook(look);
  await Promise.all([wear(`flippers${flippers}`), wear(`bubbles${bubbles}`)]);
  if (!bodies.has(name) || !isLoaded(`swimmer-${name}`)) bodies.set(name, (await loadModel(`swimmer-${name}`)).part("swimmer"));
}

export function keepFigureAssets(look: LookId, flippers: number, bubbles: number) {
  const name = knownLook(look);
  for (const id of bodies.keys()) if (id !== name) bodies.delete(id);
  for (const id of worn.keys()) if (id !== `flippers${flippers}` && id !== `bubbles${bubbles}`) worn.delete(id);
}

export function createFigure(look: LookId, flipperLevel: number, bubbleLevel: number, _fine?: number): Figure {
  const name = knownLook(look), outfit = OUTFITS[name], body = bodies.get(name)!;
  const group = new Group(), looks: Material[] = [], room = createSwimmerRoom();
  const joints = outfit.suit ? { a: NONE, b: TAIL_AT, back: true, chain: false } : { back: false, ...(TAILS[outfit.hair] ?? CROWN) };
  const skeleton = createSkeleton(joints);
  let triangles = 0;
  const add = (g: BufferGeometry, look: Material) => { const mesh = new Mesh(g, room.material(look as ShaderMaterial)); mesh.frustumCulled = false; group.add(mesh); looks.push(look); triangles += g.index!.count / 3; };
  add(body.near, boned(skeleton.matrices, { ...body.maps, vertexColors: false, ...(LAMPS.has(name) ? { mask: "glow" as const, glow: 1, gloss: 0.5 } : { glow: 0.12, gloss: 1 }), rim: RIM, halo: 0.4, fade: true }));
  for (const name of [`flippers${flipperLevel}`, `bubbles${bubbleLevel}`]) {
    const thing = worn.get(name)!;
    add(thing.near, boned(skeleton.matrices, { ...thing.maps, mask: "glow", vertexColors: false, glow: 1, gloss: 0.55, rim: RIM, halo: 0.4, fade: true }));
  }
  return { mesh: group, skeleton, room, moves: new Moves(joints.chain, joints.back), triangles, dispose() { for (const l of looks) l.dispose(); } };
}
