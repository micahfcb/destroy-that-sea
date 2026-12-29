# Boss signals

The sound finds the signal of an act **by a word in its name**. Use one of these words and it works without any change here.
Capital letters do not matter, and part of the name is enough: `iceCrash` matches "crash".

- **Warning:** plays when the act has `tell: true`. It is short (0.6 to 1.5 s), so give the act at least 1.5 s.
- **Now:** belongs to the act itself. It also plays when `tell` is false.
- Name the warning and the attack differently (`armUp`, then `armSwing`), or give only the warning `tell: true`.

| Boss | Words in the act | Sound | Kind |
| --- | --- | --- | --- |
| puffer | puffUp | Swells twice | Warning |
| | inhale | Bright call: shoot now | Now |
| | inhale, after two in a row without a hit | Also "yoo-hoo" from the open mouth, twice | Now |
| walrus | crash, wall, iceberg, shatter | Ice breaks | Now |
| | crack, break, armor | Dry crack and three proud notes | Now |
| | charge, rush, aim, dash | Tusks scrape twice, then a push | Warning |
| | roar, bellow, call | Two rough roars | Now |
| octopus | trapped, held, caught | Snap and two happy notes | Now |
| | slam, smash, pound | Rises, falls, thud | Warning |
| | ink, cloud, squirt | Bubbles, then a spray | Warning |
| | swing, sweep, arm, reach, grab | Sways up and down | Warning |
| eel | rock, fall, collapse, crumble | Stones tumble | Now |
| | bite, snap, lunge, strike | Jaws open, snap | Warning |
| | chase, hunt, follow, rush | Five steps that hurry | Warning |
| roboshark | overload, short, spark, reboot, broken | Climbs, sputters, falls | Now |
| | back, return, reflect | Turns round, three proud notes | Now |
| | lock, aim, target, scan | Three exact beeps | Warning |
| | rocket, launch, missile, fire | Launch | Now |
| gummywhale | burp, spit, cough, release | Burp and bubbles | Now |
| | pop, burst | Heart pops, five notes up | Now |
| | swallow, gulp, inhale, suck | Sucks in, gulps | Warning |
| | squirt, spray, juice, acid, jet | Squeak, then a jet | Warning |

In one boss the first row wins, so `armTrapped` is "trapped" and not "arm".

**Sounds that last** while the act runs:

| Boss | Words in the act | Changes with |
| --- | --- | --- |
| eel | chase, hunt, follow, tunnel, bite, lunge | Rumble gets higher and louder as `boss.z` comes closer, from 40 m to 0 |
| roboshark | lock, aim, target, scan | Beeps hurry until the act ends (`actT` / `actLong`) |
| gummywhale | inside, belly, stomach, heart | Heartbeat gets faster as `boss.left` falls |

**Parts** in `bossHurt`: walrus armor, shell, plate. Octopus arm. Eel rock, crack. Roboshark rocket. Gummywhale heart. Other parts get the general sound.

**Any other name** still gets its own fixed signal, from general words: open, weak, stun, tired (invites to shoot);
breath, pull, drink; swell, grow; charge, ram; shoot, throw, volley; spin, circle, roll, coil; stomp, press, drop.
Silent when `tell` is false: idle, back, arrive, leave, dizzy, rest, wait, swim, dive.

**To add one:** edit `<boss>.ts` here (types in `types.ts`), then run `node --test tests/audio*.test.ts`.

The fight music follows the current boss even in a city with two bosses. The motifs and tempos are in
`../music/chase.ts`. Each stage picks up pace and adds percussion or brass in the same key.
