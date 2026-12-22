/**
 * What the shop can sell for the swimmer and the bubbles. Only ids and plain facts, no Three.js, so that the
 * screens and the shop can import it. Looks never change how strong the swimmer is.
 */
export type SwimLook = {
  id: string;
  /** Short word for the shop. */
  name: string;
  /** Funny suits cost more than plain kids. */
  suit: boolean;
};

export const LOOKS: readonly SwimLook[] = [
  { id: "wave", name: "Wave", suit: false },
  { id: "coral", name: "Coral", suit: false },
  { id: "mint", name: "Mint", suit: false },
  { id: "sunny", name: "Sunny", suit: false },
  { id: "berry", name: "Berry", suit: false },
  { id: "storm", name: "Storm", suit: false },
  { id: "shark", name: "Shark", suit: true },
  { id: "astro", name: "Astro", suit: true },
  { id: "dino", name: "Dino", suit: true },
  { id: "robot", name: "Robot", suit: true },
];
export const FIRST_LOOK = "wave";

export const BUBBLE_LOOKS: readonly { id: string; name: string }[] = [
  { id: "clear", name: "Clear" },
  { id: "rainbow", name: "Rainbow" },
  { id: "gold", name: "Gold" },
  { id: "star", name: "Star" },
  { id: "heart", name: "Heart" },
];
export const FIRST_BUBBLE = "clear";
