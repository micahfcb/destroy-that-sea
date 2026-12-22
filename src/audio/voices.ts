/**
 * Decides who may sound. A slow tablet can play only so many voices, so a new sound takes the place
 * of a less important or older one. Pure numbers: the mixer owns the nodes with the same index.
 */
export type Rank = 0 | 1 | 2 | 3;
export const DETAIL: Rank = 0, NORMAL: Rank = 1, BIG: Rank = 2, WARNING: Rank = 3;
/** Extra slots in which a pushed-out voice fades, so that it does not click. */
const SPARE = 4;
export const FADE = 0.03;

export class Voices {
  readonly size: number;
  private limit: number;
  private ends: Float64Array;
  private begins: Float64Array;
  private ranks: Uint8Array;

  constructor(limit: number) {
    this.limit = limit;
    this.size = limit + SPARE;
    this.ends = new Float64Array(this.size);
    this.begins = new Float64Array(this.size);
    this.ranks = new Uint8Array(this.size);
  }

  playing(now: number): number {
    let n = 0;
    for (const end of this.ends) if (end > now) n++;
    return n;
  }

  /** The slot for a new voice, or -1. `onPush` hears which slot has to fade out first. */
  take(now: number, begin: number, end: number, rank: Rank, onPush: (slot: number) => void): number {
    let free = -1, busy = 0, weakest = -1;
    for (let i = 0; i < this.size; i++) {
      if (this.ends[i] <= now) { free = i; continue; }
      if (this.ends[i] <= now + FADE) continue; // already fading
      busy++;
      if (weakest < 0 || this.ranks[i] < this.ranks[weakest] ||
        (this.ranks[i] === this.ranks[weakest] && this.begins[i] < this.begins[weakest])) weakest = i;
    }
    if (free < 0) return -1;
    if (busy >= this.limit) {
      if (this.ranks[weakest] > rank) return -1;
      onPush(weakest);
      this.ends[weakest] = now + FADE;
    }
    this.begins[free] = begin;
    this.ends[free] = end;
    this.ranks[free] = rank;
    return free;
  }
}
