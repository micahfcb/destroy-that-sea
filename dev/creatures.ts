/**
 * Test page for everything alive. Address parameters:
 *   cells  pictures side by side, separated by ";". Each is "kind:skin:view:pose", for example "shark:blue:front:jaw=0.5"
 *   deep   0 bright to 1 dark water      t  freeze the time at this second
 *   cols   pictures in one row           fine  size of the triangles, 1 is the middle tier
 *   spin   turntable
 * With `things`, `boss`, `events`, `show` or `real` the page shows the true game picture instead: see creatures-stage.ts.
 */
const q = new URLSearchParams(location.search), canvas = document.querySelector<HTMLCanvasElement>("#c")!;

if (["things", "boss", "events", "show", "real"].some((key) => q.has(key))) await (await import("./creatures-stage.ts")).stage(canvas, q);
else await import("./creatures-table.ts");
export {};
