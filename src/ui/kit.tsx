/** The few building blocks that all screens share. */
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import type { Game } from "../game/game.ts";
import { Icon, type IconName } from "./art/Icon.tsx";

type Press = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">;

/** The big float: one per screen, the thing to do next. */
export const Big = ({ icon, children, className = "", ...rest }: Press & { icon?: IconName }) => (
  <button type="button" className={`float ${className}`} {...rest}>{icon && <Icon name={icon} />}<span>{children}</span></button>
);

/** A round glass bubble with a picture. */
export const Round = ({ icon, off, label, className = "", ...rest }: Press & { icon: IconName; off?: boolean; label: string }) => (
  <button type="button" className={`round ${className}`} aria-label={label} {...rest}><Icon name={icon} off={off} /></button>
);

export const Coins = ({ money, className = "" }: { money: ReactNode; className?: string }) => (
  <span className={`coins ${className}`}><Icon name="coin" /><b>{money}</b></span>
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

/** Bubbles that rise behind a flat screen. Pure decoration, moved by CSS. */
export const Rising = ({ count = 12 }: { count?: number }) => (
  <div className="rising" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <i key={i} style={{ left: `${(i * 37 + 9) % 100}%`, width: `${8 + ((i * 13) % 26)}px`, animationDelay: `${-((i * 2.7) % 11)}s`, animationDuration: `${8 + ((i * 5) % 7)}s` }} />
    ))}
  </div>
);
