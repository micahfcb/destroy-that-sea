/** The last moment of the picture before it, held and slowly approached, while the next sea is built behind it. */
import { useEffect, useRef } from "react";
import type { Game } from "../game/game.ts";

export function Still({ game }: { game: Game }) {
  const place = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const { still } = game;
    still.className = "still";
    place.current!.append(still);
  }, [game]);
  return <div ref={place} className="still-frame" aria-hidden="true" />;
}
