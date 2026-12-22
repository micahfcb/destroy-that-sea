/** Bones for the swimmer and the bosses. In the build pose no bone is turned, so a bone is only a joint with a parent. */
import { Matrix4, Quaternion, Vector3 } from "three";
import type { V3 } from "./model.ts";

export type Joint = { parent: number; at: Vector3; turn: Quaternion; move: Vector3; size: Vector3 };

const step = new Vector3(), part = new Matrix4();

export class Skeleton {
  readonly joints: Joint[];
  /** What the shader reads. */
  readonly matrices: Matrix4[];
  private world: Matrix4[];

  constructor(bones: readonly (readonly [parent: number, at: V3])[]) {
    this.joints = bones.map(([parent, at]) => ({ parent, at: new Vector3(...at), turn: new Quaternion(), move: new Vector3(), size: new Vector3(1, 1, 1) }));
    this.matrices = bones.map(() => new Matrix4());
    this.world = bones.map(() => new Matrix4());
  }

  solve(): void {
    for (let i = 0; i < this.joints.length; i++) {
      const j = this.joints[i];
      const parent = j.parent < 0 ? null : this.joints[j.parent];
      step.copy(j.at).add(j.move);
      if (parent) step.sub(parent.at);
      part.compose(step, j.turn, j.size);
      if (parent) this.world[i].multiplyMatrices(this.world[j.parent], part);
      else this.world[i].copy(part);
      this.matrices[i].copy(this.world[i]).multiply(part.makeTranslation(-j.at.x, -j.at.y, -j.at.z));
    }
  }

  /** Where a point of the build pose is now, in the space of the mesh. */
  place(bone: number, point: Vector3): Vector3 {
    return point.applyMatrix4(this.matrices[bone]);
  }
}
