/** Moving pictures that teach a trick at the moment it matters. The hand shows the movement. */
import type { ReactNode } from "react";
import type { HintId } from "../game/hints.ts";
import { Critter } from "./art/Critter.tsx";
import { line, paint } from "./art/Defs.tsx";
import { Icon } from "./art/Icon.tsx";

export const HINTS: readonly HintId[] = ["steer", "shoot", "pop", "dive", "chain", "fork", "listen", "song", "dodge", "now"];

const Arrows = ({ d }: { d: string }) => <svg className="hint-arrows" viewBox="0 0 160 100"><path d={d} /></svg>;
const Hand = <Icon name="hand" className="hint-hand" />;
const caught = (x: number, y: number, name: string) => (
  <g className={name}><g transform={`translate(${x - 24} ${y - 18}) scale(0.24)`}><path d="M18 80 C24 40 66 22 104 30 C132 36 150 56 162 76 L188 40 C182 60 182 90 190 114 L150 90 C130 120 60 130 18 80 Z" fill={paint("orange")} {...line} strokeWidth="12" /><circle cx="56" cy="68" r="14" fill="#fff" {...line} strokeWidth="9" /></g><circle cx={x} cy={y} r="29" fill="url(#p-bubble)" stroke="#fff" strokeWidth="4" /></g>
);
const shell = (x: number, y: number, color: string, order: number) => (
  <g className={`shell s${order}`}><circle className="shell-light" cx={x} cy={y} r="27" fill="url(#p-glow)" /><path d={`M${x} ${y + 20} C${x - 30} ${y + 8} ${x - 26} ${y - 20} ${x} ${y - 22} C${x + 26} ${y - 20} ${x + 30} ${y + 8} ${x} ${y + 20} Z M${x} ${y + 18} V${y - 14} M${x - 5} ${y + 16} L${x - 15} ${y - 8} M${x + 5} ${y + 16} L${x + 15} ${y - 8}`} fill={paint(color)} {...line} strokeWidth="4" /></g>
);
const Shells = <svg className="hint-scene" viewBox="0 0 160 100">{shell(28, 58, "pink", 1)}{shell(80, 40, "gold", 2)}{shell(132, 58, "cyan", 3)}</svg>;

const Ways = <><Arrows d="M24 50 H136 M80 12 V88 M38 36 L22 50 L38 64 M122 36 L138 50 L122 64 M68 24 L80 10 L92 24 M68 76 L80 90 L92 76" />{Hand}</>;

const PICTURES: Record<HintId, [string, ReactNode]> = {
  steer: ["Move", Ways],
  shoot: ["Tap to shoot!", Hand],
  pop: ["Swim into it!", <><span className="hint-prey"><Critter kind="fish" skin="clown" /><Icon name="bubble" /></span>{Hand}</>],
  dive: ["Dive", <><Arrows d="M80 6 V84 M56 62 L80 90 L104 62" />{Hand}</>],
  chain: ["One pop gets both!", <><svg className="hint-scene" viewBox="0 0 160 100"><path d="M52 52 H108" stroke="#FFE66B" strokeWidth="9" strokeDasharray="1 14" strokeLinecap="round" />{caught(38, 52, "first")}{caught(122, 52, "second")}</svg>{Hand}</>],
  fork: ["Pick a side!", <svg className="hint-scene" viewBox="0 0 160 100">
    <path d="M66 98 L74 34 L86 24 L96 38 L100 98 Z" fill={paint("rock")} {...line} /><path className="fork-left" d="M50 92 C48 60 34 50 24 30" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" /><path className="fork-right" d="M114 92 C116 60 126 50 136 40" fill="none" stroke="#FFE66B" strokeWidth="9" strokeLinecap="round" />
    <circle cx="22" cy="16" r="10" fill={paint("gold")} {...line} strokeWidth="4" /><circle cx="122" cy="20" r="10" fill={paint("gold")} {...line} strokeWidth="4" /><circle cx="144" cy="24" r="10" fill={paint("gold")} {...line} strokeWidth="4" /><circle cx="133" cy="8" r="10" fill={paint("gold")} {...line} strokeWidth="4" />
  </svg>],
  listen: ["Listen!", <span className="sings">{Shells}</span>],
  song: ["Same order!", <>{Shells}{Hand}</>],
  dodge: ["Dodge!", Ways],
  now: ["Shoot!", Hand],
};

export const HintPicture = ({ id }: { id: HintId }) => (
  <div className={`hint hint-${id}${id === "now" ? " hint-shoot" : id === "dodge" ? " hint-steer" : ""}`}><span className="hint-art">{PICTURES[id][1]}</span><b>{PICTURES[id][0]}</b></div>
);
