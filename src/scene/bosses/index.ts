/** All boss pictures. The next boss is one added file and one line in this list. Only the first boss is here from the start. */
import { Group } from "three";
import type { BossId, Tier } from "../../contract.ts";
import { onDemand } from "../onDemand.ts";
import type { ScenePart } from "../parts.ts";
import { createPuffer } from "./puffer/part.ts";
import type { BossView } from "./view.ts";
import { releasePicture } from "../models.ts";

const makers = onDemand<BossId, () => BossView>("boss", { puffer: createPuffer }, {
  gummywhale: () => import("./gummywhale/part.ts").then((m) => m.createGummywhale),
  eel: () => import("./eel/part.ts").then((m) => m.createEel),
  octopus: () => import("./octopus/part.ts").then((m) => m.createOctopus),
  walrus: () => import("./walrus/part.ts").then((m) => m.createWalrus),
  roboshark: () => import("./roboshark/part.ts").then((m) => m.createRoboshark),
});

export function createBosses(): ScenePart[] {
  const group = new Group(), views = new Map<BossId, BossView>(), later = new Set<BossView>();
  const loads = new Map<BossView, Promise<void>>();
  /** Bosses of this swim whose code did not come. */
  const missing = new Set<BossId>();
  group.name = "bosses";
  let tier: Tier = "mid", busy = false, revision = 0;
  /** A boss without its own picture borrows the puffer, so there is always something to see and to aim at. */
  const viewOf = (id: BossId) => views.get(id) ?? views.get("puffer");

  /** Makes the view of a boss. False when its code is not to be had. */
  async function add(id: BossId, version = revision): Promise<boolean> {
    if (views.has(id)) return true;
    const make = await makers.load(id);
    if (!make) return false;
    const view = make();
    view.setTier(tier);
    view.group.visible = false;
    await view.prepare();
    if (version !== revision) { retire(view); return false; }
    group.add(view.group);
    views.set(id, view);
    later.add(view);
    return true;
  }
  function load(view: BossView): Promise<void> {
    const pending = loads.get(view);
    if (pending) return pending;
    later.delete(view);
    const work = view.load().catch((error: unknown) => { console.warn("boss:", error); });
    loads.set(view, work);
    void work.then(() => loads.delete(view));
    return work;
  }
  function retire(view: BossView) {
    group.remove(view.group);
    later.delete(view);
    const dispose = () => { view.dispose(); releasePicture(view.group); };
    const pending = loads.get(view);
    if (pending) void pending.then(dispose); else dispose();
  }
  function leaveSwim() {
    revision++;
    busy = false;
    missing.clear();
    for (const view of views.values()) retire(view);
    views.clear();
  }
  /** Once more while the swim runs: the boss comes at its end. */
  async function again() {
    const version = revision;
    busy = true;
    try {
      for (const id of [...missing]) {
        if (version !== revision) return;
        missing.delete(id);
        await add(id, version);
      }
    } finally { if (version === revision) busy = false; }
  }

  return [{
    group,
    leaveSwim,
    bossLoading: () => later.size > 0 || loads.size > 0,
    async finishBossArt() {
      if (missing.size && !busy) await again();
      const loading = [...later].map(load);
      await Promise.all([...loading, ...loads.values()]);
    },
    async prepare(setup) {
      revision++;
      busy = false;
      missing.clear();
      for (const [id, view] of views) {
        if (setup.bosses.includes(id)) continue;
        retire(view);
        views.delete(id);
      }
      for (const id of setup.bosses) {
        if (!(await add(id))) { missing.add(id); await add("puffer"); }
        const view = viewOf(id);
        if (!view || !later.has(view)) continue;
        if (setup.atBoss !== undefined) await load(view);
        // A return trip can fetch its art alongside the remaining warm-up work.
        else if (setup.first === false) void load(view);
      }
    },
    event(event, frame) {
      const { boss } = frame.swim;
      if (boss) viewOf(boss.id)?.event?.(event, frame);
    },
    update(frame) {
      const { boss } = frame.swim;
      // The files of a boss are large, and it comes at the end. So the swim begins without them.
      if (frame.warming) for (const view of later) void load(view);
      if (frame.warming && missing.size && !busy) again().catch((error) => { console.warn("boss:", error); });
      const now = boss && viewOf(boss.id);
      for (const view of views.values()) view.group.visible = view === now;
      if (boss) now?.update(boss, frame);
    },
    setTier(next) { tier = next; for (const view of views.values()) view.setTier(next); },
    dispose: leaveSwim,
  }];
}
