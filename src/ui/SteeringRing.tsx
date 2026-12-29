import { useEffect, useRef } from "react";
import type { Input } from "../game/input.ts";
import { toStage } from "../game/turn.ts";
import "../styles/steering.css";

export function SteeringRing({ input, frozen }: { input: Input; frozen: boolean }) {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ring.current!;
    if (frozen) { root.hidden = true; return; }
    return input.watchStick((stick) => {
      root.hidden = !stick;
      if (!stick) return;
      const { turn, offset } = stick;
      const point = toStage(stick, turn);
      const x = point.x + (turn === -90 ? innerHeight : 0);
      const y = point.y + (turn === 90 ? innerWidth : 0);
      root.style.width = offset.r * 2 + "px";
      root.style.transform = `translate(${x - offset.x}px, ${y - offset.y}px) translate(-50%,-50%)`;
      root.style.setProperty("--push-x", offset.x + "px");
      root.style.setProperty("--push-y", offset.y + "px");
    });
  }, [input, frozen]);
  return <div className="swim-ring" aria-hidden="true" ref={ring} hidden />;
}
