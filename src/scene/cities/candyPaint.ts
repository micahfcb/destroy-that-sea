/**
 * Fronts of the pastry city: gingerbread and sponge with windows of clear sugar, in the same places of the map as the
 * pictures of `townPaint.ts`, so `Builder` can build with it. Alpha says what shines at night.
 */
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RGBAFormat, SRGBColorSpace } from "three";
import { between, pick, random } from "../random.ts";
import { EVENINGS, PAINT, STYLES } from "./townPaint.ts";

const CELL = 128, ROW = 8, SIZE = CELL * ROW;
type Pen = CanvasRenderingContext2D;
const css = (hex: number, alpha = 1) => `rgba(${hex >> 16},${(hex >> 8) & 255},${hex & 255},${alpha})`;
const gray = (v: number) => `rgb(${v * 255},${v * 255},${v * 255})`;
/** Boiled sugar with a lamp behind it. */
const GLASS = [0xff4a6a, 0xffb43a, 0x58e0a8, 0xffe07a, 0xb880ff, 0xff8a3c, 0x6ad0f0];

function pen() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  return canvas.getContext("2d", { willReadFrequently: true })!;
}

export function paintPastry(sharp: number) {
  const color = pen(), shine = pen(), r = random(31);
  shine.fillStyle = "#2c2c2c";
  shine.fillRect(0, 0, SIZE, SIZE);
  const cell = (index: number, wide: number, draw: (c: Pen, s: Pen) => void) => {
    for (const p of [color, shine]) { p.save(); p.beginPath(); p.rect((index % ROW) * CELL, Math.floor(index / ROW) * CELL, CELL * wide, CELL); p.clip(); p.translate((index % ROW) * CELL, Math.floor(index / ROW) * CELL); }
    draw(color, shine);
    for (const p of [color, shine]) p.restore();
  };
  /** Baked dough: pores and a darker crust, with a line of piped icing under the ledge above. */
  const dough = (c: Pen, s: Pen) => {
    c.fillStyle = "#f2e6d6"; c.fillRect(0, 0, CELL, CELL);
    for (let i = 0; i < 90; i++) { c.fillStyle = r() < 0.45 ? css(0xffffff, 0.16) : css(0x8a5230, 0.13); c.beginPath(); c.ellipse(r() * CELL, r() * CELL, between(r, 1, 7), between(r, 1, 5), r() * 3, 0, 7); c.fill(); }
    const top = c.createLinearGradient(0, 0, 0, 34);
    top.addColorStop(0, css(0x4a1c30, 0.5)); top.addColorStop(1, css(0x4a1c30, 0));
    c.fillStyle = top; c.fillRect(0, 0, CELL, 34);
    c.fillStyle = "#fffaf4"; s.fillStyle = gray(0.3);
    for (let i = 0; i < 9; i++) for (const p of [c, s]) { p.beginPath(); p.ellipse(i * 16, 5, 9, 8 + (i % 3) * 3, 0, 0, 7); p.fill(); }
  };
  cell(PAINT.white, 1, (c, s) => { c.fillStyle = s.fillStyle = "#fff"; c.fillRect(0, 0, CELL, CELL); s.fillRect(0, 0, CELL, CELL); });
  cell(PAINT.plaster, 1, dough);
  // Waffle: deep pockets with caramel in some of them.
  cell(PAINT.roof, 1, (c, s) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, CELL, CELL);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      const px = x * 25.6 + 3, py = y * 25.6 + 3, g = c.createLinearGradient(px, py, px + 20, py + 20), sweet = r() < 0.2;
      g.addColorStop(0, sweet ? "#b8682c" : "#b8988a"); g.addColorStop(1, sweet ? "#ffcf80" : "#ead4c4");
      c.fillStyle = g; c.beginPath(); c.roundRect(px, py, 19.6, 19.6, 4); c.fill();
      s.fillStyle = gray(sweet ? 0.45 : 0.2); s.fillRect(px, py, 19, 19);
    }
  });
  for (const [index, tone] of [[PAINT.red, 0xe0285e], [PAINT.teal, 0x1fc09a], [PAINT.yellow, 0xff9430]]) cell(index, 1, (c) => {
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#fff8ec" : css(tone); c.fillRect((i * CELL) / 6, 0, CELL / 6 + 1, CELL); }
    const g = c.createLinearGradient(0, 0, 0, CELL);
    g.addColorStop(0, css(0x3a1028, 0.35)); g.addColorStop(0.5, css(0x3a1028, 0)); g.addColorStop(1, css(0x3a1028, 0.25));
    c.fillStyle = g; c.fillRect(0, 0, CELL, CELL);
  });
  // A rail of piped rosettes.
  cell(PAINT.rail, 1, (c, s) => {
    c.fillStyle = "#6a2c40"; c.fillRect(0, 0, CELL, CELL); s.fillStyle = gray(0.12); s.fillRect(0, 0, CELL, CELL);
    c.fillStyle = "#fff6ec"; c.fillRect(0, CELL - 18, CELL, 18);
    for (let i = 0; i < 5; i++) { c.fillStyle = "#fff6ec"; c.fillRect(i * 26 + 7, 30, 11, CELL); c.beginPath(); c.arc(i * 26 + 12, 26, 13, 0, 7); c.fill(); c.fillStyle = css(pick(r, [0xe0285e, 0xffc23a, 0x1fc09a])); c.beginPath(); c.arc(i * 26 + 12, 20, 6, 0, 7); c.fill(); }
  });
  // Wafer: thin sheets with cream between.
  cell(PAINT.planks, 1, (c) => { for (let i = 0; i < 6; i++) { const y = i * 21.4; c.fillStyle = css(pick(r, [0xe0ae74, 0xd49a5c, 0xeabf88])); c.fillRect(0, y, CELL, 16); c.fillStyle = css(0x7a4a24, 0.4); for (let x = 0; x < 8; x++) c.fillRect(x * 16 + 13, y, 3, 16); c.fillStyle = "#fff0e2"; c.fillRect(0, y + 16, CELL, 5); } });

  /** Panes of colored sugar in icing. The lamp stands behind the middle. */
  const pane = (c: Pen, s: Pen, x: number, y: number, w: number, h: number, evening: number, seed: number) => {
    const lit = evening > 1, power = lit ? [1, 0.85, 0.65, 0.95, 0.75, 0.9][evening - 2] : 0.1, across = w > 70 ? 4 : 2, down = Math.max(2, Math.round((h / w) * across));
    for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) {
      const px = x + (i * w) / across, py = y + (j * h) / down, tone = GLASS[(seed + i * 2 + j * 3 + ((i * j) % 2)) % GLASS.length], off = Math.hypot((px + w / across / 2 - x - w / 2) / w, (py + h / down / 2 - y - h * 0.4) / h);
      c.fillStyle = css(tone); c.fillRect(px, py, w / across, h / down);
      c.fillStyle = lit ? css(0xfff2c0, Math.max(0, 0.72 - off * 1.1)) : css(0x3a1448, 0.62); c.fillRect(px, py, w / across, h / down);
      s.fillStyle = gray(power * (1 - 0.55 * off)); s.fillRect(px, py, w / across, h / down);
    }
    for (let i = 1; i < across; i++) for (const p of [c, s]) { p.fillStyle = p === c ? "#5a2630" : "#000"; p.fillRect(x + (i * w) / across - 1.5, y, 3, h); }
    for (let j = 1; j < down; j++) for (const p of [c, s]) { p.fillStyle = p === c ? "#5a2630" : "#000"; p.fillRect(x, y + (j * h) / down - 1.5, w, 3); }
  };
  for (let style = 0; style < STYLES; style++) for (let evening = 0; evening < EVENINGS; evening++) cell(PAINT.window + style * EVENINGS + evening, 1, (c, s) => {
    dough(c, s);
    // 0 round, 1 tall with a round top, 2 wide, 3 two narrow ones.
    const panes = ([[[34, 32, 60, 60]], [[36, 24, 56, 86]], [[14, 28, 100, 74]], [[20, 30, 34, 70], [74, 30, 34, 70]]] as const)[style];
    for (const [k, [x, y, w, h]] of panes.entries()) {
      const path = (p: Pen, grow: number) => {
        p.beginPath();
        if (style === 0) p.arc(x + w / 2, y + h / 2, w / 2 + grow, 0, 7);
        else { p.moveTo(x - grow, y + h + grow); p.lineTo(x - grow, y + w / 2); p.arc(x + w / 2, y + (style === 2 ? 22 : w / 2), w / 2 + grow, Math.PI, 0); if (style === 2) { p.beginPath(); p.roundRect(x - grow, y - grow, w + 2 * grow, h + 2 * grow, 16); } else p.lineTo(x + w + grow, y + h + grow); }
        p.closePath();
      };
      c.fillStyle = css(0x4a1c30, 0.4); path(c, 13); c.fill();
      // A thick frame of icing.
      c.fillStyle = "#fffaf4"; path(c, 9); c.fill();
      s.fillStyle = gray(0.35); path(s, 9); s.fill();
      c.save(); s.save(); path(c, 0); c.clip(); path(s, 0); s.clip();
      pane(c, s, x, y, w, h, evening, evening * 3 + style + k);
      c.fillStyle = css(0x2a0c20, 0.35); c.fillRect(x, y, w, 6);
      c.restore(); s.restore();
      if (style) { c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x - 12, y + h + 6, w + 24, 9, 4); c.fill(); }
    }
    for (let i = 0; i < 3; i++) { c.fillStyle = css(pick(r, GLASS)); c.beginPath(); c.arc(i % 2 ? 9 : 119, 36 + i * 32, 5, 0, 7); c.fill(); }
  });
  // Shops: sweets in rows of jars before a warm wall.
  for (let i = 0; i < 8; i++) cell(PAINT.shop + i, 1, (c, s) => {
    c.fillStyle = css(pick(r, [0x7a1c3c, 0x1c6a5a, 0x7a3a16, 0x4a2470])); c.fillRect(0, 0, CELL, CELL);
    const g = c.createLinearGradient(0, 18, 0, 112);
    g.addColorStop(0, "#fff0c0"); g.addColorStop(1, "#f0903c");
    c.fillStyle = g; c.beginPath(); c.roundRect(10, 16, 108, 94, 14); c.fill();
    s.fillStyle = gray(0.95); s.beginPath(); s.roundRect(10, 16, 108, 94, 14); s.fill();
    for (let shelf = 0; shelf < 3; shelf++) {
      const y = 48 + shelf * 26;
      for (let k = 0; k < 6; k++) { const h = between(r, 11, 19), tone = pick(r, GLASS); c.fillStyle = css(tone, 0.95); c.beginPath(); c.roundRect(16 + k * 16.5, y - h, 12, h, 4); c.fill(); c.fillStyle = css(0xffffff, 0.7); c.fillRect(18 + k * 16.5, y - h + 3, 2.5, h - 6); }
      c.fillStyle = css(0x6a3014); c.fillRect(10, y, 108, 3); s.fillStyle = gray(0.2); s.fillRect(10, y, 108, 3);
    }
    if (i % 3 === 1) { c.fillStyle = css(0x4a1830, 0.9); c.beginPath(); c.roundRect(44, 52, 40, 80, 18); c.fill(); s.fillStyle = gray(0.05); s.fillRect(44, 52, 40, 80); c.fillStyle = "#ffc23a"; c.beginPath(); c.arc(74, 92, 4, 0, 7); c.fill(); }
  });
  cell(PAINT.sign, 4, (c, s) => {
    c.fillStyle = "#4a1434"; c.fillRect(0, 0, CELL * 4, CELL); s.fillStyle = "#000"; s.fillRect(0, 0, CELL * 4, CELL);
    for (const p of [c, s]) { p.font = "900 104px ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif"; p.textAlign = "center"; p.textBaseline = "middle"; p.fillStyle = p === c ? "#ff9ab8" : "#fff"; p.fillText("SWEETS", CELL * 2, CELL * 0.54, CELL * 3.7); }
  });

  const data = color.getImageData(0, 0, SIZE, SIZE).data, light = shine.getImageData(0, 0, SIZE, SIZE).data;
  for (let i = 0; i < data.length; i += 4) data[i + 3] = light[i];
  const t = new DataTexture(new Uint8Array(data.buffer), SIZE, SIZE, RGBAFormat);
  t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = sharp; t.needsUpdate = true;
  return t;
}
