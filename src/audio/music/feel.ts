import type { BossId, Swim, Thing } from "../../contract.ts";
import { CHASES } from "./chase.ts";

/** The arrangement that follows the swim. */
export type Dress = "menu" | "sun" | "deep" | "intro" | "boss" | "city" | "rest";
export type Feel = {
  dress: Dress;
  /** 0 to 1, from the swim. */
  gloom: number;
  /** 0 to 1, how close and how angry the nearest danger is. */
  danger: number;
  /** Boss stage, 0 to 2. */
  stage: number;
  boss?: BossId;
};

/** The deep arrangement begins here and ends a little lower, so that it never flickers between both. */
const DARK_AT = 0.5, BRIGHT_AT = 0.4;

export function dressFor(swim: Swim | null, now: Dress): Dress {
  if (!swim) return "menu";
  switch (swim.phase) {
    case "bossIntro": return "intro";
    case "boss": return "boss";
    case "bossOut": case "arrival": return "city";
    case "lost": return "rest";
    default: return swim.gloom > (now === "deep" ? BRIGHT_AT : DARK_AT) ? "deep" : "sun";
  }
}

function threat(t: Thing): number {
  if (t.mood === "trapped" || t.mood === "gone") return 0;
  const excited = t.mood === "warn" || t.mood === "attack" || t.mood === "angry";
  if (t.kind === "shark") return excited ? 1 : 0.6;
  if (t.kind === "whale") return 0.6;
  return (t.kind === "hazard" || t.kind === "boat") && excited ? 0.5 : 0;
}

/** Reads every thing in the swim, so it is called a few times a second and not every frame. */
export function dangerNear(swim: Swim): number {
  const me = swim.me;
  let most = 0;
  for (const t of swim.things) {
    const worth = threat(t);
    if (!worth) continue;
    const ahead = t.z - me.z;
    if (ahead < -4 || ahead > 60) continue;
    most = Math.max(most, worth * Math.min(1, 1.25 - Math.max(0, ahead) / 60));
  }
  return most;
}

export function tempoFor(feel: Feel, sunny: number): number {
  switch (feel.dress) {
    case "menu": return sunny * 0.9;
    case "sun": return sunny - 10 * feel.gloom;
    case "deep": return sunny * 0.92 + 7 * feel.danger;
    case "intro": return CHASES[feel.boss ?? "puffer"].tempo - 6;
    case "boss": return CHASES[feel.boss ?? "puffer"].tempo + 7 * feel.stage;
    case "city": return Math.max(108, sunny - 6);
    case "rest": return 84;
  }
}
