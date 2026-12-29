import type { Boss } from "../contract.ts";
import { picture } from "./kit.tsx";
import { BOSS } from "./words.ts";

export function BossHealth({ turns }: { turns: number }) {
  return <div className="foe" data-hud="foe" aria-hidden="true">
    <img className="foe-portrait" alt="" />
    <div className="foe-read">
      <b data-hud="foe-name" />
      <div className="foe-bar" role="progressbar" aria-label="Boss health" aria-valuemin={0} aria-valuemax={100}>
        {Array.from({ length: turns }, (_, i) => <span key={i}><i /></span>)}
        <em aria-hidden="true"><i /><i /><i /></em>
      </div>
    </div>
  </div>;
}

export function wireBossHealth(root: HTMLElement) {
  const face = root.querySelector("img")!;
  const bar = root.querySelector<HTMLElement>(".foe-bar")!;
  const chips = bar.querySelectorAll<HTMLElement>("span");
  const crumbs = bar.querySelector("em")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let who: Boss["id"] | undefined, previous = 1;
  return (boss: Boss | null) => {
    if (visible !== !!boss) {
      visible = !!boss;
      root.setAttribute("aria-hidden", String(!visible));
    }
    if (!boss) return;
    const swapped = boss.id !== who;
    if (swapped) {
      who = boss.id;
      face.src = picture(`boss-${who}`);
      bar.setAttribute("aria-label", `${BOSS[who]} health`);
    }
    const left = Math.max(0, boss.left);
    if (left === previous && !swapped) return;
    chips.forEach((chip, i) => {
      const part = Math.max(0, Math.min(1, left * chips.length - i));
      chip.style.setProperty("--part", String(part));
    });
    bar.setAttribute("aria-valuenow", String(Math.ceil(left * 100)));
    if (!swapped && left < previous) {
      // The break starts at the leading edge of the piece that just lost light.
      bar.style.setProperty("--edge", `${left * 100}%`);
      crumbs.getAnimations().forEach((animation) => animation.cancel());
      crumbs.animate([
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: motion.matches ? "none" : "translate(16px, 14px) rotate(25deg)" },
      ], { duration: motion.matches ? 120 : 480, easing: "ease-out" });
    }
    previous = left;
  };
}
