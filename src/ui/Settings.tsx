import { useState } from "react";
import type { Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { buildId } from "../shell.js";
import { Coins, Go, Lit, Pane, Round, Thing } from "./kit.tsx";
import { Sign, type SignName } from "./Sign.tsx";

const Switch = ({ sign, label, on, onPress }: { sign: SignName; label: string; on: boolean; onPress(): void }) => (
  <button type="button" role="switch" aria-checked={on} className={`switch ${on ? "on" : ""}`} onClick={onPress}><Sign name={sign} off={!on} /><b>{label}</b><span className="slide"><i /></span></button>
);

/** The screen in small, with the bubble on one side. */
const Hand = ({ side, on, onPress }: { side: "left" | "right"; on: boolean; onPress(): void }) => (
  <button type="button" role="radio" aria-checked={on} aria-label={side === "left" ? "Left" : "Right"} className={`hand-side ${side} ${on ? "on" : ""}`} onClick={onPress}><Thing name="breath" /></button>
);

function Ask({ game, progress, onKeep }: { game: Game; progress: Progress; onKeep(): void }) {
  return (
    <Pane className="card ask">
      <Lit>Start over?</Lit>
      <p>Your <Coins money={progress.money} /> and all you bought go away.</p>
      <div className="row">
        <Go sign="back" autoFocus onClick={() => { game.tap("back"); onKeep(); }}>Keep it</Go>
        <button type="button" className="quiet danger" onClick={() => { game.tap(); game.startOver(); }}>Start over</button>
      </div>
    </Pane>
  );
}

export function Settings({ game, progress, back }: { game: Game; progress: Progress; back(): void }) {
  const [asking, setAsking] = useState(false);
  const side = (to: "left" | "right") => () => { game.set({ side: to }); game.tap(); };
  return (
    <section className="screen veil settings" role="dialog" aria-label="Settings">
      {asking ? <Ask game={game} progress={progress} onKeep={() => setAsking(false)} /> : (
        <Pane className="card">
          <header><Lit>Settings</Lit><Round sign="cross" label="Close" onClick={() => { game.tap("back"); back(); }} /></header>
          <div className="sounds">
            <Switch sign="music" label="Music" on={progress.music} onPress={() => { game.set({ music: !progress.music }); game.tap(); }} />
            <Switch sign="sound" label="Sound" on={progress.effects} onPress={() => { game.set({ effects: !progress.effects }); game.tap(); }} />
          </div>
          <div className="hands" role="radiogroup" aria-label="Bubble side"><b>Bubble side</b><Hand side="left" on={progress.side === "left"} onPress={side("left")} /><Hand side="right" on={progress.side === "right"} onPress={side("right")} /></div>
          <footer><button type="button" className="quiet" onClick={() => { game.tap(); setAsking(true); }}>Start over</button><small data-build-label>Build {buildId()}</small></footer>
        </Pane>
      )}
    </section>
  );
}
