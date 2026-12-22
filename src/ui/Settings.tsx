import { useState } from "react";
import type { Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { buildId } from "../shell.js";
import { Icon, type IconName } from "./art/Icon.tsx";
import { Big, Coins, Round } from "./kit.tsx";

function Switch({ icon, label, on, onPress }: { icon: IconName; label: string; on: boolean; onPress(): void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={`switch ${on ? "on" : ""}`} onClick={onPress}>
      <Icon name={icon} off={!on} /><b>{label}</b><span className="slide"><i /></span>
    </button>
  );
}

/** A small tablet with the bubble button on one side. */
const Tablet = ({ side }: { side: "left" | "right" }) => (
  <svg viewBox="0 0 120 80" aria-hidden="true">
    <rect x="4" y="4" width="112" height="72" rx="14" fill="#071A45" /><rect x="11" y="11" width="98" height="58" rx="8" fill="url(#p-cyan)" />
    <path d="M11 34 q12 -8 24 0 t24 0 t24 0 t26 0 V61 a8 8 0 0 1 -8 8 H19 a8 8 0 0 1 -8 -8 Z" fill="#1559CC" />
    <circle cx={side === "left" ? 31 : 89} cy="50" r="14" fill="url(#p-orange)" stroke="#fff" strokeWidth="4" />
  </svg>
);

export function Settings({ game, progress, back }: { game: Game; progress: Progress; back(): void }) {
  const [asking, setAsking] = useState(false);
  return (
    <section className="screen over settings" role="dialog" aria-label="Settings">
      {asking ? (
        <div className="card ask">
          <h1>Start over?</h1>
          <p className="ask-lose"><Coins money={progress.money} /><Icon name="shop" /><Icon name="map" /></p>
          <p>All of it goes away.</p>
          <div className="row">
            <Big icon="back" className="huge" autoFocus onClick={() => { game.tap("back"); setAsking(false); }}>Keep It</Big>
            <button type="button" className="plain danger" onClick={() => { game.tap(); game.startOver(); }}>Start over</button>
          </div>
        </div>
      ) : (
        <div className="card">
          <h1>Settings</h1>
          <Round icon="cross" label="Close" className="close" onClick={() => { game.tap("back"); back(); }} />
          <div className="switches">
            <Switch icon="music" label="Music" on={progress.music} onPress={() => { game.set({ music: !progress.music }); game.tap(); }} />
            <Switch icon="sound" label="Sound" on={progress.effects} onPress={() => { game.set({ effects: !progress.effects }); game.tap(); }} />
            <div className="sides" role="radiogroup" aria-label="Bubble button side">
              <b>Bubble hand</b>
              {(["left", "right"] as const).map((side) => (
                <button key={side} type="button" role="radio" aria-checked={progress.side === side} aria-label={side} className={progress.side === side ? "on" : ""} onClick={() => { game.set({ side }); game.tap(); }}><Tablet side={side} /></button>
              ))}
            </div>
          </div>
          <footer><button type="button" className="plain" onClick={() => { game.tap(); setAsking(true); }}><Icon name="again" />Start over</button><small data-build-label>Build {buildId()}</small></footer>
        </div>
      )}
    </section>
  );
}
