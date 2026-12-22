import { type SoundSet, drawJob, jobsFor } from "./sounds.ts";

/** Draws the sounds of a set one by one and hands each over without a copy. */
const post = postMessage as (message: unknown, transfer?: Transferable[]) => void;
onmessage = ({ data: set }: MessageEvent<SoundSet>) => {
  for (const job of jobsFor(set)) {
    const drawn = drawJob(job);
    post(drawn, [drawn.data.buffer]);
  }
  post({ done: set });
};
