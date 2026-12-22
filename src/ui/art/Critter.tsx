/** Portraits of everything that can bump into the swimmer. Box of 200 x 150, looking left. */
import type { ReactNode } from "react";
import type { Kind } from "../../contract.ts";
import { INK, line, paint, shine } from "./Defs.tsx";

function Eye({ x, y, r = 11, mean = false, glow = false }: { x: number; y: number; r?: number; mean?: boolean; glow?: boolean }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={glow ? "#FFE23A" : "#fff"} {...line} strokeWidth="4" />
      <circle cx={x - r * 0.25} cy={y + r * 0.1} r={r * 0.5} fill={INK} /><circle cx={x - r * 0.4} cy={y - r * 0.2} r={r * 0.18} fill="#fff" />
      {mean && <path d={`M${x - r * 1.5} ${y - r * 0.55} L${x + r * 1.3} ${y - r * 1.45}`} stroke={INK} strokeWidth="8" strokeLinecap="round" />}
    </>
  );
}

function Fish({ body, fin, pattern }: { body: string; fin: string; pattern: ReactNode }) {
  return (
    <>
      <path d="M78 34 C90 8 118 4 134 14 C126 22 128 32 134 42 Z" fill={paint(fin)} {...line} />
      <path d="M150 74 L188 38 C182 60 182 90 190 114 L148 92 Z" fill={paint(fin)} {...line} />
      <path d="M18 80 C24 40 66 22 104 30 C132 36 150 56 162 76 C150 104 126 122 96 124 C60 126 26 112 18 80 Z" fill={paint(body)} {...line} />
      {pattern}
      <path d="M18 80 C24 40 66 22 104 30 C132 36 150 56 162 76 C150 104 126 122 96 124 C60 126 26 112 18 80 Z" fill="none" {...line} />
      <path d="M92 86 C106 80 122 88 124 102 C112 108 96 104 92 86 Z" fill={paint(fin)} {...line} strokeWidth="4" />
      <path d="M20 88 C30 92 38 92 44 88" fill="none" {...line} />
      <path d="M44 48 C58 38 74 35 88 36" {...shine} strokeWidth="7" />
      <Eye x={52} y={68} r={13} />
    </>
  );
}
const band = (d: string, color = "#fff") => <path d={d} fill={color} stroke={INK} strokeWidth="3" />;

const SHARK = "M12 66 C28 36 66 24 104 30 C134 35 152 54 170 72 C154 98 122 118 84 116 C64 115 50 110 42 101 L70 86 C50 90 32 86 22 78 C14 74 9 71 12 66 Z";
function Shark({ body, head, marks }: { body: string; head?: ReactNode; marks?: ReactNode }) {
  return (
    <>
      <path d="M160 66 L192 28 C189 54 190 78 198 108 L160 84 Z" fill={paint(body)} {...line} />
      <path d="M88 36 C92 14 108 2 126 2 C120 16 122 32 132 46 Z" fill={paint(body)} {...line} />
      <path d={SHARK} fill={paint(body)} {...line} />
      {marks}
      <path d="M44 101 C78 104 126 100 164 76 C150 100 122 116 84 114 C64 113 51 109 44 101 Z" fill="#EAF6FF" />
      <path d="M20 77 C34 87 52 90 72 85 L42 102 C32 96 24 88 20 77 Z" fill="#8E1238" {...line} strokeWidth="4" />
      <path d="M24 80 L30 91 L37 86 L43 96 L51 89 L56 94 L62 87 C48 89 34 87 24 80 Z" fill="#fff" />
      <path d="M98 96 C96 118 80 136 62 144 C86 146 114 134 126 104 Z" fill={paint(body)} {...line} />
      <path d="M92 58 C88 66 88 76 92 84 M103 58 C99 66 99 76 103 84" fill="none" {...line} strokeWidth="4" />
      <path d="M34 50 C48 40 66 36 84 37" {...shine} strokeWidth="7" />
      {head ?? <Eye x={62} y={60} r={11} mean glow />}
    </>
  );
}

const hull = "M14 84 H188 C182 112 166 130 146 132 H60 C36 130 22 110 14 84 Z";
const waterline = <path d="M2 126 q12 -12 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t22 0 C196 146 160 152 101 152 C42 152 10 146 2 126 Z" fill={paint("cyan")} {...line} />;

const SKINS: Record<string, ReactNode> = {
  clown: <Fish body="orange" fin="orange" pattern={<>{band("M72 28 C64 56 64 98 74 122 L92 124 C82 98 82 56 90 29 Z")}{band("M124 40 C120 62 120 92 126 112 L140 102 C136 84 136 66 140 51 Z")}</>} />,
  tang: <Fish body="cyan" fin="purple" pattern={<>{band("M84 28 C104 52 122 88 122 116 L138 104 C134 78 124 52 106 31 Z", "#6C3DDB")}{band("M116 34 C132 52 142 74 146 96 L161 77 C152 58 136 42 116 34 Z", "#FFE66B")}</>} />,
  puff: <>
    <path d="M148 70 L180 48 C176 66 178 86 184 100 L148 90 Z" fill={paint("orange")} {...line} />
    {Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 6.283; const x = 90 + Math.cos(a) * 60, y = 76 + Math.sin(a) * 54; return <path key={i} d={`M${x - Math.sin(a) * 9} ${y + Math.cos(a) * 9} L${90 + Math.cos(a) * 80} ${76 + Math.sin(a) * 72} L${x + Math.sin(a) * 9} ${y - Math.cos(a) * 9} Z`} fill={paint("yellow")} {...line} strokeWidth="4" />; })}
    <ellipse cx="90" cy="76" rx="64" ry="58" fill={paint("yellow")} {...line} /><path d="M34 98 C56 122 120 124 146 98 C136 124 112 133 90 133 C66 133 44 122 34 98 Z" fill="#fff" fillOpacity="0.85" />
    <path d="M46 48 C58 32 76 26 94 27" {...shine} strokeWidth="8" /><Eye x={62} y={66} r={15} /><Eye x={100} y={66} r={15} /><ellipse cx="78" cy="95" rx="10" ry="8" fill="#8E1238" {...line} strokeWidth="4" />
  </>,
  angler: <>
    <circle cx="30" cy="30" r="30" fill="url(#p-glow)" /><path d="M96 40 C92 6 50 2 32 28" fill="none" {...line} strokeWidth="9" /><circle cx="30" cy="32" r="10" fill="#FFF7A8" {...line} strokeWidth="4" />
    <path d="M152 78 L188 52 C182 74 184 94 190 114 L150 96 Z" fill={paint("purple")} {...line} />
    <path d="M22 84 C30 48 70 32 110 38 C138 42 154 62 162 84 C152 116 122 134 86 132 C52 130 26 116 22 84 Z" fill={paint("night")} {...line} />
    <path d="M26 88 C46 78 76 80 92 98 C82 122 56 126 42 118 C32 112 27 100 26 88 Z" fill="#8E1238" {...line} strokeWidth="4" />
    <path d="M30 86 L36 102 L44 84 L52 102 L60 84 L68 103 L76 88 L84 104 L90 97 C74 78 46 78 30 86 Z M44 118 L50 106 L58 121 L65 108 L72 119 Z" fill="#fff" />
    <Eye x={76} y={62} r={13} glow mean /><path d="M106 48 C122 51 134 60 141 70" {...shine} strokeWidth="6" stroke="#8FD8FF" />
  </>,
  blue: <Shark body="blue" />,
  tiger: <Shark body="teal" marks={<path d="M84 32 L90 56 L97 31 Z M112 32 L116 60 L124 36 Z M136 44 L137 66 L147 52 Z" fill="#0A3F5E" />} />,
  hammer: <Shark body="steel" head={<><path d="M24 26 C34 20 44 26 46 36 L52 64 C54 76 44 82 34 80 C28 78 27 72 28 66 L22 40 C20 34 20 29 24 26 Z" fill={paint("steel")} {...line} /><Eye x={34} y={34} r={8} glow /><Eye x={41} y={68} r={8} glow /></>} />,
  hump: <>
    <path d="M150 88 C160 66 164 50 158 30 C168 30 176 38 178 48 C184 40 192 38 198 42 C196 66 184 92 166 108 Z" fill={paint("blue")} {...line} />
    <path d="M8 78 C8 42 50 22 96 30 C132 36 156 60 170 92 C150 120 110 136 66 132 C30 128 8 110 8 78 Z" fill={paint("blue")} {...line} />
    <path d="M10 90 C50 100 100 104 150 104 C130 124 98 133 66 130 C34 127 14 112 10 90 Z" fill="#DDF2FF" {...line} strokeWidth="4" />
    <path d="M28 100 C34 112 42 120 54 126 M52 104 C58 116 68 124 80 128 M78 106 C84 116 94 122 106 124" fill="none" stroke="#7FB4DF" strokeWidth="4" strokeLinecap="round" />
    <path d="M92 104 C96 128 116 144 140 146 C140 128 128 110 112 102 Z" fill={paint("blue")} {...line} />
    <path d="M28 54 C44 40 66 35 90 37" {...shine} strokeWidth="8" /><Eye x={56} y={80} r={9} />
    <path d="M72 26 C72 14 62 6 50 8 M76 26 C76 14 86 4 100 8" fill="none" stroke="#C9F6FF" strokeWidth="7" strokeLinecap="round" />
  </>,
  fisher: <>
    <path d="M136 84 V14 M136 20 L184 74" fill="none" {...line} strokeWidth="6" /><rect x="66" y="34" width="56" height="52" rx="8" fill={paint("white")} {...line} /><path d="M58 38 H130 L122 22 H68 Z" fill={paint("orange")} {...line} />
    <rect x="76" y="48" width="16" height="18" rx="4" fill="#4DD9FF" {...line} strokeWidth="4" /><rect x="98" y="48" width="16" height="18" rx="4" fill="#4DD9FF" {...line} strokeWidth="4" />
    <path d={hull} fill={paint("red")} {...line} /><path d="M17 94 H186" stroke="#fff" strokeWidth="8" /><circle cx="48" cy="108" r="8" fill="#FFD84A" {...line} strokeWidth="4" />{waterline}
  </>,
  sail: <>
    <path d="M98 84 V8" {...line} strokeWidth="8" /><path d="M106 10 C146 28 164 54 166 76 H106 Z" fill={paint("orange")} {...line} /><path d="M90 18 C64 36 44 56 38 76 H90 Z" fill={paint("white")} {...line} />
    <path d="M106 42 H150 M106 58 H160" stroke="#fff" strokeWidth="7" /><path d={hull} fill={paint("teal")} {...line} /><path d="M17 94 H186" stroke="#fff" strokeWidth="8" />{waterline}
  </>,
  speed: <>
    <path d="M70 84 L96 48 H142 L158 84 Z" fill={paint("cyan")} {...line} /><path d="M112 48 V84" {...line} strokeWidth="5" />
    <path d="M4 84 H190 L176 124 H74 C42 120 18 104 4 84 Z" fill={paint("yellow")} {...line} /><path d="M26 100 H186" stroke="#F2440C" strokeWidth="9" />{waterline}
  </>,
  surfboard: <>
    <path d="M16 118 C36 58 106 12 184 18 C186 78 118 134 34 134 C22 134 14 128 16 118 Z" fill={paint("orange")} {...line} /><path d="M24 128 C70 104 130 60 178 24" fill="none" stroke="#fff" strokeWidth="14" /><path d="M24 128 C70 104 130 60 178 24" fill="none" stroke="#18AEE6" strokeWidth="5" />
    <path d="M44 92 C62 66 90 48 120 38" {...shine} strokeWidth="8" /><path d="M58 126 L72 148 L96 122 Z" fill={paint("cyan")} {...line} />
  </>,
  beachball: <>
    <circle cx="100" cy="76" r="62" fill={paint("white")} {...line} /><path d="M100 70 C70 60 48 44 46 44 C58 24 76 14 98 14 C106 34 106 54 100 70 Z" fill={paint("red")} {...line} strokeWidth="4" />
    <path d="M100 70 C128 58 144 40 146 36 C160 52 164 72 160 92 C140 90 116 82 100 70 Z" fill={paint("yellow")} {...line} strokeWidth="4" /><path d="M100 70 C106 92 118 116 132 128 C110 142 82 140 66 128 C86 114 98 90 100 70 Z" fill={paint("blue")} {...line} strokeWidth="4" />
    <circle cx="100" cy="70" r="9" fill="#fff" {...line} strokeWidth="4" /><path d="M56 60 C60 44 70 32 84 26" {...shine} strokeWidth="8" />
  </>,
  buoy: <>
    <path d="M78 46 L86 14 H114 L122 46 Z" fill={paint("yellow")} {...line} /><circle cx="100" cy="12" r="9" fill="#FFF7A8" {...line} strokeWidth="4" /><path d="M64 46 H136 L156 112 H44 Z" fill={paint("red")} {...line} /><path d="M57 70 H143 L149 90 H51 Z" fill="#fff" {...line} strokeWidth="4" />{waterline}
  </>,
  sandbank: <>
    <path d="M8 120 C28 72 64 88 84 60 C104 34 140 44 154 74 C164 94 184 100 194 122 Z" fill={paint("sand")} {...line} /><path d="M44 100 C60 90 74 96 88 80 M104 100 C122 96 136 100 150 92" fill="none" stroke="#C98D3A" strokeWidth="5" strokeLinecap="round" />
    <path d="M116 44 L122 24 L131 40 L149 34 L143 52 L158 62 L139 65 L136 82 L124 68 L107 74 L113 57 L100 46 Z" fill={paint("orange")} {...line} strokeWidth="4" />{waterline}
  </>,
};
/** Skins that later cities add fall back to the best known picture of their kind. */
const OF_KIND: Record<Kind, string> = { fish: "clown", shark: "blue", whale: "hump", boat: "fisher", hazard: "buoy", coin: "clown", chest: "clown", heart: "clown", shell: "clown", clam: "clown", token: "clown", gate: "buoy" };

export function Critter({ kind, skin, className = "" }: { kind: Kind; skin: string; className?: string }) {
  return <svg className={`critter ${className}`} viewBox="-4 -6 208 160" aria-hidden="true">{SKINS[skin] ?? SKINS[OF_KIND[kind]]}</svg>;
}
