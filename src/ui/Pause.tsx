import type { Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { Icon } from "./art/Icon.tsx";
import { Big, Round } from "./kit.tsx";

export const Pause = ({ game, progress }: { game: Game; progress: Progress }) => (
  <section className="screen over pause" role="dialog" aria-label="Pause">
    <Icon name="bubble" className="ball one" /><Icon name="bubble" className="ball two" /><Icon name="bubble" className="ball three" />
    <h1>Pause</h1>
    <Big icon="play" className="huge" autoFocus onClick={() => { game.pause(false); game.tap(); }}>Go!</Big>
    <div className="row">
      <Round icon="map" label="Map" onClick={() => { game.tap("back"); game.quit(); }} />
      <Round icon="music" label="Music" off={!progress.music} onClick={() => { game.set({ music: !progress.music }); game.tap(); }} />
      <Round icon="sound" label="Sound" off={!progress.effects} onClick={() => { game.set({ effects: !progress.effects }); game.tap(); }} />
    </div>
  </section>
);
