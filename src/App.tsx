import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Game } from "./game/game.ts";
import { Arrival } from "./ui/Arrival.tsx";
import { Dive } from "./ui/Dive.tsx";
import { Lost } from "./ui/Lost.tsx";
import { Pause } from "./ui/Pause.tsx";
import { Play } from "./ui/Play.tsx";
import { Ready } from "./ui/Ready.tsx";
import { Settings } from "./ui/Settings.tsx";
import { Shop } from "./ui/Shop.tsx";
import { Sorry } from "./ui/Sorry.tsx";
import { Title } from "./ui/Title.tsx";
import { Voyage } from "./ui/Voyage.tsx";

function Screens({ game }: { game: Game }) {
  const { screen, before, paused, progress, setup, loading, end, opened } = useSyncExternalStore(game.box.subscribe, game.box.get);
  switch (screen) {
    case "title": return <Title game={game} />;
    case "map": return <Voyage game={game} progress={progress} opened={opened} />;
    case "shop": return <Shop game={game} progress={progress} />;
    case "settings": return <Settings game={game} progress={progress} back={() => game.go(before)} />;
    case "ready": return setup && <Ready game={game} setup={setup} loading={loading} />;
    case "play": return setup && <><Play game={game} setup={setup} goals={game.goals(setup)} progress={progress} frozen={paused} />{paused && <Pause game={game} goals={game.running() ?? game.goals(setup)} progress={progress} />}</>;
    case "lost": return end && <Lost game={game} end={end} />;
    case "arrival": return end && <Arrival game={game} end={end} progress={progress} />;
    case "sorry": return <Sorry />;
  }
}

export function App({ game }: { game: Game }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => game.start(canvas.current!), [game]);
  return (
    <>
      <canvas ref={canvas} className="picture" aria-hidden="true" />
      <Screens game={game} />
      <Dive game={game} />
    </>
  );
}
