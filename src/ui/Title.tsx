import type { Game } from "../game/game.ts";
import { Logo } from "./art/Logo.tsx";
import { Big, Round } from "./kit.tsx";

export const Title = ({ game }: { game: Game }) => (
  <section className="screen title">
    <div className="title-side">
      <Logo />
      <Big icon="play" className="huge" onClick={() => { game.tap(); game.play(); }}>Play</Big>
    </div>
    <Round icon="gear" label="Settings" className="at-top-right" onClick={() => { game.tap(); game.go("settings"); }} />
  </section>
);
