/** The three goals of a swim as round medals. The same medal shows on the map, during play and at the end. */
import type { ReactNode } from "react";
import type { Goal } from "../../contract.ts";
import { INK, line, paint, shine } from "./Defs.tsx";
import { Icon } from "./Icon.tsx";

const ball = (x: number, y: number, r: number) => <g key={x}><circle cx={x} cy={y} r={r} fill="#2F9BE8" stroke="#fff" strokeWidth="4" /><path d={`M${x - r * 0.5} ${y - r * 0.1} Q${x - r * 0.45} ${y - r * 0.5} ${x} ${y - r * 0.55}`} {...shine} strokeWidth="4" /></g>;

export const CLAM = (
  <>
    <circle cx="50" cy="48" r="26" fill="url(#p-glow)" />
    <path d="M12 52 C10 22 30 12 50 12 C70 12 90 22 88 52 C70 40 30 40 12 52 Z" fill={paint("pink")} {...line} /><path d="M50 14 V38 M32 18 L38 40 M68 18 L62 40" stroke={INK} strokeOpacity="0.4" strokeWidth="4" />
    <path d="M12 58 C28 50 72 50 88 58 C86 80 68 90 50 90 C32 90 14 80 12 58 Z" fill={paint("purple")} {...line} /><circle cx="50" cy="54" r="12" fill={paint("white")} {...line} strokeWidth="4" /><circle cx="46" cy="50" r="3" fill="#fff" />
  </>
);
const CHEST = (
  <><path d="M14 46 C14 22 86 22 86 46 V50 H14 Z" fill={paint("brown")} {...line} /><path d="M20 50 C30 38 40 48 50 40 C60 48 70 38 80 50 Z" fill={paint("gold")} {...line} strokeWidth="4" /><path d="M14 50 H86 V80 H14 Z" fill={paint("brown")} {...line} /><path d="M28 50 V80 M72 50 V80" stroke="#FFC414" strokeWidth="6" /><rect x="42" y="50" width="16" height="16" rx="4" fill={paint("gold")} {...line} strokeWidth="4" /></>
);
const TRICK = (
  <><path d="M60 88 L64 42 L78 26 L92 44 L96 88 Z" fill={paint("rock")} {...line} /><path d="M4 58 C14 36 40 32 60 54 C44 78 18 80 4 58 Z M20 42 L28 22 L40 40 Z" fill={paint("blue")} {...line} /><path d="M26 50 L36 60 M36 50 L26 60" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <path d="M58 26 L52 12 M46 28 L34 18 M66 20 L70 6" stroke="#FFE66B" strokeWidth="7" strokeLinecap="round" /></>
);
const FLAG = <><path d="M28 88 V14" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M28 16 C44 6 60 24 86 14 V54 C60 64 44 46 28 56 Z" fill={paint("orange")} {...line} /><path d="M28 86 V16" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>;
const HEART = <><path d="M50 86 C22 66 12 50 12 34 C12 20 24 14 34 14 C42 14 47 18 50 24 C53 18 58 14 66 14 C76 14 88 20 88 34 C88 50 78 66 50 86 Z" fill={paint("red")} {...line} /><path d="M24 36 C24 28 29 24 35 25" {...shine} strokeWidth="6" /></>;
const CROWN = <><path d="M12 76 L18 28 L36 50 L50 20 L64 50 L82 28 L88 76 Z" fill={paint("gold")} {...line} /><path d="M16 64 H84" stroke="#F28B00" strokeWidth="6" /></>;

const PICTURES: Record<Goal["id"], ReactNode> = {
  arrive: FLAG, clam: CLAM, chests: CHEST, clever: TRICK, hearts: HEART, boss: CROWN,
  chain: <><path d="M28 66 L52 34 L76 64" stroke="#FFE66B" strokeWidth="9" fill="none" strokeLinejoin="round" strokeDasharray="3 11" strokeLinecap="round" />{[ball(26, 68, 19), ball(76, 66, 19), ball(51, 30, 19)]}</>,
};
/** Words for a card. At most four in a line. */
export const goalWords = ({ id, need }: Goal): string => ({
  arrive: "Get to the city", chain: `Pop ${need} at once`, clam: "Open the clam", hearts: `Keep ${need} ${need === 1 ? "heart" : "hearts"}`,
  chests: `Get ${need} ${need === 1 ? "chest" : "chests"}`, clever: "Trick an animal", boss: "Beat the boss",
})[id];

export function Medal({ goal, done = goal.done }: { goal: Goal; done?: boolean }) {
  return (
    <span className={`medal ${done ? "done" : ""}`} role="img" aria-label={`${goalWords(goal)}${done ? ", done" : ""}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">{PICTURES[goal.id]}</svg>
      {goal.need > 1 && <b>{goal.need}</b>}
      <Icon name="star" className="medal-star" />
    </span>
  );
}

/** Three medals in a row. `stars` are the saved bits of a city, when no swim is running. */
export const Medals = ({ goals, stars, words = false }: { goals: readonly Goal[]; stars?: number; words?: boolean }) => (
  <span className={`medals ${words ? "with-words" : ""}`}>
    {goals.map((goal, i) => <span key={goal.id}><Medal goal={goal} done={stars === undefined ? goal.done : !!(stars & (1 << i))} />{words && <em>{goalWords(goal)}</em>}</span>)}
  </span>
);
