/** Four shells and a clam share the atlas baked by art/cast/song.py. */
import type { Species } from "./species.ts";

const still = { nose: 1, long: 2, waves: 0 };
const shellRim = [0xffb0a0, 0xfff0a0, 0xb8ffd0, 0xb0d8ff] as const;
const shellEyes = [[0.25, 0.39], [0.17, 0.29], [0.30, 0.29], [0.20, 0.33]] as const;
const shellHinges = [-0.56, -0.70, -0.79, -0.60] as const;

const shellSpecies = (i: number): Species => ({
  build: { ...still, jaw: [shellHinges[i], 0.02], eye: [...shellEyes[i], 0.112], look: [0.12, 0.06, 1] },
  half: [0.75, 0.75, 0.5],
  file: ["song", `tone${i}`],
  look: { gloss: 0.9, rim: shellRim[i] },
  light: [0.1, 0.65],
  room: 6,
});

export const song: Record<string, Record<string, Species>> = {
  shell: { tone0: shellSpecies(0), tone1: shellSpecies(1), tone2: shellSpecies(2), tone3: shellSpecies(3) },
  clam: { clam: {
    build: { ...still, jaw: [-0.05, -1.35], eye: [0.51, 0.66, 0.83], look: [0.18, 0.2, 1] },
    half: [2, 1.1, 1.6],
    file: ["song", "clam"],
    look: { gloss: 0.85, rim: 0xc8a0ff },
    light: [0.16, 0.55],
    room: 3,
  } },
  prop: { pearl: {
    build: still,
    half: [0.46, 0.46, 0.46],
    file: ["treasure", "pearl"],
    look: { gloss: 1, rim: 0xffe8ff },
    light: [0.35, 1],
    room: 3,
  } },
};
