/** The shop is a ledge in a treasure cave. The live swimmer beside it wears what is chosen, also before it is bought. */
import { useEffect, useRef, useState } from "react";
import type { Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canBuy, ITEMS, levelOf, owned, priceOf, shopPurse, type Item, type ItemKind } from "../game/shop.ts";
import { Compare } from "./Compare.tsx";
import { Coins, Go, Lens, Round, Thing } from "./kit.tsx";
import { Sign } from "./Sign.tsx";
import { itemHelp, itemName } from "./words.ts";

const TABS: readonly { id: string; kinds: readonly ItemKind[]; label: string; thing: string }[] = [
  { id: "power", kinds: ["flippers", "bubbles"], label: "Power", thing: "flippers-2" },
  { id: "pets", kinds: ["pet"], label: "Pets", thing: "pet-turtle" },
  { id: "looks", kinds: ["look"], label: "Looks", thing: "look-wave" },
  { id: "bubbles", kinds: ["bubbleLook"], label: "Bubbles", thing: "air-rainbow" },
];

const isPower = (item: Item): item is Item & { kind: "flippers" | "bubbles" } => item.kind === "flippers" || item.kind === "bubbles";
/** An upgrade shows the level that comes next. */
function thingOf(item: Item, progress: Progress): string {
  if (isPower(item)) return `${item.kind}-${Math.min(3, levelOf(progress, item) + 1)}`;
  return item.kind === "bubbleLook" ? `air-${item.id}` : `${item.kind}-${item.id}`;
}
const isWorn = (p: Progress, item: Item) =>
  item.kind === "pet" ? p.pet === item.id : item.kind === "look" ? p.look === item.id : item.kind === "bubbleLook" && p.bubbleLook === item.id;

function Good({ item, progress, chosen, onPick }: { item: Item; progress: Progress; chosen: boolean; onPick(): void }) {
  const good = useRef<HTMLButtonElement>(null);
  const price = priceOf(progress, item), worn = isWorn(progress, item);
  // A chosen or worn thing at the edge of the ledge slides fully into view.
  useEffect(() => { if (chosen || worn) good.current?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }); }, [chosen, worn]);
  return (
    <button ref={good} type="button" className={`good ${item.kind} ${chosen ? "chosen" : ""} ${worn ? "worn" : ""}`} onClick={onPick} aria-pressed={worn} data-item={`${item.kind}-${item.id}`}>
      <span className="good-thing"><Thing name={thingOf(item, progress)} /></span>
      <b>{itemName(item)}</b>
      {item.levels && <span className="levels" role="img" aria-label={`Level ${levelOf(progress, item)} of 3`}>{item.levels.map((_, i) => <i key={i} className={i < levelOf(progress, item) ? "on" : ""} />)}</span>}
      {price === null ? <span className="have">{(worn || item.levels) && <Sign name="check" />}</span> : <Coins money={price} className={canBuy(progress, item) ? "" : "short"} />}
    </button>
  );
}

function Till({ progress, pick, onPay }: { progress: Progress; pick: Item | null; onPay(): void }) {
  const price = pick ? priceOf(progress, pick) : null;
  if (!pick) return <p className="till-word">Tap to try</p>;
  return (
    <>
      {isPower(pick) ? <Compare kind={pick.kind} level={levelOf(progress, pick)} show={price !== null} /> : <p className="till-word">{itemHelp(pick)}</p>}
      {price === null ? <span className="have-all"><Sign name="check" />You have it all</span>
        : canBuy(progress, pick) ? <Go onClick={onPay}>Buy <Coins money={price} /></Go>
        : <p className="to-go shop-save">Save up<span><Coins money={price - shopPurse(progress).spendable} /> to go</span></p>}
    </>
  );
}

export function Shop({ game, progress }: { game: Game; progress: Progress }) {
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState<Item | null>(null);
  const [cheer, setCheer] = useState(0);
  useEffect(() => { game.try(null); setPick(null); }, [game, tab]);
  const items = ITEMS.filter((item) => TABS[tab].kinds.includes(item.kind));
  const { fare, saved, spendable } = shopPurse(progress);

  const choose = (item: Item) => {
    game.tap();
    if (!isPower(item) && owned(progress, item)) {
      game.wear(item);
      setPick(null);
    } else {
      setPick(item);
      game.try(item);
    }
  };
  const pay = () => {
    if (!pick) return;
    game.tap();
    if (game.buy(pick)) { setCheer(cheer + 1); setPick(null); }
  };
  return (
    <section className="screen shop">
      {cheer > 0 && <span key={cheer} className="bought" aria-hidden="true" />}
      <header className="bar">
        <Round sign="back" label="Back" onClick={() => { game.tap("back"); game.go("map"); }} />
        <div className="shop-purse">
          <div className="shop-spend"><Coins money={spendable} />{fare > 0 && <span>To spend</span>}</div>
          {fare > 0 && <div className="shop-fare">
            <Sign name="lock" />
            <div><Coins money={saved < fare ? `${saved}/${fare}` : saved} /><span>Next city</span></div>
          </div>}
        </div>
      </header>
      <div className="cave">
        <nav className="tabs">{TABS.map(({ id, label, thing }, i) => (
          <button key={id} type="button" className={`tab glass ${i === tab ? "on" : ""}`} aria-current={i === tab} onClick={() => { game.tap(); setTab(i); }}><Lens /><i className="glass-light" /><Thing name={thing} /><span>{label}</span></button>
        ))}</nav>
        <div className={`ledge ${TABS[tab].id}`} key={tab}>
          {items.map((item) => <Good key={item.id} item={item} progress={progress} chosen={pick === item} onPick={() => choose(item)} />)}
        </div>
        <footer className="till"><Till progress={progress} pick={pick} onPay={pay} /></footer>
      </div>
    </section>
  );
}
