/** Moving pictures that teach a trick at the moment it matters. The hand shows the movement. */
import type { ReactNode } from "react";
import type { Swim } from "../contract.ts";
import { newThingFor, type HintId } from "../game/hints.ts";
import { Thing } from "./kit.tsx";
import { ObstacleArt, paintObstacleHint } from "./ObstacleArt.tsx";
import { Sign } from "./Sign.tsx";

export const HINTS: readonly HintId[] = ["steer", "shoot", "pop", "dive", "chain", "fork", "listen", "song", "dodge", "now",
  "hide", "gap", "hole", "stream", "lift", "vent", "hot", "laser", "rotor", "key", "lock", "row", "jar", "ice", "arm", "lane", "crack", "rocket"];

const Hand = <span className="hint-hand"><Sign name="hand" /></span>;
const Path = ({ d, className = "" }: { d: string; className?: string }) => <svg className={`hint-path ${className}`} viewBox="0 0 160 90" aria-hidden="true"><path d={d} /></svg>;
const Caught = ({ className }: { className: string }) => <span className={`caught ${className}`}><Thing name="fish-clown" /><Thing name="bubble" /></span>;
const Swimmer = <span className="hint-swimmer"><Thing name="look-wave" /></span>;
const Shells = ({ count }: { count: number }) => <>
  <span className="shells">{Array.from({ length: count }, (_, i) => <span key={i} data-tone={i}><Thing name={`shell-tone${i}`} /></span>)}</span>
  <span className="song-beats">{Array.from({ length: Math.max(3, count) }, (_, i) => <i key={i} />)}</span>
</>;

const Everywhere = <><Path d="M22 45h116M34 34 22 45l12 11M126 34l12 11-12 11M80 8v74M69 19 80 8l11 11M69 71l11 11 11-11" />{Hand}</>;
const Push = <><i className="swim-ring" /><Path d="M80 45h65M129 29l16 16-16 16" />{Hand}</>;
const Tap = <><i className="tap-ring" />{Hand}</>;

const Symbols = ({ all, ask }: { all: readonly string[]; ask?: boolean }) => <span className="hint-symbols">{all.map((one, i) => <Thing key={i} name={`symbol-${one}`} />)}{ask && <b>?</b>}</span>;
/** The way that the finger draws: it runs along the line again and again. */
const Way = ({ d, tip }: { d: string; tip: string }) => <Path d={`${d}${tip}`} className="hint-way" />;

const PICTURES: Record<HintId, [words: string, picture: ReactNode]> = {
  steer: ["Push to swim", Push],
  shoot: ["Tap to shoot", Tap],
  pop: ["Swim into it!", <><Caught className="one" />{Swimmer}</>],
  dive: ["Dive", Push],
  chain: ["One pop gets both", <><Path d="M94 45h46" className="link" /><Caught className="first" /><Caught className="second" />{Swimmer}</>],
  fork: ["Pick a side", <><Path d="M70 86C68 52 44 48 34 24M24 36l10-12 14 7" className="fork-left" /><Path d="M90 86c2-34 26-38 36-62M112 31l14-7 10 12" className="fork-right" /><Thing name="coin" className="few" /><span className="more"><Thing name="coin" /><Thing name="coin" /><Thing name="coin" /></span></>],
  listen: ["Listen", null],
  song: ["Copy me", Hand],
  dodge: ["Dodge!", Everywhere],
  now: ["Shoot!", Tap],
  hide: ["Hide from the shark", <><Thing name="shark-blue" className="hint-left" /><Path d="M96 78c-8-24 0-48 14-54 18-2 28 26 24 54z" className="hint-solid" /></>],
  gap: ["Use the gap", null],
  hole: ["Use the hole", null],
  stream: ["Ride the stream", null],
  lift: ["It lifts you up", null],
  vent: ["Swim around it", null],
  hot: ["Do not shoot it", <><Thing name="fish-ember" className="hint-mid" /><Sign name="cross" className="hint-cross" /></>],
  laser: ["Use the gap", null],
  rotor: ["Go between", null],
  key: ["Take one key", <Symbols all={["circle", "star", "square"]} />],
  lock: ["Find the same shape", null],
  row: ["What comes next?", <Symbols all={["circle", "star", "circle"]} ask />],
  jar: ["Match the dots", null],
  ice: ["Ice", <><Path d="M96 80 88 36l20-28 26 24-6 48z" className="hint-solid" /><Way d="M18 45h60" tip="M66 34l12 11-12 11" /></>],
  arm: ["Arm", <><Path d="M14 21c35-12 47 12 51 33 4 20 23 24 34 14 7-6 7-18 1-21-4-2-8 2-6 5-7 0-10-8-4-14 10-10 25-1 27 12 3 21-14 36-36 34C51 82 47 56 39 47c-6-7-15-8-25-4z" className="hint-solid hint-tentacle" /><Path d="M28 38h.1M44 43h.1M53 55h.1M61 69h.1M73 77h.1" className="hint-suckers" />{Tap}</>],
  lane: ["Move", <><Path d="M58 90 74 6h12l16 84z" className="hint-solid hint-warm" /><Way d="M80 52h58" tip="M126 41l12 11-12 11" /></>],
  crack: ["Crack", <><Path d="M76 4l10 22-14 14 14 18" className="hint-solid hint-warm" /><i className="tap-ring" /></>],
  rocket: ["Rocket", <><Path d="M92 28c-16 0-28 7-36 17 8 10 20 17 36 17l-7-17zM98 38l14-8M98 52l14 8" className="hint-solid hint-cold" /><i className="tap-ring" /></>],
};

const OBSTACLE_HINTS: ReadonlySet<HintId> = new Set(["gap", "hole", "stream", "lift", "vent", "laser", "rotor", "lock", "jar"]);

export function showHintObstacle(node: HTMLElement, swim: Swim, id: HintId) {
  if (!OBSTACLE_HINTS.has(id)) return;
  const thing = newThingFor(swim, id);
  if (thing) {
    const lesson = id === "stream" || id === "lift" || id === "lock" || id === "jar" ? id : undefined;
    paintObstacleHint(node, thing.skin, { lesson });
  }
}

export const HintPicture = ({ id, shells }: { id: HintId; shells: number }) => {
  const obstacle = OBSTACLE_HINTS.has(id);
  const [words, art] = PICTURES[id];
  return <div className={`hint hint-${id}${obstacle ? " hint-obstacle" : ""}`}>
    <span className="hint-art">{obstacle ? <ObstacleArt /> : id === "listen" ? <Shells count={shells} /> : art}</span>
    <b>{words}</b>
  </div>;
};
