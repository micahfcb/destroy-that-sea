# Models

Made by the scripts in `art/`, read by `src/scene/models.ts`. Do not edit the files here: change the script and build again.

## Scenery of the first sea: `art/reef/build.sh public/models`

`reef-rocks`, `reef-life`, `reef-toys` and the seabed come before the first swim (1.1 MB). `reef-deep` comes while the first metres are swum.

Metres, y up, the front looks to +z, the root is on the ground at y = 0. Every part has a light shape with `_far` at the end.
Meshes are packed (`EXT_meshopt_compression`). Materials that share a color map also share one relief map.

- `stone`, `grand`, `sights`, `lamp`, `coral`: the alpha of the map says what glows in the dark, 0 to 1 (`mask: "glow"`).
- `lamp` and `sights` share one map.
- `leaf`: the alpha is the outline (`mask: "cut"`), seen from both sides, light comes through, the current moves it.
- `toy`: the alpha is the gloss (`mask: "gloss"`). `gate`: dry sand, no gloss.

| File | Part | Material | Triangles near | far | Width x height x depth |
| --- | --- | --- | --- | --- | --- |
| reef-rocks | boulder | stone | 734 | 254 | 4.7 x 2.8 x 2.9 |
| reef-rocks | stack | stone | 1128 | 395 | 4.8 x 5.8 x 3.4 |
| reef-rocks | rubble | stone | 462 | 145 | 3.2 x 1.5 x 2.0 |
| reef-rocks | reef | grand | 5318 | 1043 | 7.8 x 5.1 x 5.6 |
| reef-rocks | spire | grand | 5325 | 1093 | 6.5 x 12.5 x 5.3 |
| reef-life | bush | coral | 1129 | 370 | 2.4 x 0.9 x 1.6 |
| reef-life | tubes | coral | 846 | 267 | 2.1 x 2.0 x 1.5 |
| reef-life | staghorn | coral | 864 | 144 | 1.4 x 1.4 x 1.5 |
| reef-life | brain | coral | 337 | 83 | 2.3 x 1.1 x 1.8 |
| reef-life | table | coral | 772 | 174 | 2.8 x 1.3 x 2.5 |
| reef-life | fan | leaf | 126 | 30 | 3.5 x 1.8 x 0.5 |
| reef-life | grass | leaf | 104 | 28 | 1.4 x 1.2 x 1.4 |
| reef-life | kelp | leaf | 546 | 114 | 3.2 x 9.1 x 4.2 |
| reef-life | starfish | coral | 26 | 10 | 0.7 x 0.1 x 0.7 |
| reef-life | urchin | coral | 177 | 86 | 0.6 x 0.4 x 0.6 |
| reef-life | shell | coral | 54 | 20 | 0.5 x 0.1 x 0.3 |
| reef-life | pebbles | coral | 168 | 35 | 1.1 x 0.2 x 1.0 |
| reef-toys | surfboard | toy | 264 | 72 | 1.5 x 0.6 x 4.0 |
| reef-toys | beachball | toy | 728 | 252 | 2.5 x 2.5 x 2.5 |
| reef-toys | buoy | toy | 1145 | 468 | 1.9 x 10.8 x 1.9 |
| reef-toys | pier | toy | 620 | 262 | 3.6 x 7.1 x 8.1 |
| reef-deep | gate | gate | 1054 | 286 | 10.0 x 10.3 x 3.6 |
| reef-deep | lantern | lamp | 1404 | 452 | 2.6 x 2.7 x 2.1 |
| reef-deep | wall | sights | 5417 | 1146 | 7.1 x 11.9 x 19.7 |
| reef-deep | arch | sights | 4654 | 937 | 35.4 x 12.8 x 7.7 |
| reef-deep | ridge | sights | 5419 | 939 | 3.2 x 12.7 x 7.8 |
| reef-deep | pillar | sights | 3328 | 645 | 3.3 x 12.4 x 3.3 |
| reef-deep | statue | sights | 4679 | 959 | 10.3 x 10.3 x 6.7 |
| reef-deep | wreck | sights | 2877 | 824 | 14.6 x 8.0 x 5.3 |

How the large ones stand:

- `reef`, `spire`, `pillar`, `statue`, `wreck`: middle on the ground at 0. `spire` and `pillar` look good from all sides.
- `ridge`: 6.5 m along z, 11.8 m high. In a row 6 m apart, every second one turned around, they make one wall.
- `wall`: 16 m along z, the face looks to +x, the back is open.
- `arch`: the opening is more than 20 m wide, the middle on the ground at 0.
- `gate`: one half of the boss gate, from the gap at x = 0 to x = 10. For the other half turn it around y by 180 degrees.
- `surfboard`, `beachball`, `buoy`: the middle at 0. The buoy floats at the top, its chain and anchor hang below.
- `pier`: 8 m along z, 0 is the water line.

Seabed: `seabed-sand`, `seabed-shells`, `seabed-rock` (color, height in alpha) with `-relief` for sand and rock, and `seabed-mask`
(red: shells, green: rock, blue: broad light and dark). All repeat without a seam.

## Ice of the second sea: `art/ice/build.sh public/models`

All faces are flat with hard edges. Material `ice`: the alpha of the map says what glows or lets light through (`mask: "glow"`).

| File | Part | Material | Triangles near | far | Width x height x depth |
| --- | --- | --- | --- | --- | --- |
| ice-things | berg | ice | 501 | 282 | 4.6 x 5.3 x 3.9 |
| ice-things | icepillar | ice | 389 | 229 | 2.3 x 10.9 x 2.3 |
| ice-things | icegate | ice | 1426 | 540 | 10.9 x 11.4 x 2.6 |
| ice-land | icewall | ice | 2014 | 908 | 6.8 x 12.5 x 17.5 |
| ice-land | crystals | ice | 392 | 195 | 2.6 x 2.5 x 2.1 |

- `berg`, `icepillar`: the middle at 0. The berg hangs from the surface or stands on the ground upside down.
- `icegate`: one half of a wall with a crack, from the crack at x = 0 to x = 10, the middle at y = 0. Half a turn makes the other side.
- `icewall`: 16 m along z, the face looks to +x, stands at y = 0. `crystals`: the root at 0.

Seabed: `ice-floor` (color, height in alpha), repeats without a seam.
