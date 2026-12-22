/**
 * What money can buy. Pure functions over Progress. The names of the looks match
 * src/scene/creatures/looks.ts (a test compares them), but nothing here depends on the picture.
 */
import type { PetId, Progress } from "../contract.ts";

export type ItemKind = "flippers" | "bubbles" | "pet" | "look" | "bubbleLook";
export type Item = {
  id: string;
  kind: ItemKind;
  /** The price, or the price of the first level. priceOf gives the price for this player now. */
  price: number;
  /** Prices of all levels, for flippers and bubbles. */
  levels?: readonly number[];
};

const upgrade = (id: "flippers" | "bubbles", levels: readonly number[]): Item => ({ id, kind: id, price: levels[0], levels });
const pet = (id: PetId, price: number): Item => ({ id, kind: "pet", price });
const look = (id: string, price: number): Item => ({ id, kind: "look", price });
const bubbleLook = (id: string, price: number): Item => ({ id, kind: "bubbleLook", price });

/** Every item. Ids are unique within a kind: "puffer" is a pet, "shark" and "robot" are suits. */
export const ITEMS: readonly Item[] = [
  upgrade("flippers", [80, 300, 700]),
  upgrade("bubbles", [80, 300, 700]),
  pet("turtle", 250), pet("dolphin", 450), pet("puffer", 700),
  // Ordinary swimmers are free, so everyone can pick someone like themselves.
  look("wave", 0), look("coral", 0), look("mint", 0), look("sunny", 0), look("berry", 0), look("storm", 0),
  look("shark", 200), look("astro", 300), look("dino", 400), look("robot", 600),
  bubbleLook("clear", 0), bubbleLook("rainbow", 80), bubbleLook("gold", 150), bubbleLook("star", 250), bubbleLook("heart", 250),
];

const idsOf = (kind: ItemKind): string[] => ITEMS.filter((i) => i.kind === kind).map((i) => i.id);
export const LOOK_IDS: readonly string[] = idsOf("look");
export const BUBBLE_LOOK_IDS: readonly string[] = idsOf("bubbleLook");
export const PET_IDS = idsOf("pet") as readonly PetId[];
export const FREE_LOOKS: readonly string[] = ITEMS.filter((i) => (i.kind === "look" || i.kind === "bubbleLook") && i.price === 0).map((i) => i.id);

/** The level that is owned of an upgrade, 0 to 3. */
export const levelOf = (p: Progress, item: Item): number => (item.kind === "flippers" || item.kind === "bubbles" ? p.upgrades[item.kind] : 0);

/** The price now, or null when there is nothing left to buy. */
export function priceOf(p: Progress, item: Item): number | null {
  if (item.levels) return item.levels[levelOf(p, item)] ?? null;
  return owned(p, item) ? null : item.price;
}

/** For an upgrade: every level is bought. */
export function owned(p: Progress, item: Item): boolean {
  if (item.levels) return levelOf(p, item) >= item.levels.length;
  return item.kind === "pet" ? p.pets.includes(item.id as PetId) : p.looks.includes(item.id);
}

export function canBuy(p: Progress, item: Item): boolean {
  const price = priceOf(p, item);
  return price !== null && p.money >= price;
}

/** Buys and puts it on. Returns p unchanged without enough money. */
export function buy(p: Progress, item: Item): Progress {
  const price = priceOf(p, item);
  if (price === null || p.money < price) return p;
  const paid = { ...p, money: p.money - price };
  if (item.kind === "flippers" || item.kind === "bubbles") {
    return { ...paid, upgrades: { ...p.upgrades, [item.kind]: p.upgrades[item.kind] + 1 } };
  }
  if (item.kind === "pet") return wear({ ...paid, pets: [...p.pets, item.id as PetId] }, item);
  return wear({ ...paid, looks: [...p.looks, item.id] }, item);
}

/** Puts on something that is owned. A pet that is already out goes home. */
export function wear(p: Progress, item: Item): Progress {
  if (!owned(p, item)) return p;
  if (item.kind === "pet") return { ...p, pet: p.pet === item.id ? null : (item.id as PetId) };
  if (item.kind === "look") return { ...p, look: item.id };
  if (item.kind === "bubbleLook") return { ...p, bubbleLook: item.id };
  return p;
}
