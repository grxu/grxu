# Ad 05 B desk photos: results

**Pair 1 is ready to use.** It passes all 8 checks. Pair 2 looks more like a real photograph, but it is a near miss on the pair match.

![Contact sheet](contact-sheet.png)

- **Made:** 12 images (4 standing, 8 sitting) in 5 batches, for 9 credits.
- **Settings:** Nano Banana 3, High thinking, 4:3, 2K. The model returns 2336 x 1752 at this setting.
- **Files:** untouched originals. No retouching, upscaling or text.

## Top 2 pairs

### Pair 1 (recommended)
`ad05b-standing_b1-3.png` + `ad05b-sitting_from-b1-3_b1-1.png`

- The feet are in the same place, with no measurable shift.
- The lower columns keep their height. The bolt on each column sits within about 4 px of its place in the standing photo.
- The same grain figures appear in the same places on the tabletop.
- The shadow falls behind the desk in both photos.
- Weak point: the light is flatter, so it looks a little less photographic than pair 2.

### Pair 2 (near miss)
`ad05b-standing_b1-4.png` + `ad05b-sitting_from-b1-4_b3-1.png`

- This is the more photographic desk, with crisper steel edges and a softer directional shadow.
- The feet, grain, camera and light match.
- The lower columns are about 19 px (1.1% of the frame height) shorter in the sitting photo. A cut or side-by-side hides this. A direct morph shows the fixed part of the leg shrinking.
- Possible fix on your side: use the lower columns from the standing photo in both states. The feet line up without any shift.

## Check results

1 Real photo, 2 Construction, 3 Adjustable, 4 Walnut and black, 5 Whole desk in frame, 6 Clean background, 7 Nothing extra, 8 Pair match.

### Standing

| Image | 1 | 2 | 3 | 4 | 5 | 6 | 7 | Note |
|---|---|---|---|---|---|---|---|---|
| `b1-1` | Pass | Pass | Pass | Pass | Pass | **Fail** | Pass | The shadow runs off the left edge of the frame. |
| `b1-2` | Pass | Pass | Pass | Pass | Pass | **Fail** | Pass | The shadow runs off the left edge of the frame. |
| `b1-3` | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Chosen. Flatter light than b1-4. |
| `b1-4` | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Chosen. Most photographic of the four. |

All four span 13.5 to 85.5% of the width. The top is at 14.8% and the lowest foot is at 92%.

### Sitting

Check 3 applies to the standing photos only. "Column" is how much shorter the lower column is than in the standing photo, measured on the left leg.

| Image | 1 | 2 | 4 | 5 | 6 | 7 | 8 | Column |
|---|---|---|---|---|---|---|---|---|
| `from-b1-3_b1-1` | Pass | Pass | Pass | Pass | Pass | Pass | Pass | about 2 px |
| `from-b1-3_b1-2` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** | 27 px |
| `from-b1-4_b1-1` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** | 44 px |
| `from-b1-4_b1-2` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** | 29 px |
| `from-b1-4_b2-1` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** | 38 px |
| `from-b1-4_b2-2` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** | 29 px |
| `from-b1-4_b3-1` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** (closest) | 19 px |
| `from-b1-4_b3-2` | Pass | Pass | Pass | Pass | Pass | Pass | **Fail** | 25 px |

All eight span about 14.3 to 84.7% of the width. The top is at 34.5% and the lowest foot is at 92%. The drafts have the same small change in width.

**How check 8 was judged.** The feet and grain match in all eight. The column height is the only reason for a fail. The brief says only the height changes, and the lower column is a fixed part. Column heights were read by eye from enlarged crops, so allow a few pixels either way. The grain was also compared by eye, with the tabletops flattened to the same view.

## For the animation

- The walnut is slightly darker and warmer in every sitting photo. Average tabletop colour in pair 1 goes from RGB 171, 143, 128 to 168, 133, 113. Part of that probably comes from the new viewing angle. Plan a small colour match for a morph.
- The control panel buttons are blank in all 12 images.
- There are small bolt marks near the top of the lower columns in b1-3 and b1-4. They are not text or logos.

## Prompt changes, word for word

- **Prompt 1, batch 1:** none.
- **Prompt 2, from b1-3, batch 1:** none.
- **Prompt 2, from b1-4, batch 1:** none.
- **Prompt 2, from b1-4, batch 2:** added at the end, from your list: "Do not redraw the desk. Only slide the tabletop and the upper column sections down."
- **Prompt 2, from b1-4, batch 3:** kept the batch 2 line and added this. It is new wording, not from your list: "The wider lower column sections do not move and do not get shorter: they keep exactly the same height as in the first image, so their top edges are now completely hidden behind the front edge of the tabletop, as in the second image. No slimmer upper section and no seam is visible below the tabletop."

b1-4 has used its 3 batches. b1-3 has used 1 of 3, and prompt 1 has used 1 of 3.

## Higgsfield job IDs

| Image | Job |
|---|---|
| `standing_b1-1` | b9296333-ed58-465b-8a9c-072a5c42247b |
| `standing_b1-2` | ee311718-b039-4777-bb25-0aefb93c1402 |
| `standing_b1-3` | d5ecae27-083b-4c11-b6ba-a0ca9b2a6730 |
| `standing_b1-4` | 48e7bfdf-c73b-44e3-9ca8-eb3d591400e1 |
| `sitting_from-b1-3_b1-1` | 7bdc6d0e-6537-47ee-a81b-dfc298478169 |
| `sitting_from-b1-3_b1-2` | aeec1127-bf27-4274-b3ee-7d0074505665 |
| `sitting_from-b1-4_b1-1` | 08e2f248-4453-4a0a-98af-42f7d4c4428a |
| `sitting_from-b1-4_b1-2` | cd41213d-445e-4485-8639-6d4a9fb5768d |
| `sitting_from-b1-4_b2-1` | 4985d15f-d0e8-4bed-82c1-44c11915dc71 |
| `sitting_from-b1-4_b2-2` | 300055e0-9328-4d45-9bd9-82d98f9a1011 |
| `sitting_from-b1-4_b3-1` | ddccfa20-135d-4748-9d3a-ec343670e5af |
| `sitting_from-b1-4_b3-2` | 05859ab8-fcbf-4ae3-9391-c0a6ad5eaf57 |
