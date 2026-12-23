/**
 * What glass shows: the sea behind it, softened and a little bent. The browser's own blur over a moving
 * 3D picture is too slow for a weak tablet. Here the whole picture is copied once, very small, and each
 * piece of glass takes its part from that copy. Stretching it back is the blur.
 */
const WIDE = 72;
/** Glass gathers light from a little beyond its own edge. */
const BEND = 1.22;
/** Pictures between two copies. The eye does not miss them behind glass. */
const EVERY = 5;

type Pane = { canvas: HTMLCanvasElement; x: number; y: number; w: number; h: number };
const panes = new Set<Pane>();
const small = document.createElement("canvas");
let count = 0, fresh = false;

/** The place inside the stage, also while the stage lies on its side. */
function measure(pane: Pane) {
  let x = 0, y = 0;
  for (let at: HTMLElement | null = pane.canvas; at && at.id !== "root"; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft - at.scrollLeft;
    y += at.offsetTop - at.scrollTop;
  }
  Object.assign(pane, { x, y, w: pane.canvas.offsetWidth, h: pane.canvas.offsetHeight });
}

function paint(pane: Pane, stageW: number) {
  const { canvas, w, h } = pane, scale = small.width / stageW;
  if (!w || !h) return;
  const cw = Math.max(8, Math.round(w / 5)), ch = Math.max(8, Math.round(h / 5));
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  const g = canvas.getContext("2d", { alpha: false })!;
  g.imageSmoothingQuality = "high";
  const sw = Math.min(small.width, w * BEND * scale), sh = Math.min(small.height, h * BEND * scale);
  const sx = Math.max(0, Math.min(small.width - sw, (pane.x + w / 2) * scale - sw / 2)), sy = Math.max(0, Math.min(small.height - sh, (pane.y + h / 2) * scale - sh / 2));
  g.drawImage(small, sx, sy, sw, sh, 0, 0, cw, ch);
}

/** Connects the canvas inside a piece of glass. Returns the disconnect function. */
export function addGlass(canvas: HTMLCanvasElement): () => void {
  const pane: Pane = { canvas, x: 0, y: 0, w: 0, h: 0 };
  panes.add(pane);
  fresh = true;
  return () => { panes.delete(pane); };
}

/** Call right after the picture was drawn, in the same task: later its pixels are gone. */
export function lookThrough(picture: HTMLCanvasElement): void {
  if (!panes.size || (!fresh && count++ % EVERY)) return;
  const stageW = picture.clientWidth || 1, tall = Math.round((WIDE * (picture.clientHeight || 1)) / stageW);
  if (small.width !== WIDE || small.height !== tall) { small.width = WIDE; small.height = tall; }
  const g = small.getContext("2d", { alpha: false })!;
  g.imageSmoothingQuality = "medium";
  g.drawImage(picture, 0, 0, WIDE, tall);
  for (const pane of panes) {
    measure(pane);
    paint(pane, stageW);
  }
  fresh = false;
}
