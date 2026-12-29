# Music for a city

A city is **one file here and one line in `index.ts`**. Copy `beach.ts`, rename it, and change the numbers.
The tune, the chords and the moods belong to the whole game (`../music/`). A city chooses who plays and how it moves.

| Field | What it does | Range |
| --- | --- | --- |
| `key` | Half tones above or below C | -5 to 5 |
| `tempo` | Beats a minute in sunny water | 100 to 126 |
| `swing` | How late every second sixteenth comes | 0 straight, 0.33 full swing |
| `lead` | Sings the tune. It must hold a note for about 1 s | roots `[67, 74]` |
| `chords` | Short, three notes at once | roots `[60, 67]` |
| `bass` | Needs overtones: tablets play nothing under 200 Hz | roots `[45, 52]` |
| `sparkle` | Quick high notes. Also the softer offbeats in the deep | roots `[79]` |
| `high`, `low` | Two small drums that say where we are | a drum has roots `[60]` |
| `groove` | One bar of 16 places. 1 to 9 is strength, a dot is silent. Bass: `r` root, `f` fifth, `o` octave | |
| `sway` | How late every second eighth comes, the tune included | 0, or 0.33 for a sea song |
| `air` | Held chords behind everything, for a wide place | 0 to 0.5 |
| `twist` | How the lead decorates one note of the tune. Always keep the note itself, a test checks it | |
| `hazards` | What the hazards sound like, see below | |

**Hazards** need no extra event. The sound reads the `skin` and the numbers of the things in the sea.

| Part | When it plays | Your city rules must |
| --- | --- | --- |
| `warn` | On the `warn` event. Without it the general warning plays | nothing |
| `loop` | All the time, louder when near | nothing |
| `touch` | The swimmer enters the box, or bounces off | nothing |
| `beat` | Each time `a` rises through 0.5 | let `a` go from 0 (off) to 1 (on) |

| City | Skins with a sound (part of the name is enough) |
| --- | --- |
| beach | buoy |
| ice | crack, gap, narrow, split; current, flow, drift; ice, berg, icicle |
| pirate | cannon, bomb, barrel; rope, rigging, net, chain, mast, plank, wreck |
| volcano | rock, stone, boulder, lava, meteor; stream, vent, geyser, heat, hot, smoke, steam |
| robot | laser, gate, beam, door (with a beat); rotor, fan, propeller, blade, wheel, gear, turbine |
| candy | jelly, gum, bounc, pudding, trampoline; syrup, stick, honey, caramel, goo, toffee; fizz, fountain, soda, spray |

Ready instruments are in `../synth/patches.ts`: `steelPan`, `strings`, `bell`, `held`, `bass`, `skin`, `grains`.
For your own instrument, write `draw(strip, hz)` with `strip.tone`, `strip.noise` and `strip.string`.

**Mixed seas:** the city around the swimmer sings the tune and plays the bass. The other city plays chords, drums and sparkle.
Therefore keep every part able to stand beside a stranger: no tune hidden in the chords or the drums.

**Check:** `node --test tests/audio*.test.ts` tests every city in the list by itself: loudness, clipping, length, groove length.
Then listen on `dev/audio.html`. Keep all sounds of a city under 15 s together.
