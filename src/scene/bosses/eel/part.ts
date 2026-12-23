/**
 * Plays the lava eel. The rules say what it does (act), how far it is (data) and where its head is. This file adds the
 * acting: he is vain and easily frightened. Three signs matter most: the lane of light in which he will come, the
 * glowing cracks over him, and his open mouth while he is stunned.
 */
import { Euler, Group, Quaternion, Vector3, type Object3D } from "three";
import type { Boss, SwimEvent, Tier } from "../../../contract.ts";
import { Crumbs } from "../../creatures/effects/crumbs.ts";
import { AIR, DANGER, GOLD, HOT, PINK, fizz, ripple, sparks } from "../../creatures/effects/recipes.ts";
import { SHAPE } from "../../creatures/effects/shapes.glsl.ts";
import { ink, stars, threat } from "../../creatures/effects/signs.ts";
import { Sprites, effectMaterial } from "../../creatures/effects/sprites.ts";
import { clamp, mix, smooth, toward } from "../../ease.ts";
import { glows, lamps, sea } from "../../kit.ts";
import { materialMapsReady } from "../../models.ts";
import type { Frame } from "../../parts.ts";
import type { BossView } from "../view.ts";
import { createBody } from "./body.ts";
import { createLane } from "./lane.ts";
import { HEAD } from "./shape.ts";
import { Spine, type Current } from "./spine.ts";
import { Stones } from "./stones.ts";
import { createTunnel } from "./tunnel.ts";

const { sin, cos, exp, PI } = Math;

/** The face of each act. lid: -1 wide open to 1 shut. brow: -1 frightened to 1 angry. jaw, tongue: 0 to 1. gill: how far they stand off. */
type Face = { lid: number; brow: number; jaw: number; tongue: number; gill: number; light: number };
const VAIN: Face = { lid: 0.3, brow: 0.25, jaw: 0.1, tongue: 0, gill: 0.25, light: 0.8 };
const FACES: Record<string, Face> = {
  arrive: { lid: 0.42, brow: 0.35, jaw: 0.16, tongue: 0, gill: 0.7, light: 1.3 },
  lunge: { lid: 0, brow: 0.4, jaw: 0.5, tongue: 0, gill: 0, light: 1.7 },
  weave: VAIN,
  rockFall: { lid: -0.95, brow: -1, jaw: 0.75, tongue: 0.4, gill: 1, light: 0.8 },
  stunned: { lid: 0.12, brow: -0.8, jaw: 1, tongue: 1, gill: -0.3, light: 0.55 },
  glowUp: { lid: 0.1, brow: 0.4, jaw: 0, tongue: 0, gill: 1.1, light: 1.6 },
  sparks: { lid: 0.3, brow: 0.4, jaw: 0.95, tongue: 0, gill: 1.2, light: 1.8 },
  hide: { lid: -0.7, brow: -1, jaw: 0.2, tongue: 0, gill: -0.3, light: 0.8 },
  dizzy: { lid: 0.1, brow: -1, jaw: 0.55, tongue: 1, gill: -0.3, light: 0.45 },
  dive: { lid: 0.3, brow: -1, jaw: 0.2, tongue: 0, gill: -0.2, light: 0.6 },
  leave: { lid: -0.8, brow: -1, jaw: 0.6, tongue: 0, gill: 0.9, light: 2 },
};
/** A bubble under a crack: he saw it coming. */
const AFRAID: Face = { lid: -0.75, brow: -0.9, jaw: 0.3, tongue: 0, gill: 0.8, light: 0.8 };
const HURT: Face = { lid: 1, brow: -0.7, jaw: 0.72, tongue: 0.6, gill: 1.2, light: 1.4 };

/** Seconds after which the rocks reach him, as in the rules. */
const FALL = 0.35;
/** Where the lumps with the cracks hang. */
const CRACKS = [-5, 0, 5], CRACK_Y = -0.9, CRACK_AHEAD = 18;
/** How far the tunnel reaches, and when it counts as gone. */
const LONG = 74;

type Rock = { x: number; y: number; z: number; vx: number; vy: number; vz: number; size: number; turn: number; spin: number; age: number; met: boolean };

export function createEel(): BossView {
  const group = new Group(), spine = new Spine(), body = createBody(spine), tunnel = createTunnel(), lane = createLane(), stones = new Stones();
  const material = effectMaterial(), sprites = new Sprites(material, 288, 4), crumbs = new Crumbs(170);
  group.name = "eel";
  group.add(tunnel.mesh, body.mesh, lane.mesh, sprites.mesh);
  const angles = new Euler(0, 0, 0, "YXZ"), head = new Quaternion(), mouth = new Vector3(), way = new Vector3();
  const place = { x: 0, y: -5, ahead: 40 }, went = { x: 0, y: 0, ahead: 0 };
  const current: Current = { x: 0, y: 0, ahead: 0, beat: 0, coil: 0, nearest: 7 };
  const now: Face = { ...VAIN }, lumps = [0, 0, 0], rocks: Rock[] = [];
  let known: Boss | null = null, tier: Tier = "mid", act = "", chunks = 7;
  let yaw = 0, pitch = 0, roll = 0, jelly = 0, jellyV = 0, swing = 0, swingV = 0, broken = 0, knock = 0, shake = 99, call = 0, coil = 0, owed = 0, flown = 0;
  /** How strong the added lights are: with real light over their edges, less of them is enough. */
  let spill = 1;
  /** He was in front and is behind the swimmer now: the picture lets him slip into the wall first. -1 when that is over. */
  let slips = -1, end = LONG;

  const flash = (boss: Boss) => exp(-boss.hurtT * 10) * (0.4 + 0.6 * spill);
  const steer = (rate: number, y: number, p: number, r: number, dt: number) => { yaw = toward(yaw, y, rate, dt); pitch = toward(pitch, p, rate, dt); roll = toward(roll, r, rate, dt); };

  function begin(boss: Boss, frame: Frame): void {
    known = boss;
    act = boss.act;
    broken = boss.stage;
    jelly = jellyV = swing = swingV = knock = coil = call = flown = yaw = pitch = roll = 0;
    shake = 99; slips = -1; end = LONG;
    lumps.fill(0);
    rocks.length = 0;
    crumbs.clear();
    place.x = boss.x; place.y = boss.y; place.ahead = boss.z - frame.z;
    spine.lay(place.x, place.y, place.ahead, 0.2, -0.1, 1);
  }

  /** Where the head is, and which way it looks. */
  function stand(boss: Boss, frame: Frame): void {
    const { dt, time, lead } = frame, x = boss.x + (boss.vx ?? 0) * lead, y = boss.y + (boss.vy ?? 0) * lead, ahead = boss.z + (boss.vz ?? 0) * lead - frame.z;
    if (act !== boss.act) {
      // The lane needs its room in the picture, and on weak devices its share of the time.
      if (boss.act === "follow") rocks.length = 0;
      if (boss.act === "follow" && place.ahead > 5) { slips = 0; went.x = place.x < 0 ? -6 : 6; went.y = 0; went.ahead = 0; }
      if (boss.act === "lunge") { slips = -1; yaw = PI; pitch = roll = 0; spine.lay(x, y, ahead, 0, 0, -1); }
      act = boss.act;
    }
    if (slips >= 0) {
      // Head first into the wall, and the whole body runs after it.
      slips += dt;
      const side = went.x < 0 ? -1 : 1;
      went.x += side * 60 * dt;
      went.y += (-6 - place.y) * 8 * dt - went.y * 3 * dt;
      place.x = clamp(place.x + went.x * dt, -34, 34); place.y += went.y * dt; place.ahead += went.ahead * dt;
      steer(12, side * PI * 0.5, 0, 0, dt);
      return;
    }
    if (act === "follow") { place.x = x; place.y = y; place.ahead = ahead; return; }
    went.x = boss.vx ?? 0; went.y = boss.vy ?? 0; went.ahead = 0;
    knock = toward(knock, 0, 3.2, dt);
    place.x = x; place.y = y - 1.1 * knock; place.ahead = ahead + 1.6 * flash(boss);
    const vx = boss.vx ?? 0, no = shake < 0.5 ? 0.35 * sin(shake * 30) * (1 - shake * 2) : 0;
    if (act === "lunge") steer(20, PI, 0, roll + 4 * dt, dt);
    else if (act === "leave") steer(20, PI, boss.pitch, 0, dt);
    else if (act === "hide") steer(9, boss.x < 0 ? -1.35 : 1.35, 0, 0.2 * sin(time * 9), dt);
    else if (act === "stunned" || act === "rockFall") steer(9, boss.yaw * 0.55, 0.1 * sin(time * 2.3) - 0.06, 0.16 * sin(time * 3.1), dt);
    else if (act === "dizzy" || act === "dive") steer(8, 0.4 * sin(time * 2.6), act === "dive" ? 0.7 : 0.12 * cos(time * 2.6), 0.4 * sin(time * 2.1), dt);
    else if (act === "weave" && (boss.data[8] ?? -1) >= 0) steer(10, 0.16 * sin(time * 2.2), -0.16, 0.10 * sin(time * 1.7), dt);
    else steer(8, clamp(vx * 0.15, -1.1, 1.1), 0.06 * sin(time * 1.9), clamp(-vx * 0.03, -0.3, 0.3), dt);
    yaw += no;
  }

  /** The current that carries the body in each act. Facing the swimmer, his body floats away behind him. */
  function float(boss: Boss, frame: Frame): void {
    const { dt, time } = frame, late = exp(-boss.actT * 3.5), wants = act === "glowUp" ? smooth(0, 0.5, boss.actT) : act === "sparks" ? 1 - smooth(0.1, 0.5, boss.actT) : 0;
    coil = toward(coil, wants, 8, dt);
    current.coil = coil;
    current.beat = act === "stunned" ? 0.8 : act === "dizzy" ? 1.4 : 2.6;
    current.x = 3.4 * sin(time * 0.6); current.y = 2.2 * cos(time * 0.83) + (act === "stunned" || act === "dizzy" ? -1.5 : 0.3);
    current.ahead = 3 + 26 * late * (act === "weave" || act === "glowUp" || act === "sparks" ? 1 : 0);
    current.nearest = 7;
    if (act === "lunge" || slips >= 0) { current.x = current.y = current.beat = current.ahead = 0; current.nearest = -99; }
    head.setFromEuler(angles.set(pitch, yaw, roll));
    if (act !== "follow" || slips >= 0) spine.move(place.x, place.y, place.ahead, head, current, time, dt);
    spine.show(head);
  }

  function face(boss: Boss, frame: Frame): void {
    const { dt, time } = frame, hurt = boss.hurtT < 0.32 && act !== "rockFall", under = act === "weave" && (boss.data[8] ?? -1) >= 0;
    const f = hurt ? HURT : under ? AFRAID : FACES[act] ?? VAIN, rate = hurt ? 26 : 11;
    for (const k of ["lid", "brow", "jaw", "tongue", "gill", "light"] as const) now[k] = toward(now[k], f[k], rate, dt);
    const swell = act === "glowUp" ? smooth(0, 1, boss.actT / Math.max(boss.actLong, 0.1)) : 0, dizzy = act === "stunned" || act === "dizzy", blink = act === "weave" || act === "arrive" ? Math.max(0, sin(time * 1.7) - 0.985) * 60 : 0;
    // He looks at the swimmer, up at the crack that hangs over him, or nowhere at all.
    const lookX = dizzy ? 0.42 * cos(time * 7) : clamp((frame.x - place.x) * 0.06 - yaw * 0.4, -0.45, 0.45), lookY = dizzy ? 0.36 * sin(time * 7) : under ? -0.62 : clamp((place.y - frame.y) * 0.07, -0.3, 0.3);
    body.face.set(Math.min(1, now.lid + blink), now.brow, toward(body.face.z, lookX, 12, dt), toward(body.face.w, lookY, 12, dt));
    const chew = dizzy ? 0.05 * sin(time * 6) : 0, open = clamp(now.jaw + chew);
    body.pose.set(0.42 * open, 0.62 * open, now.tongue, now.gill + 0.12 * sin(time * 5));
    broken = Math.min(boss.stage, broken + dt * 0.9);
    flown = act === "leave" ? flown + dt * 0.8 : 0;
    // The haircut has weight: it nods with every move and stands up when he is frightened.
    swingV += ((-swing - 0.05 * (boss.vy ?? 0) + (now.lid < -0.5 ? -0.5 : 0)) * 90 - swingV * 7) * dt;
    swing = clamp(swing + swingV * dt, -0.7, 0.7);
    call = toward(call, smooth(1, 3, boss.missed ?? 0), 4, dt);
    body.more.set(now.light + 2.4 * swell * swell + 0.9 * flash(boss), broken, flown, time);
    const throat = act === "stunned" ? 1.0 + 0.22 * sin(time * 7) + 0.6 * call : act === "sparks" ? 1.6 : 0.35 + 0.9 * open;
    body.glow.set(throat + 0.7 * flash(boss), dizzy ? 0.3 * sin(time * 3.3) : 0.05, swell, swing);
    const f2 = flash(boss), calm = tier === "low" ? 0.92 : 0.72;
    body.color.setRGB(calm * (1 + 0.6 * f2), calm * (1 + 0.3 * f2), calm * (1 + 0.35 * f2));
    // Weight: everything that hits him runs through him as a wave. Before he spits he swells like a drum.
    jellyV += (-jelly * 240 - jellyV * 9) * dt;
    jelly = clamp(jelly + jellyV * dt, -0.3, 0.3);
    const tremble = swell > 0.3 && !frame.reduced ? 0.03 * swell * sin(time * 60) : 0, wide = 1 - jelly * 0.5 + 0.12 * swell + tremble;
    body.squash.set(wide, 1 + jelly + 0.10 * swell, 1 - jelly * 0.3);
    mouth.set(0, -0.12, 1.05).multiplyScalar(HEAD).applyQuaternion(head).add(way.set(place.x, place.y, -place.ahead));
  }

  const covered = new Map<string, Object3D | undefined>();
  function hide(name: string): void {
    if (!covered.get(name)) {
      let top: Object3D = group;
      while (top.parent) top = top.parent;
      covered.set(name, top.getObjectByName(name));
    }
    const found = covered.get(name);
    if (found && tunnel.mesh.visible) found.visible = false;
  }

  function around(boss: Boss, frame: Frame): void {
    const { data } = boss, { dt, time } = frame, there = data[4] ?? 0;
    // It comes from far ahead. At the end its last ring runs toward the swimmer and lets the open sea in.
    if (act === "leave") end = mix(LONG, -6, smooth(0.2, 2.2, boss.actT));
    else if (act === "dive") end = mix(LONG, -6, smooth(0, 1.15, boss.actT));
    else end = LONG;
    tunnel.show(LONG * (1 - there) - 8, end, frame.z);
    // Inside it nobody sees the skin of the sea. The world shows it again by itself in the next frame.
    if (there > 0.95 && end > 60) for (const name of ["waterline", "surface from below", "surface from above"]) hide(name);
    const strong = data[2] ?? 0, firm = lane.state.w = toward(lane.state.w, data[3] ?? 0, 22, dt);
    lane.state.x = data[0]; lane.state.y = data[1];
    lane.state.z = act === "follow" || act === "lunge" ? strong * mix(0.62, 1, firm) : toward(lane.state.z, 0, 14, dt);
    if (act === "lunge") lane.state.z *= 1 - smooth(0.25, 0.7, boss.actT);
    const shot = act === "lunge" ? smooth(-4, 1, place.ahead) : 0;
    lane.used.value = act === "lunge" ? clamp(place.ahead, -3, 26) : -3;
    lane.mesh.visible = lane.state.z > 0.02;
    tunnel.beam.set(data[0], data[1], lane.state.z * (0.6 + 0.6 * firm), 0);
    if (lane.mesh.visible) {
      // His light comes from behind and runs ahead on stone, sand and swimmer.
      const color = firm > 0.5 ? 0xff5a18 : 0xff9a30, s = lane.state.z * (0.7 + 0.8 * firm) * (1 - 0.9 * shot);
      lamps.add(data[0], data[1], 4.6, 9, color, 2.2 * s);
      lamps.add(data[0], data[1], -7, 10, color, 1.3 * s);
      lamps.add(data[0], data[1], -17, 11, color, 1.3 * s);
      // Where he will pass: leave this place.
      const goal = sprites.start(SHAPE.aim, data[0], data[1], 0.2, 1.75 - 0.15 * firm);
      goal.t = firm; goal.near = 1.2; goal.seed = time * -9; goal.light = 0.2;
      ink(sprites, firm > 0.5 ? HOT : DANGER, lane.state.z * (0.4 + 0.6 * firm));
      sprites.put();
    }
    const digs = slips >= 0 ? 1 - smooth(0.6, 1.1, slips) : act === "hide" ? smooth(0.15, 0.6, boss.actT) : 0;
    if (digs > 0) tunnel.hole.set(place.x < 0 ? -1 : 1, clamp(place.y, -8, -3), slips >= 0 ? tunnel.hole.z : place.ahead, digs);
    else tunnel.hole.w = toward(tunnel.hole.w, 0, 6, dt);
    const seen = body.mesh.visible ? 1 : 0;
    tunnel.eel.set(place.x, place.y, -place.ahead, seen * (0.35 + 0.35 * now.light));
    if (seen) lamps.add(place.x, place.y + 1.5, -place.ahead - 2.5, 10, 0xff7a28, 0.35 + 0.14 * now.light);
  }

  /** The three cracks: broken lumps of roof with fire behind them. The one over him blazes. */
  function cracks(boss: Boss, frame: Frame): void {
    const { data } = boss, { dt, time } = frame, on = act === "weave", over = data[8] ?? -1;
    for (let i = 0; i < 3; i++) {
      const since = data[5 + i] ?? 0, gone = since > 0, heat = tunnel.heat[i];
      if (gone && lumps[i] > 0.1) breakLoose(i, frame);
      lumps[i] = gone ? 0 : toward(lumps[i], on ? 1 : 0, on ? 7 : 9, dt);
      const k = lumps[i], x = CRACKS[i], z = -CRACK_AHEAD, best = on && over === i ? 1 : 0, beat = 0.5 + 0.5 * sin(time * (best ? 11 : 4) + i * 2), blaze = k * (0.75 + 0.25 * beat + best * (0.7 + 0.5 * beat) + 0.5 * call);
      heat.set(x, -0.2, CRACK_AHEAD, blaze);
      if (k < 0.03) continue;
      const y = CRACK_Y + (1 - k) * 1.9, tremble = best && !frame.reduced ? 0.035 * sin(time * 47 + i) : 0;
      for (let j = 0; j < chunks; j++) {
        // A broken disc: one stone in the middle would hide the fire, so they stand around it.
        const a = -PI / 2 + (j / chunks) * PI * 2 + 0.3 * sin(i * 3 + j * 2.1), far = 0.92 + 0.1 * sin(j * 4.3 + i), low = sin(a) < 0 ? 0.2 : 0;
        stones.put(x + cos(a) * far * 1.08 + tremble * cos(j * 3), y + sin(a) * far * 0.95 + tremble, z - 0.25 * cos(j * 2.3), 0.50 + 0.10 * sin(j * 2.7 + i), 0.56 + low, 0.5, j * 1.7 + i, j * 2.3, a + PI / 2, 0.9 * blaze, 1.4);
      }
      const core = sprites.start(SHAPE.burst, x, y, z + 0.1, 1.45 + 0.18 * beat + 0.25 * best);
      core.seed = i * 0.37; core.turn = 0.12 * sin(time * 1.3 + i); core.light = 0.55 * spill; core.near = 0.3;
      ink(sprites, best ? GOLD : HOT, k * spill * (best ? 0.9 : 0.72));
      sprites.put();
      glows.add(x, y, z + 0.6, 1.7 + 0.6 * best, best ? 0xffb040 : 0xff6a20, k * (0.30 + 0.30 * best * beat + 0.12 * call) * spill);
      if (best || over < 0) lamps.add(x, y - 0.4, z + 0.8, 7, 0xff8a30, 0.9 * blaze);
      if (!best) continue;
      // "Here, now": the same closing rings of gold as at every open target.
      for (let j = 0; j < 2; j++) {
        const t = (time * 1.2 + j / 2) % 1, b = sprites.start(SHAPE.ring, x, y, z + 0.9, 2.3 - 1.0 * t);
        b.t = t; b.light = 0.3; b.near = 1;
        ink(sprites, GOLD, 0.9 * k * smooth(0, 0.3, t) * smooth(1, 0.8, t));
        sprites.put();
      }
      if (dt > 0 && crumbs.random() < dt * 14) { const c = crumbs.add(SHAPE.dot, x + crumbs.random(-0.9, 0.9), y - 0.7, frame.z - z, 0.9, 0.07, 0.03, HOT); c.vy = -2.4; c.vz = frame.swim.me.speed; c.light = 0.8; }
    }
  }

  /** The swimmer aims from right in front of a crack. The engine thins them where an open part is, but it looks only at the
   * first crack, so here the window goes to the one that they are about to hit. */
  function window(boss: Boss, frame: Frame): void {
    if (act !== "weave") return;
    let best = -1;
    for (let i = 0; i < 3; i++) if (!(boss.data[5 + i] > 0) && (best < 0 || Math.abs(CRACKS[i] - frame.x) < Math.abs(CRACKS[best] - frame.x))) best = i;
    if (best < 0) return;
    const { camera } = frame, peek = sea.peek.value, screen = sea.screen.value;
    way.set(CRACKS[best], CRACK_Y - 0.2, -CRACK_AHEAD);
    const far = way.distanceTo(camera.position);
    way.project(camera);
    // The projection knows how many metres fit into the picture at this distance.
    peek.set((way.x * 0.5 + 0.5) / screen.x, (way.y * 0.5 + 0.5) / screen.y, ((1.5 / far) * camera.projectionMatrix.elements[5] * 0.5) / screen.y, peek.w);
  }

  function breakLoose(i: number, frame: Frame): void {
    const { me } = frame.swim, z = frame.z + CRACK_AHEAD;
    for (let j = 0; j < chunks + 1; j++) {
      const a = (j / chunks) * PI * 2, c = crumbs;
      rocks.push({ x: CRACKS[i] + cos(a) * 0.8, y: CRACK_Y + sin(a) * 0.6, z: z + c.random(-0.4, 0.4), vx: cos(a) * 1.1, vy: -(place.ahead > 0 ? 7.5 : 6) - c.random(0, 2.5), vz: me.speed, size: j === chunks ? 0.85 : c.random(0.42, 0.66), turn: c.random(0, 6), spin: c.random(-6, 6), age: 0, met: false });
    }
    ripple(crumbs, CRACKS[i], CRACK_Y, z - 1, 0.8, 4.2, 0.45, GOLD);
    sparks(crumbs, CRACKS[i], CRACK_Y, z - 1, 14, 10, 0.42, GOLD, 0.6);
    fizz(crumbs, CRACKS[i], CRACK_Y, z - 0.6, 16, 7, 0.24, 1);
  }

  /** Falling stones. They jump off his head, or sink to the ground and stay behind. */
  function fall(frame: Frame): void {
    const { dt } = frame;
    for (let i = rocks.length - 1; i >= 0; i--) {
      const r = rocks[i], z = frame.z - r.z;
      r.age += dt;
      if (!r.met && r.age < 0.7 && r.y < place.y + 1.35 && Math.abs(r.x - place.x) < 1.7 && Math.abs(z + place.ahead) < 2) {
        r.met = true;
        r.vy = crumbs.random(2.5, 5.5); r.vx = (r.x - place.x) * 3.4 + crumbs.random(-1.5, 1.5); r.vz += crumbs.random(-1, 4); r.spin *= 2;
      }
      r.vy -= 9 * dt; r.vy *= exp(-1.1 * dt); r.vx *= exp(-0.8 * dt); r.vz *= exp(-0.5 * dt);
      r.x += r.vx * dt; r.y += r.vy * dt; r.z += r.vz * dt; r.turn += r.spin * dt;
      const left = 1 - smooth(1.5, 2.1, r.age);
      if (left <= 0 || r.y < -11.5 || z > 1) { rocks.splice(i, 1); continue; }
      stones.put(r.x, r.y, z, r.size * left, r.size * 0.86 * left, r.size * 0.95 * left, r.turn, r.turn * 0.7, i, 1.6 * exp(-r.age * 1.4), 1.3);
    }
  }

  /** The open mouth: warm light, and rings that close in on it. This is the place to shoot at. */
  function target(boss: Boss, frame: Frame): void {
    const { time } = frame;
    if (act !== "stunned") return;
    const k = smooth(0, 0.25, boss.actT) * smooth(0, 0.3, boss.actLong - boss.actT + 0.15);
    glows.add(mouth.x, mouth.y, mouth.z, 2.1, 0xff8a30, (0.13 + 0.2 * call) * k * spill);
    for (let i = 0; i < 2; i++) {
      const t = (time * 1.1 + i / 2) % 1, b = sprites.start(SHAPE.ring, mouth.x, mouth.y, mouth.z + 0.4, 2.2 - 1.1 * t);
      b.t = t; b.light = 0.25; b.near = 1;
      ink(sprites, GOLD, 0.85 * k * smooth(0, 0.3, t) * smooth(1, 0.8, t));
      sprites.put();
    }
  }

  /** Hot stones that he spits, and a faint ring where each will pass the swimmer. */
  function thrown(frame: Frame): void {
    const { swim, lead, time } = frame, { me } = swim;
    for (const b of swim.bubbles) {
      if (!b.foe) continue;
      const x = b.x + b.vx * lead, y = b.y + b.vy * lead, z = frame.z - b.z - b.vz * lead, size = b.r * 1.12 * Math.min(1, 0.3 + b.age * 5);
      if (z > 2) continue;
      stones.put(x, y, z, size, size, size, time * 5 + b.id, time * 4, b.id, 3.2, 2.2);
      const halo = sprites.start(SHAPE.burst, x, y, z - 0.2, size * 2.7);
      halo.seed = (b.id * 0.37) % 1; halo.turn = time * 2 + b.id; halo.light = 0.8 * spill; halo.near = -0.3;
      ink(sprites, HOT, 0.9); sprites.put();
      const tail = sprites.start(SHAPE.streak, x - b.vx * 0.03, y - b.vy * 0.03, z - 1.1, size * 0.8);
      tail.wayX = -b.vx * 0.05; tail.wayY = -b.vy * 0.05; tail.wayZ = -1.4; tail.light = 0.85;
      ink(sprites, DANGER, 0.6); sprites.put();
      glows.add(x, y, z, 0.95, 0xff7a24, 0.55);
      const until = (b.z - me.z) / Math.max(me.speed - b.vz, 1);
      if (until < 0.03) continue;
      const near = smooth(1.3, 0.35, until), mark = sprites.start(SHAPE.ring, b.x + b.vx * until, b.y + b.vy * until, 0, 0.95 - 0.4 * near);
      mark.t = 0.75;
      ink(sprites, HOT, 0.2 + 0.7 * near);
      sprites.put();
    }
  }

  /** He is so hot that the water boils on him. */
  function boil(boss: Boss, frame: Frame): void {
    owed += frame.dt * (act === "lunge" ? 90 : act === "leave" ? 60 : act === "glowUp" ? 40 : 12) * crumbs.plenty;
    for (; owed > 1; owed -= 1) {
      const p = spine.at[Math.floor(crumbs.random(0, 20))], s = crumbs.random(0.06, 0.2), ember = crumbs.random() < 0.35;
      if (p.z < 1.5 && act !== "lunge") continue;
      const c = crumbs.add(ember ? SHAPE.dot : SHAPE.bubble, p.x + crumbs.random(-0.8, 0.8), p.y + crumbs.random(0, 0.9), frame.z + p.z, crumbs.random(0.6, 1.3), ember ? 0.09 : s, ember ? 0.03 : s * 1.5, ember ? HOT : AIR, 0.9);
      c.lift = 2.8; c.drag = 1.4; c.vz = act === "lunge" ? frame.swim.me.speed : (boss.vz ?? 0) * 0.8; c.vx = crumbs.random(-0.6, 0.6);
      if (ember) c.light = 0.9;
    }
  }

  return {
    group,
    async prepare() {},
    async load() {
      const [model] = await Promise.all([body.load(), tunnel.load()]);
      group.add(stones.use(model));
    },
    update(boss, frame) {
      if (known !== boss) begin(boss, frame);
      const { dt } = frame;
      shake += dt;
      sprites.begin();
      stones.begin();
      stand(boss, frame);
      float(boss, frame);
      const seen = act !== "follow" || (slips >= 0 && slips < 1.1);
      body.mesh.visible = seen && body.ready();
      face(boss, frame);
      around(boss, frame);
      cracks(boss, frame);
      window(boss, frame);
      if (dt > 0) boil(boss, frame);
      fall(frame);
      target(boss, frame);
      if (act === "glowUp") threat(sprites, place.x, place.y, -place.ahead + 1.6, HEAD * 1.25, smooth(0, 1, boss.actT / boss.actLong), smooth(0, 0.2, boss.actT), 0.1 * sin(frame.time * 2));
      if (act === "dizzy" || act === "stunned") stars(sprites, place.x, place.y + 1.1, -place.ahead, HEAD * 1.2, frame.time);
      thrown(frame);
      // Without its sculpt he is a row of fires, which still says where he is.
      if (seen && !body.mesh.visible) spine.spots.forEach((p, i) => glows.add(p.x, p.y, p.z, i ? p.w * 1.4 : 2.6, i ? 0xff6a20 : 0xffb050, 0.7));
      crumbs.update(frame, sprites, sprites);
      sprites.end();
      stones.end();
      if (stones.mesh && !materialMapsReady(stones.material)) stones.mesh.visible = false;
    },
    event(event: SwimEvent, frame) {
      const boss = frame.swim.boss!;
      if (event.type === "bossHurt") {
        jellyV -= 5;
        swingV += 9;
        const rock = event.part !== "head";
        if (rock) { knock = 1; jellyV -= 4; }
        ripple(crumbs, event.x, event.y, event.z - 1, 0.6, rock ? 4.6 : 3.2, 0.5, rock ? GOLD : PINK);
        sparks(crumbs, event.x, event.y + (rock ? 0.8 : 0), event.z - 1.2, rock ? 18 : 10, 10, 0.42 * (0.4 + 0.6 * spill), GOLD, 0.7);
        fizz(crumbs, event.x, event.y, event.z - 1, 12, 7, 0.24, 0.6);
      }
      if (event.type === "bounce" && Math.abs(event.z - boss.z) < 3) shake = 0;
      if (event.type === "bossAct") {
        jellyV += event.act === "glowUp" ? 2 : event.act === "sparks" ? -6 : 1;
        if (event.act === "sparks") {
          ripple(crumbs, boss.x, boss.y, boss.z - 2, 1.6, 5.5, 0.5, HOT);
          sparks(crumbs, boss.x, boss.y, boss.z - 2, 14, 12, 0.5, GOLD);
        }
      }
      if (event.type === "bossStage" || event.type === "bossOut") {
        jellyV -= 7;
        ripple(crumbs, boss.x, boss.y, boss.z - 2.5, 1.5, 7, 0.8, GOLD);
        sparks(crumbs, boss.x, boss.y, boss.z - 2.5, 16, 13, 0.6, GOLD, 0.9);
        fizz(crumbs, boss.x, boss.y, boss.z - 2, 24, 10, 0.3, 1.5);
      }
    },
    setTier(next) {
      tier = next;
      crumbs.plenty = tier === "low" ? 0.5 : 1;
      chunks = tier === "low" ? 5 : 7;
      body.setLight(tier === "low");
      // Where real light spills over its edge, the same fire needs less of its own.
      body.fire.value = tier === "low" ? 1.1 : 0.5;
      body.rim.set(tier === "low" ? 0xdc5a20 : 0xb8400c);
      spill = tier === "low" ? 1 : 0.55;
      tunnel.setTier(tier);
    },
    dispose() { body.dispose(); tunnel.dispose(); lane.dispose(); stones.dispose(); sprites.dispose(); material.dispose(); },
  };
}
