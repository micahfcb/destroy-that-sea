import { type Drawn, type SoundSet, drawJob, jobsFor } from "./sounds.ts";

export type OnSound = (id: string, data: Float32Array<ArrayBuffer>) => void;

/** Never longer on the main thread in one go, when no worker is available. One sound is the smallest step. */
const SLICE_MS = 8;

/**
 * Draws sounds in a worker, so that loading a city never costs the picture a frame. If a browser
 * refuses the worker, the main thread draws them in short steps instead.
 */
export class Loader {
  private worker: Worker | null = null;
  private waiting = new Set<SoundSet>();
  private asked = new Set<SoundSet>();
  private onSound: OnSound;

  constructor(onSound: OnSound) {
    this.onSound = onSound;
  }

  load(set: SoundSet): void {
    if (this.asked.has(set)) return;
    this.asked.add(set);
    this.waiting.add(set);
    if (this.asked.size === 1) this.hire();
    if (this.worker) this.worker.postMessage(set);
    else void this.drawHere(set);
  }

  private hire(): void {
    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
      worker.onmessage = ({ data }: MessageEvent<Drawn | { done: SoundSet }>) => {
        if ("done" in data) this.waiting.delete(data.done);
        else this.onSound(data.id, data.data);
      };
      worker.onerror = () => {
        worker.terminate();
        this.worker = null;
        for (const set of this.waiting) void this.drawHere(set);
      };
      this.worker = worker;
    } catch {
      this.worker = null;
    }
  }

  private async drawHere(set: SoundSet): Promise<void> {
    let start = performance.now();
    for (const job of jobsFor(set)) {
      const { id, data } = drawJob(job);
      this.onSound(id, data);
      if (performance.now() - start < SLICE_MS) continue;
      await new Promise((next) => setTimeout(next, 0));
      start = performance.now();
    }
    this.waiting.delete(set);
  }
}
