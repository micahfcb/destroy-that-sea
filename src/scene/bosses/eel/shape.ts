/**
 * The lava eel: numbers that its sculpt (art/cast/eel.py), its shader (body.ts), its spine and its acting share.
 * Head, tail and one ring of the body come as single pieces. Here they become one shape with one draw call.
 */
import { BufferAttribute, BufferGeometry } from "three";
import type { Model } from "../../models.ts";
import { smooth } from "../../ease.ts";

export const KIND = { skull: 0, jaw: 1, mouth: 2, eye: 3, lid: 4, brow: 5, side: 6, quiff: 7, lock: 8, tongue: 10, beard: 11, body: 12 } as const;
export const EYE = { look: [0.2, 0.03, 0.98] as const };
/** The joint of the jaws, in the space of the head. */
export const JAW = [0, -0.12, -0.4] as const;
/** Metres for one unit of the head, as in the rules, and between two points of the spine. */
export const HEAD = 1.35, STEP = 0.92;
/** Rings of the body, where the first one leaves the head (in steps of the spine), and the points of the spine. */
export const RINGS = 17, NECK = 1.12, SPINE = 23;

/** How thick the body is at each step of the spine, in metres. */
export const thickAt = (s: number) => 0.4 + 0.52 * smooth(20, 7, s) + 0.06 * smooth(1, 4, s);

type Piece = { shape: BufferGeometry; /** Its place on the spine, or null for the head. */ at: number | null };

/** `light`: every second loop of the body, for weak devices. */
export function assemble(model: Model, light: boolean): BufferGeometry {
  const ring = model.part("eel-ring"), pieces: Piece[] = [{ shape: model.part("eel-head").near, at: null }, { shape: model.part("eel-tail").near, at: NECK + RINGS }];
  for (let i = 0; i < RINGS; i++) pieces.push({ shape: light ? ring.far : ring.near, at: NECK + i });
  const corners = pieces.reduce((n, p) => n + p.shape.attributes.position.count, 0), index: number[] = [];
  const position = new Float32Array(corners * 3), normal = new Float32Array(corners * 3), uv = new Float32Array(corners * 2), rig = new Float32Array(corners * 4);
  let base = 0;
  for (const { shape, at } of pieces) {
    const { position: p, normal: n, uv: u, color: c } = shape.attributes;
    for (let i = 0; i < p.count; i++) {
      const k = base + i, x = p.getX(i), kind = at === null ? Math.round(c.getX(i) * 16) : KIND.body;
      position.set([x, p.getY(i), p.getZ(i)], k * 3);
      normal.set([n.getX(i), n.getY(i), n.getZ(i)], k * 3);
      uv.set([u.getX(i), u.getY(i)], k * 2);
      if (at !== null) rig.set([kind, at - p.getZ(i), 0, 0], k * 4);
      else if (kind === KIND.mouth) rig.set([kind, c.getY(i), 0, 0], k * 4);
      else {
        // A mirrored part is fixed on the other side.
        const fixed = c.getY(i) * 2;
        rig.set([kind, x < 0 && fixed > 0.05 ? -fixed : fixed, c.getZ(i) * 2, c.getW(i) * 2], k * 4);
      }
    }
    const order = shape.index!;
    for (let i = 0; i < order.count; i++) index.push(order.getX(i) + base);
    base += p.count;
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(position, 3));
  g.setAttribute("normal", new BufferAttribute(normal, 3));
  g.setAttribute("uv", new BufferAttribute(uv, 2));
  g.setAttribute("aRig", new BufferAttribute(rig, 4));
  g.setIndex(index);
  return g;
}
