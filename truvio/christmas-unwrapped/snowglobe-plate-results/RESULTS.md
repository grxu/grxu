# Results: Christmas Unwrapped snow globe plate

**Date:** 2026-12-22
**Outcome:** 2 of 4 images pass all 7 checks. Both come from run 2. Run 3 was not needed.

## Top 2 picks
1. **`snowglobe-plate_b2-1.png`** The cleanest plate. The right tree sits low and stays clear of the headline. The greens are the closest to the gift reference. The base is evenly lit, so the logo will sit well on it.
2. **`snowglobe-plate_b2-2.png`** Brighter gift colours and a stronger glow on the snow. It ranks second for two small flaws. A background tree shows through the glass on the left, and it can read as a tree inside the globe. There is also a faint mark on the green ribbon, left of the bow.

## Checks
| Check | b1-1 | b1-2 | b2-1 | b2-2 |
|---|---|---|---|---|
| 1. Gifts | Pass | Pass | Pass | Pass |
| 2. Inside the glass | Pass | Pass | Pass | Pass |
| 3. Violet gift stands out | Pass | Pass | Pass | Pass |
| 4. Base | Pass | Pass | Pass | Pass |
| 5. Headline space (top 27%) | **Fail** | **Fail** | Pass | Pass |
| 6. Realism | Pass | Pass | Pass | Pass |
| 7. Nothing extra | Pass | Pass | Pass | Pass |

**Why run 1 failed check 5:** the right treetop reaches into the headline space. It peaks 19% from the top of the image in both. It only touches the right 10% of the width, and the rest of the sky is clean.
**Run 2:** the highest treetop is 34% from the top in b2-1 and 31% in b2-2. A pixel check found no trees, glass or snowflakes in the top 27%.

## Good to know for finishing
- **Globe shape:** in all 4 images the glass narrows toward the base, so it is not a perfect sphere. This is not one of the 7 checks, so I did not spend a run on it.
- **Gold ring:** it runs around the top edge of the base, as in the layout reference. It does not touch the glass.
- **Size:** 1744 x 2336 px, a hair taller than 3:4. Trim about 11 px of height for an exact 3:4.

## Settings used
- Model: GPT Image 2.6 Sunburst (`gpt_image_2_6`)
- 3:4, 2K, PNG, 2 images per run
- Quality: High. The handoff did not set one, and Grady chose it before run 1.
- References: `1_layout_ref_3x4.png` first, `2_gift_design_ref.png` second, both as supplied
- Quoted cost: 4 credits per run, 8 in total

## Prompt changes
**Run 1:** none. The handoff prompt was used word for word.

**Run 2:** one sentence added at the end of the Layout paragraph:
> Every treetop, including the large tree on the right, ends lower than the top of the globe, at least 35 percent down from the top of the image, even though Image 1 draws that tree taller.

**Reason:** the layout reference draws the right tree with its tip about 21% from the top, inside the headline space. The model copied it.

No image was retouched, upscaled or given text.
