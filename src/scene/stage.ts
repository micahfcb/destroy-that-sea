/** Stand-in swims for the moments when nobody swims: the title, the map and the shop. */
import type { Show, Swim, SwimSetup, Thing } from "../contract.ts";
import { smooth } from "./ease.ts";

const SETUP: SwimSetup = { city: "beach", themes: ["beach"], bosses: ["puffer"], level: 0, seed: 7, upgrades: { flippers: 0, bubbles: 0 }, pet: null, help: 0 };
/** The title swims through the prettiest part: from the sunny reef over the edge into the first lights. */
const LENGTH = 500, FROM = 92;
/** Seconds for one way. Then the haze closes, the swimmer is back at the reef, and the haze opens again. */
const ROUND = 62, VEIL = 1.6;

/** Something huge passes slowly behind the swimmer, from right to left, half lost in the haze. */
const GIANT = { seconds: 46, wide: 60 };
function giant(clock: number): Thing {
  const t = ((clock + 9) % GIANT.seconds) / GIANT.seconds;
  return {
    id: -1, kind: "whale", skin: "hump", x: GIANT.wide * (0.5 - t), y: -3.6 + Math.sin(clock * 0.3) * 0.5, z: FROM + ((clock % ROUND) * 3.2) + 27, vx: -GIANT.wide / GIANT.seconds, vy: 0, vz: 0,
    hx: 3.4, hy: 3.2, hz: 10, yaw: -Math.PI / 2 + 0.25, pitch: 0, mood: "calm", moodT: clock, need: Infinity, a: 0, b: 0,
  };
}

export function createStage() {
  const swim: Swim = {
    setup: SETUP, phase: "swim", phaseT: 0, time: 0, length: LENGTH, progress: 0.3, gloom: 0, theme: "beach", nextTheme: "beach", themeMix: 0,
    me: { x: 0, y: -4, z: FROM, vx: 0, vy: 0, speed: 3, hearts: 3, safe: 0, breath: 1, stroke: 0 },
    things: [], bubbles: [], boss: null, pet: null, money: 0, bestChain: 0, retries: 0, events: [], goals: [],
  };
  let clock = 0, veil = 0;
  return {
    swim, setup: SETUP, length: LENGTH,
    /** 0 clear, 1 when the haze has covered everything. */
    get veil() { return veil; },
    /** Moves the stand-in. `half` is half the width of the picture at the swimmer, in metres. */
    step(what: Show, dt: number, half: number) {
      clock += dt;
      const { me } = swim;
      swim.time = clock;
      if (what.type === "title") {
        const now = clock % ROUND, t = now / ROUND;
        swim.gloom = 0.95 * smooth(0.12, 0.6, t);
        veil = Math.max(smooth(ROUND - VEIL, ROUND, now), clock > ROUND ? 1 - smooth(0, VEIL, now) : 0);
        me.speed = 3.2;
        me.z = FROM + now * me.speed;
        // The lettering stands on the left half, so the swimmer has the right side.
        me.x = half * 0.5 + Math.sin(clock * 0.31) * 0.5;
        me.y = -4.5 + Math.sin(clock * 0.43) * 0.45;
        me.vx = Math.cos(clock * 0.31) * 0.15;
        me.vy = Math.cos(clock * 0.43) * 0.19;
        me.stroke = (clock * 0.45) % 1;
        swim.pet = null;
      } else if (what.type === "shop") {
        swim.gloom = 0.05;
        veil = 0;
        Object.assign(me, { x: 0, y: -7.2 + Math.sin(clock * 0.9) * 0.12, z: FROM, vx: 0, vy: 0, speed: 0.6, stroke: (clock * 0.3) % 1 });
        swim.pet = what.pet && { id: what.pet, x: 1.5, y: -6.6 + Math.sin(clock * 1.2) * 0.15, z: FROM - 0.4, busy: 0 };
        swim.setup = { ...SETUP, pet: what.pet, upgrades: { flippers: what.flippers as 0, bubbles: what.bubbles as 0 } };
      }
      if (what.type === "map") {
        // The water in front of the city, in the evening. The swimmer is not in this picture.
        Object.assign(me, { x: 0, y: -60, z: FROM, vx: 0, vy: 0, speed: 0 });
        swim.gloom = 0.46;
        veil = 0;
        swim.pet = null;
      }
      swim.things = what.type === "title" ? [giant(clock)] : [];
      swim.progress = me.z / LENGTH;
      return swim;
    },
  };
}
