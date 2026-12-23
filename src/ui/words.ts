/** Every word of the game in one place. First-grade words, at most four in a line. */
import type { BossId, CityId, Goal } from "../contract.ts";
import type { End } from "../game/state.ts";
import type { Item } from "../game/shop.ts";

export const CITY: Record<CityId, string> = {
  beach: "Beach City", ice: "Ice City", pirate: "Pirate City", volcano: "Fire City", robot: "Robot City", candy: "Candy City",
  fireice: "Fire and Ice", candypirate: "Candy Pirates", robovolcano: "Robot Fire", crazy: "Crazy Sea",
};
export const BOSS: Record<BossId, string> = {
  puffer: "Big Puff", walrus: "Ice Tusk", octopus: "Captain Eight", eel: "Hot Eel", roboshark: "Robo Shark", gummywhale: "Gummy Whale",
};

/** What hit you, said in a funny way. The tip beside it is tipFor below. */
export function lostWords({ by, skin, boss }: Pick<End, "by" | "skin" | "boss">): string {
  if (boss) return "So close";
  if (by === "shark") return "Chomp";
  if (by === "whale") return "Big whale";
  if (by === "boat") return "Bonk";
  if (by === "fish") return skin === "puff" ? "Ouch, spiky" : "Fish kiss";
  return skin === "beachball" ? "Boing" : "Bump";
}

const ITEM: Record<string, string> = {
  flippers: "Flippers", bubbles: "Bubbles", "pet turtle": "Turtle", "pet dolphin": "Dolphin", "pet puffer": "Puff",
  "look wave": "Wave", "look coral": "Coral", "look mint": "Mint", "look sunny": "Sunny", "look berry": "Berry", "look storm": "Storm",
  "look shark": "Shark", "look astro": "Space", "look dino": "Dino", "look robot": "Robot",
  "bubbleLook clear": "Clear", "bubbleLook rainbow": "Rainbow", "bubbleLook gold": "Gold", "bubbleLook star": "Star", "bubbleLook heart": "Heart",
};
export const itemName = (item: Item): string => ITEM[item.id] ?? ITEM[`${item.kind} ${item.id}`] ?? item.id;
/** What it does, for the things that make a stronger swimmer. */
export const itemHelp = (item: Item): string =>
  ({ flippers: "Turn and swim faster", bubbles: "Trap animals faster", turtle: "Finds gold", dolphin: "Shoots too", puffer: "Stops one hit" })[item.id] ?? "";

/** A goal, at most four words. */
export const goalWords = ({ id, need }: Pick<Goal, "id" | "need">): string => ({
  arrive: "Get to the city", chain: `Pop ${need} at once`, clam: "Open the clam", hearts: `Keep ${need} ${need === 1 ? "heart" : "hearts"}`,
  chests: `Get ${need} ${need === 1 ? "chest" : "chests"}`, clever: `Make ${need} fish crash`, boss: "Beat the boss",
})[id];

/** The one trick of each boss, in words that fit between two tries. */
const BOSS_TIP: Record<BossId, string> = {
  puffer: "Shoot its open mouth", walrus: "Hide behind the ice", octopus: "Shoot the arms first",
  eel: "Shoot the crack above it", roboshark: "Shoot the blue rockets", gummywhale: "Shoot the open heart",
};

export const hitObstacle = (end: Pick<End, "by" | "boss">): boolean => !end.boss && (end.by === "hazard" || end.by === "gate");
const OBSTACLE_TIP: Readonly<Record<string, string>> = {
  crack: "Use the gap", split: "Use the gap", crust: "Use the gap", slider: "Use the gap",
  wreck: "Use the hole", wafer: "Use the hole",
  geyser: "Go around the steam", laser: "Wait, then swim", barrel: "Wait for the swing", rotor: "Swim between the blades",
};

/** What to do about the thing that won. */
export function tipFor({ by, skin, breathless, boss }: Pick<End, "by" | "skin" | "breathless" | "boss">): string {
  if (boss) return BOSS_TIP[boss.id];
  if (hitObstacle({ by, boss })) return OBSTACLE_TIP[skin] ?? "Go around";
  if (breathless) return "Save your bubbles for later";
  if (skin === "tiger") return "Shoot its side";
  if (by === "shark") return "Lead it into the rocks";
  if (skin === "puff") return "Shoot it from far away";
  if (skin === "angler") return "That gold is not real";
  if (skin === "ember") return "Do not shoot hot fish";
  if (by === "whale") return "Swim around the whale";
  if (by === "boat") return "Dive under boats";
  if (by === "fish") return "Bubbles stop fish";
  return "Look far ahead";
}
/** The rendered picture of who it was. A rock, a buoy and other things without a picture show the empty heart. */
const PORTRAITS = new Set(["fish-clown", "fish-tang", "fish-puff", "fish-angler", "shark-blue", "shark-tiger", "shark-hammer", "whale-hump", "boat-fisher", "boat-sail", "boat-speed", "boss-puffer", "boss-walrus", "boss-octopus", "boss-eel", "boss-roboshark", "boss-gummywhale"]);
export function culprit({ by, skin, boss }: Pick<End, "by" | "skin" | "boss">): string {
  const name = boss ? `boss-${boss.id}` : `${by}-${skin}`;
  return PORTRAITS.has(name) ? name : "heart-empty";
}
