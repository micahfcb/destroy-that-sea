import type { BossId } from "../../contract.ts";
import { eel } from "./eel.ts";
import { gummywhale } from "./gummywhale.ts";
import { octopus } from "./octopus.ts";
import { puffer } from "./puffer.ts";
import { roboshark } from "./roboshark.ts";
import type { Beat, BossSounds, Cue } from "./types.ts";
import { walrus } from "./walrus.ts";

/** Which act of which boss sounds like what: see README.md. */
export const BOSS_SOUNDS: Record<BossId, BossSounds> = { puffer, walrus, octopus, eel, roboshark, gummywhale };

/** What the name of an act tells about it, for acts that a boss file does not mention. The first match wins. */
const WORDS: readonly Cue[] = [
  { act: /open|weak|stun|tired|heart|crack|bare/i, beats: [["signOpen", 1, 0]], now: true },
  { act: /inhale|breath|suck|swallow|gulp|pull|drink/i, beats: [["signInhale", 1, 0]] },
  { act: /puff|swell|grow|inflat|bulge/i, beats: [["signSwell", 1, 0]] },
  { act: /charge|rush|dash|ram|chase|lunge|bite|snap/i, beats: [["signRush", 1, 0]] },
  { act: /spike|shoot|shot|spit|throw|rocket|fire|laser|ink|launch|volley|cannon/i, beats: [["signShot", 1, 0]] },
  { act: /spin|circle|whirl|turn|twist|roll|sweep|swing|coil|curl/i, beats: [["signSpin", 1, 0]] },
  { act: /slam|drop|fall|rock|stomp|smash|press/i, beats: [["signDrop", 1, 0]] },
];
const VOICES = ["signRoar", "signSpin", "signRush", "signShot"];
/** Acts in which nothing happens that the player must hear. */
const QUIET = /^(idle|back|arrive|leave|dizzy|rest|wait|swim|dive)$/i;
/** Large animals sound lower. */
const SIZE: Record<BossId, number> = { puffer: 1.12, walrus: 0.84, octopus: 0.94, eel: 1.06, roboshark: 1, gummywhale: 0.89 };

export const isQuiet = (act: string): boolean => QUIET.test(act);

export type Signal = { beats: readonly Beat[]; now: boolean };
const known = new Map<string, Signal>();

/** The signal for an act: always the same for one act, and different from the other acts of the boss. */
export function signalFor(boss: BossId, act: string): Signal {
  const key = `${boss}/${act}`;
  let signal = known.get(key);
  if (!signal) {
    const own = BOSS_SOUNDS[boss].acts.find((cue) => cue.act.test(act));
    known.set(key, (signal = own ? { beats: own.beats, now: !!own.now } : invent(boss, act)));
  }
  return signal;
}

function invent(boss: BossId, act: string): Signal {
  let h = 7;
  for (let i = 0; i < act.length; i++) h = (h * 31 + act.charCodeAt(i)) >>> 0;
  const word = WORDS.find((cue) => cue.act.test(act)), sound = word ? word.beats[0][0] : VOICES[h % VOICES.length];
  const rate = SIZE[boss] * [0.84, 0.92, 1, 1.09, 1.19][h % 5];
  // Two of the three rhythms answer themselves, higher or lower, which the ear learns quickly.
  const second = [0, 1.19, 0.84][(h >>> 8) % 3];
  return { beats: second ? [[sound, rate, 0], [sound, rate * second, 0.5]] : [[sound, rate, 0]], now: !!word?.now };
}

export const hurtSound = (boss: BossId, part: string): string =>
  BOSS_SOUNDS[boss].hurt?.find(([pattern]) => pattern.test(part))?.[1] ?? "hurt";
