/**
 * What the player has to read in time, told by light and not by signs:
 * - a thin ring shows where the next bubble goes. The rules say where: straight ahead, or on the animal that it will bend to;
 * - a boat, seen from below, breaks the light: a bright wake on both sides and a pale glow under its hull;
 * - a chest shines gold from far away.
 */
import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, Mesh, ShaderMaterial, Vector2, Vector4 } from "three";
import type { BossLesson, Swim } from "../contract.ts";
import { smooth, toward } from "./ease.ts";
import { glows, lamps, sea, seaUniforms } from "./kit.ts";
import type { Frame } from "./parts.ts";

/** Metres ahead where the ring floats when nothing is in line. */
const AHEAD = 20;

/** A boss with an open part in front of the swimmer: the shot will go in. */
function opens({ me, boss }: Swim) {
  if (boss?.id === "eel" && boss.act === "weave") return undefined;
  return boss?.parts.find((p) => p.state === "open" && Math.abs(boss.x + p.x - me.x) < p.r + 0.3 && Math.abs(boss.y + p.y - me.y) < p.r + 0.6);
}

/** Put a solid rim around the live crack and shade the others, even without bloom or extra lights. */
function eelCrackMarks(group: Group, geometry: BufferGeometry) {
  const marks = Array.from({ length: 3 }, () => {
    const material = new ShaderMaterial({
      uniforms: { uOpen: { value: 0 } },
      transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec2 vAt;
        void main() {
          vAt = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uOpen;
        varying vec2 vAt;
        void main() {
          float r = length(vAt);
          if (uOpen > 0.5) {
            float rim = 1.0 - smoothstep(0.025, 0.075, abs(r - 0.78));
            gl_FragColor = vec4(1.0, 0.94, 0.58, rim);
          } else {
            gl_FragColor = vec4(0.045, 0.025, 0.09, 0.75 * (1.0 - smoothstep(0.55, 1.0, r)));
          }
        }`,
    });
    const mark = new Mesh(geometry, material);
    mark.visible = false;
    mark.renderOrder = 22;
    group.add(mark);
    return mark;
  });
  return {
    update({ swim, show, z }: Frame) {
      const boss = swim.boss;
      const weave = !show && swim.phase === "boss" && boss?.id === "eel" && boss.act === "weave";
      marks.forEach((mark, i) => {
        const crack = weave ? boss.parts[i + 1] : undefined;
        mark.visible = !!crack && crack.state !== "gone";
        if (!crack || !boss) return;
        mark.position.set(boss.x + crack.x, boss.y + crack.y, z - boss.z - crack.z + 1.2);
        mark.scale.setScalar(crack.r * 1.55);
        mark.material.uniforms.uOpen.value = Number(crack.state === "open");
      });
    },
    dispose() { marks.forEach((mark) => mark.material.dispose()); },
  };
}

/** The extra lesson points to a place in the scene only when the player needs it. */
function lessonAt(swim: Swim, lesson: BossLesson) {
  const { boss, me } = swim;
  if (!boss) return;
  if (lesson === "lane") {
    const [x, y] = boss.data;
    return { x: x + (x > 0 ? -3 : 3), y, z: me.z + 14, r: 1.25 };
  }
  if (lesson === "ice") {
    const ice = swim.things.find((thing) => thing.skin === "iceberg" && thing.mood !== "gone" && thing.z > me.z + 4);
    if (ice) return { x: ice.x, y: ice.y, z: ice.z - ice.hz, r: ice.hx };
  }
  if (lesson === "rocket") {
    const rocket = swim.bubbles.find((bubble) => bubble.skin === "rocket" && bubble.foe && Number.isFinite(bubble.age) && bubble.z > me.z + 3);
    if (rocket) return { x: rocket.x, y: rocket.y, z: rocket.z, r: 1.1 };
  }
  if (lesson === "crack" || lesson === "arm") {
    const part = boss.parts.find((p) => p.state === "open" && p.name.startsWith(lesson));
    if (part) return { x: boss.x + part.x, y: boss.y + part.y, z: boss.z + part.z - 1, r: part.r * (lesson === "crack" ? 1.95 : 1.35) };
  }
}

function lessonRing(geometry: BufferGeometry) {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    vertexShader: /* glsl */ `
      varying vec2 at;
      void main() {
        at = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 at;
      void main() {
        float r = length(at), a = atan(at.y, at.x);
        float line = 1.0 - smoothstep(0.035, 0.085, abs(r - 0.81));
        float arc = smoothstep(0.18, 0.38, abs(sin(a * 2.0)));
        gl_FragColor = vec4(1.0, 0.97, 0.69, line * arc);
      }
    `,
  });
  const mark = new Mesh(geometry, material);
  mark.visible = false;
  mark.renderOrder = 22;
  return mark;
}

export function createMarks() {
  const g = new BufferGeometry(), at = { value: new Vector4() }, feel = { value: new Vector2() };
  g.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const material = new ShaderMaterial({
    uniforms: { ...seaUniforms, uAt: at, uFeel: feel },
    transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform vec4 uAt;
      varying vec2 vAt;
      void main() {
        vAt = position.xy * 1.25;
        gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xyz + position * uAt.w * 1.25, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec2 uFeel;
      uniform float uTime, uGloom;
      varying vec2 vAt;
      void main() {
        // A ripple of light: uneven around the edge, and it turns slowly. In line it closes and gets clear.
        float r = length(vAt), a = atan(vAt.y, vAt.x);
        float wave = 0.018 * sin(a * 3.0 + uTime * 1.7) * (1.0 - uFeel.x), d = abs(r - 0.9 + wave);
        float line = smoothstep(0.075, 0.0, d) + 0.32 * smoothstep(0.3, 0.0, d);
        line *= mix(0.55 + 0.45 * sin(a * 2.0 - uTime * 0.8), 1.0, uFeel.x);
        vec3 c = mix(vec3(0.55, 0.85, 1.0), vec3(1.0, 0.93, 0.74), uFeel.x);
        gl_FragColor = vec4(c * line * uFeel.y, 1.0);
      }`,
  });
  const ring = new Mesh(g, material), group = new Group();
  ring.frustumCulled = false;
  ring.renderOrder = 21;
  group.name = "marks";
  group.add(ring);
  const cracks = eelCrackMarks(group, g);
  const lesson = lessonRing(g);
  group.add(lesson);
  let hold = 0, seen = 0, ringX = 0, ringY = -3, ringZ = AHEAD, ringR = 1.15;

  return {
    group,
    update(frame: Frame) {
      const { swim, show, dt, x, y, z, lead } = frame, plays = !show && (swim.phase === "swim" || swim.phase === "boss" || swim.phase === "bossIntro");
      cracks.update(frame);
      const target = plays && frame.bossLesson ? lessonAt(swim, frame.bossLesson) : undefined;
      lesson.visible = !!target;
      if (target) {
        lesson.position.set(target.x, target.y, z - target.z);
        lesson.scale.setScalar(target.r);
      }
      const { aim, boss } = swim, goal = plays && aim?.id ? swim.things.find((t) => t.id === aim.id) : undefined, part = plays && boss ? opens(swim) : undefined;
      hold = toward(hold, goal || part ? 1 : 0, 14, dt);
      seen = toward(seen, plays ? 1 : 0, 3, dt);
      ring.visible = seen > 0.02;
      // Kept as steps from the swimmer, so it does not lag behind when both move.
      let toX = 0, toY = -0.05, toZ = AHEAD, toR = 1.15;
      if (goal) { toX = goal.x + goal.vx * lead - x; toY = goal.y + goal.vy * lead - y; toZ = goal.z + goal.vz * lead - z; toR = Math.max(goal.hx * 1.15, toZ * 0.034); }
      else if (part && boss) { toX = boss.x + part.x - x; toY = boss.y + part.y - y; toZ = boss.z + part.z - z; toR = part.r * 0.8; }
      const quick = seen < 0.05 ? 1e3 : 16;
      ringX = toward(ringX, toX, quick, dt); ringY = toward(ringY, toY, quick, dt); ringZ = toward(ringZ, toZ, quick, dt); ringR = toward(ringR, toR, quick, dt);
      at.value.set(x + ringX, y + ringY, -ringZ, ringR);
      feel.value.set(hold, seen * (0.3 + 0.5 * hold) * (1 - 0.35 * sea.gloom.value));
      if (!plays) return;
      const gloom = sea.gloom.value;
      for (const t of swim.things) {
        const tz = z - t.z - t.vz * lead, tx = t.x + t.vx * lead;
        if (tz > 4 || t.mood === "gone") continue;
        if (t.kind === "boat") {
          const dim = 0.35 + 0.65 * gloom, bottom = Math.min(t.y - t.hy, -0.3);
          // The underside of a wave clips tall glows. Keep the wake shallow and its patches overlapping.
          for (const side of [-1, 1]) for (let k = 0; k < 4; k++) {
            glows.add(tx + side * (t.hx * 0.9 + k * 0.33), -0.56, tz - t.hz * (0.6 + k * 0.42), 1.45 + k * 0.38, 0xcfeaff, (0.36 - k * 0.075) * dim, 0.24);
          }
          glows.add(tx, bottom - 0.2, tz, t.hx * 2.1, 0x9fd4ff, 0.34 * dim);
        }
        if (t.kind === "chest") {
          const big = smooth(0.7, 1.4, t.hx), far = smooth(8, 45, -tz), beat = 0.9 + 0.1 * Math.sin(frame.time * 2.2 + t.id);
          // Far away the gold is a light. Close by, the chest itself takes over.
          glows.addFar(tx, t.y + t.hy * 0.4, tz, 1.4 + big * 1.5 + far * 1.6, 0xffc04a, (0.3 + 0.3 * big) * (0.35 + 0.65 * far) * beat);
          if (big) for (let k = 1; k <= 3; k++) glows.addFar(tx, t.y + k * 1.7, tz, 1.3 - k * 0.2, 0xffd98a, 0.2 * big * (1 - k * 0.24) * far * beat);
          lamps.add(tx, t.y + 0.8, tz, 6 + 4 * big, 0xffb648, 0.8 * beat);
        }
      }
    },
    dispose() { cracks.dispose(); lesson.material.dispose(); g.dispose(); material.dispose(); },
  };
}
