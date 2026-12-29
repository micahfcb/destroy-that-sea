import type { Goal, Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { Goals } from "./Goal.tsx";
import { Go, Lit, Round } from "./kit.tsx";

export const Pause = ({ game, goals, progress }: { game: Game; goals: readonly Goal[]; progress: Progress }) => (
  <section className="screen veil pause" role="dialog" aria-label="Pause">
    <div className="pause-main">
      <Lit>Pause</Lit>
      <Go sign="play" className="large" autoFocus onClick={() => { game.pause(false); game.tap(); }}>Swim on</Go>
      <div className="row">
        <Round sign="map" label="Map" onClick={() => { game.tap("back"); game.quit(); }} />
        <Round sign="music" label="Music" off={!progress.music} aria-pressed={progress.music} onClick={() => { game.set({ music: !progress.music }); game.tap(); }} />
        <Round sign="sound" label="Sound" off={!progress.effects} aria-pressed={progress.effects} onClick={() => { game.set({ effects: !progress.effects }); game.tap(); }} />
      </div>
    </div>
    <Goals goals={goals} />
  </section>
);
