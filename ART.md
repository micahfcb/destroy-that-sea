# Art direction: a feature-animation film you can swim through

This replaces the "Look" section of `DESIGN.md` wherever they differ. The first version read as plastic toys with sticker menus on top. The target is a stylized big-studio game or animated film: simple, appealing shapes, with rich light, real surface detail and calm, confident design. Still a cartoon, still friendly, never babyish.

**The test for every picture:** put it on a store page between big-studio games. Would anyone guess that it does not belong? The interface and the world must look made by the same hand.

## What was wrong, so that it does not come back

| Seen | Change |
| --- | --- |
| Icons and islands as flat clip-art with thick navy outlines, next to a rendered world | No outlines and no clip-art anywhere. Objects in the interface are renders of the real game models |
| Candy buttons, fat lettering with a hard shadow, saturated orange everywhere | Water glass, light and depth. One warm accent, used once per screen |
| Heads-up display covers the top with large pictures | Small, quiet, at the edges. It wakes up when something changes |
| Facets on rocks, walls, jellyfish and corals near the camera; smeared vertex colors | Smooth silhouettes near the camera, detail textures, crisp color borders |
| Same smooth plastic on skin, rock, sand and fish | Each material reads by itself: wet skin, rough stone, porous coral, soft sand, clear jelly |
| Sparse floor with single corals spread evenly; blotches on the sand | Dense, composed clusters with empty rests between them; big, medium and small shapes |
| The same strong light net over all sand | Light comes in pools and breaks through from above. Shade exists |
| Mid blue everywhere in the deep, everything glows the same | Deeper color instead of darkness, few strong glows, warm against cold, clear focus |
| Yellow warning triangles and arrows | Warnings through light, body language, sound, and a thin elegant danger mark |

## Light and color

- **One key light, one story per place.** Beach: low golden sun through clear turquoise. Middle: the sun is a pale disc overhead, colors go. Deep: rich blue that keeps part of the sun (`DEEP_SUN` in `atmosphere.ts`), the swimmer's lamp and living light. Black water was too scary for young players.
- **Value structure:** three clear steps, foreground, play space, background. What matters has the strongest contrast. Squint, and it still reads.
- **Air:** distance haze with depth layers, floating particles in the light, soft shafts with moving gaps.
- **Finish:** filmic tone curve, a color grade per place and depth, gentle bloom on real light sources, soft vignette. On `low`, the grade and curve live in the material shader, and bloom is painted with sprites.
- **Contact:** baked soft shade where things meet the ground, a soft shadow under the swimmer and animals.

## Surfaces

Every model that can be looked at is sculpted in high detail with the scripts in `art/`, then reduced to a light mesh that carries the sculpt as two baked maps: color with soft shade, and relief. Ground and very large things use small tiling textures with relief. `low` needs at most two texture reads per material. Fresnel edges, light through fins, jelly and leaves. No visible facets on anything that comes within 12 m of the camera.

## World

- Compose, do not scatter. Every 40 to 60 m has one view worth a picture: an arch with light behind it, a canyon that opens, a whale passing over the sun, a sunken giant statue, a forest of kelp, a glowing garden.
- Scale: huge things far away, tiny life close by. Schools that turn together.
- The arrival at a city is a grand view, not a small skyline.

## Characters

Appeal first: a strong line of action, clear big shapes, small parts only where the eye goes. Faces act: brows, lids, pupils. The swimmer must be charming from behind: hair and shirt move in the water, light runs over the back, bubbles leave the hands. Animals are designed, not generic: a shark is a cheeky rival with big round eyes and blunt teeth, never a monster. Brows of bosses stay below half of angry.

## Cinema

Short, skippable by a tap, and never blocking a player who wants to go: a title shot with a giant shape passing behind the swimmer; a 3 s opening for each city; a boss entrance with a slow reveal of its size and its name in the picture; a final blow with a held moment; an arrival out of the dark into light.

## Interface

- **Idea:** light on water. Surfaces are dark, clear water glass with a thin light edge that reacts to touch. Few surfaces, much space. The sea is always visible behind it.
- **Type:** one refined family with large, open, very legible letters for early readers. Weight and size make the hierarchy, not outlines and shadows. The title is a piece of art: sculpted, wet lettering lit by the scene.
- **Color:** deep ink blues, foam white, one warm accent (coral gold) for the single main action. Gold belongs to treasure. Red belongs to hearts and danger.
- **Pictures:** renders of real models (coins, hearts, bosses, pets, costumes, shells), with the light of the scene. Small signs such as pause, back and sound: one thin, exact line set.
- **Map:** each city is a full-screen view of the real place, one at a time, with its neighbours at the sides. Not a board with islands.
- **Motion:** soft springs, things rise like bubbles and settle. Touch answers at once with light. Nothing bounces for decoration.
- **During play:** hearts, a thin way line and money. Goals show for a moment when they change. The bubble button is a real bubble: clear, thin film colors, filled with breath.
- Still for early readers: few words, large targets (64 px or more), a picture for each choice.

## Speed stays a hard limit

The budget table in `DESIGN.md` holds. Beauty comes from shape, light, composition and textures, which cost memory and care, not frames. Each tier has its own list of what it leaves out, and `low` must pass the store page test too.
