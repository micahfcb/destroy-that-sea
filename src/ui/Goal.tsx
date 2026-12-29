/** The three goals of a swim: a rendered object for each, and a star when it is reached. */
import type { Goal } from "../contract.ts";
import { Thing } from "./kit.tsx";
import { goalWords } from "./words.ts";

export function Medal({ goal, done = goal.done, count = false }: { goal: Goal; done?: boolean; count?: boolean }) {
  return (
    <span className={`medal ${done ? "done" : ""}`} role="img" aria-label={`${goalWords(goal)}${done ? ", done" : ""}`}>
      <Thing name={`goal-${goal.id}`} className="medal-thing" />
      {count ? <b className="trick-count">{goal.have}/{goal.need}</b> : goal.need > 1 && <b>{goal.need}</b>}
    </span>
  );
}

/** The goals with their words. `stars` are the saved bits of a city, when no swim is running. */
export const Goals = ({ goals, stars }: { goals: readonly Goal[]; stars?: number }) => (
  <ul className="goals">
    {goals.map((goal, i) => {
      const done = stars === undefined ? goal.done : !!(stars & (1 << i));
      return <li key={goal.id} className={done ? "done" : ""} style={{ "--i": i } as React.CSSProperties}><Medal goal={goal} done={done} /><span>{goalWords(goal)}</span></li>;
    })}
  </ul>
);

/** Only the stars, for the map and the end of a swim. */
export const Stars = ({ done }: { done: readonly boolean[] }) => (
  <span className="stars" role="img" aria-label={`${done.filter(Boolean).length} of ${done.length} stars`}>
    {done.map((on, i) => <span key={i} className={on ? "on" : ""} style={{ "--i": i } as React.CSSProperties}><Thing name="star-empty" />{on && <Thing name="star" className="full" />}</span>)}
  </span>
);
