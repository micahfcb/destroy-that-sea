/** All boss pictures. The next boss is one added file and one line in this list. */
import { Group } from "three";
import type { BossId, Tier } from "../../contract.ts";
import type { ScenePart } from "../parts.ts";
import { createGummywhale } from "./gummywhale/part.ts";
import { createPuffer } from "./puffer/part.ts";
import { createWalrus } from "./walrus/part.ts";
import { createRoboshark } from "./roboshark/part.ts";
import { createOctopus } from "./octopus/part.ts";
import { createEel } from "./eel/part.ts";
import type { BossView } from "./view.ts";

const BOSSES: Partial<Record<BossId, () => BossView>> = {
  puffer: createPuffer,
  gummywhale: createGummywhale,
  eel: createEel,
  octopus: createOctopus,
  walrus: createWalrus,
  roboshark: createRoboshark,
};

export function createBosses(): ScenePart[] {
  const group = new Group(), views = new Map<BossId, BossView>(), later = new Set<BossView>();
  group.name = "bosses";
  let tier: Tier = "mid";
  return [{
    group,
    async prepare(setup) {
      for (const id of setup.bosses) {
        if (!views.has(id) && BOSSES[id]) {
          const view = BOSSES[id]();
          view.setTier(tier);
          views.set(id, view);
          group.add(view.group);
          later.add(view);
          await view.prepare();
        }
        const view = views.get(id);
        if (view && later.has(view) && setup.atBoss !== undefined) { later.delete(view); await view.load(); }
      }
    },
    event(event, frame) {
      const { boss } = frame.swim;
      if (boss) views.get(boss.id)?.event?.(event, frame);
    },
    update(frame) {
      const { boss } = frame.swim;
      // The files of a boss are large, and it comes at the end. So the swim begins without them.
      if (!frame.show) for (const view of later) { later.delete(view); view.load().catch(() => {}); }
      for (const [id, view] of views) view.group.visible = boss?.id === id;
      if (boss) views.get(boss.id)?.update(boss, frame);
    },
    setTier(next) { tier = next; for (const view of views.values()) view.setTier(next); },
    dispose() { for (const view of views.values()) view.dispose(); views.clear(); later.clear(); },
  }];
}
