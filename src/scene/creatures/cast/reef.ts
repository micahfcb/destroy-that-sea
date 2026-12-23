/** The sign at the nose of the long rock wall: a post with two arrows and a lantern. The wall itself is scenery. */
import { Model, rgb } from "../build/model.ts";
import { brick, lathe, tube } from "../build/shapes.ts";
import type { Species } from "./species.ts";

/** It stands toward the swimmer: choose a side. */
function sign(): Model {
  const m = new Model();
  const wood = rgb(0x9a5a30), light = rgb(0xffe0a0), board = rgb(0xffc23a), dark = rgb(0x5a3018);
  const z = 13.05;
  m.add(tube((t) => [0, 1.2 + t * 3.9, z], () => 0.13, wood, 5, 8));
  for (const s of [-1, 1]) {
    m.add(brick([s * 0.62, 3.9, z + 0.08], [0.62, 0.24, 0.07], 0.05, board, 0.25));
    m.add(brick([s * 1.2, 3.9, z + 0.08], [0.24, 0.24, 0.068], 0.05, board, 0.25, [0, 0, Math.PI / 4]));
    for (let i = 0; i < 2; i++) m.add(brick([s * (0.52 + i * 0.38), 3.97, z + 0.17], [0.13, 0.045, 0.02], 0.015, dark, 0, [0, 0, s * -0.75])).add(brick([s * (0.52 + i * 0.38), 3.83, z + 0.17], [0.13, 0.045, 0.02], 0.015, dark, 0, [0, 0, s * 0.75]));
  }
  m.add(lathe([0, 5.05, z], [0, 1, 0], [[0.2, 0], [0.24, 0.05], [0.24, 0.05], [0.2, 0.34], [0.2, 0.34], [0.26, 0.38], [0, 0.56]], (i) => (i > 1 && i < 4 ? [...light, 1] : wood), 12));
  return m;
}

export const reef: Record<string, Species> = {
  ridge: { build: { nose: 1, long: 2, waves: 0, sink: 13 }, half: [0.7, 5.6, 13], model: sign, look: { gloss: 0.22, rim: 0x3f7088 }, room: 3, lamp: [0, 5.25, 13.05] },
};
