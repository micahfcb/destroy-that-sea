/** Pictures of what the shop sells. Box of 120. */
import type { ReactNode } from "react";
import type { LookId, PetId } from "../../contract.ts";
import { OUTFITS } from "../../scene/creatures/swimmer/outfits.ts";
import { INK, line, paint, shine } from "./Defs.tsx";

const small = { ...line, strokeWidth: 4 };

const fin = "M42 14 C54 8 66 10 72 20 L70 44 C88 58 100 80 98 104 C78 114 46 112 28 100 C26 76 32 56 44 42 Z";
export function Flippers({ level }: { level: number }) {
  const color = ["steel", "yellow", "orange", "pink"][level] ?? "pink";
  return (
    <svg className="goods" viewBox="0 0 120 120" aria-hidden="true">
      {level > 1 && <path d="M8 40 H26 M4 62 H20 M10 84 H24" stroke="#9DF6FF" strokeWidth="6" strokeLinecap="round" />}
      <g transform="translate(26 4) rotate(12 60 60) scale(0.86)"><path d={fin} fill={paint(color)} {...line} /></g>
      <g transform="translate(-4 8) rotate(-8 60 60) scale(0.92)"><path d={fin} fill={paint(color)} {...line} /><path d="M54 50 L44 100 M62 50 L66 104 M69 52 L84 96" stroke={INK} strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" /><path d="M46 24 C54 32 64 32 70 26" fill="none" {...line} /><path d="M38 66 C41 58 45 52 49 47" {...shine} strokeWidth="6" /></g>
      {level > 2 && <path d="M92 10 L97 22 L109 26 L97 31 L92 43 L87 31 L75 26 L87 22 Z" fill="#fff" />}
    </svg>
  );
}

export function BubblePower({ level }: { level: number }) {
  const ball = (x: number, y: number, r: number) => <g key={`${x} ${y}`}><circle cx={x} cy={y} r={r} fill={INK} fillOpacity="0.35" /><circle cx={x} cy={y} r={r} fill="url(#p-bubble)" stroke="#fff" strokeWidth="3" /><path d={`M${x - r * 0.62} ${y - r * 0.1} C${x - r * 0.6} ${y - r * 0.45} ${x - r * 0.35} ${y - r * 0.62} ${x - r * 0.05} ${y - r * 0.66}`} {...shine} strokeWidth={r * 0.16} /></g>;
  const sets = [[[60, 60, 28]], [[60, 60, 40]], [[44, 70, 34], [88, 34, 24]], [[44, 74, 36], [90, 42, 24], [44, 20, 16]]][level] ?? [];
  return <svg className="goods" viewBox="0 0 120 120" aria-hidden="true">{sets.map(([x, y, r]) => ball(x, y, r))}</svg>;
}

const PETS: Record<PetId, ReactNode> = {
  turtle: <>
    <path d="M30 70 C10 66 4 82 10 92 C22 94 34 88 42 80 Z M78 82 C80 100 92 108 104 104 C106 92 98 80 88 74 Z M96 62 L114 56 L104 72 Z" fill={paint("green")} {...line} />
    <path d="M24 50 C6 44 2 26 14 18 C28 10 42 22 40 42 Z" fill={paint("green")} {...line} /><path d="M26 74 C22 42 44 24 66 26 C90 28 104 48 100 72 C80 86 46 88 26 74 Z" fill={paint("teal")} {...line} />
    <path d="M52 40 L70 38 L78 54 L66 66 L48 60 Z M52 40 L44 30 M70 38 L78 30 M78 54 L98 56 M66 66 L70 80 M48 60 L30 64" fill="none" stroke="#065A66" strokeWidth="4" strokeLinejoin="round" /><circle cx="19" cy="29" r="5" fill="#fff" {...small} strokeWidth="3" /><circle cx="18" cy="29.500" r="2" fill={INK} /><path d="M10 40 C14 43 19 43 22 41" fill="none" {...small} strokeWidth="3" />
    <path d="M40 44 C46 36 54 32 62 32" {...shine} strokeWidth="5" /></>,
  dolphin: <>
    <path d="M94 74 C104 66 112 66 116 72 C112 80 114 90 116 98 C106 100 96 94 90 86 Z" fill={paint("blue")} {...line} /><path d="M52 30 C56 14 68 8 80 10 C74 20 76 30 84 40 Z" fill={paint("blue")} {...line} />
    <path d="M4 64 C8 58 16 57 22 57 C30 36 58 26 78 38 C96 48 102 66 100 86 C84 72 66 78 48 82 C36 84 26 78 22 72 C16 72 8 72 4 64 Z" fill={paint("blue")} {...line} /><path d="M24 73 C40 74 64 62 96 78 C82 72 64 78 48 80 C36 82 28 78 24 73 Z" fill="#EAF8FF" /><path d="M54 76 C52 92 42 102 30 104 C32 90 38 80 44 76 Z" fill={paint("blue")} {...line} /><circle cx="36" cy="55" r="5.500" fill="#fff" {...small} strokeWidth="3" /><circle cx="35" cy="55.500" r="2.200" fill={INK} /><path d="M46 44 C54 38 64 38 72 42" {...shine} strokeWidth="5" />
    <circle cx="14" cy="38" r="8" fill="url(#p-bubble)" stroke="#fff" strokeWidth="2.500" /><circle cx="26" cy="20" r="5" fill="url(#p-bubble)" stroke="#fff" strokeWidth="2" /></>,
  puffer: <>
    <path d="M92 54 L114 40 C110 54 112 68 116 78 L92 70 Z" fill={paint("orange")} {...line} />
    {Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 6.283 + 0.3, c = Math.cos(a), s = Math.sin(a); return <path key={i} d={`M${56 + c * 36 - s * 7} ${62 + s * 34 + c * 7} L${56 + c * 51} ${62 + s * 48} L${56 + c * 36 + s * 7} ${62 + s * 34 - c * 7} Z`} fill={paint("gold")} {...small} strokeWidth="3.500" />; })}
    <ellipse cx="56" cy="62" rx="39" ry="36" fill={paint("yellow")} {...line} /><path d="M22 76 C36 92 76 92 91 76 C84 94 70 98 56 98 C42 98 28 92 22 76 Z" fill="#fff" fillOpacity="0.9" /><circle cx="40" cy="56" r="10" fill="#fff" {...small} /><circle cx="64" cy="56" r="10" fill="#fff" {...small} /><circle cx="39" cy="57" r="4.500" fill={INK} /><circle cx="63" cy="57" r="4.500" fill={INK} /><path d="M46 74 C50 79 56 79 60 74" fill="none" {...small} /><path d="M30 44 C34 36 42 32 50 31" {...shine} strokeWidth="5" /></>,
};
export const Pet = ({ pet }: { pet: PetId }) => <svg className="goods" viewBox="0 0 120 120" aria-hidden="true">{PETS[pet]}</svg>;

type Kid = { skin: string; hair: string; cap: string; goggles: string; style: "bun" | "puffs" | "bob" | "curls" | "braids" | "wavy" };
const css = (color: number): string => `#${color.toString(16).padStart(6, "0")}`;
/** The six free swimmers. Skin, hair and goggles come from the model itself, so a picture always shows the swimmer you get. */
const like = (look: string, cap: string, style: Kid["style"]): Kid => {
  const o = OUTFITS[look];
  if (o.suit) throw new Error(`${look} is a suit`);
  return { skin: css(o.skin), hair: css(o.hairColor), goggles: css(o.goggles), cap, style };
};
const KIDS: Record<string, Kid> = {
  wave: like("wave", "orange", "wavy"),
  coral: like("coral", "pink", "bun"),
  mint: like("mint", "teal", "puffs"),
  sunny: like("sunny", "yellow", "braids"),
  berry: like("berry", "purple", "bob"),
  storm: like("storm", "blue", "curls"),
};
const HAIR: Record<Kid["style"], string> = {
  wavy: "M22 58 C16 26 40 10 62 12 C88 12 104 30 98 58 C92 48 90 42 84 38 C70 46 50 44 38 36 C30 42 26 48 22 58 Z",
  bun: "M24 56 C20 30 40 18 52 18 C44 2 78 2 70 18 C84 20 100 32 96 56 C88 42 76 34 60 34 C44 34 32 42 24 56 Z",
  puffs: "M24 54 C22 44 24 36 28 30 C10 32 4 8 24 4 C38 0 48 10 44 18 C54 15 66 15 76 18 C72 10 82 0 96 4 C116 8 110 32 92 30 C96 36 98 44 96 54 C88 42 76 36 60 36 C44 36 32 42 24 54 Z",
  curls: "M20 56 C10 46 16 34 26 32 C24 18 40 12 48 18 C54 6 72 8 74 18 C86 12 98 22 94 34 C106 36 110 48 100 56 C94 46 84 38 60 38 C36 38 26 46 20 56 Z",
  bob: "M22 80 C12 50 24 12 60 12 C96 12 108 50 98 80 C94 86 86 84 86 78 C90 62 90 48 82 38 C66 46 50 44 38 36 C30 48 30 62 34 78 C34 84 26 86 22 80 Z",
  braids: "M24 54 C20 26 40 12 60 12 C80 12 100 26 96 54 C104 64 106 80 100 96 C94 100 90 94 90 88 C94 74 92 62 88 50 C78 36 70 34 60 26 C50 34 42 36 32 50 C28 62 26 74 30 88 C30 94 26 100 20 96 C14 80 16 64 24 54 Z",
};
const eyes = (color = INK) => <><ellipse cx="46" cy="64" rx="5.500" ry="7" fill={color} /><ellipse cx="74" cy="64" rx="5.500" ry="7" fill={color} /><circle cx="44" cy="61" r="2" fill="#fff" /><circle cx="72" cy="61" r="2" fill="#fff" /></>;
const smile = <path d="M48 80 C54 88 66 88 72 80" fill="#fff" {...small} />;
const face = (color: string) => <ellipse cx="60" cy="64" rx="26" ry="25" fill={color} {...small} />;

function kid({ skin, hair, cap, goggles, style }: Kid) {
  return (
    <>
      <path d="M22 118 C24 100 42 96 60 96 C78 96 96 100 98 118 Z" fill={paint(cap)} {...line} />
      <path d="M26 56 C24 26 96 26 94 56 C96 84 80 98 60 98 C40 98 24 84 26 56 Z" fill={skin} {...line} />
      {eyes()}{smile}<ellipse cx="36" cy="76" rx="5" ry="3.500" fill="#FF4460" fillOpacity="0.35" /><ellipse cx="84" cy="76" rx="5" ry="3.500" fill="#FF4460" fillOpacity="0.35" />
      <path d={HAIR[style]} fill={hair} {...line} />
      <path d="M26 44 C46 36 74 36 94 44" fill="none" stroke={INK} strokeWidth="6" /><rect x="32" y="26" width="26" height="18" rx="9" fill={goggles} {...small} /><rect x="62" y="26" width="26" height="18" rx="9" fill={goggles} {...small} /><path d="M38 33 L44 30 M68 33 L74 30" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}
const SUITS: Record<string, ReactNode> = {
  shark: <><path d="M50 26 L62 0 L78 24 Z" fill={paint("blue")} {...line} /><path d="M12 118 C10 60 22 18 60 18 C98 18 110 60 108 118 Z" fill={paint("blue")} {...line} />{face("#F2B98A")}<path d="M34 54 C44 38 76 38 86 54 L80 50 L76 58 L69 47 L63 56 L57 47 L51 57 L45 48 L41 57 Z" fill="#fff" stroke={INK} strokeWidth="2.500" />{eyes()}{smile}<path d="M22 60 C24 42 32 32 42 27" {...shine} strokeWidth="6" /><circle cx="30" cy="40" r="4" fill={INK} /><circle cx="90" cy="40" r="4" fill={INK} /></>,
  astro: <><path d="M18 118 C20 100 40 94 60 94 C80 94 100 100 102 118 Z" fill={paint("orange")} {...line} /><circle cx="60" cy="58" r="50" fill={paint("white")} {...line} /><ellipse cx="60" cy="62" rx="37" ry="33" fill="#0D3C86" {...small} />{face("#C98A5B")}{eyes()}{smile}<ellipse cx="60" cy="62" rx="37" ry="33" fill="#7FF3FF" fillOpacity="0.25" /><path d="M32 54 C36 42 44 36 54 34" {...shine} strokeWidth="7" /><path d="M98 30 L110 14" {...line} strokeWidth="6" /><circle cx="110" cy="12" r="6" fill="#FF4460" {...small} /></>,
  dino: <><path d="M36 22 L42 4 L54 18 L62 0 L70 17 L82 4 L86 24 Z" fill={paint("orange")} {...line} /><path d="M12 118 C8 60 22 16 60 16 C98 16 112 60 108 118 Z" fill={paint("green")} {...line} />{face("#8D5532")}{eyes()}{smile}<circle cx="34" cy="34" r="8" fill="#fff" {...small} /><circle cx="86" cy="34" r="8" fill="#fff" {...small} /><circle cx="35" cy="35" r="3.500" fill={INK} /><circle cx="85" cy="35" r="3.500" fill={INK} /><path d="M20 72 C20 56 24 48 27 44" {...shine} strokeWidth="6" /></>,
  robot: <><path d="M60 20 V6" {...line} strokeWidth="7" /><circle cx="60" cy="7" r="7" fill="#FF62D8" {...small} /><rect x="24" y="96" width="72" height="26" rx="8" fill={paint("steel")} {...line} /><rect x="4" y="50" width="16" height="28" rx="6" fill={paint("purple")} {...line} /><rect x="100" y="50" width="16" height="28" rx="6" fill={paint("purple")} {...line} /><rect x="16" y="18" width="88" height="82" rx="20" fill={paint("gray")} {...line} /><rect x="28" y="38" width="64" height="50" rx="16" fill="#0B1B4E" {...small} />{face("#FFD9BC")}{eyes()}{smile}<rect x="28" y="38" width="64" height="50" rx="16" fill="#38E8FF" fillOpacity="0.16" /><path d="M28 32 C32 28 38 26 46 26" {...shine} strokeWidth="6" /></>,
};
export const Swimmer = ({ look }: { look: LookId }) => (
  <svg className="goods" viewBox="0 0 120 124" aria-hidden="true">{SUITS[look] ?? kid(KIDS[look] ?? KIDS.wave)}</svg>
);

const heartShape = "M60 98 C30 76 18 58 18 42 C18 26 30 20 40 20 C50 20 57 26 60 34 C63 26 70 20 80 20 C90 20 102 26 102 42 C102 58 90 76 60 98 Z";
const starShape = "M60 12 L75 42 L108 47 L84 70 L90 104 L60 88 L30 104 L36 70 L12 47 L45 42 Z";
export function BubbleKind({ look }: { look: LookId }) {
  const fill = look === "rainbow" ? "url(#p-rainbow)" : look === "gold" ? paint("gold") : look === "heart" ? paint("pink") : look === "star" ? paint("yellow") : "url(#p-bubble)";
  const shape = { fill, fillOpacity: look === "clear" ? 1 : 0.8, stroke: "#fff", strokeWidth: 5, strokeLinejoin: "round" } as const;
  return (
    <svg className="goods" viewBox="0 0 120 120" aria-hidden="true">
      {look === "heart" ? <path d={heartShape} {...shape} /> : look === "star" ? <path d={starShape} {...shape} /> : <circle cx="60" cy="60" r="46" {...shape} />}
      <path d={look === "heart" ? "M30 46 C30 36 35 32 42 31" : look === "star" ? "M44 54 L51 42" : "M28 54 C30 40 40 30 54 27"} {...shine} strokeWidth="8" /><circle cx="78" cy="76" r="5" fill="#fff" fillOpacity="0.85" />
    </svg>
  );
}
