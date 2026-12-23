# Write a city

1. Copy `beach.ts` to `<city>.ts` and export one `CityRules`. The fields are explained in `types.ts`.
2. Add one import and one line to `index.ts`.
3. Run `node --test tests/simFair.test.ts`. It tests every pattern and 25 whole swims of your city by itself.
4. Run `node scripts/balance.ts <city> 300`. Change `hard` first, then `gifts` (where hearts to dive for come), then the patterns.

**Hazards** (`HazardRules`, one per skin). List the skins and the meaning of `a` and `b` at the top of your file, because the picture and the sound read them.

| You want it to | Use |
| --- | --- |
| cost a heart, bounce, stick, or only be there | `touch: "hurt"`, `"bounce"`, `"stick"`, `"none"` |
| push, lift or pull | `inside(h, sea, dt)` with `push(sea, vx, vy, dt)` from `motion.ts`. It runs while the swimmer is in the box |
| open and close on a beat, turn, swing | `step(h, sea, dt)` sets `h.a`. `solid(h, dx, dy, dz)` says what is solid at that moment |
| have a hole or a gap | `solid`. Set `aIsX: true` when `a` is an x position, so that mirroring works |
| move | set `h.vx, h.vy, h.vz` in `step`, never `h.x`. The scene draws with the speeds |
| shove the swimmer to the way out after a hit | `hit(h, sea)` with `shove` |
| have a beat that can be learned | `later(h, seconds)`: the value of `a` that many seconds from now. The scripted players judge the beat with it |
| catch hunters that are lured into it | `baits: true` |

- A hazard that costs a heart warns 1.6 s before contact. Change it with `warnAt` (at least 1.5).
- If it can still move far up or down, set `roams`, so that the scripted players expect it.
- Boxes: `x, y, z` is the middle, `hx, hy, hz` are half sizes.

**Patterns.** Write for one side, it is mirrored by chance. `z` is where the swimmer meets the thing, in metres from the pattern start (11 m are one second). `p.d` is the difficulty from 0 to 1. Put coins on the way through (a pattern gets 60% of the coins it asks for, skill brings the rest), and a chest on the riskier way. Shared patterns come from `../patterns.ts`. Leave some out with `without`. Ways to swim for fish are in `../animals/fish.ts` (`wave`, `hover`, `circle`, `hunt`).

**Things to think about** come first (see "Think while you swim" in `DESIGN.md`). They are in `../puzzles.ts` and shared by all cities.

- **Forks:** `fork(all, (p) => ...)` puts a ridge in the middle and coins on the calm side. You fill the risky side (x from 2 to 7). Give each city at least one own fork.
- **Shoals** give chains. A chain of 4 pays 58, four single pops pay 8. **Songs** use `p.song(z)`. **Sharks** come with rocks to hide behind.
- **Animals keep their rules in every city** (`../animals/species.ts`, `../animals/shark.ts`). A new skin needs its own rule there. Whatever hunts is a `tang`.
- Write the decision into `choice` for each pattern that asks for one. The tests want one at least every 15 s, and a fork every half minute.
- **Token and gate puzzles** (`../riddles.ts`, laid out in `../riddleLay.ts`): `p.keys(z, after)`, `p.lights(z)`, `p.sum(z)`. They get richer with success, levels 1 to 3. They never cost a heart.
- `alone: true` keeps lone hunters out of a pattern that asks for exact moves.
- `goals`: the two star goals of the city. The tests check that a chain, a song and the chests are possible with every seed.

**Rhythm.** A list of groups for each zone. Alternate thinking (`fork`, `song`, `chain`, `shark`) with moving (`hazard`, `boat`, `whale`, `fish`) and rest (`treasure`). Lone hunters are added from 20% of the way on, but not in forks, songs, shoals and shark scenes.

**Mixed seas** are made in `mixes.ts`. The themes take turns, about 170 m each, with the skins and patterns of each city. The mix brings its own length, rhythm, all three token puzzles, and patterns for places where two worlds meet (`meetings`). A new pair is one more entry there. The first song is as known, later ones have `back` set and want the reverse order.

**Check the whole way** with `node scripts/journey.ts 60 crazy`: swims, minutes, purchases, and whether a first win pays for the next city.
