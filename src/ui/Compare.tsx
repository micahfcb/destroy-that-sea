/** What the next level changes, as bars: solid is what you have, the bright part is what you would gain. */
import type { SwimSetup } from "../contract.ts";
import { kitFor, type Kit } from "../sim/rules.ts";
import { Icon, type IconName } from "./art/Icon.tsx";

type Row = { icon: IconName; label: string; read(kit: Kit): number };
const ROWS: Record<"flippers" | "bubbles", readonly Row[]> = {
  flippers: [{ icon: "turn", label: "Fast turns", read: (kit) => kit.top }, { icon: "fast", label: "Speed", read: (kit) => kit.follow }],
  bubbles: [{ icon: "bubble", label: "Bubble size", read: (kit) => kit.bubbleR }, { icon: "many", label: "How many", read: (kit) => 1 / kit.cost }],
};
/** The numbers come from the rules, so the bars never promise more than the swim gives. */
const kitAt = (kind: "flippers" | "bubbles", level: number) =>
  kitFor({ upgrades: { flippers: 0, bubbles: 0, [kind]: level } } as unknown as SwimSetup);

export function Compare({ kind, level }: { kind: "flippers" | "bubbles"; level: number }) {
  const now = kitAt(kind, level), next = kitAt(kind, Math.min(3, level + 1)), first = kitAt(kind, 0), best = kitAt(kind, 3);
  return (
    <span className="compare">
      {ROWS[kind].map(({ icon, label, read }) => {
        // The first level starts at a third, so that a new player does not see an empty bar.
        const share = (kit: Kit) => 0.34 + 0.66 * ((read(kit) - read(first)) / (read(best) - read(first)));
        return (
          <span key={label} aria-label={label}><Icon name={icon} />
            <i><u className="gain" style={{ transform: `scaleX(${share(next)})` }} /><u style={{ transform: `scaleX(${share(now)})` }} /></i>
          </span>
        );
      })}
    </span>
  );
}
