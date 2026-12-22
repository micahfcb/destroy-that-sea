# How to add a city look

1. Copy `beach.ts` to `ice.ts` and fill in a `CityLook` (all fields are explained in `look.ts`).
2. Add one import and one line in `index.ts`. Until then the city borrows the beach.
3. Look at it: `npx vite --port <yours>`, then `/dev/scene.html?city=ice&at=0.2&depth=5&info=1`.
   Mixed seas: `&next=beach&mix=0.5`. All parameters are listed at the top of `dev/scene.ts`.

## What you write

| Field | What it does |
| --- | --- |
| `water` | Colors at three moments of the way down: gloom 0, 0.5 and 1. `mid` fills most of the screen, because it is also the haze. Go through a saturated middle, never through gray |
| `ground` | Colors of the sea floor by day and in the deep, and of the living dust that wakes in the dark |
| `props` | Kinds of scenery. Each is one shape, one draw call, many copies |
| `skyline` | The town at the end, front at z = 0, water line at y = 0. The engine moves it |
| `extra` | Optional: something that moves all over this sea (lava light, snow). A normal `ScenePart` |

The shape of the sea floor (`../water/land.ts`) is the same for all cities. Towers, walls, wrecks and icebergs are props.

## Rules

- **Leave the way free.** Nothing at |x| < 9 above y = -10.6. The rules draw the hazards there, not the scenery.
- **Calmer than what matters.** Scenery is darker and less saturated than animals and treasure. No yellow or gold lights near the way: they mean danger and money.
- **Budget for props and town on `low`:** 10 kinds, about 35 thousand triangles in view. `count` is per 16 m, and 7 chunks are in view. Check `calls` and `triangles` with `&info=1`.
- **Shapes:** use `../shapes.ts` (`stone`, `tube`, `blade`) or your own smooth geometry. Paint each with `paint(shape, color, glow)` and combine them with `join`. Gray vertex colors let the color of each copy through.
- **Material:** `toy()` only. `wakes: true` lets self light sleep in the sun, `sway` moves plants, `grain` gives stone its spots, `far: true` is for the town.
- **Light:** no Three.js lights. For lamps call `glows.add(...)` in an `update`, or `glows.addFar(...)` in the town. A prop gets a soft light with `halo`.
- **Seeded:** take all random numbers from the `r` that `place` receives.
