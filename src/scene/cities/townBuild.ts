/** Houses from squares: each square is one picture of `townPaint.ts` and has its own color. Front to +z, metres. */
import { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Vector3 } from "three";
import { smooth } from "../ease.ts";
import { EVENINGS, PAINT, paintAt } from "./townPaint.ts";
import { between, pick, type Rand } from "../random.ts";

/** One window of the wall, one floor. */
const BAY = 2.3, FLOOR = 2.6;
export type Lamp = [x: number, y: number, z: number, radius: number, color: number, power?: number];
type Point = readonly [number, number, number];

const tone = new Color(), warm = new Color(1.9, 1.05, 0.5), a = new Vector3(), b = new Vector3();

export class Builder {
  private pos: number[] = []; private normal: number[] = []; private uv: number[] = []; private color: number[] = []; private glow: number[] = []; private index: number[] = [];
  /** Height of the street: lamps there paint the lower walls warm. */
  street = 1.2;
  /** 0 near, 1 far away: walls lose themselves in the evening. */
  far = 0;

  private vertex(p: Point, n: Vector3, u: number, v: number, hex: number, glow: number, lit: boolean) {
    this.pos.push(...p); this.normal.push(n.x, n.y, n.z); this.uv.push(u, v);
    tone.setHex(hex);
    if (lit) {
      const h = p[1] - this.street;
      tone.multiplyScalar(1 - 0.28 * smooth(3, 16, h)).lerp(b2.copy(tone).multiply(warm), 0.75 * Math.exp(-Math.max(h, 0) / 3.2) * (1 - this.far * 0.6));
      tone.lerp(dusk, this.far * 0.55);
    }
    this.color.push(tone.r, tone.g, tone.b); this.glow.push(glow);
  }
  /** Lower left, lower right, upper right, upper left, seen from outside. */
  quad(p: readonly [Point, Point, Point, Point], cell: number, hex = 0xffffff, glow = 1, { wide = 1, lit = true, repeat = 1 } = {}) {
    const [u, v, w, h] = paintAt(cell, wide), k = this.pos.length / 3;
    const n = a.set(p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]).cross(b.set(p[3][0] - p[0][0], p[3][1] - p[0][1], p[3][2] - p[0][2])).normalize();
    const at = [[u, v + h], [u + w * repeat, v + h], [u + w * repeat, v], [u, v]];
    p.forEach((q, i) => this.vertex(q, n, at[i][0], at[i][1], hex, glow, lit));
    this.index.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  /** Three visible sides and the top, or also the back. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, hex: number, glow = 0, cell: number = PAINT.white) {
    const l = x - w / 2, r = x + w / 2, t = y + h, f = z + d / 2, k = z - d / 2, lit = glow === 0, more = { lit };
    this.quad([[l, y, f], [r, y, f], [r, t, f], [l, t, f]], cell, hex, glow, more);
    this.quad([[r, y, f], [r, y, k], [r, t, k], [r, t, f]], cell, hex, glow, more);
    this.quad([[l, y, k], [l, y, f], [l, t, f], [l, t, k]], cell, hex, glow, more);
    this.quad([[l, t, f], [r, t, f], [r, t, k], [l, t, k]], cell, hex, glow, more);
  }
  /** A shape that is painted already joins the town: it only needs a place in the map. */
  add(g: BufferGeometry) {
    const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, s = g.attributes.aGlow, [u, v, w, h] = paintAt(PAINT.white), k = this.pos.length / 3;
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i)); this.normal.push(n.getX(i), n.getY(i), n.getZ(i)); this.uv.push(u + w / 2, v + h / 2);
      this.color.push(c.getX(i), c.getY(i), c.getZ(i)); this.glow.push(s ? s.getX(i) : 0);
    }
    for (let i = 0; i < (g.index?.count ?? p.count); i++) this.index.push(k + (g.index ? g.index.getX(i) : i));
    g.dispose();
  }
  /** Walls with windows on three sides. `glad`: share of the windows with light. */
  block(r: Rand, x: number, y: number, z: number, bays: number, floors: number, deep: number, hex: number, style: number, glad: number, rails = 0) {
    const w = bays * BAY, d = deep * BAY, l = x - w / 2, f = z + d / 2;
    // Rooms of one flat share an evening, so light comes in groups.
    let evening = 0;
    const next = () => { if (r() < 0.6) evening = r() < glad ? 2 + Math.floor(r() * (EVENINGS - 2)) : Math.floor(r() * 2); return PAINT.window + style * EVENINGS + evening; };
    for (let j = 0; j < floors; j++) {
      const y0 = y + j * FLOOR, y1 = y0 + FLOOR;
      for (let i = 0; i < bays; i++) this.quad([[l + i * BAY, y0, f], [l + (i + 1) * BAY, y0, f], [l + (i + 1) * BAY, y1, f], [l + i * BAY, y1, f]], next(), hex, between(r, 0.7, 1.15));
      // Only the side toward the middle of the town is ever seen.
      const s = x > 0 ? -1 : 1, sx = x + (s * w) / 2;
      for (let i = 0; i < deep; i++) { const z0 = f - i * BAY, z1 = z0 - BAY; this.quad(s > 0 ? [[sx, y0, z0], [sx, y0, z1], [sx, y1, z1], [sx, y1, z0]] : [[sx, y0, z1], [sx, y0, z0], [sx, y1, z0], [sx, y1, z1]], next(), hex, between(r, 0.7, 1.15)); }
      // Balconies: a floor that throws a shadow and a rail in front.
      if (rails && j) for (let i = 0; i < bays; i++) {
        if ((i + (rails > 1 ? j : 0)) % rails) continue;
        const cx = l + (i + 0.5) * BAY, long = rails > 1 ? BAY * 0.86 : BAY;
        this.box(cx, y0 - 0.1, f + 0.4, long, 0.16, 0.8, 0xf6eee6);
        this.quad([[cx - long / 2, y0, f + 0.8], [cx + long / 2, y0, f + 0.8], [cx + long / 2, y0 + 0.85, f + 0.8], [cx - long / 2, y0 + 0.85, f + 0.8]], PAINT.rail, hex);
      }
    }
    // A ledge below the roof.
    this.box(x, y + floors * FLOOR - 0.12, z, w + 0.5, 0.36, d + 0.5, 0xf8f0e8);
    return y + floors * FLOOR + 0.24;
  }
  /** A tiled roof with the ridge along x, or along z with `gable` to the front. */
  roof(x: number, y: number, z: number, w: number, d: number, h: number, hex: number, gable: boolean, wallHex: number) {
    const l = x - w / 2 - 0.3, r = x + w / 2 + 0.3, f = z + d / 2 + 0.3, k = z - d / 2 - 0.3, t = y + h;
    if (gable) {
      this.quad([[r, y, f], [r, y, k], [x, t, k], [x, t, f]], PAINT.roof, hex, 0);
      this.quad([[l, y, k], [l, y, f], [x, t, f], [x, t, k]], PAINT.roof, hex, 0);
      this.quad([[l + 0.3, y, f - 0.35], [r - 0.3, y, f - 0.35], [x, t - 0.1, f - 0.35], [x, t - 0.1, f - 0.35]], PAINT.plaster, wallHex, 0);
    } else {
      // Hipped: four slopes that meet in a short ridge.
      const s = Math.min(w, d) * 0.45, c = z;
      this.quad([[l, y, f], [r, y, f], [r - s, t, c], [l + s, t, c]], PAINT.roof, hex, 0);
      this.quad([[r, y, f], [r, y, k], [r - s, t, c], [r - s, t, c]], PAINT.roof, hex, 0);
      this.quad([[l, y, k], [l, y, f], [l + s, t, c], [l + s, t, c]], PAINT.roof, hex, 0);
    }
  }
  /** A shop with a sloping striped awning and lamps that lie on the pavement. */
  shop(r: Rand, x: number, y: number, z: number, bays: number, deep: number, hex: number, lamps: Lamp[]) {
    const w = bays * BAY, f = z + (deep * BAY) / 2, l = x - w / 2, stripes = pick(r, [PAINT.red, PAINT.teal, PAINT.yellow]);
    for (let i = 0; i < bays; i++) this.quad([[l + i * BAY, y, f], [l + (i + 1) * BAY, y, f], [l + (i + 1) * BAY, y + 2.9, f], [l + i * BAY, y + 2.9, f]], PAINT.shop + Math.floor(r() * 8), 0xffffff, 1.25);
    for (let i = 0; i < bays; i++) this.quad([[l + i * BAY, y + 2.05, f + 1.5], [l + (i + 1) * BAY, y + 2.05, f + 1.5], [l + (i + 1) * BAY, y + 2.95, f + 0.05], [l + i * BAY, y + 2.95, f + 0.05]], stripes);
    this.box(x, y + 2.9, z, w + 0.3, 0.3, deep * BAY + 0.3, hex);
    lamps.push([x, y + 1.3, f + 1.2, 2.6, 0xffa24a, 0.42]);
    return y + 3.2;
  }
  /** A round water tank on legs. */
  tank(x: number, y: number, z: number, s: number) {
    for (const [dx, dz] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) this.box(x + dx * s * 0.6, y, z + dz * s * 0.6, 0.14, s * 1.1, 0.14, 0x6a5a5e);
    const n = 9, y0 = y + s * 1.1, y1 = y0 + s * 1.7;
    for (let i = 0; i < n; i++) {
      const p = (k: number, yy: number, q = s): Point => [x + Math.sin((k / n) * 6.2832) * q, yy, z + Math.cos((k / n) * 6.2832) * q];
      this.quad([p(i, y0), p(i + 1, y0), p(i + 1, y1), p(i, y1)], PAINT.planks, 0xc08a68, 0);
      this.quad([p(i, y1, s * 1.15), p(i + 1, y1, s * 1.15), p(i, y1 + s * 0.8, 0.01), p(i, y1 + s * 0.8, 0.01)], PAINT.roof, 0x8a5a58, 0);
    }
  }

  build() {
    const g = new BufferGeometry();
    for (const [name, data, size] of [["position", this.pos, 3], ["normal", this.normal, 3], ["uv", this.uv, 2], ["color", this.color, 3], ["aGlow", this.glow, 1]] as const) g.setAttribute(name, new Float32BufferAttribute(data, size));
    g.setIndex(new BufferAttribute(new Uint32Array(this.index), 1));
    return g;
  }
}
const b2 = new Color(), dusk = new Color(0x6d5a9c);
