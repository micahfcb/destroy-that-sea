/** A city by its name: rendered lettering in the material of the place. */
import { useEffect, useState } from "react";
import type { CityId } from "../contract.ts";
import { picture } from "./kit.tsx";
import { CITY } from "./words.ts";

function TownLetters({ city }: { city: CityId }) {
  const [loaded, setLoaded] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (loaded) return;
    const reconnect = () => setRetry(Date.now());
    window.addEventListener("online", reconnect);
    return () => window.removeEventListener("online", reconnect);
  }, [loaded]);
  const src = picture(`name-${city}`) + (retry ? `?retry=${retry}` : "");
  return <>
    <img key={src} src={src} alt="" draggable={false} hidden={!loaded} onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} />
    {!loaded && <span className="town-text">{CITY[city]}</span>}
  </>;
}

export const TownName = ({ city, level = 0, className = "" }: { city: CityId; level?: number; className?: string }) => (
  <h1 key={city} className={`town-name ${className}`} aria-label={CITY[city]}><TownLetters city={city} />{city === "crazy" && <b>{level + 1}</b>}</h1>
);
