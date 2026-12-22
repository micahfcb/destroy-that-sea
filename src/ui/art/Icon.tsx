/** The one icon set: molded toy shapes, dark line, light from the top left. All drawn in a box of 64. */
import type { ReactNode } from "react";
import { INK, line, paint, shine } from "./Defs.tsx";

const heart = "M32 56 C14 43 7 33 7 22 C7 12 14 7 21 7 C26 7 30 10 32 14 C34 10 38 7 43 7 C50 7 57 12 57 22 C57 33 50 43 32 56 Z";
const hand = "M24 34 V13 C24 9 27 7 30 7 C33 7 36 9 36 13 V27 C37 24 44 24 45 29 C47 26 53 27 53 33 V42 C53 52 46 58 37 58 H33 C27 58 23 55 20 50 L11 37 C8 32 14 28 18 32 Z";
const note = "M24 44 V14 L50 8 V38";
const cone = "M8 25 H19 L34 11 V53 L19 39 H8 Z";

const SHAPES = {
  heart: <><path d={heart} fill={paint("red")} {...line} /><path d="M15 23 C15 17 19 14 23 15" {...shine} strokeWidth="5" /></>,
  heartGone: <><path d={heart} fill="#0B2256" fillOpacity="0.75" stroke="#5C7FC0" strokeWidth="4" strokeLinejoin="round" /></>,
  coin: <>
    <circle cx="32" cy="32" r="26" fill={paint("gold")} {...line} />
    <circle cx="32" cy="32" r="17" fill="#FFB400" stroke="#C96A00" strokeWidth="3" />
    <path d="M32 21 C38 21 41 25 41 29 C36 26 30 27 28 31 C31 36 38 36 41 34 C40 40 36 43 32 43 C25 43 21 38 21 32 C21 26 25 21 32 21 Z" fill="#FFF0A0" />
    <path d="M13 28 C15 20 20 15 27 13" {...shine} strokeWidth="4" />
  </>,
  play: <><path d="M18 11 C18 7 22 5 26 7 L53 27 C57 30 57 34 53 37 L26 57 C22 59 18 57 18 53 Z" fill={paint("white")} {...line} /></>,
  pause: <><rect x="13" y="10" width="14" height="44" rx="6" fill={paint("white")} {...line} /><rect x="37" y="10" width="14" height="44" rx="6" fill={paint("white")} {...line} /></>,
  back: <path d="M30 10 C33 7 38 9 38 13 V22 H52 C55 22 57 24 57 27 V37 C57 40 55 42 52 42 H38 V51 C38 55 33 57 30 54 L9 36 C6 33 6 31 9 28 Z" fill={paint("white")} {...line} />,
  again: <><path d="M50 32 A19 19 0 1 1 41 16" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" /><path d="M36 4 L55 15 L38 29 Z" fill="#fff" {...line} strokeWidth="6" />
    <path d="M50 32 A19 19 0 1 1 41 16" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /><path d="M38 8 L52 15 L40 25 Z" fill="#fff" /></>,
  gear: <><path d="M27 6 H37 L39 14 L45 17 L53 13 L59 22 L54 28 V36 L59 42 L53 51 L45 47 L39 50 L37 58 H27 L25 50 L19 47 L11 51 L5 42 L10 36 V28 L5 22 L11 13 L19 17 L25 14 Z" fill={paint("white")} {...line} /><circle cx="32" cy="32" r="9" fill="#1767C8" {...line} strokeWidth="4" /></>,
  map: <><path d="M6 15 L23 8 L41 15 L58 8 V49 L41 56 L23 49 L6 56 Z" fill={paint("sand")} {...line} /><path d="M23 8 V49 M41 15 V56" stroke="#C98D3A" strokeWidth="3" />
    <path d="M12 44 C18 34 26 42 31 34 C35 27 42 32 47 23" fill="none" stroke="#F2440C" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 9" /><path d="M43 14 L53 24 M53 14 L43 24" stroke="#F2440C" strokeWidth="5" strokeLinecap="round" /></>,
  shop: <><path d="M10 26 H54 V52 C54 55 52 57 49 57 H15 C12 57 10 55 10 52 Z" fill={paint("cyan")} {...line} /><path d="M9 9 H55 L60 26 C60 32 51 33 49 27 C47 33 38 33 36.500 27 C35 33 29 33 27.500 27 C26 33 17 33 15 27 C13 33 4 32 4 26 Z" fill={paint("orange")} {...line} />
    <path d="M22 9 L18 27 M42 9 L46 27" stroke="#fff" strokeWidth="6" /><rect x="25" y="39" width="14" height="18" rx="3" fill="#0B2C6B" /></>,
  music: <><path d={note} fill="none" stroke={INK} strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" /><ellipse cx="17" cy="46" rx="10" ry="8.500" fill={paint("white")} {...line} /><ellipse cx="43" cy="40" rx="10" ry="8.500" fill={paint("white")} {...line} /><path d={note} fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" /></>,
  sound: <><path d={cone} fill={paint("white")} {...line} /><path d="M43 22 C48 28 48 36 43 42 M51 14 C61 25 61 39 51 50" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M43 22 C48 28 48 36 43 42 M51 14 C61 25 61 39 51 50" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>,
  off: <path d="M12 12 L52 52" stroke="#FF4460" strokeWidth="9" strokeLinecap="round" />,
  lock: <><path d="M19 30 V20 C19 3 45 3 45 20 V30" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" /><path d="M19 30 V20 C19 3 45 3 45 20 V30" fill="none" stroke="#C5D6EA" strokeWidth="7" /><rect x="10" y="27" width="44" height="31" rx="9" fill={paint("gold")} {...line} /><path d="M32 38 V47" stroke={INK} strokeWidth="8" strokeLinecap="round" /></>,
  check: <><path d="M12 34 L26 47 L52 17" fill="none" stroke={INK} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 34 L26 47 L52 17" fill="none" stroke="#7CF58B" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></>,
  cross: <><path d="M15 15 L49 49 M49 15 L15 49" stroke={INK} strokeWidth="20" strokeLinecap="round" /><path d="M15 15 L49 49 M49 15 L15 49" stroke="#fff" strokeWidth="11" strokeLinecap="round" /></>,
  star: <><path d="M32 5 L40 22 L59 24 L45 37 L49 56 L32 46 L15 56 L19 37 L5 24 L24 22 Z" fill={paint("gold")} {...line} /><path d="M27 22 L32 13" {...shine} strokeWidth="4" /></>,
  hand: <><path d={hand} fill={paint("white")} {...line} /><path d="M36 28 V36 M45 30 V37" stroke="#8FB4DA" strokeWidth="3" strokeLinecap="round" /></>,
  bubble: <><circle cx="32" cy="32" r="26" fill={paint("cyan")} fillOpacity="0.55" stroke="#fff" strokeWidth="4" /><path d="M16 29 C17 21 22 16 29 15" {...shine} strokeWidth="6" /><circle cx="45" cy="44" r="4" fill="#fff" fillOpacity="0.8" /></>,
  turn: <><path d="M10 50 C10 22 24 18 48 20" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" /><path d="M42 5 L60 20 L42 35 Z" fill="#fff" {...line} strokeWidth="6" /><path d="M10 50 C10 22 24 18 46 20" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" /></>,
  fast: <><path d="M8 14 L30 32 L8 50 M32 14 L54 32 L32 50" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" /><path d="M8 14 L30 32 L8 50 M32 14 L54 32 L32 50" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></>,
  many: <>{[[20, 42, 15], [45, 44, 12], [34, 18, 12]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill={paint("cyan")} fillOpacity="0.6" stroke="#fff" strokeWidth="4" /><path d={`M${x - r * 0.5} ${y} Q${x - r * 0.45} ${y - r * 0.5} ${x} ${y - r * 0.55}`} {...shine} strokeWidth="3" /></g>)}</>,
  finish: <><path d="M14 58 V8" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d="M14 9 C26 3 36 16 54 9 V36 C36 43 26 30 14 36 Z" fill={paint("orange")} {...line} /><path d="M14 57 V9" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>,
  wave: <path d="M2 42 C10 20 26 14 38 24 C46 31 42 41 35 39 C40 52 54 50 62 42 V60 H2 Z" fill={paint("cyan")} {...line} />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof SHAPES;

export function Icon({ name, off = false, className = "" }: { name: IconName; off?: boolean; className?: string }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      {SHAPES[name]}
      {off && <><path d="M12 12 L52 52" stroke={INK} strokeWidth="17" strokeLinecap="round" />{SHAPES.off}</>}
    </svg>
  );
}
