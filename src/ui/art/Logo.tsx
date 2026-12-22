/**
 * The title lettering. Every letter is one fat round line, drawn for this game: the top row rides a wave,
 * the O is a bubble with a fish in it, and SEA is a window into the water with a bite taken out of it.
 */
type Glyph = { d: string; w: number };
const LETTERS: Record<string, Glyph> = {
  D: { d: "M13 13 V87 H30 C56 87 65 70 65 50 C65 30 56 13 30 13 Z", w: 80 },
  E: { d: "M58 13 H13 V87 H58 M13 50 H50", w: 72 },
  S: { d: "M61 24 C56 15 46 12 37 12 C22 12 12 20 12 31 C12 44 24 47 37 50 C50 53 62 56 62 69 C62 81 51 88 37 88 C26 88 15 84 11 74", w: 76 },
  T: { d: "M10 13 H70 M40 13 V87", w: 80 },
  R: { d: "M13 87 V13 H38 C54 13 62 22 62 34 C62 47 54 55 38 55 H13 M40 55 L63 87", w: 77 },
  Y: { d: "M10 13 L38 50 L66 13 M38 50 V87", w: 76 },
  H: { d: "M13 13 V87 M63 13 V87 M13 50 H63", w: 77 },
  A: { d: "M10 87 L38 13 L66 87 M21 63 H55", w: 76 },
};
const INK = "#071A45";
const round = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

type Placed = { letter: string; x: number; y: number; turn: number };
/** Letters on a wave: each one leans with the slope under it. */
function ride(word: string, x: number, y: number, height: number, start: number, gap = 4): Placed[] {
  return [...word].map((letter, i) => {
    const phase = start + i * 0.95;
    const place = { letter, x, y: y - Math.sin(phase) * height, turn: -Math.cos(phase) * 7 };
    x += (letter === "O" ? 86 : LETTERS[letter].w) + gap;
    return place;
  });
}
const at = ({ x, y, turn }: Placed) => `translate(${x} ${y}) rotate(${turn} 38 50)`;

function Row({ letters, face, lip }: { letters: Placed[]; face: string; lip: string }) {
  const plain = letters.filter(({ letter }) => letter !== "O");
  const layer = (stroke: string, width: number, down = 0) => plain.map((place, i) => (
    <path key={i} d={LETTERS[place.letter].d} transform={`translate(0 ${down}) ${at(place)}`} stroke={stroke} strokeWidth={width} {...round} />
  ));
  return (
    <>
      {layer(INK, 44, 11)}{layer(INK, 44)}
      {layer(lip, 28, 6)}{layer(face, 27)}
      {plain.map((place, i) => (
        <path key={i} d={LETTERS[place.letter].d} transform={`translate(-4 -6) ${at(place)}`} stroke="#fff" strokeOpacity="0.75" strokeWidth="5"
          strokeDasharray={i % 2 ? "26 14 8 400" : "34 12 6 400"} {...round} />
      ))}
    </>
  );
}

function BubbleO({ place }: { place: Placed }) {
  return (
    <g transform={at(place)}>
      <circle cx="42" cy="59" r="50" fill={INK} /><circle cx="42" cy="50" r="51" fill={INK} />
      <circle cx="42" cy="50" r="42" fill="#0E63C4" />
      <g className="logo-fish">
        <path d="M17 52 C22 36 42 32 54 45 L67 35 C64 45 64 55 67 66 L54 57 C42 70 22 68 17 52 Z" fill="url(#p-orange)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M37 38 C33 47 33 57 37 65" stroke="#fff" strokeWidth="7" fill="none" />
        <circle cx="27" cy="48" r="5.500" fill="#fff" stroke={INK} strokeWidth="2.500" /><circle cx="26" cy="48.500" r="2.200" fill={INK} />
      </g>
      <circle cx="42" cy="50" r="42" fill="url(#p-bubble)" />
      <path d="M14 45 C16 31 25 22 38 19" stroke="#fff" strokeWidth="7" {...round} /><circle cx="62" cy="72" r="5" fill="#fff" fillOpacity="0.85" />
    </g>
  );
}

const TOP = ride("DESTROY", 26, 34, 11, 0.4);
const THAT = ride("THAT", 0, 0, 5, 1.2, 15);
const SEA: Placed[] = [
  { letter: "S", x: 0, y: 0, turn: -5 }, { letter: "E", x: 82, y: 2, turn: 2 }, { letter: "A", x: 162, y: -2, turn: 5 },
];
const seaLayer = (stroke: string, width: number, down = 0) => SEA.map((place, i) => (
  <path key={i} d={LETTERS[place.letter].d} transform={`translate(0 ${down}) ${at(place)}`} stroke={stroke} strokeWidth={width} {...round} />
));

/** Four tooth marks. The water starts a little further in than the dark line, so the edge looks bitten. */
const bite = (wider: number) => (
  <g fill="#000"><circle cx="256" cy="40" r={24 + wider} />
    {[[238, 22], [229, 36], [231, 52], [242, 64]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={9 + wider} />)}</g>
);

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo ${className}`} viewBox="0 0 626 372" role="img" aria-label="Destroy That Sea">
      <defs>
        <linearGradient id="l-top" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
          <stop offset="0" stopColor="#FFD84A" /><stop offset="0.45" stopColor="#FF9322" /><stop offset="1" stopColor="#FF5A18" />
        </linearGradient>
        <linearGradient id="l-that" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
          <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#BFEBFF" />
        </linearGradient>
        <linearGradient id="l-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4DEBF0" /><stop offset="0.45" stopColor="#1487CF" /><stop offset="1" stopColor="#12308F" />
        </linearGradient>
        <mask id="l-sea" maskUnits="userSpaceOnUse" x="-30" y="-30" width="300" height="170">{seaLayer("#fff", 28)}{bite(6)}</mask>
        <mask id="l-bite" maskUnits="userSpaceOnUse" x="-40" y="-40" width="330" height="200">
          <rect x="-40" y="-40" width="330" height="200" fill="#fff" />{bite(0)}
        </mask>
      </defs>
      <Row letters={TOP} face="url(#l-top)" lip="#B92C05" />
      <BubbleO place={TOP[5]} />
      <g transform="translate(22 206) rotate(-7) scale(0.58)"><Row letters={THAT} face="url(#l-that)" lip="#5B93CC" /></g>
      <g transform="translate(258 178) scale(1.46)" mask="url(#l-bite)">
        {seaLayer(INK, 42, 8)}{seaLayer(INK, 42)}{seaLayer("#0B1F63", 28, 4)}
        <g mask="url(#l-sea)">
          <rect x="-30" y="-30" width="300" height="170" fill="#E8FCFF" />
          <path className="logo-wave" d="M-90 22 q15 -13 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V140 H-90 Z" fill="url(#l-water)" />
          <path className="logo-wave slow" d="M-90 58 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V140 H-90 Z" fill="#0A2C86" fillOpacity="0.55" />
          <g fill="#9DF6FF" fillOpacity="0.85"><circle cx="30" cy="52" r="3.500" /><circle cx="42" cy="66" r="2.500" /><circle cx="94" cy="70" r="3.500" /><circle cx="196" cy="66" r="3" /><circle cx="180" cy="84" r="2.500" /></g>
        </g>
        {SEA.map((place, i) => <path key={i} d={LETTERS[place.letter].d} transform={`translate(-3 -4) ${at(place)}`} stroke="#fff" strokeOpacity="0.8" strokeWidth="3.500" strokeDasharray="22 9 5 400" {...round} />)}
      </g>
    </svg>
  );
}
