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
  chests: `Get ${need} ${need === 1 ? "chest" : "chests"}`, clever: `Do ${need} ${need === 1 ? "trick" : "tricks"}`, boss: "Beat the boss",
})[id];

export const hitObstacle = (end: Pick<End, "by" | "boss">): boolean => !end.boss && (end.by === "hazard" || end.by === "gate");
type Escape = "across" | "through" | "wait" | "around" | "under";
export type ObstacleShape = "gap" | "hole" | "vent" | "laser" | "rotor" | "barrel" | "ridge" | "iceberg" | "icicle"
  | "board" | "buoy" | "ball" | "mast" | "net" | "gate" | "jar" | "jelly" | "stream" | "lollipop";
type Obstacle = { shape: ObstacleShape; escape: Escape; tip: string };
const gap: Obstacle = { shape: "gap", escape: "across", tip: "Use the gap" };
const hole: Obstacle = { shape: "hole", escape: "through", tip: "Use the hole" };
const vent: Obstacle = { shape: "vent", escape: "around", tip: "Swim around it" };
const goAround = (shape: ObstacleShape): Obstacle => ({ shape, escape: "around", tip: "Swim around it" });
const OBSTACLES: Readonly<Record<string, Obstacle>> = {
  crack: gap, split: gap, crust: gap, slider: gap, sandbank: gap, wreck: hole, wafer: hole,
  geyser: vent, fizz: vent, smoke: vent,
  // The swimmer never stops, so the answer is the bar that is off, not waiting.
  laser: { shape: "laser", escape: "across", tip: "Use the gap" },
  barrel: { shape: "barrel", escape: "wait", tip: "Swim around it" },
  rotor: { shape: "rotor", escape: "through", tip: "Go between" },
  surfboard: { shape: "board", escape: "under", tip: "Swim under it" },
  current: goAround("stream"), heatStream: goAround("stream"), syrup: goAround("stream"),
  ridge: goAround("ridge"), rock: goAround("ridge"), iceberg: goAround("iceberg"), icicle: goAround("icicle"),
  buoy: goAround("buoy"), beachball: goAround("ball"), cannonball: goAround("ball"), mast: goAround("mast"),
  net: goAround("net"), jelly: goAround("jelly"), lollipop: goAround("lollipop"),
  lock: goAround("gate"), door: goAround("gate"), jar: goAround("jar"),
};
export const obstacleSkin = (skin: string): string => Object.hasOwn(OBSTACLES, skin) ? skin : "ridge";
export const obstacleFor = (skin: string): Obstacle => OBSTACLES[obstacleSkin(skin)];

/** What to do about the thing that won. */
export function tipFor({ by, skin, breathless, boss }: Pick<End, "by" | "skin" | "breathless" | "boss">): string {
  if (boss) return "Move, then shoot";
  if (hitObstacle({ by, boss })) return obstacleFor(skin).tip;
  if (breathless) return "Save some bubbles";
  if (skin === "tiger") return "Shoot its side";
  if (by === "shark") return "Find a rock";
  if (skin === "puff") return "Shoot from far";
  if (skin === "angler") return "Dodge fake gold";
  if (skin === "ember") return "Dodge hot fish";
  if (by === "whale") return "Swim around the whale";
  if (by === "boat") return "Dive under boats";
  if (by === "fish") return "Bubbles stop fish";
  return "Look far ahead";
}
/** The picture of what to do next time: a bubble for the boss or for a shark's side, or a rock to hide behind. */
export function answerTo({ by, skin, breathless, boss }: Pick<End, "by" | "skin" | "breathless" | "boss">): "bubble" | "ridge" | undefined {
  if (boss) return "bubble";
  if (breathless || by !== "shark") return undefined;
  return skin === "tiger" ? "bubble" : "ridge";
}
/** The rendered picture of who it was. A rock, a buoy and other things without a picture show the empty heart. */
const PORTRAITS = new Set(["fish-clown", "fish-tang", "fish-puff", "fish-angler", "shark-blue", "shark-tiger", "shark-hammer", "whale-hump", "boat-fisher", "boat-sail", "boat-speed", "boss-puffer", "boss-walrus", "boss-octopus", "boss-eel", "boss-roboshark", "boss-gummywhale"]);
export function culprit({ by, skin, boss }: Pick<End, "by" | "skin" | "boss">): string {
  const name = boss ? `boss-${boss.id}` : `${by}-${skin}`;
  return PORTRAITS.has(name) ? name : "heart-empty";
}
