/**
 * The spine of the eel: a row of points behind the head. Each one goes where the one before it was, a current carries
 * them, and for a threat they curl into a ring around the face. Places are x, y and metres ahead of the swimmer.
 */
import { Quaternion, Vector3, Vector4 } from "three";
import { clamp, smooth } from "../../ease.ts";
import { SPINE, STEP, thickAt } from "./shape.ts";

/** The most that it bends from one point to the next. */
const BEND = Math.cos(0.62);
const RING = 2.45;
const UP = new Vector3(0, 1, 0);

export type Current = {
  x: number; y: number; ahead: number;
  /** How far it beats from side to side, in m/s. */
  beat: number;
  /** 0 loose, 1 a ring around the face. */
  coil: number;
  /** Nothing of the body comes closer to the swimmer than this. */
  nearest: number;
};

export class Spine {
  readonly at = Array.from({ length: SPINE }, () => new Vector3());
  /** For the shader: place and thickness, and how each point is turned. */
  readonly spots = Array.from({ length: SPINE }, () => new Vector4());
  readonly turns = Array.from({ length: SPINE }, () => new Quaternion());
  private way = new Vector3();
  private before = new Vector3();
  private back = new Vector3();
  private off = new Vector3();
  private step = new Quaternion();

  /** Lays the body out straight behind the head. */
  lay(x: number, y: number, ahead: number, dx: number, dy: number, dAhead: number): void {
    const way = this.way.set(dx, dy, dAhead).normalize();
    this.at.forEach((p, i) => p.set(x, y, ahead).addScaledVector(way, i * STEP));
  }

  move(x: number, y: number, ahead: number, head: Quaternion, c: Current, time: number, dt: number): void {
    const { at, way, before, back } = this;
    at[0].set(x, y, ahead);
    // Behind the face, in places that count forward.
    back.set(0, 0, -1).applyQuaternion(head);
    back.z = -back.z;
    before.copy(back);
    for (let i = 1; i < SPINE; i++) {
      const p = at[i], loose = smooth(0, 6, i);
      p.x += (c.x + c.beat * Math.sin(time * 3.4 - i * 0.55)) * loose * dt;
      p.y += (c.y + c.beat * 0.45 * Math.sin(time * 2.3 - i * 0.48 + 1)) * loose * dt;
      p.z += c.ahead * dt;
      if (c.coil > 0) {
        const a = time * 1.3 + i * (STEP / RING), r = RING * smooth(0.5, 5, i), pull = 1 - Math.exp(-9 * c.coil * dt);
        p.x += (x + Math.cos(a) * r - p.x) * pull;
        p.y += (y + Math.sin(a) * r - p.y) * pull;
        p.z += (ahead + 0.9 + i * 0.07 - p.z) * pull;
      }
      p.y = clamp(p.y, -10.2, -1.1);
      if (p.z < c.nearest) p.z += (c.nearest - p.z) * (1 - Math.exp(-7 * dt));
      way.subVectors(p, at[i - 1]);
      if (way.lengthSq() < 1e-6) way.copy(before);
      way.normalize();
      // The neck follows the face, and nothing bends sharper than a body can.
      if (i < 4) way.lerp(back, [0, 0.92, 0.55, 0.2][i]).normalize();
      const straight = way.dot(before);
      if (straight < BEND) way.addScaledVector(before, (BEND - straight) * 1.15).normalize();
      p.copy(at[i - 1]).addScaledVector(way, STEP);
      before.copy(way);
    }
  }

  /** Turns the places into what the shader needs. In the picture forward is -z. */
  show(head: Quaternion): void {
    const { at, spots, turns, way, before, off, step } = this;
    turns[0].copy(head);
    for (let i = 0; i < SPINE; i++) {
      const p = at[i];
      spots[i].set(p.x, p.y, -p.z, thickAt(i));
      if (!i) continue;
      way.subVectors(at[i - 1], at[Math.min(i + 1, SPINE - 1)]);
      way.z = -way.z;
      way.normalize();
      const q = turns[i].copy(turns[i - 1]);
      before.set(0, 0, 1).applyQuaternion(q);
      q.premultiply(step.setFromUnitVectors(before, way));
      // The back slowly comes up again after a loop.
      off.copy(UP).addScaledVector(way, -way.y);
      const flat = off.length();
      if (flat > 0.3) {
        before.set(0, 1, 0).applyQuaternion(q);
        const a = Math.atan2(way.dot(off.divideScalar(flat).cross(before)), before.dot(off));
        q.premultiply(step.setFromAxisAngle(way, -a * 0.3 * flat));
      }
    }
  }
}
