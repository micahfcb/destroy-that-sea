/** Shows the loss and hint components at their real screen sizes with every obstacle supplied as a fixture. */
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import type { BossId, PlainCity, SwimSetup } from "../src/contract.ts";
import type { Game } from "../src/game/game.ts";
import type { HintId } from "../src/game/hints.ts";
import type { End } from "../src/game/state.ts";
import { HAZARDS } from "../src/sim/cities/index.ts";
import "../src/styles/index.css";
import { HintPicture } from "../src/ui/Hint.tsx";
import { Lost } from "../src/ui/Lost.tsx";
import { ObstacleArt, paintObstacleHint } from "../src/ui/ObstacleArt.tsx";
import { tipFor } from "../src/ui/words.ts";

const query = new URLSearchParams(location.search);
const small = query.get("size") === "844";
const loss = query.get("mode") !== "hint";
const [width, height] = small ? [844, 390] : [1280, 800];
const [tileW, tileH, cols] = loss ? small ? [306, 306, 6] : [489, 489, 4] : small ? [310, 161, 6] : [410, 229, 4];
const themes: PlainCity[] = ["beach", "ice", "pirate", "volcano", "robot", "candy"];
const HINT: Readonly<Partial<Record<string, HintId>>> = {
  crack: "gap", split: "gap", crust: "gap", slider: "gap", wreck: "hole", wafer: "hole",
  current: "stream", heatStream: "lift", fizz: "lift", geyser: "vent", laser: "laser", rotor: "rotor", lock: "lock", jar: "jar",
};
const style = document.createElement("style");
style.textContent = `
  html, body { position: static; height: auto; overflow: visible; background: #092437; }
  #review { display: grid; gap: 8px; padding: 12px; grid-template-columns: repeat(${cols}, ${tileW}px); }
  #review h1 { grid-column: 1 / -1; font-size: 28px; margin-bottom: 6px; }
  #review article { margin: 0; min-width: 0; }
  .review-name { font: 600 15px system-ui; margin: 7px 5px; }
  .review-crop { position: relative; overflow: hidden; width: ${tileW}px; height: ${tileH}px; border-radius: 6px; }
  .review-stage { container: stage / size; position: absolute; width: ${width}px; height: ${height}px;
    background: radial-gradient(ellipse at 48% 5%, #4ebabb, #136781 41%, #0c4261 66%, #0a293c); }
`;
document.head.append(style);

function Approach({ skin, theme, tip }: { skin: string; theme: PlainCity; tip: string }) {
  const root = useRef<HTMLDivElement>(null), id = HINT[skin];
  useLayoutEffect(() => {
    if (!id) return;
    const node = root.current!.querySelector<HTMLElement>(".hint")!;
    const lesson = id === "stream" || id === "lift" || id === "lock" || id === "jar" ? id : undefined;
    paintObstacleHint(node, skin, { lesson });
    node.classList.add("on");
  }, [id, skin]);
  return <div ref={root} className="screen play">
    {id ? <HintPicture id={id} shells={2} /> : <div className="hint hint-obstacle on"><span className="hint-art">
      <ObstacleArt skin={skin} theme={theme} />
    </span><b>{tip}</b></div>}
  </div>;
}

function Sample({ skin, theme, by }: { skin: string; theme: PlainCity; by?: End["by"] }) {
  const end: End = { skin, city: theme, money: 0, treasure: 0, far: .7, bestChain: 0, goals: [], breathless: false,
    boss: by === "boss" ? { id: skin as BossId, turn: 0 } : null, by: by ?? (skin === "door" || skin === "lock" || skin === "jar" ? "gate" : "hazard") };
  const setup: Pick<SwimSetup, "city" | "themes"> = { city: theme, themes: [theme] };
  const game = { box: { get: () => ({ setup, progress: { open: [theme] } }) } } as unknown as Game;
  const left = (tileW - width * (loss ? .43 : 1)) / 2;
  const top = loss ? (tileH - height) / 2 : small ? -58 : -80;
  const stage: CSSProperties = { left, top };
  const title = skin === "ridge" ? `${theme} ridge` : by ? `${skin} ${by}` : skin;
  return <article>
    <div className="review-crop"><div className="review-stage" style={stage}>
      {loss ? <Lost game={game} end={end} /> : <Approach skin={skin} theme={theme} tip={tipFor(end)} />}
    </div></div>
    <p className="review-name">{title}</p>
  </article>;
}

const skins = [...Object.keys(HAZARDS).filter((skin) => skin !== "ridge"), "door", "lock", "jar"].sort();
createRoot(document.querySelector("#review")!).render(<>
  <h1>{loss ? "Loss" : "Approach hint"} · {width} × {height}</h1>
  {skins.map((skin) => <Sample key={skin} skin={skin} theme="beach" />)}
  {themes.map((theme) => <Sample key={theme} skin="ridge" theme={theme} />)}
  {loss && ["blue", "tiger", "hammer"].map((skin) => <Sample key={skin} skin={skin} theme="beach" by="shark" />)}
  {loss && ["puffer", "octopus"].map((skin) => <Sample key={skin} skin={skin} theme="beach" by="boss" />)}
</>);
