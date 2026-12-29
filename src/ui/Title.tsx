/** The live title shot fills the screen. The lettering stands in it, under the same moving light. */
import { useEffect } from "react";
import type { Game } from "../game/game.ts";
import { fetchSoon, Go, picture, Round } from "./kit.tsx";

export const Lettering = () => (
  <h1 className="lettering" aria-label="Destroy That Sea">
    <img src={picture("title")} alt="" fetchPriority="high" draggable={false} />
    <img src={picture("light1")} alt="" className="light one" draggable={false} />
    <img src={picture("light2")} alt="" className="light two" draggable={false} />
  </h1>
);

export function Title({ game }: { game: Game }) {
  useEffect(() => {
    const wait = window.setTimeout(() => fetchSoon(game.box.get().progress.open.slice(-1).map((city) => `name-${city}`)), 1200);
    return () => clearTimeout(wait);
  }, [game]);
  return (
    <section className="screen title">
      <div className="title-side">
        <Lettering />
        <Go sign="play" className="large" onClick={() => { game.tap(); game.play(); }}>Play</Go>
      </div>
      <Round sign="gear" label="Settings" className="at-top-right" onClick={() => { game.tap(); game.go("settings"); }} />
      <p className="turn-note">Turn your device</p>
    </section>
  );
}
