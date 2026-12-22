# Write a boss

1. Copy `puffer.ts` to `<boss>.ts` and export one `BossRules`. The fields are explained in `types.ts`.
2. Add one import and one line to `index.ts`.
3. Run `node --test tests/simBoss.test.ts` (it tests every boss in the list) and `node scripts/balance.ts <city> 300`.

**The frame (`../boss.ts`) does** the order of acts and their events, the stages, "dizzy" after each stage, retry, money, leaving, and the swap in mixed seas. In a mixed sea your boss plays stage 0 and stage 2 only.

**Your file does**

- `demo`: the acts of the arrival and one safe look at the trick. The first act must be the arrival. It is played alone when the boss returns in a mixed sea. Nothing can hurt during the demo, but let attacks miss anyway.
- `stages`: three lists of acts that repeat. Each stage adds something. Mark attacks with `attack: true`, and put an act with `tell: true` and at least 1.5 s before each one.
- `hits`: good hits needed per stage. Aim for 45 to 75 s in total for an average player.
- `enter(act)`: throw things, lock an aim. `step`: set `boss.vx, vy, vz` (the frame moves it), parts and `data`.
- `bubble`: what a bubble does. For a hit, put the part name into `sea.fight.part`.
- `touches`: does the body hurt now?

**Constant shooting must fail.** Give bubbles at the wrong moment a price, as the puffer does (`loosen`). A test holds the button down and must win far less.

**Tools:** `throwAt` (at least 1.25 s of flight, leave a safe place within 3 m of the swimmer), `endAct` (end an act early), `push` and `shove` from `../motion.ts`, `hurt` from `../things.ts`, `sea.fight.mem` for free numbers. To send animals or hazards, use `spawn` from `../things.ts`.

`boss.z` moves with the swimmer: about `sea.me.z + 20` is a good distance. List the acts, `data`, parts and skins of thrown things at the top of the file, because the picture and the sound read them.
