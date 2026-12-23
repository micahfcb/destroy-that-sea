/** Mixes the poses and turns them into bones: arms by two-bone reaching, legs by angles, hair by small springs. */
import { Matrix4, Quaternion, Vector3 } from "three";
import type { Skeleton } from "../build/skeleton.ts";
import { ARM, BONE } from "./bones.ts";
import { aim, blend, body, cheer, crawl, dolphin, leap, limp, smooth, stand, tumble, type Arm, type Body, type Drive, type Leg } from "./poses.ts";

const { sin, max, min, PI } = Math;
const TURN = PI * 2;
const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
const now = body(), other = body();
const q = new Quaternion(), upper = new Quaternion();
const hand = new Vector3(), elbow = new Vector3(), pole = new Vector3(), hinge = new Vector3(), along = new Vector3(), third = new Vector3();
const frame = new Matrix4(), rest = [new Matrix4(), new Matrix4()];
// In the build pose an arm lies along x, and its elbow bends toward the front of the body.
for (const [i, s] of [[0, 1], [1, -1]] as const) {
  along.set(s, 0, 0); hinge.set(0, -s, 0); third.crossVectors(along, hinge);
  rest[i].makeBasis(along, hinge, third).transpose();
}
function pointAlong(out: Quaternion, way: Vector3, side: 0 | 1): void {
  third.crossVectors(way, hinge);
  out.setFromRotationMatrix(frame.makeBasis(way, hinge, third).multiply(rest[side]));
}
/** Two bones to a goal: finds the elbow, then turns both bones. */
function reach(s: Skeleton, side: 0 | 1, a: Arm): void {
  const sign = side ? -1 : 1, l1 = ARM.upper, l2 = ARM.fore + 0.03;
  hand.set(sign * a.out, a.ahead, -a.back);
  const far = min(max(hand.length(), 0.09), (l1 + l2) * 0.995);
  along.copy(hand).normalize();
  hand.copy(along).multiplyScalar(far);
  pole.set(sign * a.elbowOut, a.elbowAhead, -a.elbowBack);
  pole.addScaledVector(along, -pole.dot(along)).normalize();
  const mid = (l1 * l1 - l2 * l2 + far * far) / (2 * far);
  elbow.copy(along).multiplyScalar(mid).addScaledVector(pole, Math.sqrt(max(l1 * l1 - mid * mid, 1e-6)));
  // The hinge stands across the plane of shoulder, elbow and hand.
  hinge.crossVectors(elbow, hand).normalize();
  hand.sub(elbow).normalize();
  elbow.normalize();
  const first = side ? BONE.armR : BONE.armL;
  pointAlong(upper, elbow, side);
  s.joints[first].turn.copy(upper);
  pointAlong(q, hand, side);
  s.joints[first + 1].turn.copy(upper.invert()).multiply(q);
  s.joints[first + 2].turn.setFromAxisAngle(Z, sign * 0.12);
}
function step(s: Skeleton, first: number, sign: number, l: Leg): void {
  s.joints[first].turn.setFromAxisAngle(Z, sign * l.spread).multiply(q.setFromAxisAngle(X, l.hip));
  s.joints[first + 1].turn.setFromAxisAngle(X, l.knee);
  s.joints[first + 2].turn.setFromAxisAngle(X, l.foot);
  s.joints[first + 3].turn.setFromAxisAngle(X, l.tip);
}
function add(pose: (b: Body, d: Drive) => void, d: Drive, share: number): void {
  if (share <= 0) return;
  pose(other, d);
  blend(now, other, share);
}

/** Radians that the swimmer is not quite flat, so that the camera sees the back and its mark, not only two soles. */
const PITCH = 0.42;
/** Most that short hair swings, in radians. More would lift it off the head like a wing. */
const SWAY = 0.26;

type Spring = { x: number; z: number; vx: number; vz: number };
const spring = (): Spring => ({ x: 0, z: 0, vx: 0, vz: 0 });

export class Moves {
  private hairA = spring();
  private hairB = spring();
  private chain: boolean;
  private back: boolean;

  /** `chain`: both hair bones form one long tail. `back`: the second one is the tail of a suit. */
  constructor(chain = false, back = false) { this.chain = chain; this.back = back; }

  /** Writes the pose into the skeleton. The root turns the standing figure flat, head toward -z. */
  pose(s: Skeleton, d: Drive): void {
    crawl(now, d);
    add(dolphin, d, d.dive);
    add(leap, d, d.leap);
    if (d.aim > 0) { blend(other, now, 1); aim(other, d); blend(now, other, d.aim); }
    add(limp, d, d.limp);
    add(stand, d, d.stand);
    add(cheer, d, d.cheer);
    let spin = 0;
    if (d.tumble >= 0) {
      add(tumble, d, min(1, sin(PI * min(d.tumble, 1)) * 1.6));
      spin = d.reduced ? sin(d.tumble * TURN) * 0.25 : TURN * smooth(0, 1, d.tumble);
    }

    const flat = 1 - max(d.cheer, d.stand), k = now.trunk, { joints } = s;
    const vx = min(max(d.vx, -12), 12), vy = min(max(d.vy, -10), 10);
    joints[BONE.hips].move.y = k.rise;
    joints[BONE.hips].turn.setFromAxisAngle(Y, -vx * 0.045 * flat)
      .multiply(q.setFromAxisAngle(X, (vy * 0.075 - PI / 2 + PITCH) * flat + k.lean + spin))
      .multiply(q.setFromAxisAngle(Y, PI * flat + k.roll + vx * (d.reduced ? 0.03 : 0.085) * flat));
    joints[BONE.chest].turn.setFromAxisAngle(X, k.chest).multiply(q.setFromAxisAngle(Y, k.chestTwist)).multiply(q.setFromAxisAngle(Z, k.chestSide + vx * 0.022 * flat));
    joints[BONE.head].turn.setFromAxisAngle(Y, k.look - k.roll * 0.55 * flat - vx * 0.035 * flat).multiply(q.setFromAxisAngle(X, k.nod)).multiply(q.setFromAxisAngle(Z, k.tilt));
    reach(s, 0, now.left);
    reach(s, 1, now.right);
    step(s, BONE.thighL, 1, now.legL);
    step(s, BONE.thighR, -1, now.legR);
    this.hair(s, d, flat);
  }

  /** Water pushes the hair toward the feet, turns and strokes swing it. */
  private hair(s: Skeleton, d: Drive, flat: number): void {
    const t = d.time, calm = 1 - flat * 0.6;
    const x = (0.14 + sin(t * 5.2) * 0.06 + min(max(d.vy, -6), 6) * 0.05) * flat + sin(t * 1.7) * 0.04 * calm;
    const z = (-min(max(d.vx, -6), 6) * 0.09 + sin(t * 3.9) * 0.07 + sin(d.stroke * TURN) * 0.1) * flat + sin(t * 1.3) * 0.04 * calm;
    this.follow(this.hairA, x, z, 70, d.dt);
    if (this.back) this.follow(this.hairB, flat * -0.55 + sin(d.stroke * TURN * 2) * 0.12, z * 2.2 + sin(t * 4.4) * 0.16 * flat, 40, d.dt);
    else this.follow(this.hairB, x * (this.chain ? 1.25 : 0.92), z * (this.chain ? 1.25 : 0.92), this.chain ? 42 : 60, d.dt);
    for (const [bone, h] of [[BONE.hairA, this.hairA], [BONE.hairB, this.hairB]] as const) {
      s.joints[bone].turn.setFromAxisAngle(X, h.x).multiply(q.setFromAxisAngle(Z, h.z));
    }
  }
  private follow(h: Spring, x: number, z: number, stiff: number, seconds: number): void {
    const dt = min(seconds, 0.05);
    h.vx += ((x - h.x) * stiff - h.vx * 9) * dt;
    h.vz += ((z - h.z) * stiff - h.vz * 9) * dt;
    const far = this.chain || this.back ? 0.8 : SWAY;
    h.x = min(max(h.x + h.vx * dt, -far), far);
    h.z = min(max(h.z + h.vz * dt, -far), far);
  }
}
