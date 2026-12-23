/** Moving pictures that teach a trick at the moment it matters. The hand shows the movement. */
import type { ReactNode } from "react";
import type { HintId } from "../game/hints.ts";
import { Thing } from "./kit.tsx";
import { Sign } from "./Sign.tsx";

export const HINTS: readonly HintId[] = ["steer", "shoot", "pop", "dive", "chain", "fork", "listen", "song", "dodge", "now"];

const Hand = <span className="hint-hand"><Sign name="hand" /></span>;
const Path = ({ d, className = "" }: { d: string; className?: string }) => <svg className={`hint-path ${className}`} viewBox="0 0 160 90" aria-hidden="true"><path d={d} /></svg>;
const Caught = ({ className }: { className: string }) => <span className={`caught ${className}`}><Thing name="fish-clown" /><Thing name="bubble" /></span>;
const Shells = <span className="shells">{[0, 1, 2].map((i) => <span key={i}><Thing name={`shell-tone${i}`} /></span>)}</span>;

const Everywhere = <><Path d="M22 45h116M34 34 22 45l12 11M126 34l12 11-12 11M80 8v74M69 19 80 8l11 11M69 71l11 11 11-11" />{Hand}</>;
const Tap = <><i className="tap-ring" />{Hand}</>;

const PICTURES: Record<HintId, [words: string, picture: ReactNode]> = {
  steer: ["Slide to swim", Everywhere],
  shoot: ["Tap to shoot", Tap],
  pop: ["Swim into it!", <><Caught className="one" />{Hand}</>],
  dive: ["Dive", <><Path d="M80 6v74M66 66l14 14 14-14" />{Hand}</>],
  chain: ["One pop gets both", <><Path d="M46 45h68" className="link" /><Caught className="first" /><Caught className="second" />{Hand}</>],
  fork: ["Pick a side", <><Path d="M70 86C68 52 44 48 34 24M24 36l10-12 14 7" className="fork-left" /><Path d="M90 86c2-34 26-38 36-62M112 31l14-7 10 12" className="fork-right" /><Thing name="coin" className="few" /><span className="more"><Thing name="coin" /><Thing name="coin" /><Thing name="coin" /></span></>],
  listen: ["Listen", Shells],
  song: ["Same order", <>{Shells}{Hand}</>],
  dodge: ["Dodge!", Everywhere],
  now: ["Shoot!", Tap],
};

export const HintPicture = ({ id }: { id: HintId }) => (
  <div className={`hint hint-${id}`}><span className="hint-art">{PICTURES[id][1]}</span><b>{PICTURES[id][0]}</b></div>
);
