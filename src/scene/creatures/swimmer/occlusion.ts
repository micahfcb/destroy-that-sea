/** Makes room on the swimmer's silhouette for the parts of a boss that the player needs to see. */
import { Euler, Vector3, Vector4, type ShaderMaterial } from "three";
import type { BossId } from "../../../contract.ts";
import type { Frame } from "../../parts.ts";

/** Face centers and half sizes, in metres from the boss origin in its entrance pose. */
const FACES: Record<BossId, readonly [y: number, front: number, width: number, height: number]> = {
  puffer: [0.12, 1.15, 1.22, 1.08],
  walrus: [0.91, 2.67, 1.85, 1.60],
  octopus: [-0.49, 1.39, 1.58, 1.17],
  eel: [0.13, 1.17, 1.18, 1.03],
  roboshark: [0.42, 1.88, 1.49, 1.12],
  gummywhale: [0.22, 3.86, 3.95, 2.90],
};
type Region = (center: Vector3, width: number, height: number, name: string, act: string) => void;
const at = new Vector3(), turn = new Euler(0, 0, 0, "YXZ");

/** Use the visible center where the lit mark sits forward of the hit volume. */
export function bossRegions({ swim, z, lead }: Frame, visit: Region): void {
  const { boss, phase } = swim;
  if (!boss) return;
  const bx = boss.x + (boss.vx ?? 0) * lead, by = boss.y + (boss.vy ?? 0) * lead, bz = z - boss.z - (boss.vz ?? 0) * lead;
  if (phase === "bossIntro" && boss.act === "arrive") {
    const [y, front, width, height] = FACES[boss.id];
    const base = boss.id === "puffer" ? Math.min(by, -0.3 - boss.parts[0].r * 1.28) : by;
    at.set(0, y, front).applyEuler(turn.set(boss.pitch, boss.yaw, 0));
    at.x += bx; at.y += base; at.z += bz;
    visit(at, width, height, "face", "entrance");
    return;
  }
  for (const part of boss.parts) {
    if (part.state !== "open") continue;
    // The raised tips can be trapped. A swinging tip can only be dodged.
    if (part.name.startsWith("arm") && boss.act !== "armUp") continue;
    let { y, r: width } = part, front = -part.z, height = width;
    switch (part.name) {
      case "mouth": y -= 0.21; front *= 0.82; width *= 0.85; height *= 0.75; break;
      case "belly": front += 1.8; break;
      case "heart": front += 0.95; break;
      case "head":
        if (boss.id === "eel") { front += 1; y -= 0.16; }
        else { front += 1.45; y += 0.43; }
        break;
    }
    // The cracks are fixed to the tunnel while the eel moves beneath them.
    if (part.name.startsWith("crack")) at.set(boss.x + part.x, boss.y + y, z - boss.z + front);
    else at.set(bx + part.x, by + y, bz + front);
    visit(at, width, height, part.name, boss.act);
  }
  if (boss.id !== "roboshark") return;
  for (const b of swim.bubbles) {
    if (!b.foe || b.skin !== "rocket") continue;
    at.set(b.x + b.vx * lead, b.y + b.vy * lead, z - b.z - b.vz * lead);
    visit(at, b.r, b.r, "rocket", boss.act);
  }
}

/** Robo Shark can have three catchable rockets in flight while its core is on screen. */
const ROOMS = 4;
export const ROOM_MARGIN = 1.24, ROOM_PAD = 0.16, ROOM_INNER = 0.9, ROOM_FADE = 0.91;

export function createSwimmerRoom() {
  const room = { value: Array.from({ length: ROOMS }, () => new Vector4()) };
  const view = new Vector3();
  let camera: Frame["camera"], index = 0;
  function project(center: Vector3, width: number, height: number) {
    if (index === ROOMS) return;
    view.copy(center).applyMatrix4(camera.matrixWorldInverse);
    const depth = -view.z;
    if (depth <= 0.15) return;
    const scale = 0.5 * camera.projectionMatrix.elements[5] / depth;
    const radius = Math.max(width, height) * ROOM_MARGIN + ROOM_PAD;
    room.value[index++].set(view.x * scale, view.y * scale, radius * scale, depth);
  }
  return {
    update(frame: Frame) {
      index = 0;
      camera = frame.camera;
      if (!frame.show) bossRegions(frame, project);
      for (let i = index; i < ROOMS; i++) room.value[i].w = 0;
    },
    material(look: ShaderMaterial) {
      look.uniforms.uSwimmerRoom = room;
      // Keep the toy's near-camera fade. Give the swimmer its own mask for every visible target.
      look.fragmentShader = look.fragmentShader.replace("uniform vec4 uPeek;", `uniform vec4 uSwimmerRoom[${ROOMS}];`)
        .replace(/    \/\/ Room for the open mouth[^]*?(?=    if \(left <)/, /* glsl */ `
    vec2 glass = (gl_FragCoord.xy - 0.5 / uScreen) * uScreen.y;
    for (int i = 0; i < ${ROOMS}; i++) {
      vec4 room = uSwimmerRoom[i];
      // A swimmer in front of the target lets it through. The same pixels stay solid behind it.
      if (room.w * gl_FragCoord.w > 1.0)
        ghost = max(ghost, 1.0 - smoothstep(${ROOM_INNER.toFixed(2)}, 1.0, length(glass - room.xy) / room.z));
    }
    left -= ${ROOM_FADE} * ghost;
    ghost *= 0.5;
`);
      return look;
    },
  };
}
