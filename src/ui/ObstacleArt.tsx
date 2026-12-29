/** One studio portrait and one route, shared by the approach hint and the loss. */
import type { PlainCity } from "../contract.ts";
import { picture } from "./kit.tsx";
import { obstacleFor, obstacleSkin } from "./words.ts";

type Route = readonly [line: string, head: string];
const FORWARD: Route = ["M80 143V67", "M67 80l13-13 13 13"];
const SIDE: Route = ["M28 80h101", "M116 67l13 13-13 13"];
const AROUND: Route = ["M66 144C31 143 11 115 14 79S28 37 50 29", "M32 24l18 5-8 17"];
const ROUTES: Readonly<Record<string, Route>> = {
  crack: FORWARD, sandbank: FORWARD, slider: FORWARD,
  split: ["M28 73h101", "M116 60l13 13-13 13"],
  crust: ["M27 59h102", "M119 51l10 8-10 8"],
  wreck: ["M62 139Q69 111 79 94", "M68 99l11-5 5 11"],
  wafer: ["M61 139Q73 109 81 78", "M66 89l15-11 9 15"],
  rotor: ["M80 149V105", "M68 117l12-12 12 12"],
  laser: SIDE,
  surfboard: ["M27 77c5 51 69 76 105 34", "M115 113l17-2-4 18"],
  barrel: ["M87 141V67", "M74 80l13-13 13 13"],
};
const LIFT: Route = ["M80 137V29", "M67 42l13-13 13 13"];

type Lesson = "stream" | "lift" | "lock" | "jar";
type Options = { theme?: PlainCity; lesson?: Lesson };
const file = (name: string) => picture(`obstacle-${name}`);

function viewFor(supplied: string, { theme = "beach", lesson }: Options) {
  const skin = obstacleSkin(supplied);
  const { shape, escape } = obstacleFor(skin);
  const name = skin === "ridge" ? `ridge-${theme}` : skin;
  const route = lesson === "lock" || lesson === "jar" ? undefined
    : lesson === "lift" ? LIFT : lesson === "stream" ? SIDE : ROUTES[skin] ?? AROUND;
  return { name, shape, escape, route, clears: skin === "barrel" };
}

export function ObstacleArt({ skin, theme, lesson, className = "" }: Options & { skin?: string; className?: string }) {
  const view = skin ? viewFor(skin, { theme, lesson }) : undefined;
  return <span className={`escape ${className}`} data-obstacle={view?.shape} data-escape={view?.escape}
    data-portrait={view?.name} aria-hidden="true">
    <img className="obstacle-art" src={view && file(view.name)} alt="" onLoad={(event) => event.currentTarget.parentElement?.classList.add("pictured")} />
    <img className="obstacle-clear" src={view?.clears ? file(`${view.name}-open`) : undefined} alt="" />
    <svg className="escape-route" viewBox="0 0 160 160" aria-hidden="true">
      <path pathLength="1" d={view?.route?.[0]} /><path d={view?.route?.[1]} />
    </svg>
  </span>;
}

/** Play mounts its hints once. Set the image source only on the hint it actually shows. */
export function paintObstacleHint(hint: HTMLElement, skin: string, options: Options) {
  const art = hint.querySelector<HTMLElement>(".escape");
  if (!art) return;
  const view = viewFor(skin, options);
  const image = art.querySelector<HTMLImageElement>(".obstacle-art")!;
  const cleared = art.querySelector<HTMLImageElement>(".obstacle-clear")!;
  const [line, head] = art.querySelectorAll(".escape-route path");
  art.dataset.obstacle = view.shape;
  art.dataset.escape = view.escape;
  art.dataset.portrait = view.name;
  art.classList.remove("pictured");
  if (view.clears) cleared.src = file(`${view.name}-open`);
  else cleared.removeAttribute("src");
  image.src = file(view.name);
  if (image.complete && image.naturalWidth) art.classList.add("pictured");
  line.setAttribute("d", view.route?.[0] ?? "");
  head.setAttribute("d", view.route?.[1] ?? "");
}
