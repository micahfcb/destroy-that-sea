# Write a boss

1. Copy `puffer.ts` to `<boss>.ts` and export one `BossRules`. The fields are explained in `types.ts`.
2. Add one import and one line to `index.ts`.
3. Run `node --test tests/simBoss.test.ts` (it tests every boss in the list) and `node scripts/balance.ts <city> 300`.

**The frame (`../boss.ts`) does** the order of acts and their events, the stages, "dizzy" after each stage, missed chances, the quick end (`again`), money, leaving, and the swap in mixed seas. In a mixed sea your boss plays stage 0 (stage 1 from the third crazy sea on) and stage 2, with fewer hits, and another try starts at the half that was reached. A lost fight ends the swim, and `SwimSetup.atBoss` starts a new one in the stage that was reached.

**Your file does**

- `demo`: the acts of the arrival and one safe look at the trick. The first act must be the arrival. It is played alone when the boss returns in a mixed sea. Nothing can hurt during the demo, but let attacks miss anyway.
- `stages`: three lists of acts that repeat. Each stage adds something. `other` holds the same stages with the attacks in another order, and the seed picks one. Mark attacks with `attack: true`, and put an act with `tell: true` and at least 1.5 s before each one. Mark open parts with `open: true` and other moments to use a trick with `chance: true`. No attack may still fly when a part opens.
- `hits`: good hits needed per stage. Aim for 45 to 75 s in total for an average player.
- `enter(act)`: throw things, lock an aim. `step`: set `boss.vx, vy, vz` (the frame moves it), parts and `data`.
- `bubble`: what a bubble does. For a hit, put the part name into `sea.fight.part`.
- `touches`: does the body hurt now?

**Constant shooting must fail.** What a boss throws pops bubbles and flies on, and a bubble at a shut part costs breath (`BUBBLE.armor`). A wrong bubble never undoes a hit. Tests hold the button down, tap in one place and swim in circles, and must win far less.

**A beginner must have time.** Someone who reacts after 0.8 s should win within three tries. So let thrown things fly 1.5 s or longer, and keep the easy stages short.

**Tools:** `throwAt` (at least 1.5 s of flight, leave a safe place within 3 m of the swimmer), `endAct` (end an act early), `push` and `shove` from `../motion.ts`, `hurt` from `../things.ts`, `sea.fight.mem` for free numbers. To send animals or hazards, use `send` from `../things.ts`. `hold` and `turnTo` in `moves.ts` keep a place ahead of the swimmer and turn the body.

**When the plan changes:** `interrupt(boss, sea, acts)` plays these acts now, then the list goes on. `strike(boss, sea, part, x, y, z)` counts a hit that was not a bubble, for example a rock. `returned(boss, sea, thrown, shot)` answers a bubble that meets something thrown, when it can be more than popped.

**Teach the scripted players** in `../pilot/foes.ts`: one function for each boss says where to be and whether to shoot, from what can be seen. Without it nobody beats a boss with a trick.

`boss.z` moves with the swimmer: about `sea.me.z + 20` is a good distance. List the acts, `data`, parts and skins of thrown things at the top of the file, because the picture and the sound read them.
