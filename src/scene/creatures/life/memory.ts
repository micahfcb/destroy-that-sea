/** What the picture remembers about each thing between two frames, so that every change of mood is a movement. */
import type { Mood, Thing } from "../../../contract.ts";
import { newPose, type Pose } from "../build/bend.ts";

export type Memory = {
  id: number;
  /** The frame in which it was last seen. */
  seen: number;
  fresh: boolean;
  mood: Mood;
  pose: Pose;
  /** Swim cycle, last yaw, and the turn of the whole body that a mood adds. */
  cycle: number; yaw: number; roll: number;
  /** 1 at full size. */
  size: number;
  /** Sees stars: it ran into something hard. */
  dizzy: boolean;
  /** 1 just after a bubble bounced off, then back to 0. */
  bump: number;
};

const ROOM = 96;

export class Memories {
  private all: Memory[] = Array.from({ length: ROOM }, () => ({
    id: -1, seen: 0, fresh: true, mood: "calm" as Mood, pose: newPose(), cycle: 0, yaw: 0, roll: 0, size: 1, dizzy: false, bump: 0,
  }));
  private byId = new Map<number, Memory>();
  private now = 0;

  nextFrame(): void { this.now++; }
  clear(): void { this.byId.clear(); for (const m of this.all) m.id = -1; }

  /** The memory of a thing. A new thing takes the place that was not needed for the longest time. */
  of(t: Thing): Memory {
    let m = this.byId.get(t.id);
    if (!m) {
      m = this.all[0];
      for (const other of this.all) if (other.seen < m.seen) m = other;
      this.byId.delete(m.id);
      m.id = t.id;
      m.fresh = true; m.mood = t.mood; m.cycle = (t.id * 0.618) % 1; m.yaw = t.yaw; m.roll = 0; m.size = 1; m.dizzy = false; m.bump = 0;
      Object.assign(m.pose, PLAIN);
      this.byId.set(t.id, m);
    }
    m.seen = this.now;
    return m;
  }
  /** Only looks, and does not create. */
  find(id: number): Memory | undefined { return this.byId.get(id); }
}
const PLAIN = newPose();
