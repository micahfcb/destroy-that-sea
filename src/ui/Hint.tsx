/** Moving pictures that teach a trick at the moment it matters. The hand shows the movement. */
import type { ReactNode } from "react";
import type { HintId } from "../game/hints.ts";
import { Thing } from "./kit.tsx";
import { Sign } from "./Sign.tsx";

export const HINTS: readonly HintId[] = ["steer", "shoot", "pop", "dive", "chain", "fork", "listen", "song", "dodge", "now",
  "hide", "gap", "hole", "stream", "lift", "vent", "hot", "laser", "rotor", "key", "lock", "row", "jar", "ice", "arm", "lane", "crack", "rocket"];

const Hand = <span className="hint-hand"><Sign name="hand" /></span>;
const Path = ({ d, className = "" }: { d: string; className?: string }) => <svg className={`hint-path ${className}`} viewBox="0 0 160 90" aria-hidden="true"><path d={d} /></svg>;
const Caught = ({ className }: { className: string }) => <span className={`caught ${className}`}><Thing name="fish-clown" /><Thing name="bubble" /></span>;
const Shells = ({ count }: { count: number }) => <>
  <span className="shells">{Array.from({ length: count }, (_, i) => <span key={i} data-tone={i}><Thing name={`shell-tone${i}`} /></span>)}</span>
  <span className="song-beats">{Array.from({ length: Math.max(3, count) }, (_, i) => <i key={i} />)}</span>
</>;

const Everywhere = <><Path d="M22 45h116M34 34 22 45l12 11M126 34l12 11-12 11M80 8v74M69 19 80 8l11 11M69 71l11 11 11-11" />{Hand}</>;
const Tap = <><i className="tap-ring" />{Hand}</>;

const Symbols = ({ all, ask }: { all: readonly string[]; ask?: boolean }) => <span className="hint-symbols">{all.map((one, i) => <Thing key={i} name={`symbol-${one}`} />)}{ask && <b>?</b>}</span>;
/** The way that the finger draws: it runs along the line again and again. */
const Way = ({ d, tip }: { d: string; tip: string }) => <Path d={`${d}${tip}`} className="hint-way" />;

const PICTURES: Record<HintId, [words: string, picture: ReactNode]> = {
  steer: ["Slide to swim", Everywhere],
  shoot: ["Tap to shoot", Tap],
  pop: ["Swim into it!", <><Caught className="one" />{Hand}</>],
  dive: ["Dive", <><Path d="M80 6v74M66 66l14 14 14-14" />{Hand}</>],
  chain: ["One pop gets both", <><Path d="M46 45h68" className="link" /><Caught className="first" /><Caught className="second" />{Hand}</>],
  fork: ["Pick a side", <><Path d="M70 86C68 52 44 48 34 24M24 36l10-12 14 7" className="fork-left" /><Path d="M90 86c2-34 26-38 36-62M112 31l14-7 10 12" className="fork-right" /><Thing name="coin" className="few" /><span className="more"><Thing name="coin" /><Thing name="coin" /><Thing name="coin" /></span></>],
  listen: ["Listen", null],
  song: ["Copy me", Hand],
  dodge: ["Dodge!", Everywhere],
  now: ["Shoot!", Tap],
  hide: ["Hide from the shark", <><Thing name="shark-blue" className="hint-left" /><Path d="M96 78c-8-24 0-48 14-54 18-2 28 26 24 54z" className="hint-solid" /></>],
  gap: ["Swim through the gap", <><Path d="M58 4v26M58 60v26M102 4v26M102 60v26" className="hint-solid" /><Way d="M26 45h104" tip="M118 34l12 11-12 11" /></>],
  hole: ["Swim through the hole", <><Path d="M44 6h72v78H44zM80 22a23 23 0 1 0 .1 0z" className="hint-solid" /><Way d="M80 84V44" tip="M69 55l11-11 11 11" /></>],
  stream: ["Ride the stream", <><Path d="M20 24c30-14 54 14 84 0M20 66c30-14 54 14 84 0" /><Way d="M20 45c36-16 66 16 112 0" tip="M118 38l14 7-10 13" /></>],
  lift: ["It lifts you up", <><Path d="M46 84V34M36 44l10-10 10 10M114 84V34M104 44l10-10 10 10" /><Way d="M80 86V12" tip="M66 26l14-14 14 14" /></>],
  vent: ["Swim around it", <><Path d="M72 86c6-20-6-30 0-48s-4-20 0-34M88 86c-6-20 6-30 0-48s4-20 0-34" className="hint-solid hint-hot" /><Way d="M22 72c8-52 40-58 40-58M98 14s32 6 40 58" tip="M126 62l12 10 8-14" /></>],
  hot: ["Do not shoot it", <><Thing name="fish-ember" className="hint-mid" /><Sign name="cross" className="hint-cross" /></>],
  laser: ["Wait, then swim", <><Path d="M26 28h108M26 45h108M26 62h108" className="hint-solid hint-hot hint-blink" /><Way d="M80 86V8" tip="M68 20l12-12 12 12" /></>],
  rotor: ["Go between the blades", <><Path d="M80 45 50 15M80 45l30-30M80 45l30 30M80 45 50 75" className="hint-solid hint-turn" /><Way d="M128 74V22" tip="M118 32l10-10 10 10" /></>],
  key: ["Take one key", <Symbols all={["circle", "star", "square"]} />],
  lock: ["Find the same shape", <Symbols all={["star", "star"]} />],
  row: ["What comes next?", <Symbols all={["circle", "star", "circle"]} ask />],
  jar: ["Match the dots", <><Path d="M48 8h64M54 10c-12 9-12 16-12 28v32c0 9 5 14 14 14h48c9 0 14-5 14-14V38c0-12 0-19-12-28" className="hint-solid" /><Path d="M60 66h.1M80 66h.1M100 66h.1" className="hint-dots" /></>],
  ice: ["Hide behind the ice", <><Path d="M96 80 88 36l20-28 26 24-6 48z" className="hint-solid" /><Way d="M18 45h60" tip="M66 34l12 11-12 11" /></>],
  arm: ["Shoot the arm", <><Path d="M14 21c35-12 47 12 51 33 4 20 23 24 34 14 7-6 7-18 1-21-4-2-8 2-6 5-7 0-10-8-4-14 10-10 25-1 27 12 3 21-14 36-36 34C51 82 47 56 39 47c-6-7-15-8-25-4z" className="hint-solid hint-tentacle" /><Path d="M28 38h.1M44 43h.1M53 55h.1M61 69h.1M73 77h.1" className="hint-suckers" />{Tap}</>],
  lane: ["Leave the light", <><Path d="M58 90 74 6h12l16 84z" className="hint-solid hint-warm" /><Way d="M80 52h58" tip="M126 41l12 11-12 11" /></>],
  crack: ["Shoot the crack", <><Path d="M76 4l10 22-14 14 14 18" className="hint-solid hint-warm" /><i className="tap-ring" /></>],
  rocket: ["Shoot the blue rockets", <><Path d="M92 28c-16 0-28 7-36 17 8 10 20 17 36 17l-7-17zM98 38l14-8M98 52l14 8" className="hint-solid hint-cold" /><i className="tap-ring" /></>],
};

export const HintPicture = ({ id, shells }: { id: HintId; shells: number }) => (
  <div className={`hint hint-${id}`}><span className="hint-art">{id === "listen" ? <Shells count={shells} /> : PICTURES[id][1]}</span><b>{PICTURES[id][0]}</b></div>
);
