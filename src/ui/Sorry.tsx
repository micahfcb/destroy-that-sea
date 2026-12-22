/** Shown when the browser cannot draw in 3D. */
import { Critter } from "./art/Critter.tsx";
import { Logo } from "./art/Logo.tsx";
import { Big, Rising } from "./kit.tsx";

export const Sorry = () => (
  <section className="screen sorry">
    <Rising />
    <Logo />
    <div className="sorry-side">
      <Critter kind="whale" skin="hump" />
      <h1>The sea is asleep.</h1>
      <Big icon="again" onClick={() => location.reload()}>Wake It Up</Big>
      <p className="grown-up">For a grown-up: this browser could not start 3D graphics (WebGL). Close other apps, or try another browser.</p>
    </div>
  </section>
);
