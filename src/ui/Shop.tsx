/** The shop. The live swimmer on the left wears what is chosen on the right, also before it is bought. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { PetId, Progress } from "../contract.ts";
import type { Game } from "../game/game.ts";
import { canBuy, ITEMS, levelOf, owned, priceOf, type Item, type ItemKind } from "../game/shop.ts";
import { BubbleKind, BubblePower, Flippers, Pet, Swimmer } from "./art/Goods.tsx";
import { Icon } from "./art/Icon.tsx";
import { Compare } from "./Compare.tsx";
import { Big, Coins, CountUp, Round } from "./kit.tsx";
import { itemHelp, itemName } from "./words.ts";

const TABS: readonly { id: string; kinds: readonly ItemKind[]; label: string; art: ReactNode }[] = [
  { id: "power", kinds: ["flippers", "bubbles"], label: "Power", art: <Flippers level={2} /> },
  { id: "pets", kinds: ["pet"], label: "Pets", art: <Pet pet="turtle" /> },
  { id: "looks", kinds: ["look"], label: "Swimmers", art: <Swimmer look="wave" /> },
  { id: "bubbles", kinds: ["bubbleLook"], label: "Bubbles", art: <BubbleKind look="rainbow" /> },
];

function picture(item: Item, progress: Progress): ReactNode {
  // An upgrade shows the level that comes next.
  if (item.kind === "flippers") return <Flippers level={Math.min(3, levelOf(progress, item) + 1)} />;
  if (item.kind === "bubbles") return <BubblePower level={Math.min(3, levelOf(progress, item) + 1)} />;
  if (item.kind === "pet") return <Pet pet={item.id as PetId} />;
  return item.kind === "look" ? <Swimmer look={item.id} /> : <BubbleKind look={item.id} />;
}
const isWorn = (p: Progress, item: Item) =>
  item.kind === "pet" ? p.pet === item.id : item.kind === "look" ? p.look === item.id : item.kind === "bubbleLook" && p.bubbleLook === item.id;

function Card({ item, progress, chosen, onPick }: { item: Item; progress: Progress; chosen: boolean; onPick(): void }) {
  const card = useRef<HTMLButtonElement>(null);
  // A chosen card at the edge of the list slides fully into view.
  useEffect(() => { if (chosen) card.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [chosen]);
  const price = priceOf(progress, item), worn = isWorn(progress, item), can = canBuy(progress, item);
  return (
    <button ref={card} type="button" className={`good ${item.kind} ${chosen ? "chosen" : ""} ${worn ? "worn" : ""}`} onClick={onPick} aria-pressed={worn} data-item={`${item.kind}-${item.id}`}>
      {picture(item, progress)}
      <b>{itemName(item)}</b>
      {item.kind === "pet" && <small>{itemHelp(item)}</small>}
      {(item.kind === "flippers" || item.kind === "bubbles") && <Compare kind={item.kind} level={levelOf(progress, item)} />}
      {price === null
        ? <span className="have">{(worn || item.levels) && <Icon name="check" />}</span>
        : <span className={`cost ${can ? "can" : ""}`}><Coins money={price} /></span>}
    </button>
  );
}

export function Shop({ game, progress }: { game: Game; progress: Progress }) {
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState<Item | null>(null);
  const [cheer, setCheer] = useState(0);
  useEffect(() => { game.try(null); setPick(null); }, [game, tab]);
  const items = ITEMS.filter((item) => TABS[tab].kinds.includes(item.kind));
  const price = pick ? priceOf(progress, pick) : null;

  const choose = (item: Item) => {
    game.tap();
    if (item.kind !== "flippers" && item.kind !== "bubbles" && owned(progress, item)) {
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
      <div className="shop-stage">{cheer > 0 && <span key={cheer} className="cheer" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--turn": `${i * 36}deg` } as React.CSSProperties} />)}</span>}</div>
      <header className="bar">
        <Round icon="back" label="Back" onClick={() => { game.tap("back"); game.go("map"); }} />
        <Coins className="purse" money={<CountUp from={progress.money} to={progress.money} game={game} />} />
      </header>
      <div className="counter">
        <nav className="tabs">{TABS.map(({ id, label, art }, i) => (
          <button key={id} type="button" className={i === tab ? "on" : ""} aria-label={label} aria-current={i === tab} onClick={() => { game.tap(); setTab(i); }}>{art}</button>
        ))}</nav>
        <div className={`goods-list ${TABS[tab].id}`} key={tab}>
          {items.map((item) => <Card key={item.id} item={item} progress={progress} chosen={pick === item} onPick={() => choose(item)} />)}
        </div>
        <footer className="till">
          {pick && price !== null
            ? canBuy(progress, pick)
              ? <><p>{pick.levels ? itemHelp(pick) : itemName(pick)}</p><Big className="gold" onClick={pay}>Buy <Coins money={price} /></Big></>
              : <><p>{pick.levels ? itemHelp(pick) : itemName(pick)}</p><p className="need"><Coins money={price - progress.money} /> to go!</p></>
            : <p className="tip">{pick ? "You have it all!" : cheer > 0 ? "Yes! It is yours!" : "Tap to try!"}</p>}
        </footer>
      </div>
    </section>
  );
}
