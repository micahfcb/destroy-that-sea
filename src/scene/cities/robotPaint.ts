/**
 * Fronts of the robot city, painted once: seven bands in one map, each repeats sideways. Alpha says what shines at night.
 * So a round tower is one strip of band around a few rings, and the whole city is one material.
 */
import { ClampToEdgeWrapping, DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat, SRGBColorSpace } from "three";
import { between, pick, random } from "../random.ts";

const SIZE = 1024;
/** Top and height of each band in pixels. */
const ROWS = { plain: [0, 64], steel: [64, 128], rooms: [192, 256], ribbon: [448, 256], fins: [704, 192], line: [896, 64], dome: [960, 64] } as const;
export type Band = keyof typeof ROWS;
/** v at the lower and the upper edge of a band, a little inside. */
export const bandAt = (band: Band): [number, number] => { const [y, h] = ROWS[band]; return [(y + h - 2) / SIZE, (y + 2) / SIZE]; };

const css = (hex: number, alpha = 1) => `rgba(${hex >> 16},${(hex >> 8) & 255},${hex & 255},${alpha})`;
const gray = (v: number) => `rgb(${v * 255},${v * 255},${v * 255})`;
function pen() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  return canvas.getContext("2d", { willReadFrequently: true })!;
}

export function paintRobotCity(sharp: number) {
  const c = pen(), s = pen(), r = random(404);
  const both = (x: number, y: number, w: number, h: number, paint: string | CanvasGradient, light: number) => { c.fillStyle = paint; c.fillRect(x, y, w, h); s.fillStyle = gray(light); s.fillRect(x, y, w, h); };
  const down = (y: number, h: number, stops: [number, string][]) => { const g = c.createLinearGradient(0, y, 0, y + h); for (const [at, tone] of stops) g.addColorStop(at, tone); return g; };
  both(0, 0, SIZE, SIZE, "#fff", 1);

  // Metal in large plates, with seams and bolts.
  let [y, h] = ROWS.steel as readonly [number, number];
  both(0, y, SIZE, h, "#c4ccd6", 0.05);
  for (let x = 0; x < SIZE; x += 64) for (let j = 0; j < 2; j++) {
    const v = between(r, 0.7, 0.95);
    both(x, y + j * 64, 63, 62, gray(v), 0.05);
    c.fillStyle = css(0xffffff, 0.4); c.fillRect(x, y + j * 64, 63, 3);
    c.fillStyle = css(0x202a40, 0.5); c.fillRect(x + 60, y + j * 64, 4, 64); c.fillRect(x, y + j * 64 + 60, 64, 4);
    if (r() < 0.3) both(x + 14, y + j * 64 + 26, 34, 7, "#d8fbff", 0.9);
  }

  // Rooms: eight floors with sixteen windows. Light comes in groups, and some of it is magenta.
  [y, h] = ROWS.rooms;
  both(0, y, SIZE, h, "#7c88a0", 0.05);
  for (let j = 0; j < 8; j++) {
    const top = y + j * 32;
    both(0, top, SIZE, 7, "#e4ecf4", 0.1);
    c.fillStyle = css(0x101830, 0.45); c.fillRect(0, top + 7, SIZE, 4);
    let on = 0, tone = 0xffffff;
    for (let i = 0; i < 32; i++) {
      if (r() < 0.5) { on = r() < 0.68 ? between(r, 0.6, 1) : 0; tone = pick(r, [0xe6fbff, 0x9eeeff, 0x6fdcff, 0xe6fbff, 0xffa0e4, 0xc4b4ff]); }
      if (on) both(i * 32 + 4, top + 11, 24, 18, down(top + 11, 18, [[0, css(tone)], [1, css(tone, 0.62)]]), on);
      else both(i * 32 + 4, top + 11, 24, 18, down(top + 11, 18, [[0, "#5c78a8"], [1, "#1c2648"]]), 0.05);
    }
  }

  // Ribbons: long bands of glass with a line of light under each floor.
  [y, h] = ROWS.ribbon;
  for (let j = 0; j < 8; j++) {
    const top = y + j * 32, tone = j % 4 === 1 ? 0xff7ad8 : 0x8ff0ff;
    both(0, top, SIZE, 14, down(top, 14, [[0, "#f4f8fc"], [1, "#98a8c0"]]), 0.08);
    both(0, top + 14, SIZE, 18, down(top + 14, 18, [[0, "#3c5488"], [1, "#141c3c"]]), 0.05);
    both(0, top + 15, SIZE, 4, css(tone), 1);
    for (let x = 0; x < SIZE; x += 32) if (r() < 0.42) both(x + 2, top + 19, 28, 11, css(pick(r, [0xd8f8ff, 0x9ae8ff, 0xb8b0ff]), 0.85), between(r, 0.35, 0.8));
  }

  // Fins: upright ribs with slots of light between them.
  [y, h] = ROWS.fins;
  both(0, y, SIZE, h, "#2c385c", 0.05);
  for (let x = 0; x < SIZE; x += 64) {
    const g = c.createLinearGradient(x, 0, x + 36, 0);
    g.addColorStop(0, "#8c9ab4"); g.addColorStop(0.4, "#f0f6fc"); g.addColorStop(1, "#6c7894");
    both(x, y, 36, h, g, 0.06);
    const tone = x % 256 === 192 ? 0xff8adc : 0xa4f2ff;
    for (let k = 0; k < 6; k++) if (r() < 0.85) both(x + 43, y + 4 + k * 32, 14, 25, css(tone), between(r, 0.55, 1));
  }

  // A line of light in short pieces, held between two rails.
  [y, h] = ROWS.line;
  both(0, y, SIZE, h, "#cfd9e6", 0.06);
  both(0, y + 18, SIZE, 28, "#26304c", 0.05);
  for (let x = 0; x < SIZE; x += 64) both(x + 5, y + 23, 54, 18, "#ffffff", 1);

  // Glass of a dome: large panes in a frame, light behind them.
  [y, h] = ROWS.dome;
  both(0, y, SIZE, h, "#6a9cb8", 0.3);
  for (let x = 0; x < SIZE; x += 64) { both(x, y, 6, h, "#c8d8e6", 0.1); both(x + 6, y + 6, 58, 52, down(y + 6, 52, [[0, css(pick(r, [0x4f86b4, 0x5c9ac4, 0x6a8cc8]))], [1, css(pick(r, [0x7cc8e0, 0x9adcf0, 0x8cb8e8]))]]), between(r, 0.35, 0.75)); }
  both(0, y, SIZE, 5, "#c8d8e6", 0.12);

  const data = c.getImageData(0, 0, SIZE, SIZE).data, light = s.getImageData(0, 0, SIZE, SIZE).data;
  for (let i = 0; i < data.length; i += 4) data[i + 3] = light[i];
  const t = new DataTexture(new Uint8Array(data.buffer), SIZE, SIZE, RGBAFormat);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = RepeatWrapping; t.wrapT = ClampToEdgeWrapping;
  t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
  t.generateMipmaps = true; t.anisotropy = sharp; t.needsUpdate = true;
  return t;
}
