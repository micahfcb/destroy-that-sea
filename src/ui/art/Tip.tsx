/** One picture tip after a lost swim: what to do about the thing that won. */
import type { ReactNode } from "react";
import type { End } from "../../game/state.ts";
import { Critter } from "./Critter.tsx";
import { line, paint } from "./Defs.tsx";

const arrow = (d: string) => <><path d={d} fill="none" {...line} strokeWidth="24" /><path d={d} fill="none" stroke="#FFE66B" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></>;
const bubbles = (x: number, y: number) => [0, 1, 2].map((i) => <circle key={i} cx={x + i * 26} cy={y} r={8 + i * 2} fill="#BDF6FF" {...line} strokeWidth="4" />);

/** An animal with something drawn around it, in a box of 200 x 150. */
const Scene = ({ kind, skin, children }: { kind: "fish" | "shark" | "whale" | "boat"; skin: string; children: ReactNode }) => (
  <span className="tip-scene"><Critter kind={kind} skin={skin} /><svg viewBox="-4 -6 208 160" aria-hidden="true">{children}</svg></span>
);
const LowBreath = (
  <svg className="tip-scene" viewBox="0 0 200 150" aria-hidden="true">
    <circle cx="56" cy="75" r="46" fill="#0B2C6B" {...line} /><path d="M20 98 Q38 90 56 98 T93 98 A42 42 0 0 1 20 98 Z" fill="#FF5D7A" /><circle cx="56" cy="75" r="46" fill="none" stroke="#fff" strokeWidth="6" />
    {arrow("M108 75 H124 M116 64 L127 75 L116 86")}
    <circle cx="164" cy="75" r="30" fill={paint("cyan")} {...line} /><circle cx="164" cy="75" r="30" fill="none" stroke="#fff" strokeWidth="5" />
  </svg>
);

type Tip = { words: string; picture: ReactNode };
/** What fits best comes first: an empty breath explains more than the animal does. */
export function tipFor({ by, skin, breathless }: Pick<End, "by" | "skin" | "breathless">): Tip {
  if (breathless) return { words: "Save your bubbles!", picture: LowBreath };
  if (by === "boss") return { words: "Watch first. Then shoot!", picture: <svg className="tip-scene" viewBox="0 0 200 150" aria-hidden="true"><path d="M14 75 C44 20 104 20 134 75 C104 130 44 130 14 75 Z" fill="#fff" {...line} /><circle cx="74" cy="75" r="25" fill={paint("blue")} {...line} /><circle cx="68" cy="68" r="7" fill="#fff" />{bubbles(150, 75).slice(0, 2)}</svg> };
  if (skin === "tiger") return { words: "Shoot its side!", picture: <Scene kind="shark" skin="tiger">{arrow("M120 148 V118 M104 130 L120 112 L136 130")}</Scene> };
  if (by === "shark") return { words: "Let it hit rocks!", picture: <Scene kind="shark" skin={skin}><path d="M-2 150 L2 104 L22 84 L42 108 L50 150 Z" fill={paint("rock")} {...line} /><path d="M20 66 L10 52 M36 62 L38 46" stroke="#FFE66B" strokeWidth="9" strokeLinecap="round" /></Scene> };
  if (skin === "puff") return { words: "Shoot from far away!", picture: <Scene kind="fish" skin="puff">{bubbles(-4, 134)}</Scene> };
  if (skin === "angler") return { words: "That gold is fake!", picture: <Scene kind="fish" skin="angler"><path d="M12 14 L50 50 M50 14 L12 50" stroke="#FF4460" strokeWidth="12" strokeLinecap="round" /></Scene> };
  if (by === "whale") return { words: "Swim around it!", picture: <Scene kind="whale" skin={skin}>{arrow("M10 150 C60 162 140 160 184 132 M164 130 L187 130 L184 152")}</Scene> };
  if (by === "boat") return { words: "Dive under boats!", picture: <Scene kind="boat" skin={skin}>{arrow("M30 118 C54 152 128 152 158 124 M136 120 L161 121 L162 144")}</Scene> };
  if (by === "fish") return { words: "Bubbles stop fish!", picture: <Scene kind="fish" skin={skin}>{<circle cx="92" cy="76" r="74" fill="url(#p-bubble)" />}</Scene> };
  return { words: "Look far ahead!", picture: <svg className="tip-scene" viewBox="0 0 200 150" aria-hidden="true">{arrow("M20 100 C60 40 110 130 172 52 M142 48 L176 46 L176 80")}</svg> };
}
