/** All boss pictures. The next boss is one added file and one line in this list. */
import { Group } from "three";
import type { BossId, Tier } from "../../contract.ts";
import type { ScenePart } from "../parts.ts";
import { createPuffer } from "./puffer/part.ts";
import type { BossView } from "./view.ts";

const BOSSES: Partial<Record<BossId, () => BossView>> = {
  puffer: createPuffer,
};

export function createBosses(): ScenePart[] {
  const group = new Group(), views = new Map<BossId, BossView>();
  group.name = "bosses";
  let tier: Tier = "mid";
  return [{
    group,
    prepare(setup) {
      for (const id of setup.bosses) {
        if (views.has(id) || !BOSSES[id]) continue;
        const view = BOSSES[id]();
        view.setTier(tier);
        views.set(id, view);
        group.add(view.group);
      }
    },
    event(event, frame) {
      const { boss } = frame.swim;
      if (boss) views.get(boss.id)?.event?.(event, frame);
    },
    update(frame) {
      const { boss } = frame.swim;
      for (const [id, view] of views) view.group.visible = boss?.id === id;
      if (boss) views.get(boss.id)?.update(boss, frame);
    },
    setTier(next) { tier = next; for (const view of views.values()) view.setTier(next); },
    dispose() { for (const view of views.values()) view.dispose(); views.clear(); },
  }];
}
