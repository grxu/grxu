# Results: Christmas Unwrapped gift conveyor plates

2026-12-22. Model: GPT Image 2.6 Sunburst (exact match). Ratios 3:4 and 3:2 (exact match).

## Use these two
| Plate | File | Size |
|---|---|---|
| Empty scene | `conveyor-scene_b2-1.png` | 1744 x 2336 |
| Three gifts | `conveyor-gifts_b3-1.png` | 2048 x 1360 |

## Changes from the handoff, asked for by Grady
- Cheap 1K drafts first, then 2K renders of the picks only. The handoff asked for 4K.
- Gifts are true cubes. The original angle drawing had boxes about 10 to 25 percent too tall, with a very thin lid.
- New angle guide: `gifts_1_angle_ref_v2_cubes_3x2.png`. The camera looks down about 22 degrees. Sizes step up slightly from red to green to violet.

## Pass or fail: scene
| Check | b1-1 | b1-2 | **b2-1 (final)** |
|---|---|---|---|
| Belt path | Pass | Pass | Pass |
| Belt empty | Pass | Pass | Pass |
| Sky empty | Pass | Pass, tree tip just enters the top quarter | Pass |
| Realism | Pass | Pass | Pass |

Belt end: all versions follow the layout drawing. The far end bends right behind the trees. The prompt text says left.

## Pass or fail: gifts
| Check | b1-1 | b1-2 | b2-1 | b2-2 | **b3-1 (final)** |
|---|---|---|---|---|---|
| Three gifts | Pass | Pass | Pass | Pass | Pass |
| Same angle | Pass | Pass | Pass | Pass | Pass |
| Easy to cut out | Weak, orange glow on backdrop | Pass, narrow gaps | Pass | Pass | Pass |
| Design | Pass | Pass | Pass | Weak, gold dots smudged | Pass |
| True cubes (added) | Fail | Fail | Pass | Pass | Pass |

## Picks
- **Scene:** draft b1-1, chosen by Grady. It keeps the top quarter clear for the headline.
- **Gifts:** draft b2-2, chosen by Grady. The gold dots were cleaned up in the final render.

## Notes for the edit
- The gift light is close to neutral. Add the warm glow from the lower left in the composite.
- The gift backdrop measures about #B4B6C1, slightly darker than #B9BCC6, and it is even.
- One gold dot at the lower left of the violet box touches a star.

## Prompts
**Batch 1, both jobs:** the handoff prompts, word for word. 1K, medium quality, 2 images each.

**Gifts batch 2:** 1K, medium quality, 2 images. References: the new cube guide, then `gifts_2_design_ref.png`.
```
Reference images: Image 1 is a rough guide for the camera angle, proportions, size and position of three gift boxes. Match it exactly, but re-render everything as a real photograph; ignore its flat drawing style. Image 2 shows the true design of the gift boxes. Copy their paper, patterns, velvet ribbons and soft velvet bows exactly, but take the box proportions only from Image 1, and leave out the tags, houses, van and snow.

Scene: premium photorealistic studio product photograph of exactly three closed gift boxes standing in a row on a plain, even, light grey background (#B9BCC6), with clear space between them. Each box is a perfect cube: its height, width and depth are equal and every face is a true square. The boxes are not tall and not flattened. The three cubes differ only slightly in size: red is the smallest, green is a little larger, violet is the largest. All three are seen from the same angle: one vertical corner faces the camera, two sides are equally visible, and the camera looks down about 22 degrees so the lid is clearly visible as a full diamond shape.

Left: red paper with tonal dots, dark green velvet ribbon and bow. Middle: pine green paper with diagonal stripes, red velvet ribbon and bow. Right: deep violet paper with tonal stars and small gold dots, golden yellow velvet ribbon and bow. The ribbon crosses every visible side and the lid. The bow sits centred on the lid, with two loops and two short tails, the same style on all three boxes.

Light: soft, cool night light from the upper left with a gentle warm glow from the lower left on the boxes only, the same on all three boxes. The background stays evenly grey with no coloured glow. Only a very faint contact shadow under each box. Everything in sharp focus from front to back. Crisp folded paper, real velvet texture, straight edges.

Must not include: tags, labels, text, letters, numbers, logos, snow, reflections, extra gifts, props, coloured background.
```

**Scene batch 2 (final):** 2K, high quality, 1 image. Reference: `conveyor-scene_b1-1.png`.
```
Re-render Image 1 as the same photograph at higher resolution. Keep everything exactly as it is: composition, camera, the path and width of the conveyor belt, the rails, legs and rollers, the position, size and shape of every tree, light and bauble, the snow, the horizon, the light and all colours. Only add finer real detail: crisp steel rollers, snow grain, pine needles. The belt stays empty and is one continuous surface with smooth rails.

The sky stays completely smooth and empty, a plain colour gradient from deep midnight blue (#070089) at the top to deep violet (#400685) at the treeline, with no banding or noise.

Must not include: gifts, boxes or anything else on the belt, aurora, northern lights, stars, moon, clouds, falling snow, people, animals, vehicles, buildings, text, letters, numbers, logos.
```

**Gifts batch 3 (final):** 2K, high quality, 1 image. References: `conveyor-gifts_b2-2.png`, then `gifts_2_design_ref.png`.
```
Re-render Image 1 as the same photograph at higher resolution. Keep everything exactly as it is: the camera angle, the position, size and true cube proportions of all three gift boxes, the gaps between them, the ribbons, the bows and their tails, the light and all colours. Only add finer real detail: crisp folded paper edges and real velvet texture.

One correction, on the violet box only: the pattern is clean tonal violet stars with small, round, solid gold dots placed in the spaces between the stars, as on the violet box in Image 2. The gold dots never touch or overlap a star. Use Image 2 only for this pattern, not for box shape, tags, houses, van or snow.

The background is plain, even light grey (#B9BCC6) with no coloured glow, and only a very faint contact shadow under each box. Everything in sharp focus from front to back.

Must not include: tags, labels, text, letters, numbers, logos, snow, reflections, extra gifts, props, coloured background.
```
