/** All city looks. A new city is one line in the list. Only the beach is here from the start, the others come when they are wanted. */
import type { CityId } from "../../contract.ts";
import { onDemand } from "../onDemand.ts";
import { beach } from "./beach.ts";
import type { CityLook } from "./look.ts";

const looks = onDemand<CityId, CityLook>("city", { beach }, {
  pirate: () => import("./pirate.ts").then((m) => m.pirate),
  ice: () => import("./ice.ts").then((m) => m.ice),
  robot: () => import("./robot.ts").then((m) => m.robot),
  volcano: () => import("./volcano.ts").then((m) => m.volcano),
  candy: () => import("./candy.ts").then((m) => m.candy),
  fireice: () => import("./fireice.ts").then((m) => m.fireice),
  candypirate: () => import("./candypirate.ts").then((m) => m.candypirate),
  crazy: () => import("./crazy.ts").then((m) => m.crazy),
  robovolcano: () => import("./robovolcano.ts").then((m) => m.robovolcano),
});

/** Fetches a look. Never fails: a city without a look, or whose file does not come, borrows the beach. */
export const loadLook = looks.load;
/** The look when it is here, otherwise the beach, so every sea can be opened at any time. */
export const lookOf = (id: CityId): CityLook => looks.get(id) ?? beach;
/** Its own look is here. */
export const hasLook = (id: CityId) => looks.get(id) !== undefined;
/** It has a look of its own, here or not. */
export const knowsLook = looks.knows;
