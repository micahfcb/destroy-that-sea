import type { GameScene } from "../contract.ts";
import { createEngine } from "./engine.ts";
import type { ScenePart } from "./parts.ts";

/**
 * The parts that other folders build. A folder joins the picture when its index.ts exists and exports a function
 * that returns its parts: `createCreatures` or `createBosses`.
 */
const folders = import.meta.glob<Record<string, () => ScenePart[]>>(["./creatures/index.ts", "./bosses/index.ts"], { eager: true });

export async function createScene(canvas: HTMLCanvasElement): Promise<GameScene> {
  const parts = Object.values(folders).flatMap((folder) => Object.entries(folder).filter(([name]) => name.startsWith("create")).flatMap(([, create]) => create()));
  return createEngine(canvas, parts);
}
