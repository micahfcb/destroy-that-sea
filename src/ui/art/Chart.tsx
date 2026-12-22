/** What lives on the sea map behind the cities: a sea floor that starts to glow, and shadows of what waits there. */
import { ROUTE } from "../../game/progress.ts";
import { Critter } from "./Critter.tsx";

/** Hills start and end at the same height, so the pieces join. */
const HILLS = [
  "M0 96 C40 70 70 66 110 84 C150 102 190 120 230 104 C262 90 284 98 300 96 V160 H0 Z",
  "M0 96 C30 94 60 118 104 112 C150 106 170 62 214 70 C250 78 272 100 300 96 V160 H0 Z",
  "M0 96 C50 104 84 60 130 74 C170 86 196 112 236 108 C266 104 280 94 300 96 V160 H0 Z",
];
const PLANTS = [
  "M52 88 C44 60 60 50 50 24 M52 70 C64 60 66 50 64 40 M52 76 C38 68 36 58 38 48 M214 104 V72 M214 90 C226 84 228 76 226 68 M214 94 C202 88 200 80 202 72",
  "M196 78 C190 50 204 40 194 12 M196 58 C208 50 210 40 208 30 M66 114 C60 92 72 84 66 66 M66 98 C76 92 78 84 76 78",
  "M128 74 C120 44 136 36 126 6 M128 54 C142 46 144 34 142 24 M128 62 C114 54 112 44 114 34 M250 104 C246 86 256 78 250 62",
];
/** Place in gaps, height in percent, size, animal. */
const SHADOWS = [
  [1.02, 84, 0.3, "fish", "tang"], [1.24, 88, 0.2, "fish", "tang"], [2.9, 80, 1.05, "whale", "hump"], [4.55, 22, 0.55, "shark", "blue"],
  [5.4, 84, 0.6, "shark", "hammer"], [6.6, 86, 0.4, "fish", "angler"], [7.5, 18, 0.95, "whale", "hump"], [8.6, 86, 0.55, "shark", "tiger"],
] as const;

/** From the sunny beach to the glowing deep. */
const SAND = [[214, 178, 110], [18, 30, 104]], LEAF = [[31, 163, 143], [224, 92, 240]];
const between = ([from, to]: number[][], i: number) => `rgb(${from.map((part, c) => Math.round(part + ((to[c] - part) * i) / ROUTE.length)).join(" ")})`;

export const Chart = () => (
  <div className="chart-life" aria-hidden="true">
    {SHADOWS.map(([x, y, size, kind, skin]) => (
      <span key={x} className="shadow" style={{ left: `${(x / ROUTE.length) * 100}%`, top: `${y}%`, "--size": size, animationDelay: `${-x}s` } as React.CSSProperties}><Critter kind={kind} skin={skin} /></span>
    ))}
    {ROUTE.map((city, i) => (
      <svg key={city} className="bed" style={{ left: `${i * 10}%` }} viewBox="0 0 300 160" preserveAspectRatio="none">
        <linearGradient id={`bed-${i}`}><stop offset="0" stopColor={between(SAND, i)} /><stop offset="1" stopColor={between(SAND, i + 1)} /></linearGradient>
        <path className="plants" d={PLANTS[i % 3]} stroke={between(LEAF, i)} /><path d={HILLS[i % 3]} fill={`url(#bed-${i})`} />
      </svg>
    ))}
  </div>
);
