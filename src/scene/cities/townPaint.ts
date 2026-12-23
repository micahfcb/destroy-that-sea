/**
 * Fronts of houses, painted once while the game loads: windows with frames, shutters and people's lamps behind them, shop
 * windows, roof tiles, awnings. Eight by eight pictures in one map. Alpha says what shines at night. So a house needs one
 * square per window and still has depth, and the whole town is one material.
 */
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RGBAFormat, SRGBColorSpace } from "three";
import { between, pick, random, type Rand } from "../random.ts";

const CELL = 128, ROW = 8, SIZE = CELL * ROW;
/** Names of the pictures. Windows: four styles, eight evenings each. */
export const PAINT = { white: 0, plaster: 1, roof: 2, red: 3, teal: 4, yellow: 5, rail: 6, planks: 7, window: 8, shop: 40, sign: 48 } as const;
export const STYLES = 4, EVENINGS = 8;

type Pen = CanvasRenderingContext2D;
const css = (hex: number, alpha = 1) => `rgba(${hex >> 16},${(hex >> 8) & 255},${hex & 255},${alpha})`;
const gray = (v: number) => `rgb(${v * 255},${v * 255},${v * 255})`;

function pen() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  return canvas.getContext("2d", { willReadFrequently: true })!;
}

export function paintTown(sharp: number) {
  const color = pen(), shine = pen(), r = random(77);
  // Walls carry a little of the light of the street, so they never sink into the night.
  shine.fillStyle = "#2c2c2c";
  shine.fillRect(0, 0, SIZE, SIZE);
  /** Draws one picture with its own corner at 0, 0. Nothing leaves its square. */
  const cell = (index: number, wide: number, draw: (c: Pen, s: Pen) => void) => {
    for (const p of [color, shine]) { p.save(); p.beginPath(); p.rect((index % ROW) * CELL, Math.floor(index / ROW) * CELL, CELL * wide, CELL); p.clip(); p.translate((index % ROW) * CELL, Math.floor(index / ROW) * CELL); }
    draw(color, shine);
    for (const p of [color, shine]) p.restore();
  };
  const both = (c: Pen, s: Pen, x: number, y: number, w: number, h: number, paint: string | CanvasGradient, light: number) => { c.fillStyle = paint; c.fillRect(x, y, w, h); s.fillStyle = gray(light); s.fillRect(x, y, w, h); };
  /** Plaster with soft stains, darker under the ledge of the floor above. */
  const wall = (c: Pen) => {
    c.fillStyle = "#f4f0ea"; c.fillRect(0, 0, CELL, CELL);
    for (let i = 0; i < 26; i++) { c.fillStyle = r() < 0.5 ? css(0xffffff, 0.1) : css(0x8a7468, 0.05); c.beginPath(); c.ellipse(r() * CELL, r() * CELL, between(r, 8, 34), between(r, 4, 20), 0, 0, 7); c.fill(); }
    const top = c.createLinearGradient(0, 0, 0, 26);
    top.addColorStop(0, css(0x4a3850, 0.42)); top.addColorStop(1, css(0x4a3850, 0));
    c.fillStyle = top; c.fillRect(0, 0, CELL, 26);
    c.fillStyle = css(0xffffff, 0.5); c.fillRect(0, CELL - 5, CELL, 5);
  };

  cell(PAINT.white, 1, (c, s) => both(c, s, 0, 0, CELL, CELL, "#fff", 1));
  cell(PAINT.plaster, 1, wall);
  cell(PAINT.roof, 1, (c) => {
    c.fillStyle = "#b9aeb0"; c.fillRect(0, 0, CELL, CELL);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 9; x++) {
      const px = x * 16 + (y % 2) * 8, g = c.createLinearGradient(px, 0, px + 16, 0), v = between(r, 0.72, 1);
      g.addColorStop(0, gray(v * 0.55)); g.addColorStop(0.4, gray(v)); g.addColorStop(1, gray(v * 0.6));
      c.fillStyle = g; c.beginPath(); c.roundRect(px, y * 16 - 4, 16, 20, [0, 0, 8, 8]); c.fill();
    }
  });
  for (const [index, tone] of [[PAINT.red, 0xe8493f], [PAINT.teal, 0x1fa6a8], [PAINT.yellow, 0xf6b02e]]) cell(index, 1, (c) => {
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#fff8ec" : css(tone); c.fillRect((i * CELL) / 6, 0, CELL / 6 + 1, CELL); }
    const g = c.createLinearGradient(0, 0, 0, CELL);
    g.addColorStop(0, css(0x2a1830, 0.35)); g.addColorStop(0.5, css(0x2a1830, 0)); g.addColorStop(0.86, css(0x2a1830, 0)); g.addColorStop(0.88, css(0x2a1830, 0.25));
    c.fillStyle = g; c.fillRect(0, 0, CELL, CELL);
  });
  cell(PAINT.rail, 1, (c, s) => {
    both(c, s, 0, 0, CELL, CELL, "#5b4550", 0.12);
    for (let i = 0; i < 11; i++) { c.fillStyle = "#f6eee4"; c.fillRect(i * 12, 14, 5, CELL); }
    c.fillStyle = "#fffaf0"; c.fillRect(0, 0, CELL, 18); c.fillRect(0, CELL - 14, CELL, 14);
    // Flowers grow through the bars here and there.
    for (let i = 0; i < 16; i++) { c.fillStyle = css(pick(r, [0x3f8f4a, 0x57a84e, 0xf0507a, 0xffd34d])); c.beginPath(); c.arc(between(r, 6, 60), between(r, 60, 104), between(r, 4, 8), 0, 7); c.fill(); }
  });
  cell(PAINT.planks, 1, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = gray(between(r, 0.7, 1)); c.fillRect(0, i * 16, CELL, 15); c.fillStyle = "#4a3a34"; c.fillRect(0, i * 16 + 14, CELL, 2); } });

  /** The glass: an evening behind it. Light sits high in the room and falls off, and something stands in it. */
  const glass = (c: Pen, s: Pen, x: number, y: number, w: number, h: number, evening: number, rand: Rand) => {
    if (evening < 2) {
      // Nobody home: the glass mirrors the last light of the sky.
      const g = c.createLinearGradient(0, y, w * 0.3, y + h);
      g.addColorStop(0, "#c98aa0"); g.addColorStop(0.35, "#6a5f9c"); g.addColorStop(1, "#232f5c");
      both(c, s, x, y, w, h, g, 0.1);
      return;
    }
    const [high, low, power] = ([["#ffe9b0", "#f09a3c", 1], ["#ffd98a", "#d9782c", 0.85], ["#ffc06a", "#a8501e", 0.55], ["#fff0cf", "#ffb65c", 0.95], ["#ffcf8a", "#b05c34", 0.7], ["#bfe6ff", "#5a7ad0", 0.5]] as const)[evening - 2];
    const g = c.createRadialGradient(x + w * between(rand, 0.3, 0.7), y + h * 0.22, 2, x + w / 2, y + h * 0.4, h * 0.95);
    g.addColorStop(0, high); g.addColorStop(1, low);
    both(c, s, x, y, w, h, g, power);
    const fade = s.createLinearGradient(0, y, 0, y + h);
    fade.addColorStop(0, css(0, 0)); fade.addColorStop(1, css(0, 0.5));
    s.fillStyle = fade; s.fillRect(x, y, w, h);
    if (evening === 3 || evening === 5) {
      // Curtains, drawn back.
      for (const side of [0, 1]) { c.fillStyle = css(0xfff2dc, 0.75); c.beginPath(); c.moveTo(x + side * w, y); c.lineTo(x + w * (side ? 0.58 : 0.42), y); c.quadraticCurveTo(x + w * (side ? 0.86 : 0.14), y + h * 0.55, x + side * w, y + h * 0.9); c.fill(); }
    } else if (evening === 4 || evening === 6) {
      // A blind that is half down.
      for (let i = 0; i < 7; i++) { c.fillStyle = css(0x6a3a22, 0.35); c.fillRect(x, y + i * h * 0.075, w, 3); }
      s.fillStyle = css(0, 0.35); s.fillRect(x, y, w, h * 0.5);
    } else {
      // A plant on the sill, or a lamp with its shade.
      c.fillStyle = css(0x4a2614, 0.7);
      if (rand() < 0.5) for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + w * 0.3 + i * 3, y + h * 0.74 - (i % 3) * 7, 4, 12, i - 3, 0, 7); c.fill(); } else { c.fillRect(x + w * 0.68, y + h * 0.6, 3, h * 0.4); c.beginPath(); c.moveTo(x + w * 0.58, y + h * 0.62); c.lineTo(x + w * 0.84, y + h * 0.62); c.lineTo(x + w * 0.76, y + h * 0.44); c.lineTo(x + w * 0.66, y + h * 0.44); c.fill(); }
    }
  };
  for (let style = 0; style < STYLES; style++) for (let evening = 0; evening < EVENINGS; evening++) cell(PAINT.window + style * EVENINGS + evening, 1, (c, s) => {
    wall(c);
    // 0 shutters, 1 round top, 2 wide glass with a door, 3 two narrow ones.
    const panes = ([[[40, 26, 48, 74]], [[36, 22, 56, 82]], [[16, 18, 96, 104]], [[20, 28, 34, 72], [74, 28, 34, 72]]] as const)[style];
    for (const [x, y, w, h] of panes) {
      c.fillStyle = css(0x3a2838, 0.45); c.fillRect(x - 7, y - 6, w + 14, h + 12);
      c.fillStyle = "#fffaf2"; c.fillRect(x - 6, y - 3, w + 12, h + 10);
      c.save(); s.save();
      if (style === 1) for (const p of [c, s]) { p.beginPath(); p.moveTo(x, y + h); p.lineTo(x, y + w / 2); p.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); p.lineTo(x + w, y + h); p.clip(); }
      glass(c, s, x, y, w, h, evening, r);
      c.restore(); s.restore();
      // The wall is thick: its upper edge throws a shadow on the glass.
      c.fillStyle = css(0x24142c, 0.4); c.fillRect(x, y, w, 7); c.fillRect(x, y, 4, h);
      for (const [bx, by, bw, bh] of [[x + w / 2 - 2, y, 4, h], [x, y + h * 0.4, w, 4], ...(style === 2 ? [[x + w / 4, y, 4, h], [x + (w * 3) / 4, y, 4, h]] : [])]) { c.fillStyle = "#e8dccb"; c.fillRect(bx, by, bw, bh); s.fillStyle = "#000"; s.fillRect(bx, by, bw, bh); }
      c.fillStyle = "#fff"; c.fillRect(x - 9, y + h + 5, w + 18, 6); c.fillStyle = css(0x3a2838, 0.35); c.fillRect(x - 7, y + h + 11, w + 14, 6);
      if (style === 0) for (const side of [x - 30, x + w + 6]) {
        const tone = pick(r, [0x2f7f8c, 0x3f8f6a, 0x35628f]);
        c.fillStyle = css(tone); c.fillRect(side, y - 3, 24, h + 8);
        for (let i = 0; i < 10; i++) { c.fillStyle = css(0x10202c, 0.35); c.fillRect(side + 3, y + 2 + i * 7.4, 18, 3); }
      }
    }
  });
  for (let i = 0; i < 8; i++) cell(PAINT.shop + i, 1, (c, s) => {
    wall(c);
    c.fillStyle = css(pick(r, [0x2c5a5e, 0x7a2f35, 0x3a4a78, 0x8a5a2c])); c.fillRect(4, 10, 120, 118);
    glass(c, s, 12, 20, 104, 88, 2 + (i % 2) * 3 - (i % 4 === 3 ? 1 : 0), r);
    // Shelves with small bright things, people in front of the light, a door in every second one.
    for (let shelf = 0; shelf < 2; shelf++) { c.fillStyle = css(0x5a2c14, 0.7); c.fillRect(12, 50 + shelf * 26, 104, 3); for (let k = 0; k < 9; k++) { c.fillStyle = css(pick(r, [0xff6a5a, 0x4ac0c8, 0xffe27a, 0xf59ac0, 0x7a3a1c]), 0.9); const h = between(r, 7, 16); c.fillRect(16 + k * 11, 50 + shelf * 26 - h, between(r, 4, 8), h); } }
    for (let k = 0; k < i % 3; k++) { const x = between(r, 24, 100); c.fillStyle = css(0x2c1420, 0.85); c.beginPath(); c.arc(x, 62, 7, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - 10, 70, 20, 50, 8); c.fill(); s.fillStyle = "#000"; s.fillRect(x - 9, 56, 18, 52); }
    c.fillStyle = "#f4e4cc"; c.fillRect(i % 2 ? 60 : 36, 20, 4, 88); c.fillRect(8, 16, 112, 5);
  });
  cell(PAINT.sign, 4, (c, s) => {
    both(c, s, 0, 0, CELL * 4, CELL, "#3a2440", 0);
    for (const p of [c, s]) { p.font = "900 104px ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif"; p.textAlign = "center"; p.textBaseline = "middle"; p.fillStyle = p === c ? "#ff9f6a" : "#fff"; p.fillText("HOTEL", CELL * 2, CELL * 0.54, CELL * 3.7); }
  });

  const data = color.getImageData(0, 0, SIZE, SIZE).data, light = shine.getImageData(0, 0, SIZE, SIZE).data;
  for (let i = 0; i < data.length; i += 4) data[i + 3] = light[i];
  const t = new DataTexture(new Uint8Array(data.buffer), SIZE, SIZE, RGBAFormat);
  t.colorSpace = SRGBColorSpace;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = sharp;
  t.needsUpdate = true;
  return t;
}

/** Corners of a picture: left, top, width, height. A little inside, so that no neighbor shows at the edge. */
export function paintAt(index: number, wide = 1): [number, number, number, number] {
  const gap = 1.5 / SIZE;
  return [(index % ROW) / ROW + gap, Math.floor(index / ROW) / ROW + gap, wide / ROW - 2 * gap, 1 / ROW - 2 * gap];
}
