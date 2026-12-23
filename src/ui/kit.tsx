/** The few building blocks that all screens share. */
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import type { Game } from "../game/game.ts";
import { addGlass } from "./lens.ts";
import { Sign, type SignName } from "./Sign.tsx";

type Press = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">;

/** A rendered object from public/ui. scripts and light: see art/ui. */
export const picture = (name: string) => `ui/${name}.webp`;
export const Thing = ({ name, className = "" }: { name: string; className?: string }) => <img className={`thing ${className}`} src={picture(name)} alt="" decoding="async" draggable={false} />;

/** What the next screens need, fetched while the player still looks at the title. */
const SOON = ["bubble", "breath", "breath-low", "heart", "heart-empty", "coin", "pane", "star", "star-empty", "goal-arrive", "goal-chain", "goal-clam", "goal-chests"];
export const fetchSoon = (more: readonly string[]) => [...SOON, ...more].forEach((name) => { new Image().src = picture(name); });

/** The sea behind a piece of glass, soft and bent. Goes first inside an element with the class "glass". */
export function Lens() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => addGlass(canvas.current!), []);
  return <canvas ref={canvas} className="lens" aria-hidden="true" />;
}

/** The lamp: one per screen, the thing to do next. */
export const Go = ({ sign, children, className = "", ...rest }: Press & { sign?: SignName }) => (
  <button type="button" className={`go ${className}`} {...rest}><i className="go-glow" /><i className="go-glass" /><span>{sign && <Sign name={sign} />}{children}</span></button>
);

/** A round piece of glass with a sign. `live` shows the sea behind it, for the screens where nothing must be fast. */
export const Round = ({ sign, off, label, live = true, className = "", ...rest }: Press & { sign: SignName; off?: boolean; label: string; live?: boolean }) => (
  <button type="button" className={`round glass ${className}`} aria-label={label} {...rest}>{live && <Lens />}<i className="glass-light" /><Sign name={sign} off={off} /></button>
);

/** A flat piece of glass for words and pictures. */
export const Pane = ({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <div className={`pane glass ${className}`} style={style}><Lens /><i className="glass-light" />{children}</div>
);

export const Coins = ({ money, className = "" }: { money: ReactNode; className?: string }) => (
  <span className={`coins ${className}`}><Thing name="coin" /><b>{money}</b></span>
);

/** Large words with light in them: bright above, the color of the water below. */
export const Lit = ({ children, as: Tag = "h1", className = "" }: { children: string; as?: "h1" | "h2" | "p"; className?: string }) => (
  <Tag className={`lit ${className}`} data-words={children}><span>{children}</span></Tag>
);

/** Counts up to a number, with a coin sound now and then. */
export function CountUp({ from = 0, to, game, wait = 0 }: { from?: number; to: number; game: Game; wait?: number }) {
  const [now, setNow] = useState(from);
  const place = useRef(from);
  useEffect(() => {
    const first = place.current, long = Math.min(1600, 300 + Math.abs(to - first) * 18);
    let id = 0, start = 0, lastSound = 0;
    const tick = (time: number) => {
      start ||= time + wait;
      const share = Math.max(0, Math.min(1, (time - start) / long));
      const value = Math.round(first + (to - first) * (1 - (1 - share) ** 2));
      if (value !== place.current && time - lastSound > 90) { game.sound("count"); lastSound = time; }
      place.current = value;
      setNow(value);
      if (share < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [to, wait, game]);
  return <>{now}</>;
}
