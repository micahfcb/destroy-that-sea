import type { CityMusic } from "../music/band.ts";
import { bass, grains, strings } from "../synth/patches.ts";

/** A sea song on deck: squeezebox, banjo on the offbeat, boots that stomp and a tambourine. It rolls like the ship. */
export const pirate: CityMusic = {
  key: 2,
  tempo: 112,
  swing: 0,
  sway: 0.32,
  lead: {
    roots: [69, 76], seconds: 1.5,
    draw(s, hz) {
      // Three reeds, slightly apart, beat against each other. That is the sound of a squeezebox.
      for (const [off, vol] of [[0.994, 0.32], [1, 0.4], [1.006, 0.32]])
        s.tone({ from: hz * off, len: 1.45, wave: "reed", vol, attack: 0.025, decay: 0.7, release: 0.09 });
      s.tone({ from: hz * 2, len: 1.3, wave: "reed", vol: 0.12, attack: 0.03, decay: 1, release: 0.09 });
    },
  },
  chords: strings([62, 69], 0.85, 0.4),
  bass: bass([45, 52], "reed", 0.5),
  sparkle: strings([81], 0.9, 0.35),
  high: grains(4600, 0.12, 0.003),
  low: {
    roots: [60], seconds: 0.26,
    draw(s) {
      // A boot on a plank.
      s.tone({ from: 260, to: 165, len: 0.2, wave: "hollow", vol: 0.9, attack: 0.001, decay: 6 })
        .noise({ from: 700, to: 350, len: 0.09, q: 0.9, vol: 0.9, attack: 0.001 })
        .tone({ at: 0.02, from: 540, to: 430, len: 0.07, wave: "hollow", vol: 0.4, attack: 0.001 });
    },
  },
  groove: {
    chords: "....8.5.....8.6.",
    bass: "r.......f.......",
    high: "....7.4.....7.44",
    low: "9.......8.....7.",
    sparkle: "..............5.",
    kick: "7.......7.......",
    clap: "............8...",
  },
  /** Grace notes, and long notes end with "hey ho". */
  twist(sing, note, length, under) {
    if (length < 4) return sing(note, 0, length, 1);
    sing(under, 0, 0.6, 0.5);
    sing(note, 0.5, length >= 8 ? length - 4.5 : length - 0.5, 1);
    if (length < 8) return;
    sing(under, length - 4, 1.6, 0.55);
    sing(note, length - 2, 1.6, 0.7);
  },
  hazards: [
    {
      name: "cannonball", skin: /cannon|bomb|barrel/i,
      /** The gun thumps far away, then the ball whistles down. */
      warn: {
        seconds: 1.05, loud: -10.5,
        draw(s) {
          s.tone({ from: 330, to: 110, len: 0.22, wave: "hollow", vol: 1, attack: 0.001, decay: 4 })
            .noise({ from: 900, to: 260, len: 0.3, band: "low", vol: 0.8, attack: 0.002 })
            .tone({ at: 0.24, from: 1500, to: 640, len: 0.78, wave: "soft", vol: 0.6, attack: 0.08, decay: 0.2, release: 0.06 });
        },
      },
    },
    {
      name: "rope", skin: /rope|rigging|net|chain|mast|plank|wreck/i,
      /** A rope under load creaks. */
      warn: {
        seconds: 0.75, loud: -11,
        draw(s) {
          s.tone({ from: 280, to: 430, len: 0.36, wave: "growl", vol: 0.7, attack: 0.03, decay: 0.8, shake: 1, shakeHz: 38, release: 0.03 })
            .tone({ at: 0.38, from: 400, to: 300, len: 0.34, wave: "growl", vol: 0.6, attack: 0.02, decay: 1, shake: 1, shakeHz: 29, release: 0.04 });
        },
      },
    },
  ],
};
