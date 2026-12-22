/** Every drawn picture of the screens on one page, to compare their style. Not published. */
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import type { BossId, CityId, Kind } from "../src/contract.ts";
import { BossFace } from "../src/ui/art/BossFace.tsx";
import { City } from "../src/ui/art/City.tsx";
import { Critter } from "../src/ui/art/Critter.tsx";
import { Defs } from "../src/ui/art/Defs.tsx";
import { BubbleKind, BubblePower, Flippers, Pet, Swimmer } from "../src/ui/art/Goods.tsx";
import { Icon, type IconName } from "../src/ui/art/Icon.tsx";
import { Logo } from "../src/ui/art/Logo.tsx";
import { BUBBLE_LOOKS, LOOKS } from "../src/scene/creatures/looks.ts";

const ICONS: IconName[] = ["heart", "heartGone", "coin", "play", "pause", "back", "again", "gear", "map", "shop", "music", "sound", "lock", "check", "cross", "star", "hand", "bubble", "finish", "wave"];
const CITIES: CityId[] = ["beach", "ice", "pirate", "volcano", "robot", "candy", "fireice", "candypirate", "robovolcano", "crazy"];
const BOSSES: BossId[] = ["puffer", "walrus", "octopus", "eel", "roboshark", "gummywhale"];
const CRITTERS: [Kind, string][] = [["fish", "clown"], ["fish", "tang"], ["fish", "puff"], ["fish", "angler"], ["shark", "blue"], ["shark", "tiger"], ["shark", "hammer"], ["whale", "hump"],
  ["boat", "fisher"], ["boat", "sail"], ["boat", "speed"], ["hazard", "surfboard"], ["hazard", "beachball"], ["hazard", "buoy"], ["hazard", "sandbank"]];

const Row = ({ size, children }: { size: number; children: ReactNode }) => (
  <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, ${size}px)`, gap: 12, marginBottom: 20 }}>{children}</div>
);
const part = new URLSearchParams(location.search).get("part");
const show = (name: string) => !part || part === name;

document.body.style.cssText = "margin:16px;background:linear-gradient(#1487CF,#0A2560) fixed";
createRoot(document.getElementById("root")!).render(
  <>
    <Defs />
    {show("logo") && <div style={{ width: 620 }}><Logo /></div>}
    {show("icons") && <Row size={80}>{ICONS.map((name) => <Icon key={name} name={name} />)}<Icon name="music" off /></Row>}
    {show("cities") && <Row size={270}>{CITIES.map((city) => <City key={city} city={city} />)}</Row>}
    {show("critters") && <Row size={210}>{CRITTERS.map(([kind, skin]) => <Critter key={skin} kind={kind} skin={skin} />)}</Row>}
    {show("bosses") && <Row size={170}>{BOSSES.map((boss) => <BossFace key={boss} bosses={[boss]} />)}<BossFace bosses={["octopus", "roboshark"]} /></Row>}
    {show("goods") && <Row size={130}>
      {LOOKS.map(({ id }) => <Swimmer key={id} look={id} />)}{BUBBLE_LOOKS.map(({ id }) => <BubbleKind key={id} look={id} />)}
      {[0, 1, 2, 3].map((level) => <Flippers key={level} level={level} />)}{[0, 1, 2, 3].map((level) => <BubblePower key={level} level={level} />)}
      <Pet pet="turtle" /><Pet pet="dolphin" /><Pet pet="puffer" />
    </Row>}
  </>,
);
