/** Every word of the game in one place. First-grade words, at most four in a line. */
import type { BossId, CityId } from "../contract.ts";
import type { End } from "../game/state.ts";
import type { Item } from "../game/shop.ts";

export const CITY: Record<CityId, string> = {
  beach: "Beach City", ice: "Ice City", pirate: "Pirate City", volcano: "Fire City", robot: "Robot City", candy: "Candy City",
  fireice: "Fire and Ice", candypirate: "Candy Pirates", robovolcano: "Robot Fire", crazy: "Crazy Sea",
};
export const BOSS: Record<BossId, string> = {
  puffer: "Big Puff", walrus: "Ice Tusk", octopus: "Captain Eight", eel: "Hot Eel", roboshark: "Robo Shark", gummywhale: "Gummy Whale",
};

/** What hit you, said in a funny way. The tip beside it is in art/Tip.tsx. */
export function lostWords({ by, skin }: Pick<End, "by" | "skin">): string {
  if (by === "boss") return "So close!";
  if (by === "shark") return "Chomp!";
  if (by === "whale") return "Big whale!";
  if (by === "boat") return "Bonk!";
  if (by === "fish") return skin === "puff" ? "Ouch, spiky!" : "Fish kiss!";
  return skin === "beachball" ? "Boing!" : "Bump!";
}

const ITEM: Record<string, string> = {
  flippers: "Swim Fast", bubbles: "Big Bubbles", "pet turtle": "Turtle", "pet dolphin": "Dolphin", "pet puffer": "Puff",
  "look wave": "Wave", "look coral": "Coral", "look mint": "Mint", "look sunny": "Sunny", "look berry": "Berry", "look storm": "Storm",
  "look shark": "Shark", "look astro": "Space", "look dino": "Dino", "look robot": "Robot",
  "bubbleLook clear": "Clear", "bubbleLook rainbow": "Rainbow", "bubbleLook gold": "Gold", "bubbleLook star": "Star", "bubbleLook heart": "Heart",
};
export const itemName = (item: Item): string => ITEM[item.id] ?? ITEM[`${item.kind} ${item.id}`] ?? item.id;
/** What it does, for the things that make a stronger swimmer. */
export const itemHelp = (item: Item): string =>
  ({ flippers: "Get away fast!", bubbles: "Trap them fast!", turtle: "Finds gold", dolphin: "Shoots too", puffer: "Stops one hit" })[item.id] ?? "";
