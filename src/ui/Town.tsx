/** A city by its name: rendered lettering in the material of the place. */
import type { CityId } from "../contract.ts";
import { picture } from "./kit.tsx";
import { CITY } from "./words.ts";

export const TownName = ({ city, level = 0, className = "" }: { city: CityId; level?: number; className?: string }) => (
  <h1 key={city} className={`town-name ${className}`} aria-label={CITY[city]}><img src={picture(`name-${city}`)} alt="" draggable={false} />{city === "crazy" && <b>{level + 1}</b>}</h1>
);
