/** Code that a small tablet should not pay for at the start: each city and each boss is a file of its own, fetched when it is wanted. */

/** One line per entry: `ice: () => import("./ice.ts").then((m) => m.ice)`. */
export type Later<Id extends string, T> = Partial<Record<Id, () => Promise<T>>>;

/** Where the file of an `import()` lies. A failed import may stay failed in a browser for as long as the page lives, but a plain request can be repeated. */
const addressOf = (work: () => unknown) => /import\(\s*["'`]([^"'`]+)["'`]/.exec(String(work))?.[1];

const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
const offline = () => typeof navigator !== "undefined" && navigator.onLine === false;

async function bring<T>(work: () => Promise<T>): Promise<T> {
  const address = addressOf(work);
  for (let turn = 1; ; turn++) {
    try {
      if (offline()) throw new Error("The connection is offline");
      // The import then finds the file in the cache of the browser.
      if (address) { const answer = await fetch(new URL(address, import.meta.url)); if (!answer.ok) throw new Error(`${address}: ${answer.status}`); await answer.text(); }
      return await work();
    } catch (error) {
      if (turn === 3 || offline()) throw error;
      await pause(turn * 500);
    }
  }
}

export function onDemand<Id extends string, T>(what: string, start: Partial<Record<Id, T>>, later: Later<Id, T>) {
  const here = new Map(Object.entries(start) as [Id, T][]), coming = new Map<Id, Promise<T | null>>();
  return {
    /** There is such an entry, here or not. */
    knows: (id: Id) => here.has(id) || id in later,
    get: (id: Id) => here.get(id),
    /** Null when the file does not come after three tries, or when there is no such entry. A later call tries again. */
    load(id: Id): Promise<T | null> {
      const ready = here.get(id), work = later[id];
      if (ready || !work) return Promise.resolve(ready ?? null);
      if (offline()) return Promise.resolve(null);
      let way = coming.get(id);
      if (!way) {
        way = bring(work).then((one) => { here.set(id, one); return one; }, (error) => { console.warn(`${what} ${id} did not load:`, error); return null; });
        coming.set(id, way);
        void way.then(() => coming.delete(id));
      }
      return way;
    },
  };
}
