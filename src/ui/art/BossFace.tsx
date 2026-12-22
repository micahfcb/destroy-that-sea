/** Boss portraits in a box of 160: for the boss bar, the map, the lost screen. */
import type { ReactNode } from "react";
import type { BossId } from "../../contract.ts";
import { INK, line, paint, shine } from "./Defs.tsx";

const glare = (x: number, y: number, r: number, side: 1 | -1, color = "#FFE23A") => (
  <>
    <circle cx={x} cy={y} r={r} fill={color} {...line} /><circle cx={x + side * 2} cy={y + 2} r={r * 0.45} fill={INK} />
    <path d={`M${x - side * r * 1.4} ${y - r * 1.35} L${x + side * r * 1.35} ${y - r * 0.55}`} {...line} strokeWidth="10" />
  </>
);
const spikes = Array.from({ length: 15 }, (_, i) => {
  const a = (i / 15) * 6.283 + 0.2, c = Math.cos(a), s = Math.sin(a);
  return <path key={i} d={`M${80 + c * 54 - s * 10} ${82 + s * 50 + c * 10} L${80 + c * 76} ${82 + s * 72} L${80 + c * 54 + s * 10} ${82 + s * 50 - c * 10} Z`} fill={paint("orange")} {...line} strokeWidth="4" />;
});

const FACES: Record<BossId, ReactNode> = {
  puffer: <>{spikes}<circle cx="80" cy="82" r="57" fill={paint("yellow")} {...line} /><path d="M28 104 C52 128 108 128 132 104 C124 128 102 139 80 139 C58 139 36 128 28 104 Z" fill="#fff" fillOpacity="0.9" />
    <path d="M40 58 C48 44 60 36 74 33" {...shine} strokeWidth="8" />{glare(56, 74, 14, 1, "#fff")}{glare(104, 74, 14, -1, "#fff")}
    <path d="M62 106 C68 98 92 98 98 106 C98 118 90 122 80 122 C70 122 62 118 62 106 Z" fill="#8E1238" {...line} /><path d="M70 101 H90 V109 H70 Z" fill="#fff" /></>,
  walrus: <><path d="M24 92 C18 44 48 18 80 18 C112 18 142 44 136 92 C132 126 108 140 80 140 C52 140 28 126 24 92 Z" fill={paint("brown")} {...line} />
    <path d="M26 62 C34 26 58 12 80 12 C102 12 126 26 134 62 C116 48 98 44 80 44 C62 44 44 48 26 62 Z" fill={paint("ice")} {...line} /><path d="M80 12 V44 M48 24 L58 48 M112 24 L102 48" stroke="#5FB6E8" strokeWidth="4" />
    {glare(54, 70, 9, 1)}{glare(106, 70, 9, -1)}
    <path d="M60 104 L58 150 L74 112 Z M100 104 L102 150 L86 112 Z" fill="#FFF8E0" {...line} /><ellipse cx="62" cy="98" rx="24" ry="18" fill={paint("sand")} {...line} /><ellipse cx="98" cy="98" rx="24" ry="18" fill={paint("sand")} {...line} /><ellipse cx="80" cy="84" rx="12" ry="8" fill={INK} />
    <g fill={INK}><circle cx="54" cy="98" r="3" /><circle cx="64" cy="104" r="3" /><circle cx="96" cy="104" r="3" /><circle cx="106" cy="98" r="3" /></g></>,
  octopus: <><path d="M38 96 C14 98 6 118 20 128 C28 134 38 126 32 118 M122 96 C146 98 154 118 140 128 C132 134 122 126 128 118 M54 108 C46 130 52 146 66 144 M106 108 C114 130 108 146 94 144 M80 112 V146" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
    <path d="M38 96 C14 98 6 118 20 128 C28 134 38 126 32 118 M122 96 C146 98 154 118 140 128 C132 134 122 126 128 118 M54 108 C46 130 52 146 66 144 M106 108 C114 130 108 146 94 144 M80 112 V146" fill="none" stroke="#C93BD0" strokeWidth="16" strokeLinecap="round" />
    <path d="M26 72 C22 34 46 8 80 8 C114 8 138 34 134 72 C132 94 124 118 80 118 C36 118 28 94 26 72 Z" fill={paint("pink")} {...line} /><path d="M30 46 C50 34 112 34 130 46 L126 34 C112 10 48 10 34 34 Z" fill={paint("night")} {...line} /><path d="M34 44 C60 36 100 36 126 44" stroke="#FFC414" strokeWidth="6" fill="none" />
    <path d="M66 24 L74 18 L80 24 L86 18 L94 24 L86 32 H74 Z" fill="#FFC414" stroke={INK} strokeWidth="3" />{glare(56, 72, 14, 1)}{glare(104, 72, 14, -1)}<path d="M64 102 C72 94 88 94 96 102" fill="none" {...line} strokeWidth="6" /></>,
  eel: <><path d="M136 34 C114 12 72 26 82 60" fill="none" stroke={INK} strokeWidth="36" strokeLinecap="round" /><path d="M136 34 C114 12 72 26 82 60" fill="none" stroke="#4A2350" strokeWidth="25" strokeLinecap="round" /><path d="M134 32 C116 18 86 26 92 52" fill="none" stroke="#FF7A1A" strokeWidth="6" strokeDasharray="10 10" />
    <path d="M10 96 C16 58 56 42 94 48 C128 54 144 82 138 108 C130 138 88 148 54 138 C40 134 28 128 22 120 L62 106 C40 110 18 108 10 96 Z" fill={paint("rock")} {...line} /><path d="M14 98 C30 108 50 109 66 104 L24 121 C18 114 14 106 14 98 Z" fill="#FF7A1A" {...line} strokeWidth="4" /><path d="M20 101 L27 113 L34 105 L42 114 L49 105 L56 110 L60 105 C44 108 30 106 20 101 Z" fill="#fff" />
    <path d="M94 62 L104 78 L98 92 L112 104 L108 122" fill="none" stroke="#FFB52E" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" /><path d="M70 126 L82 114 L92 130" fill="none" stroke="#FFB52E" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />{glare(58, 78, 13, -1)}</>,
  roboshark: <><path d="M66 30 L84 2 L102 34 Z" fill={paint("steel")} {...line} /><path d="M16 70 C24 36 52 22 82 22 C112 22 140 38 146 70 L134 122 C118 140 44 140 28 122 Z" fill={paint("gray")} {...line} /><path d="M80 24 V62 M22 76 H50 M110 76 H140" stroke={INK} strokeWidth="4" />
    <path d="M30 92 H130 L122 122 C104 132 56 132 38 122 Z" fill="#0B1B4E" {...line} /><path d="M34 94 L44 110 L54 94 L64 111 L74 94 L84 111 L94 94 L104 111 L114 94 L122 108 L127 94 Z" fill="#7FF3FF" /><path d="M30 52 H70 L64 74 H36 Z M90 52 H130 L124 74 H96 Z" fill="#FF3B62" {...line} /><path d="M40 60 H58 M102 60 H120" stroke="#FFE9A0" strokeWidth="5" strokeLinecap="round" />
    <g fill="#F1F8FF" stroke={INK} strokeWidth="3"><circle cx="28" cy="84" r="4" /><circle cx="134" cy="84" r="4" /></g><path d="M44 38 C54 31 66 29 76 29" {...shine} strokeWidth="6" /></>,
  gummywhale: <><path d="M16 82 C12 42 46 18 82 18 C120 18 148 44 144 84 C142 122 112 142 78 142 C44 142 20 122 16 82 Z" fill={paint("pink")} fillOpacity="0.95" {...line} /><path d="M78 118 C62 108 58 98 62 92 C67 86 75 88 79 95 C83 88 91 86 96 92 C100 98 95 108 78 118 Z" fill="#FFF4B8" fillOpacity="0.9" /><circle cx="79" cy="102" r="30" fill="url(#p-glow)" opacity="0.7" />
    <path d="M22 88 C50 78 110 78 138 88 C134 98 120 102 80 102 C40 102 26 98 22 88 Z" fill="#7A0F56" {...line} /><path d="M32 86 V94 M48 83 V97 M64 82 V99 M80 81 V100 M96 82 V99 M112 83 V97 M128 86 V94" stroke="#FFE0F7" strokeWidth="5" strokeLinecap="round" />
    <path d="M40 46 C52 34 68 29 86 29" {...shine} strokeWidth="9" />{glare(48, 64, 10, 1, "#fff")}{glare(114, 64, 10, -1, "#fff")}
    <g fill="#fff" fillOpacity="0.8"><circle cx="104" cy="40" r="4" /><circle cx="60" cy="126" r="4" /><circle cx="122" cy="112" r="4" /><circle cx="90" cy="48" r="3" /></g></>,
};

/** Two bosses in one share a face: left half and right half. */
export function BossFace({ bosses, className = "" }: { bosses: readonly BossId[]; className?: string }) {
  const [first, second] = bosses;
  return (
    <svg className={`boss-face ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      {second ? <>
        <clipPath id="face-l"><path d="M0 0 H86 L74 40 L90 80 L72 120 L84 160 H0 Z" /></clipPath><clipPath id="face-r"><path d="M160 0 H86 L74 40 L90 80 L72 120 L84 160 H160 Z" /></clipPath>
        <g clipPath="url(#face-l)">{FACES[first]}</g><g clipPath="url(#face-r)">{FACES[second]}</g>
        <path d="M86 4 L74 40 L90 80 L72 120 L84 156" fill="none" stroke={INK} strokeWidth="9" strokeLinejoin="round" /><path d="M86 4 L74 40 L90 80 L72 120 L84 156" fill="none" stroke="#7FF3FF" strokeWidth="4" strokeLinejoin="round" />
      </> : FACES[first]}
    </svg>
  );
}
