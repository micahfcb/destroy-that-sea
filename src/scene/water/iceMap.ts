/** Paints the picture of an ice ceiling once, on the processor. No file to load. It repeats without a seam. */
import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGBAFormat } from "three";
import { random } from "../random.ts";

const SIZE = 512;

/** Scattered points in a repeating field: distance to the wall between the two nearest ones, and the number of the nearest. */
function plates(cells: number, seed: number) {
  const r = random(seed), points = Array.from({ length: cells * cells }, () => [r(), r(), r()]);
  return (u: number, v: number) => {
    const x = u * cells, y = v * cells, x0 = Math.floor(x), y0 = Math.floor(y);
    let first = 9, second = 9, id = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const p = points[(((y0 + j) % cells) + cells) % cells * cells + (((x0 + i) % cells) + cells) % cells], d = Math.hypot(x0 + i + p[0] - x, y0 + j + p[1] - y);
      if (d < first) { second = first; first = d; id = p[2]; } else if (d < second) second = d;
    }
    return [second - first, id];
  };
}

/** r: distance to the crack around a plate, g: number of the plate 0 to 1, b: distance to a hairline crack, a: soft lumps of frost. */
export function paintIce(sharp: number) {
  const data = new Uint8Array(SIZE * SIZE * 4), big = plates(4, 5), small = plates(7, 9), TAU = Math.PI * 2, byte = (n: number) => Math.max(0, Math.min(255, Math.round(n * 255)));
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const u = x / SIZE, v = y / SIZE, i = (y * SIZE + x) * 4;
    // Bent a little, so that no crack is a ruler line.
    const du = 0.012 * Math.sin(TAU * (v * 5 + u * 2)) + 0.005 * Math.sin(TAU * (v * 13 - u * 7)), dv = 0.012 * Math.sin(TAU * (u * 4 - v * 3)) + 0.005 * Math.sin(TAU * (u * 11 + v * 9));
    const [edge, id] = big(u + du, v + dv), [thin] = small(u + dv * 1.4, v - du * 1.4);
    data[i] = byte(edge);
    data[i + 1] = byte(0.02 + id * 0.96);
    // Hairlines run through some plates only, and end inside of them.
    data[i + 2] = byte(thin * 1.6 + 0.9 * Math.max(0, Math.sin(TAU * (u * 3 + 0.2)) * Math.sin(TAU * (v * 2 + 0.1)) + 0.25));
    data[i + 3] = byte(0.5 + 0.2 * Math.sin(TAU * (u * 3 + 0.3 * Math.sin(TAU * v * 2))) * Math.sin(TAU * (v * 4 + 0.2 * Math.sin(TAU * u * 3))) + 0.16 * Math.sin(TAU * (u * 9 + v * 5)) * Math.sin(TAU * (v * 11 - u * 4)) + 0.1 * Math.sin(TAU * (u * 23 - v * 17)));
  }
  const t = new DataTexture(data, SIZE, SIZE, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = sharp;
  t.needsUpdate = true;
  return t;
}
