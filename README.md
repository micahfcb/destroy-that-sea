# Destroy That Sea

A 3D browser game. You are a swimmer who crosses a dangerous sea to reach the next city. Steer with a finger, trap sea animals in bubbles, pop them in chains, listen to singing shells, and beat a boss before each city.

Play it from the link in the "About" box of this repository. It is made for tablets and phones held sideways. On an iPhone or iPad, open it in Safari and tap **Share → Add to Home Screen** to play full screen.

**Controls:** push the stick in the bottom left corner to swim (it appears under the thumb), hold the big bubble to shoot. The settings swap the sides. On a keyboard: arrows or WASD, and Space.

It is a static site with no server, ads, purchases, accounts or data collection. All art, sound, music and lettering are made for this game. The fonts are Laila and Andika (SIL Open Font License, see `public/licenses/`).

## Files

| Folder | What it does |
| --- | --- |
| `src/contract.ts` | Types shared by all parts |
| `src/sim/` | The rules: cities, animals, bosses, scripted players. No drawing |
| `src/scene/` | The 3D picture (Three.js) |
| `src/audio/` | Sound and music, made in code |
| `src/game/` | Finger and keys, the loop, hints, money, saving, and `game.ts`, which connects everything |
| `src/ui/` | Screens (React) and `src/ui/art/`, the drawn pictures (SVG) |
| `src/styles/` | Styles. Sizes and colors come from the top of `base.css` |
| `dev/` | Pages that show parts of the picture for work on them. Not published |
| `tests/` | Tests for the rules, the finger control, the loop, sound and saving |
| `docs/` | The built game, which GitHub Pages serves. Never edit it by hand |

[DESIGN.md](DESIGN.md) holds the decisions about the game: look, rules, cities, speed budget.

## Run it

Needs Node 24.

```sh
npm install
npm run dev      # then open the address that it prints
npm test
npm run build    # checks the types and writes docs/
sh art/ui/all.sh <python> <work folder>   # after a change to the pictures in art/ui (needs Blender as a Python module)
```

**Test addresses:** `?city=beach&at=0.6` starts there, and `&at=boss` at the boss. More: `&seed=4`, `&auto=weak|average|strong` (plays by itself), `&safe=1` (never loses), `&up=3` (all upgrades), `&tier=low|mid|high` (picture quality). In the console, `__sea.stats()` shows frame times and draw calls, and `__sea.jump("shop")` goes to a screen.

## Saved data

Progress is one `localStorage` value, `destroy-that-sea:v1`: money, open cities, stars, things bought and settings. `destroy-that-sea:tier` remembers for a week how much detail this device can draw. The names start with the game's name because all pages of one github.io account share their storage. If storage is blocked, the game still works until the page closes. Safari may delete the data after 7 days without a visit, unless the game is on the Home Screen.

The settings show the build id, for example "Build 3f9a2c1b".
