/** All boss pictures. The next boss is one added file and one line in this list. Only the first boss is here from the start. */
import { Group } from "three";
import type { BossId, Tier } from "../../contract.ts";
import { onDemand } from "../onDemand.ts";
import type { ScenePart } from "../parts.ts";
import { createPuffer } from "./puffer/part.ts";
import type { BossView } from "./view.ts";

const makers = onDemand<BossId, () => BossView>("boss", { puffer: createPuffer }, {
  gummywhale: () => import("./gummywhale/part.ts").then((m) => m.createGummywhale),
  eel: () => import("./eel/part.ts").then((m) => m.createEel),
  octopus: () => import("./octopus/part.ts").then((m) => m.createOctopus),
  walrus: () => import("./walrus/part.ts").then((m) => m.createWalrus),
  roboshark: () => import("./roboshark/part.ts").then((m) => m.createRoboshark),
});

export function createBosses(): ScenePart[] {
  const group = new Group(), views = new Map<BossId, BossView>(), later = new Set<BossView>();
  /** Bosses of this swim whose code did not come. */
  const missing = new Set<BossId>();
  group.name = "bosses";
  let tier: Tier = "mid", busy = false;
  /** A boss without its own picture borrows the puffer, so there is always something to see and to aim at. */
  const viewOf = (id: BossId) => views.get(id) ?? views.get("puffer");

  /** Makes the view of a boss. False when its code is not to be had. */
  async function add(id: BossId): Promise<boolean> {
    if (views.has(id)) return true;
    const make = await makers.load(id);
    if (!make) return false;
    const view = make();
    view.setTier(tier);
    view.group.visible = false;
    group.add(view.group);
    await view.prepare();
    views.set(id, view);
    later.add(view);
    return true;
  }
  /** Once more while the swim runs: the boss comes at its end. */
  async function again() {
    busy = true;
    for (const id of [...missing]) { missing.delete(id); await add(id); }
    busy = false;
  }

  return [{
    group,
    async prepare(setup) {
      missing.clear();
      for (const id of setup.bosses) {
        if (!(await add(id))) { missing.add(id); await add("puffer"); }
        const view = viewOf(id);
        if (view && later.has(view) && setup.atBoss !== undefined) { later.delete(view); await view.load(); }
      }
    },
    event(event, frame) {
      const { boss } = frame.swim;
      if (boss) viewOf(boss.id)?.event?.(event, frame);
    },
    update(frame) {
      const { boss } = frame.swim;
      // The files of a boss are large, and it comes at the end. So the swim begins without them.
      if (!frame.show) for (const view of later) { later.delete(view); view.load().catch(() => {}); }
      if (!frame.show && !boss && missing.size && !busy) again().catch((error) => { busy = false; console.warn("boss:", error); });
      const now = boss && viewOf(boss.id);
      for (const view of views.values()) view.group.visible = view === now;
      if (boss) now?.update(boss, frame);
    },
    setTier(next) { tier = next; for (const view of views.values()) view.setTier(next); },
    dispose() { for (const view of views.values()) view.dispose(); views.clear(); later.clear(); },
  }];
}
