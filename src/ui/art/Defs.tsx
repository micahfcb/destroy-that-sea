/** Paint that every picture shares. Rendered once, so that all pictures have the same light from above. */
const PAINT: Record<string, [string, string]> = {
  orange: ["#FF9A3D", "#F2440C"], red: ["#FF7A8E", "#DE1F45"], gold: ["#FFE66B", "#F59A00"], yellow: ["#FFF6A0", "#FFC21A"],
  cyan: ["#9DF6FF", "#18AEE6"], blue: ["#5FBCFF", "#1559CC"], deep: ["#2C63C4", "#0C2466"], night: ["#1D3F8C", "#0A1B4E"],
  green: ["#A6F28A", "#1FA36B"], teal: ["#7CF2D8", "#0C8E9E"], pink: ["#FFB3EC", "#EE3FB4"], purple: ["#C6A4FF", "#6C3DDB"],
  white: ["#FFFFFF", "#CBE4FA"], gray: ["#C5D6EA", "#6F8BB0"], steel: ["#8FA9CC", "#3C5688"], brown: ["#C98A4B", "#7B4320"],
  sand: ["#FFEBB0", "#F0B95C"], ice: ["#F2FDFF", "#8AD7F7"], rock: ["#6E6A92", "#322C58"], lava: ["#FFE14D", "#FF4A12"],
  skin: ["#FFD3A8", "#E89A66"],
};

export function Defs() {
  return (
    <svg className="defs" width="0" height="0" aria-hidden="true">
      <defs>
        {Object.entries(PAINT).map(([name, [light, dark]]) => (
          <linearGradient key={name} id={`p-${name}`} x1="0.25" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} />
          </linearGradient>
        ))}
        <radialGradient id="p-bubble" cx="0.4" cy="0.32" r="0.72">
          <stop offset="0" stopColor="#E9FEFF" stopOpacity="0.25" />
          <stop offset="0.62" stopColor="#5CE4FF" stopOpacity="0.28" />
          <stop offset="0.88" stopColor="#A6F6FF" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.95" />
        </radialGradient>
        <radialGradient id="p-glow">
          <stop offset="0" stopColor="#FFF7C2" stopOpacity="0.95" /><stop offset="1" stopColor="#FFC414" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="p-rainbow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF5D7A" /><stop offset="0.3" stopColor="#FFC93C" />
          <stop offset="0.55" stopColor="#58E08A" /><stop offset="0.78" stopColor="#3EB8FF" /><stop offset="1" stopColor="#B46BFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Fill with shared paint. */
export const paint = (name: string) => `url(#p-${name})`;

/** The dark line around every thing. It keeps pictures readable on any water. */
export const INK = "#071A45";
export const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
/** The wet highlight. */
export const shine = { fill: "none", stroke: "#fff", strokeOpacity: 0.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
