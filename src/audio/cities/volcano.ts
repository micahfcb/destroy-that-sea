import type { CityMusic } from "../music/band.ts";
import { bass, bell, scatter, skin } from "../synth/patches.ts";

/** Big low drums round a fire, and a hot brass voice that growls the tune with its own shadow an octave below. */
export const volcano: CityMusic = {
  key: -3,
  tempo: 106,
  swing: 0.1,
  lead: {
    roots: [58, 65, 72], seconds: 1.4,
    draw(s, hz) {
      s.tone({ from: hz, len: 1.35, wave: "brass", vol: 0.6, attack: 0.03, decay: 1.4, release: 0.12, shake: 0.35, shakeHz: 27 })
        .tone({ from: hz * 1.002, len: 1.3, wave: "soft", vol: 0.4, attack: 0.04, decay: 0.9, release: 0.12, vibrato: 0.008 });
    },
  },
  chords: {
    roots: [59, 66], seconds: 0.4,
    draw(s, hz) { s.tone({ from: hz, len: 0.38, wave: "growl", vol: 0.7, attack: 0.008, decay: 4, release: 0.04 }); },
  },
  bass: bass([45, 52], "growl", 0.7),
  /** Small wooden tongues, like sparks. */
  sparkle: bell([76], 0.4, 5.9),
  high: skin(360, 0.2, 0.5),
  low: skin(205, 0.4, 0.6),
  groove: {
    chords: "......7.......5.",
    bass: "r.....r...r..f..",
    high: "..5..6....5.6.75",
    low: "9..7..8.9..7.8..",
    sparkle: "..4...5...4..5..",
    kick: "9.....6.9.......",
    clap: "............6...",
  },
  twist(sing, note, length) {
    sing(note, 0, length, 0.95);
    sing(note - 12, 0, length, 0.5);
    // A long note flares up once more before it dies.
    if (length >= 8) sing(note, length - 2, 2, 0.75);
  },
  hazards: [
    {
      name: "rock", skin: /rock|stone|boulder|lava|meteor/i,
      warn: {
        seconds: 0.95, loud: -10.5,
        draw(s) {
          for (const [at, hz] of [[0, 330], [0.14, 290], [0.25, 350]])
            s.tone({ at, from: hz, to: hz * 0.6, len: 0.12, wave: "hollow", vol: 0.8, attack: 0.001 })
              .noise({ at, from: 1100, to: 500, len: 0.1, vol: 0.6, attack: 0.001 });
          s.tone({ at: 0.36, from: 1050, to: 330, len: 0.56, wave: "soft", vol: 0.8, attack: 0.04, decay: 0.3, release: 0.05 });
        },
      },
    },
    {
      name: "stream", skin: /stream|vent|geyser|heat|hot|smoke|steam/i,
      loop: {
        seconds: 1.8, loud: -22, loop: true,
        draw(s) {
          s.noise({ from: 480, len: 2.05, q: 0.8, vol: 0.8, attack: 0.001, decay: 0, release: 0.001, shake: 0.4, shakeHz: 1 / 0.6 });
          scatter(26, 1.9, 91, (at, roll) => {
            const hz = 260 + roll() * 420;
            s.tone({ at, from: hz, to: hz * 1.7, len: 0.07, vol: 0.35, attack: 0.005 });
          });
        },
      },
      /** It lifts you. */
      touch: {
        seconds: 0.6, loud: -15.5,
        draw(s) {
          s.noise({ from: 500, to: 2600, len: 0.56, q: 1.2, vol: 0.8, attack: 0.08, decay: 1.5, release: 0.12 })
            .tone({ from: 262, to: 700, len: 0.5, wave: "soft", vol: 0.5, attack: 0.06, decay: 1.2, release: 0.1 });
        },
      },
    },
  ],
};
