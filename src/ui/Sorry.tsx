/** Shown when the browser cannot draw in 3D. */
import { Go, Lit } from "./kit.tsx";
import { Lettering } from "./Title.tsx";

export const Sorry = () => (
  <section className="screen sorry">
    <Lettering />
    <div className="sorry-side">
      <Lit>The sea is asleep</Lit>
      <Go sign="again" onClick={() => location.reload()}>Wake it up</Go>
      <p className="grown-up">Try another browser.</p>
    </div>
  </section>
);
