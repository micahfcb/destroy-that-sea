/** All bosses. A new boss is one file and one line in this list. */
import type { BossId } from "../../contract.ts";
import { eel } from "./eel.ts";
import { gummywhale } from "./gummywhale.ts";
import { octopus } from "./octopus.ts";
import { puffer } from "./puffer.ts";
import { roboshark } from "./roboshark.ts";
import type { BossRules } from "./types.ts";
import { walrus } from "./walrus.ts";

const all: readonly BossRules[] = [
  puffer, walrus, octopus, eel, roboshark, gummywhale,
];

export const BOSSES: Partial<Record<BossId, BossRules>> = Object.fromEntries(all.map((b) => [b.id, b]));
