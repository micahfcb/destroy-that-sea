# How to add a city look

1. Copy `beach.ts` to a file of your own and fill in a `CityLook` (all fields are explained in `look.ts`).
2. Add one line in `index.ts`: `ice: () => import("./ice.ts").then((m) => m.ice)`. The file loads when the city is wanted.
   Do not import it anywhere else, or every player pays for it at the start. Until then the city borrows the beach.
3. Look at it: `npx vite --port <yours>`, then `/dev/scene.html?city=ice&real=1&at=0.2&t=1&info=1`.
   One hazard: `&find=crack&gap=24&near=30`. Arrival: `&phase=arrival&phaseT=0&t=7&still=1`. Map: `&show=map`.
   Mixed seas: `&next=beach&mix=0.5`. All parameters are listed at the top of `dev/scene.ts`.

## What you write

| Field | What it does |
| --- | --- |
| `water` | Colors and `grade` at gloom 0, 0.5 and 1. `mid` is also the haze and fills most of the screen. Go through a saturated middle, never through gray. `dusk` is also the evening of the arrival and of the map |
| `ground` | Colors of the sea floor by day and in the deep. `map`: a painted ground of your own instead of the sand |
| `ceiling` | Optional: share of the surface under ice, with light through the cracks |
| `props` | Kinds of scenery: a part of a file in `public/models`, or `file: "code"` with `make(far)`. Many copies each |
| `compose` | Fills 16 m of sea with `put(prop, x, z, how)`. One large thing, a few middle ones, small ones at its foot, then rest |
| `ridge` | Optional: the rock that the rules put into the way. It must fill the box of the rules |
| `skyline` | The town at the end, front at z = 0, water line at y = 0. The engine moves it. `townBuild.ts` helps |
| `extra` | Optional: something that moves all over this sea. A normal `ScenePart` |
| `mix` | Only for a mix of two or three seas: what each has of the other (`guests`), waters of its own (`seas`), kinds of its own (`own`). Examples: `fireice.ts`, `candypirate.ts`, `crazy.ts` |

The shape of the sea floor (`../water/land.ts`) is the same for all cities.

## Rules

- **Leave the way free.** `scenery.ts` pushes what stands in the way outward. Check with `inTheWay()` in the console: only the pieces of a ridge may be listed.
- **What hurts looks different from what does not.** In the ice sea, ice that hurts is white (`frost`), scenery is deep blue.
- **What was passed must not hide the swimmer.** Let a large hazard sink or rise behind the swimmer.
- **Budget:** `scenery.ts` keeps its own limit of triangles per tier and shortens the view when a place is too full. Check `calls` and `triangles` with `&info=1` on every tier.
- **Late files:** a prop with `late: true` loads after the swim has begun. The place must work without it.
- **Material:** `toy()`. `wakes` lets self light sleep in the sun, `sway` moves plants, `far: true` is for the town. At most two pictures read per material on `low`.
- **Light:** no Three.js lights. Use `glows.add(...)`, `lamps.add(...)`, `glows.addFar(...)` in the town, or `halo` on a prop.
- **Seeded:** take all random numbers from the `r` that you receive.
