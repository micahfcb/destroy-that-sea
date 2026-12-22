/** The cities as little islands, for the map, the start of a swim and the arrival. Box of 260 x 230. */
import type { ReactNode } from "react";
import type { CityId, PlainCity } from "../../contract.ts";
import { INK, line, paint, shine } from "./Defs.tsx";

const thin = { ...line, strokeWidth: 4 };
const ripples = (color: string) => (
  <>
    <ellipse cx="130" cy="196" rx="124" ry="27" fill={color} fillOpacity="0.22" /><ellipse cx="130" cy="194" rx="108" ry="21" fill={color} fillOpacity="0.4" />
    <path d="M12 200 C36 220 88 226 130 226 M250 190 C246 204 222 214 200 218" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
  </>
);
const palm = (x: number, y: number, lean: number, size = 1) => (
  <g transform={`translate(${x} ${y}) scale(${size * lean} ${size})`}>
    <path d="M0 0 C2 -26 8 -48 24 -66" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M0 0 C2 -26 8 -48 24 -66" fill="none" stroke="#C98A4B" strokeWidth="7" strokeLinecap="round" />
    {["M24 -66 C4 -84 -16 -78 -24 -60 C-8 -64 8 -62 24 -66 Z", "M24 -66 C22 -92 0 -100 -14 -92 C2 -88 12 -78 24 -66 Z", "M24 -66 C30 -92 54 -96 66 -84 C50 -84 38 -76 24 -66 Z", "M24 -66 C46 -76 66 -66 68 -48 C54 -58 40 -60 24 -66 Z", "M24 -66 C36 -58 42 -42 36 -28 C32 -44 26 -54 24 -66 Z"].map((d) => <path key={d} d={d} fill={paint("green")} {...thin} />)}
    <circle cx="22" cy="-60" r="6" fill="#8A4B22" {...thin} strokeWidth="3" />
  </g>
);
const windows = (places: [number, number][], color = "#FFF1A0", w = 9, h = 12) => places.map(([x, y]) => <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} rx="3.500" fill={color} stroke={INK} strokeWidth="2.500" />);

const PLACES: Record<PlainCity, ReactNode> = {
  beach: <>
    <circle cx="176" cy="62" r="46" fill="url(#p-glow)" /><circle cx="176" cy="62" r="24" fill={paint("yellow")} />
    <path d="M100 176 L107 52 H143 L150 176 Z" fill={paint("white")} {...line} /><path d="M105 84 H145 L147 108 H103 Z M101 134 H149 L150 158 H100 Z" fill={paint("orange")} {...thin} />
    <rect x="106" y="34" width="38" height="20" rx="4" fill="#FFF7A8" {...thin} /><path d="M100 36 C108 14 142 14 150 36 Z" fill={paint("red")} {...line} /><path d="M125 14 V6" {...line} />
    <path d="M152 176 V122 H206 V176 Z" fill={paint("cyan")} {...line} /><path d="M144 126 L179 96 L214 126 Z" fill={paint("pink")} {...line} /><rect x="170" y="146" width="18" height="30" rx="6" fill="#0B4C9C" {...thin} />
    <path d="M50 176 V134 H98 V176 Z" fill={paint("yellow")} {...line} /><path d="M42 138 L74 110 L106 138 Z" fill={paint("teal")} {...line} />{windows([[60, 148], [78, 148]], "#0B4C9C")}
    <path d="M22 180 C52 160 206 158 238 180 C246 188 236 198 214 202 C166 210 94 210 46 202 C24 198 14 188 22 180 Z" fill={paint("sand")} {...line} />
    {palm(34, 184, 1, 1)}{palm(232, 182, -1, 0.82)}
    <path d="M112 196 L122 170" {...line} strokeWidth="6" /><path d="M96 176 C102 156 138 152 150 174 C140 168 134 170 131 173 C126 166 118 168 114 175 C108 170 102 172 96 176 Z" fill={paint("red")} {...thin} />
  </>,
  ice: <>
    <path d="M10 88 C60 34 118 96 166 46 C196 18 230 30 250 14 V40 C220 56 196 48 170 78 C122 124 62 66 10 116 Z" fill="#6CF5C8" fillOpacity="0.45" />
    <path d="M60 178 L72 92 L88 66 L104 92 L112 178 Z M150 178 L158 86 L176 56 L194 86 L204 178 Z" fill={paint("ice")} {...line} />
    <path d="M94 178 L100 74 L130 18 L160 74 L166 178 Z" fill={paint("ice")} {...line} /><path d="M130 18 L122 86 L136 126 L126 178 L166 178 L160 74 Z" fill="#5FB6E8" fillOpacity="0.55" /><path d="M176 56 L172 100 L180 178 H204 L194 86 Z M88 66 L86 108 L92 178 H112 L104 92 Z" fill="#5FB6E8" fillOpacity="0.5" />
    <path d="M116 178 V150 C116 132 146 132 146 150 V178 Z" fill="#0D3C86" {...thin} />{windows([[125, 88], [82, 110], [171, 104]], "#FFE79A", 10, 15)}
    <path d="M20 180 C44 166 212 164 240 180 L228 200 C168 212 92 212 34 202 Z" fill={paint("white")} {...line} /><path d="M34 202 L46 218 L60 205 L78 222 L98 208 M168 208 L184 222 L200 206 L216 214 L228 200" fill={paint("ice")} {...thin} />
    <path d="M26 184 C28 156 70 156 72 184 Z" fill={paint("white")} {...line} /><path d="M40 184 C40 170 58 170 58 184 Z" fill="#0D3C86" {...thin} /><path d="M30 172 H42 M56 172 H68 M49 163 V157" stroke="#8AD7F7" strokeWidth="3" />
    <path d="M110 52 L124 34" {...shine} strokeWidth="6" />
  </>,
  pirate: <>
    <circle cx="70" cy="52" r="30" fill={paint("sand")} /><circle cx="60" cy="46" r="26" fill="#0C2466" fillOpacity="0.35" />
    <path d="M96 150 V26 M168 150 V44" {...line} strokeWidth="10" /><path d="M96 150 V28 M168 150 V46" stroke="#C98A4B" strokeWidth="4" />
    <path d="M58 48 C78 40 116 40 136 48 C130 66 132 84 138 100 L118 94 L104 104 L86 94 L56 102 C62 84 62 66 58 48 Z" fill={paint("orange")} {...line} /><path d="M60 60 C80 54 114 54 133 60 M60 82 C80 76 114 76 134 82" stroke="#fff" strokeWidth="8" fill="none" />
    <path d="M144 64 C158 58 182 58 196 64 C192 78 193 92 198 106 L180 100 L166 108 L144 104 C148 90 148 78 144 64 Z" fill={paint("sand")} {...line} />
    <path d="M96 28 C110 18 122 32 138 20 V38 C122 48 110 36 96 42 Z" fill={paint("night")} {...thin} /><circle cx="116" cy="31" r="5" fill="#FFC414" /><path d="M152 46 H184 L180 60 H156 Z" fill={paint("brown")} {...thin} />
    <path d="M36 128 C48 138 60 140 74 140 H186 C204 138 216 126 226 110 C230 142 214 178 188 188 H78 C54 180 38 156 36 128 Z" fill={paint("brown")} {...line} /><path d="M46 152 C90 162 178 162 218 146" stroke="#FFC414" strokeWidth="6" fill="none" /><path d="M46 140 C90 150 180 150 222 132" stroke={INK} strokeWidth="3" fill="none" />
    {[86, 118, 150, 182].map((x) => <circle key={x} cx={x} cy="170" r="7" fill="#FFB52E" {...thin} />)}
    <path d="M14 196 C22 170 40 186 54 178 C70 168 84 188 100 184 C124 178 138 190 158 184 C178 176 196 190 210 180 C226 174 240 182 246 196 C214 212 52 212 14 196 Z" fill={paint("rock")} {...line} />
    <path d="M196 188 H226 V204 H196 Z M196 188 C196 174 226 174 226 188 Z" fill={paint("gold")} {...thin} />
  </>,
  volcano: <>
    <path d="M104 40 C84 34 82 12 104 12 C108 -4 136 -4 142 10 C162 4 172 26 156 36 C150 46 112 48 104 40 Z" fill={paint("steel")} {...line} />
    <path d="M20 184 C62 160 84 92 100 52 C114 60 146 60 160 52 C178 96 198 160 240 184 Z" fill={paint("rock")} {...line} />
    <path d="M100 52 C114 44 146 44 160 52 C158 62 154 70 156 84 C158 100 146 96 146 112 C146 126 134 124 134 108 C134 92 122 92 122 112 C122 142 106 138 108 112 C108 92 96 90 98 70 C98 62 99 58 100 52 Z" fill={paint("lava")} {...line} />
    <path d="M150 178 C158 156 144 146 156 126 M196 180 C190 166 178 164 176 148" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M150 178 C158 156 144 146 156 126 M196 180 C190 166 178 164 176 148" fill="none" stroke="#FFA31A" strokeWidth="7" strokeLinecap="round" />
    <path d="M36 184 V150 C36 134 70 134 70 150 V184 Z M78 186 V160 C78 146 106 146 106 160 V186 Z" fill={paint("orange")} {...line} />{windows([[44, 154], [56, 154], [87, 164]], "#FFF1A0", 8, 12)}
    <path d="M196 184 V156 C196 142 228 142 228 156 V184 Z" fill={paint("red")} {...line} />{windows([[204, 160], [215, 160]], "#FFF1A0", 7, 11)}
    <path d="M14 190 C30 174 230 172 246 190 C240 206 184 210 130 210 C76 210 20 206 14 190 Z" fill="#2A2550" {...line} /><path d="M44 196 C74 188 92 202 118 196 M154 198 C176 190 196 200 214 194" stroke="#FFA31A" strokeWidth="6" fill="none" strokeLinecap="round" />
    <g fill="#FFC21A" stroke={INK} strokeWidth="3"><circle cx="72" cy="60" r="7" /><circle cx="186" cy="54" r="8" /><circle cx="58" cy="92" r="5" /><circle cx="204" cy="88" r="5" /></g><path d="M86 122 C94 104 98 92 101 80" {...shine} strokeOpacity="0.35" strokeWidth="6" />
  </>,
  robot: <>
    <path d="M42 182 V96 C42 78 90 78 90 96 V182 Z" fill={paint("steel")} {...line} /><path d="M172 182 V82 L196 62 L222 82 V182 Z" fill={paint("purple")} {...line} />
    <path d="M86 182 V66 C86 30 176 30 176 66 V182 Z" fill={paint("gray")} {...line} /><path d="M131 38 V14" {...line} strokeWidth="8" /><circle cx="131" cy="12" r="9" fill="#FF62D8" {...thin} />
    <rect x="98" y="64" width="66" height="42" rx="14" fill="#0B1B4E" {...thin} /><circle cx="117" cy="85" r="9" fill="#38E8FF" /><circle cx="145" cy="85" r="9" fill="#38E8FF" /><path d="M108 122 H154 M108 136 H154" stroke="#38E8FF" strokeWidth="7" strokeLinecap="round" /><path d="M108 122 H124 M138 136 H154" stroke="#FF62D8" strokeWidth="7" strokeLinecap="round" />
    <path d="M54 104 V166 M66 104 V166 M78 104 V166" stroke="#38E8FF" strokeWidth="5" strokeDasharray="10 7" strokeLinecap="round" />{windows([[184, 96], [202, 96], [184, 118], [202, 118], [184, 140], [202, 140]], "#FFB3EC", 10, 13)}
    <path d="M116 182 V162 C116 150 146 150 146 162 V182 Z" fill="#0B1B4E" {...thin} />
    <path d="M42 100 C24 100 22 124 32 136" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" /><path d="M42 100 C24 100 22 124 32 136" fill="none" stroke="#C5D6EA" strokeWidth="8" strokeLinecap="round" />
    <path d="M18 182 H242 L226 206 H34 Z" fill={paint("steel")} {...line} /><path d="M36 193 H224" stroke="#38E8FF" strokeWidth="6" strokeDasharray="18 10" strokeLinecap="round" /><path d="M98 54 C106 46 118 43 128 43" {...shine} strokeWidth="6" />
  </>,
  candy: <>
    <path d="M56 180 V86" stroke={INK} strokeWidth="14" strokeLinecap="round" /><path d="M56 180 V86" stroke="#fff" strokeWidth="6" /><circle cx="56" cy="66" r="31" fill={paint("pink")} {...line} /><path d="M56 66 C62 58 72 66 66 76 C56 90 36 78 40 60 C46 40 76 40 80 62" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    <path d="M98 182 L104 108 H166 L172 182 Z" fill={paint("sand")} {...line} /><path d="M112 110 L118 180 M135 110 V180 M158 110 L152 180 M101 134 H169 M99 158 H171" stroke="#C98D3A" strokeWidth="4" />
    <path d="M94 112 C84 96 96 84 106 86 C104 66 124 60 132 68 C142 56 164 66 162 84 C178 82 186 100 174 112 C162 122 152 110 144 116 C136 124 126 112 118 118 C108 122 100 120 94 112 Z" fill={paint("white")} {...line} /><path d="M112 82 C104 60 118 40 134 30 C152 42 162 62 154 84 C142 76 124 76 112 82 Z" fill={paint("pink")} {...line} /><circle cx="134" cy="26" r="11" fill={paint("red")} {...thin} />
    <path d="M118 182 V160 C118 148 150 148 150 160 V182 Z" fill="#7A2B1C" {...thin} />
    <path d="M190 184 V120 C190 92 230 92 230 120 V128" fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d="M190 184 V120 C190 92 230 92 230 120 V128" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" /><path d="M190 184 V120 C190 92 230 92 230 120 V128" fill="none" stroke="#FF4460" strokeWidth="12" strokeDasharray="10 11" />
    <path d="M14 188 C20 170 44 178 58 174 C80 166 178 166 204 174 C222 178 242 172 246 188 C250 202 236 208 228 202 C222 214 206 214 200 204 C190 216 172 216 164 206 C152 220 132 218 124 206 C112 218 94 216 88 206 C78 214 62 212 58 202 C44 212 30 208 28 200 C18 204 10 198 14 188 Z" fill={paint("pink")} {...line} />
    <path d="M196 186 C196 160 236 160 236 186 Z" fill={paint("green")} {...line} /><path d="M66 188 C66 166 98 166 98 188 Z" fill={paint("yellow")} {...line} />
    <g strokeWidth="6" strokeLinecap="round"><path d="M40 190 L48 186" stroke="#FFE66B" /><path d="M112 194 L120 198" stroke="#7CF2D8" /><path d="M154 198 L162 192" stroke="#FFE66B" /><path d="M176 190 L182 196" stroke="#fff" /></g><path d="M36 58 C40 48 46 44 54 42" {...shine} strokeWidth="6" />
  </>,
};
const WATER: Record<PlainCity, string> = { beach: "#8DF5FF", ice: "#C9F2FF", pirate: "#53D8D0", volcano: "#FF8A3A", robot: "#38E8FF", candy: "#FF9CE4" };
const PARTS: Record<CityId, PlainCity[]> = {
  beach: ["beach"], ice: ["ice"], pirate: ["pirate"], volcano: ["volcano"], robot: ["robot"], candy: ["candy"],
  fireice: ["ice", "volcano"], candypirate: ["pirate", "candy"], robovolcano: ["volcano", "robot"], crazy: ["ice", "candy", "robot"],
};
const CRACK = "M136 -4 L122 44 L142 92 L118 140 L138 184 L126 234";
const HALVES = [`${CRACK} H-10 V-4 Z`, `${CRACK} H270 V-4 Z`];
const THIRDS = ["M-10 -4 H112 L84 74 L108 128 L74 234 H-10 Z", "M112 -4 H190 L168 80 L186 140 L160 234 H74 L108 128 L84 74 Z", "M190 -4 H270 V234 H160 L186 140 L168 80 Z"];

/** `themes` overrides the parts, for a crazy sea that mixes other cities. */
export function City({ city, themes, className = "" }: { city: CityId; themes?: readonly PlainCity[]; className?: string }) {
  const parts = themes ?? PARTS[city];
  const cuts = parts.length === 3 ? THIRDS : HALVES;
  const seams = parts.length === 3 ? ["M112 -4 L84 74 L108 128 L74 234", "M190 -4 L168 80 L186 140 L160 234"] : [CRACK];
  if (parts.length === 1) return <svg className={`city ${className}`} viewBox="0 -10 260 244" aria-hidden="true">{ripples(WATER[parts[0]])}{PLACES[parts[0]]}</svg>;
  return (
    <svg className={`city ${className}`} viewBox="0 -10 260 244" aria-hidden="true">
      {parts.map((part, i) => <clipPath key={part} id={`cut-${city}-${i}`}><path d={cuts[i]} /></clipPath>)}
      {parts.map((part, i) => <g key={part} clipPath={`url(#cut-${city}-${i})`}>{ripples(WATER[part])}{PLACES[part]}</g>)}
      {seams.map((d) => <g key={d} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#38E8FF" strokeOpacity="0.35" strokeWidth="20" /><path d={d} stroke="#fff" strokeWidth="6" /></g>)}
    </svg>
  );
}
