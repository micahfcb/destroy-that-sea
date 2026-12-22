import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { createGame } from "./game/game.ts";
import { askToKeepStorage } from "./shell.js";
import "./styles/index.css";

askToKeepStorage();
const game = createGame();
/**
 * For the checkers, from the console: `__sea.stats()` gives the screen, the phase, frame times and draw calls.
 * `__sea.jump(0.6)`, `__sea.jump("boss")` and `__sea.jump("shop")` go straight to a place or a screen.
 */
Object.assign(window, { __sea: { stats: game.probe, jump: game.jump, progress: () => game.box.get().progress } });
createRoot(document.getElementById("root")!).render(<App game={game} />);
