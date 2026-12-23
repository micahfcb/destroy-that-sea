import type { CityId } from "../contract.ts";

/** The one set of drawn signs: an even line of 2 in a box of 24, round ends, nothing filled except "play". */
const LINES = {
  play: "M8.600 5.700v12.600c0 .7.800 1.100 1.400.7l9.200-6.300c.5-.35.5-1.050 0-1.400L10 5c-.6-.4-1.400 0-1.400.7z",
  pause: "M9 6v12M15 6v12",
  back: "M14.500 5.500 8 12l6.500 6.500",
  home: "M4 11l8-7 8 7M6.500 9v10h11V9M10 19v-5h4v5",
  next: "M9.500 5.500 16 12l-6.500 6.500",
  again: "M19 12a7 7 0 1 1-2.300-5.200M17.500 3.500v3.800h-3.800",
  gear: "M5 7.500h7M16.500 7.500H19M5 16.500h2.500M12 16.500h7M14.250 5.250a2.250 2.250 0 1 0 0 4.500 2.250 2.250 0 0 0 0-4.500zM9.750 14.250a2.250 2.250 0 1 0 0 4.500 2.250 2.250 0 0 0 0-4.500z",
  map: "M4.500 7 9.500 5l5 2 5-2v12l-5 2-5-2-5 2zM9.500 5v12M14.500 7v12",
  shop: "M5.500 9.500h13l-1.100 9.500H6.600zM8.500 9.500V8a3.500 3.500 0 0 1 7 0v1.500",
  music: "M9 17.500V6.500l10-2v11M9 17.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 15.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z",
  sound: "M4.500 9.500v5h3.200l4.300 3.700V5.800L7.700 9.500zM15.500 9.200a4 4 0 0 1 0 5.600M18 6.500a7.800 7.800 0 0 1 0 11",
  lock: "M7 11h10v8H7zM9 11V8.500a3 3 0 0 1 6 0V11",
  check: "M5.500 12.500l4.500 4.500L18.500 7.500",
  cross: "M6.500 6.500l11 11M17.500 6.500l-11 11",
  hand: "M9 13V5.700a1.600 1.600 0 0 1 3.200 0V11M12.200 11V9.800a1.500 1.500 0 0 1 3 0v1.700M15.200 11.500v-.7a1.500 1.500 0 0 1 3 0V15a5.500 5.500 0 0 1-5.500 5.500h-.9a5 5 0 0 1-4.200-2.300l-2.500-3.900a1.500 1.500 0 0 1 2.400-1.800L9 14",
// The outline of each city, as it stands at the end of the way.
  beach: "M9.300 19l1-10h3.400l1 10M8.800 9h6.400M10.500 9V6h3v3M9.800 6 12 3.800 14.200 6M10 13h4M4 19h16M5 7l2.500.7M19 7l-2.500.7",
  ice: "M4 19 8 9l3 6 3.500-11L20 19zM14.500 4l-1 8 2 3",
  pirate: "M4 15h16l-2.500 4h-11zM12 15V4M12 5.500c3.500.5 5 3 5 6.500h-5M12 7c-3 .5-4.500 2.500-4.500 5H12",
  volcano: "M3.500 19 9 9.500h6L20.500 19zM9 9.500c1 1.500 2 1.500 3 0s2-1.500 3 0M10 6.500c0-1.500 1.500-1.500 1.500-3M14 6.500c0-1.200 1-1.200 1-2.500",
  robot: "M7 19V9.500h10V19M4.500 19h15M12 9.500V5M12 5a.8.8 0 1 0 0-1.600.8.800 0 0 0 0 1.600zM10 13v.1M14 13v.1M10 16h4",
  candy: "M12 14.500V20M12 14.500a5.300 5.300 0 1 0 0-10.600 5.300 5.300 0 0 0 0 10.600zM12 9.200a1.500 1.500 0 0 1 3 0 3 3 0 0 1-6 0",
  crazy: "M4 19h16M12 16a4.800 4.800 0 1 0-4.800-4.800A3 3 0 0 0 12 13.600a1.500 1.500 0 0 0 .6-2.800",
  left: "M19 12H5M10.500 6.500 5 12l5.500 5.500",
  right: "M5 12h14M13.500 6.500 19 12l-5.500 5.500",
} as const;
export type SignName = keyof typeof LINES;

const MIXED = { fireice: "volcano", candypirate: "pirate", robovolcano: "robot" } as const;
export const cityLine = (city: CityId): SignName => (city in MIXED ? MIXED[city as keyof typeof MIXED] : city) as SignName;

export const Sign = ({ name, off = false, className = "" }: { name: SignName; off?: boolean; className?: string }) => (
  <svg className={`sign sign-${name} ${off ? "off" : ""} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d={LINES[name]} />
    {off && <path d="M4.500 4.500l15 15" />}
  </svg>
);
