# Destroy That Sea: design

A landscape 3D browser game. You are a swimmer who crosses a dangerous sea to reach the next city. Steer with a finger, dodge, dive for treasure, trap animals in bubbles, pop them, and beat a boss animal before each city. Made for early readers on a low-cost 8 inch tablet, also phones, larger tablets and keyboards.

**Must be excellent:** how the swimmer follows the finger, and the slow change from sunny water into the dark, glowing deep.

## Fixed decisions

- Human swimmer, camera behind, moves forward by itself. Relative finger drag. Down is dive, up is surface.
- Fish, sharks, whales, boats. Sharks and whales belong to the deep part, far from the sand.
- Bubbles trap fish and sharks. Whales and boats cannot be trapped, only avoided.
- Three hearts. One hit costs one heart. Zero ends the swim. Coins are kept.
- Treasure lies deep. One currency opens the next city and buys upgrades that make a better swimmer and fighter.
- One boss animal before each city. Every boss has its own trick, not only its own skin.
- Six cities, then designed mixes, then endless crazy mixes.
- Medium scary: eyes, shadows, music. No blood, no gore, no sudden face in the camera. Every scary arrival has at least 1.5 s of warning.
- Landscape. Original sound and music from the first version. No ads, real money, chat, links or data collection.

## Look

**Signature:** the descent into glow. Sunlight fades with distance and living things begin to shine. One continuous change (`swim.gloom`), never a cut.

- **Materials:** smooth, glossy, molded toys with crafted, believable shapes. Not balls and boxes pushed together, not a low-poly pack, not a flat blue plane.
- **Water** gets the most care: the surface seen from below and above, moving light patterns, light shafts, floating specks, foam, bubble trails, depth haze.
- **Sunny water:** warm sun, turquoise, clear sand, coral, city and boats bright. **Deep:** near-black blue, soft headlamp beam from the swimmer, cyan edge light on animals, glowing jellyfish and plants, yellow eyes that light up before the shark is visible.
- **Colors:** shallow `#35D6E0`, mid `#1487CF`, deep `#0A2560`, abyss `#050A26`, swimmer orange `#FF6420`, treasure gold `#FFC414`, danger yellow `#FFE23A`, glow cyan `#38E8FF`, glow pink `#FF62D8`, hearts `#FF4460`.
- **Always readable:** the swimmer, the next danger and treasure stand out in a small, gray, blurred picture. Danger differs from treasure by shape and motion, not only by color. Scenery is calmer and darker than anything that matters.
- **Interface:** one glossy, glowing sea world. Heavy rounded display lettering, few words, large pictures. During play: hearts top left, progress top middle, money top right, bubble button bottom right, small pause. Nothing on the swim path.
- **Motion:** weight in turns, the body banks and stretches. A trapped animal wobbles. A pop has a 40 to 70 ms held moment, a burst, coins flying to the counter. Reduced motion keeps the feedback and drops shake and roll. No flashing above 3 times a second.
- All art, sound and names are original. Nothing may resemble a known character, film or game.

## A swim

| Part | Share | What happens |
| --- | --- | --- |
| Sand and shallows | 0 to 20% | Splash in, coins, slow fish. The first swim teaches steer, shoot, pop, dive here |
| Open sea | 20 to 50% | Fish patterns, boats, first deep chests, first city hazards |
| Deep | 50 to 100% | It darkens and glows. Sharks, whales, hardest patterns, best chests |
| Boss | 40 to 75 s | Intro with a safe look at the trick, three stages, money shower |
| Arrival | about 5 s | Lights, surface, city, cheers |

City 1 takes about 90 s before the boss, later cities up to 150 s.

**Numbers to start from.** Forward 11 m/s. Path 16 m wide and 10 m deep. The swimmer catches a finger movement of 3 m in about 0.25 s, with no overshoot. Bubble speed 34 m/s ahead of the swimmer, about 4.5 a second while held, breath empties in about 2 s and refills in about 2 s. A fish needs 1 bubble, a shark 3. Trapped for 4 s, then angry for 2 s. A pop sets off trapped things within 4 m. Safe for 1.5 s after a hit. The rules own the final numbers (`src/sim/rules.ts`).

**Fair at all times.** There is an open path through everything, and every danger is visible for at least 1.2 s before it can touch. A test proves both for every pattern of every city with many seeds. No danger may arrive from behind without a warning.

**Bubbles trap, the swimmer pops.** Bubbles fly past a trapped animal, so the next tap never spoils a chain. The aim help is twice as wide and strong up and down as sideways, because height is hard to see. It also helps to the height of an open boss part.

**The thumb.** One comfortable stroke crosses the sea on every screen. Slow is finer, fast reaches further (`src/game/thumb.ts`).

**Bubbles need thought.** Holding the button forever must be clearly worse than shooting well, because breath runs out when a shark comes.

## Think while you swim

The player should plan, notice and remember, not mash the button and drift. It must stay fun and fair for a young player: a puzzle is a bonus or an easier way, never a wall. Nothing pauses the swim to teach.

| Skill | In the game | Zoning out costs |
| --- | --- | --- |
| Plan ahead | **Chains.** Trap several animals close together, then pop one and all go. Pay grows fast with the chain. Patterns offer set-ups that a person can see coming | Single pops pay little |
| Spend wisely | **Breath.** It is needed most when a shark comes, and those who saved it are ready | An empty breath in front of a shark |
| Choose | **Forks.** Every 20 to 30 s a ridge splits the path, visible early: a calm side, and a risky side with better treasure that can be read from afar | The calm side gives less |
| Notice and work out | **Every animal has one rule and one weakness** that its body shows. Puffs swell when you come close, so shoot from afar. A blue shark charges where you were, so bait it into a rock or a boat. A tiger shark is armored in front, so let it pass and shoot from the side. Anglers hide behind a false treasure light | Costs more bubbles, or a heart |
| Remember | **Singing shells.** Two to four shells light up and sing in order. Pop them in the same order, and a giant clam opens. Starts with two, and grows with success | The clam closes. No heart is lost |
| Adapt | **Bosses** show a pattern, then change it. Watching wins, constant shooting does not | Bubbles bounce, breath runs out |
| Decide | **Shop.** Two good things to buy, money for one | |

- **Three picture goals** in every swim: reach the city, and two that ask for a skill, such as a chain of 4, open the clam, or trick a shark. Best stars are saved per city and give a reason to return.
- **One new idea at a time.** City 1 teaches chains, one fork and a two-shell song. Each later city adds one idea and mixes the old ones.
- **It follows the player** quietly between swims (`help`): shorter or longer songs, more or less time, simpler or richer patterns. Damage and rules stay the same.
- **The first swim is milder.** Until the first win, lone hunters are half as many and the gaps are 8 m longer.
- **Tests.** A scripted *beginner* (acts 0.8 s late, misjudges height by about 1.5 m, taps almost all the time) reaches the first boss in 60 to 75% of swims and then wins within three tries in about 85%. A *tapper* (stays in the middle, never dodges) never wins, however often the fight restarts. A scripted *masher* (holds the button, drifts around, reacts to nothing) wins City 1 in under 5%. A *planner* earns at least 1.6 times the money of a *shooter* with equal hands. Play testers must be able to name a decision they made in every 15 s of swimming.

## Cities and bosses

| City | Place and hazard | Boss | Trick |
| --- | --- | --- | --- |
| beach | Reef, sandbanks, surfboards, beach balls | puffer | Swells and throws spikes: dodge. Breathes in: shoot its mouth |
| ice | Icebergs above and below, currents that push, narrow cracks | walrus | Armor. Bubbles bounce. Lure its charge into icebergs until the armor breaks, then shoot |
| pirate | Wrecks with holes to swim through, cannonballs, ropes, most chests | octopus | Trap the arms one by one, then hit the head |
| volcano | Hot streams that lift, falling rocks, smoke, lava light | eel | It chases you through a tunnel. Shoot cracks so that rocks fall on it |
| robot | Neon tubes, laser gates with a beat, turning rotors | roboshark | Trap its rockets and they fly back |
| candy | Bouncy jelly, sticky syrup, fizz fountains | gummywhale | Swallows you. Swim through the inside, pop its glowing heart |
| fireice, candypirate, robovolcano | Two worlds that meet | two bosses in one | The two tricks take turns |
| crazy | Two or three worlds, new each time, harder each level | two bosses in one | Known tricks, new order |

**Big Puff** needs 4, 5 and 5 hits in a mouth of 1.9 m that stays open 4.5, 4.3 and 4 s. All spikes have passed before it opens. A bubble at the swollen body bounces off and never undoes a hit. It may shake one slow spike loose, at most every 3 s. Spikes are hard: bubbles do not stop them, so standing still never wins. "Dodge!" shows once in each fight, "Shoot!" until the first hit and again after two openings without one.

Every city changes shape, light, hazards and movement. A new color on the same place does not count. A boss shows its trick once before it can hurt, signals before every attack, and leaves in a funny or grand way.

**Each city adds one new way to think.** It comes back later, mixed with the others. A puzzle always gives a bonus or an easier way and never blocks the path. A wrong answer costs only the bonus.

| City | New idea | How it plays |
| --- | --- | --- |
| beach | Remember an order | Shell song and clam |
| ice | Think ahead in space | Currents carry you. Choose the right one early to reach the chest or miss the iceberg. Bait animals into ice |
| pirate | Keep a goal in mind | Pick up one of three keys by shape. Its lock comes later, among others, while you dodge |
| volcano | Hold back and time it | Vents erupt in a rhythm that can be learned. Some fish are hot: do not shoot them, or they burst |
| robot | Find the pattern | Three doors with signs. The row of lights before them shows a pattern. The door that continues it leads to treasure |
| candy | Small sums | A jar shows 4 to 10 dots. Gums carry 1 to 4 dots. Fill it exactly |
| mixes, crazy | Switch rules | Known ideas follow each other quickly, and a song may ask for the reverse order, with a clear sign |

## Money

An average first win pays for the next city. Nobody needs more than one extra swim. Shop: flippers (3 levels), bubbles (3 levels), pets (turtle finds treasure, dolphin shoots, puffer blocks one hit), looks (no effect on strength). Skill decides: every city can be won without upgrades.

## Code

| Folder | Owns | Never does |
| --- | --- | --- |
| `src/contract.ts` | Types shared by all parts | Logic |
| `src/sim/` | All rules, cities, bosses, scripted players. Pure and seeded: no DOM, no Three.js, no Math.random, no Date | Colors, sound, words |
| `src/scene/` | The picture. Reads a `Swim`, never changes it | Rules |
| `src/audio/` | Sound and music | Rules |
| `src/game/` | Loop, finger and keys, saved progress, money, shop prices | Drawing |
| `src/ui/` | Screens and the display during play | Rules |
| `dev/` | Test pages for parts of the picture. Not published | |

- A city is one file in `src/sim/cities/`, one in `src/scene/cities/` and one in `src/audio/cities/`. A boss is one file in `src/sim/bosses/` and one in `src/scene/bosses/`.
- Rule files import each other with the `.ts` ending, so `node --test` runs them directly. No enums and no parameter properties, because Node only strips types.
- One owner for each fact. No file does everything: split near 400 lines. Short comments explain why.
- Address parameters for tests: `?city=ice&at=0.6` or `&at=boss`, `&seed=4`, `&tier=low|mid|high`, `&auto=weak|average|strong`, `&safe=1`, `&up=3`.

## Speed budget

Weakest device: an 8 inch tablet with 2 GB of memory, 1280 x 800, a slow graphics chip and its own Chromium browser.

| | low | mid | high |
| --- | --- | --- | --- |
| Draw calls | 60 | 85 | 110 |
| Triangles | 110k | 180k | 260k |

60 frames a second, never below 30 on `low`. At most 3 MB compressed before the first swim. Nothing compiles, uploads or allocates in bulk during a swim. Repeated things are instanced and pooled. Glow comes from additive sprites and edge light in the shader, not from full-screen effects on `low`. Lights are few and computed in the shader: no shadow maps on `low`. The light version must still glow.

## Decisions

- 2026-12-22: Planning, noticing and remembering became a main goal, next to the feel of the swim. See "Think while you swim".
- 2026-12-22: Tier 2 (Vite, React for the screens, Three.js for the picture), because of the 3D scene and more than four screens.
- 2026-12-22: No air meter. It would punish diving for treasure.
- 2026-12-22: Losing to a boss restarts at the boss, in the stage that was reached, with full hearts, as often as needed. The way through the sea is never repeated. The scripted players count one try unless said otherwise.
