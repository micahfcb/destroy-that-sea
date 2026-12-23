/**
 * Robot Fire, one designed place: the works live on the heat of the volcano. Lava runs on under the machines, robots and their
 * lamps stand between the black columns, and where the two seas meet a factory looks at a row of chimneys through steam.
 * In the city the right half of the mountain is a machine: rings turn around the crater and trains run around it.
 */
import { Color, Euler, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3 } from "three";
import { smooth } from "../ease.ts";
import { glows, toy } from "../kit.ts";
import { between, pick, type Rand } from "../random.ts";
import type { CityLook, Mix, Put } from "./look.ts";
import { Builder as Metal, car, tower } from "./robotCity.ts";
import { paintRobotCity } from "./robotPaint.ts";
import { BEAT } from "./robotSea.ts";
import type { Lamp } from "./townBuild.ts";
import { volcano } from "./volcano.ts";
import { steamAt } from "./volcanoBasalt.ts";
import { at, CENTER, volcanoTown, type Half } from "./volcanoTown.ts";

const CYAN = 0x4fe4ff, PINK = 0xff5fd0, WHITE = 0xd4f8ff, HEAT = 0xff9a4a, SILVER = [0xd6e2ee, 0xb8c8e0, 0xa8b4dc, 0xc4d8e0];
const { sin, cos, PI } = Math;

/** Lamps that robots planted, and the robot that looks after them. A weak tablet shows only the lamps: two cities in one view already take many draws. */
function outpost(put: Put, r: Rand, x: number, z: number, keeper: boolean) {
  const color = pick(r, [CYAN, HEAT, PINK]);
  for (let i = 0; i < 4; i++) put(i % 2 ? "cable" : "lamps", x + cos(i * 2.4) * 0.9 * Math.sqrt(i), z + sin(i * 2.4) * Math.sqrt(i), { size: between(r, 0.8, 1.15), yaw: r() * 6.28, color, rank: i % 2 ? 1 : 0 });
  if (keeper) put("bot", Math.sign(x) * 10.6, z + 1.5, { size: 1.25, up: between(r, 3, 4.6), yaw: Math.sign(x) * 0.7, rank: 1 });
}

/** Where the bosses are: a front of machines on one side and burning columns on the other. All of it stands behind the walls of the eel's cave. */
function arena(metal: Put, fire: Put, r: Rand, machine: number, z: number, chunk: number) {
  const turned = machine > 0 ? PI : 0, what = ((chunk % 3) + 3) % 3;
  if (what === 0) metal("works", machine * 18.5, z + 8, { yaw: turned, up: -0.4 });
  else metal("tower", machine * between(r, 17.5, 19), z + 8, { size: 1, tall: between(r, 0.7, 0.95), yaw: r() * 6.28, up: -0.3 });
  outpost(metal, r, machine * 11, z + 12, false);
  if (what === 1) fire("chimney", -machine * 17.5, z + 5, { size: 1, yaw: r() * 6.28, up: -0.3 });
  else fire("columns", -machine * 18, z + 6, { size: 1.1, tall: between(r, 0.9, 1.3), yaw: r() * 6.28, up: -0.5 });
}

const guests: Mix["guests"] = (spot, r, put, here, side) => {
  const { z, long, floorAt } = spot, chunk = Math.round(z / long), fire = put("volcano"), metal = put("robot");
  if (z < 30) return;
  if (side) {
    const machine = here === "robot" ? -side : side;
    // Pipes drink from the lava on the other side, and steam comes out between them.
    metal("pipes", -machine * 11, z + 6, { size: 1, yaw: machine < 0 ? 0 : PI, up: -0.12 });
    if (spot.share > 0.97) return arena(metal, fire, r, machine, z, chunk);
    steamAt(-machine * 10, floorAt(-machine * 10, z + 3) + 1, z + 3, between(r, 1, 1.4));
    steamAt(machine * 9.8, floorAt(machine * 9.8, z + 12) + 0.4, z + 12, between(r, 0.9, 1.3));
    return;
  }
  const where = chunk % 2 ? 1 : -1, x = where * between(r, 10.8, 12), dz = z + between(r, 4, 12);
  if (here === "robot") {
    if (chunk % 3 === 2) return;
    // A vent in the works: that is where the heat comes from.
    fire("columns", x + where, dz, { size: 0.5, tall: 0.45, yaw: r() * 6.28, up: -0.3 });
    fire("boulder", x - where, dz - 2, { size: 0.55, yaw: r() * 6.28, up: 0.1, rank: 1 });
    if (chunk % 3 === 0) steamAt(x, floorAt(x, dz) + 2, dz - 1, 1);
  } else {
    outpost(metal, r, x, dz, chunk % 2 === 0);
    // The landing lights lead on through the fire.
    for (const s of [-1, 1]) metal("strip", s * 7.2, z + 6, { color: spot.deep > 0.45 ? HEAT : 0xfff0e0, up: 0.06 });
  }
};

/** Height and distance of the railway that runs around the front of the mountain. */
const TRACK = { d: 40.6, y: 14.4, end: 1.25, cars: 5, trains: 2, light: CYAN };
const RINGS = [{ y: 30, wide: 17.5, lean: 0.2, speed: 0.045, light: CYAN }, { y: 36.5, wide: 11.5, lean: -0.26, speed: -0.07, light: PINK }] as const;

/** The right half: steel terraces, round towers, and light instead of lava in the canal. */
function machine(): Half {
  const w = new Metal(), own: Lamp[] = [];
  return {
    floor: [0x46547e, 0x8a9cc0], wall: [0x2c3862, 0x6a7cac], cone: [0x3a4670, 0x8496c0], foot: CYAN, lamp: 0xbff4ff, stream: 0x5fe8ff, plants: [0x1c5a78, 0x58e8d8], range: 0x5c5aa0,
    house(_b, r, x, y, z, bays, level) {
      const wide = bays * 0.95, high = y + 1 + between(r, 5, 9) + level * 1.2;
      tower(w, x, z, wide, high, pick(r, [0, 1, 1, 3]), pick(r, SILVER), pick(r, [CYAN, PINK, WHITE, HEAT]), own, 14);
    },
    landmarks(_b, _r, lamps) {
      for (const [x, z, wide, high, kind, light] of [[9.8, -6.8, 1.6, 12, 2, CYAN], [25.5, -30, 3.4, 33, 2, CYAN], [33.5, -29, 2.8, 25, 0, PINK], [19.6, -35, 2.4, 33, 1, WHITE], [45, -30, 3, 17, 3, HEAT]] as const) tower(w, x, z, wide, high, kind, SILVER[0], light, own, 18);
      // The railway on slim pylons, over the roofs and in front of the walls.
      const points = Array.from({ length: 41 }, (_, i) => at(TRACK.d, -TRACK.end + (i / 40) * 2 * TRACK.end, TRACK.y));
      w.rail(points, 0.7, 0.75, TRACK.light, "line", 1.5);
      for (let i = 1; i < 40; i += 4) {
        const [x, y, z] = points[i];
        if (Math.abs(x) < 6) continue;
        w.round(x, z, [[0.6, 4, "steel", SILVER[1], 0.6], [0.36, y - 1.8, "plain", SILVER[0], 0], [1, y - 0.75]], 8, 1);
        own.push([x, y - 0.3, z + 1, 1.6, TRACK.light, 0.4]);
      }
      lamps.push(...own);
    },
    more() {
      const map = paintRobotCity(4), base = { map, mask: "glow", vertexColors: true, gloss: 0.16, rim: 0x181f4c, far: true } as const;
      // The beat of the robot sea climbs its towers.
      const look = toy({ ...base, glow: 1.25, vertex: { bend: `vGlowBoost = 0.78 + 0.75 * exp(-5.0 * fract(uTime / ${BEAT.toFixed(1)} - position.y / 62.0 + 0.2));` } }), steady = toy({ ...base, glow: 1.5 });
      const hoop = new Metal();
      hoop.hoop(1, 0.07, 0.032, 64, 0xd8e4f2, 0xffffff);
      const steel = new Mesh(w.build(), look), rings = new InstancedMesh(hoop.build(), steady, RINGS.length), cars = new InstancedMesh(car(), steady, TRACK.cars * TRACK.trains), white = new Color(0xffffff);
      RINGS.forEach((ring, i) => rings.setColorAt(i, new Color(ring.light).lerp(white, 0.25)));
      for (let i = 0; i < cars.count; i++) cars.setColorAt(i, new Color(i < TRACK.cars ? CYAN : PINK).lerp(white, 0.45));
      for (const mesh of [steel, rings, cars]) mesh.frustumCulled = false;
      const m = new Matrix4(), q = new Quaternion(), e = new Euler(), place = new Vector3(), size = new Vector3(), spot = new Vector3();
      return {
        parts: [steel, rings, cars],
        update(frame, z, distance, night) {
          const { time } = frame, grow = 1 + smooth(60, 300, distance) * 2.5, shine = 0.2 + 0.8 * night;
          for (const [i, { y, wide, lean, speed, light }] of RINGS.entries()) {
            const turn = time * speed * 2 * PI;
            q.setFromEuler(e.set(lean * cos(turn), 0, lean * sin(turn)));
            rings.setMatrixAt(i, m.compose(place.set(0, y, CENTER), q, size.setScalar(wide)));
            for (let k = 0; k < 3; k++) {
              const a = -turn * 3 + (k * 2 * PI) / 3 + i;
              spot.set(cos(a) * wide, 0, sin(a) * wide).applyQuaternion(q);
              glows.addFar(spot.x, y + spot.y, z + CENTER + spot.z, 1.7 * grow, light, 0.8 * shine);
            }
          }
          rings.instanceMatrix.needsUpdate = true;
          for (let i = 0; i < cars.count; i++) {
            // Two trains, one each way. Behind the mountain nobody sees them turn.
            const train = Math.floor(i / TRACK.cars), way = train ? -1 : 1, long = TRACK.end * 2 + 0.8, a = ((((time * 0.16 * way + train * 1.3 - (i % TRACK.cars) * 0.083 * way) % long) + long) % long) - long / 2, [x, y, cz] = at(TRACK.d, a, TRACK.y), [nx, , nz] = at(TRACK.d, a + 0.01, 0);
            if (Math.abs(a) > TRACK.end) m.makeScale(0, 0, 0); else m.makeRotationY(-Math.atan2(nz - cz, nx - x)).setPosition(x, y, cz);
            cars.setMatrixAt(i, m);
            if (i % TRACK.cars === 0 && Math.abs(a) < TRACK.end) glows.addFar(x + way * 1.8, y + 0.8, z + cz + 1, 2.2 * grow, WHITE, 0.75 * shine);
          }
          cars.instanceMatrix.needsUpdate = true;
        },
      };
    },
  };
}

const { dusk } = volcano.water;
export const robovolcano: CityLook = {
  ...volcano,
  // The coral evening of the fire under the violet sky of the machines.
  water: { ...volcano.water, dusk: { ...dusk, top: [0x7a70c8, 0.58], mid: [0x3c2f7a, 0.62], low: [0x4a2458, 0.6], skyTop: [0x241c6e, 0.85], skyLow: [0xff7a78, 0.9], sun: [0xff9a90, 0.52] } },
  mix: { keep: 0.1, lava: 0.5, guests },
  skyline: () => volcanoTown(machine()),
};
