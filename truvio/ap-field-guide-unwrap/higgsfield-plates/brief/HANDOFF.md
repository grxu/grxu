# Higgsfield handoff: AP Field Guide Unwrap, box + ornament plates

## What this is for
Truvio is posting a short looping LinkedIn video (4:5, about 10.5 s) to promote a free PDF, the *AP Automation Field Guide for D365FO*. In the video a cardboard box opens, the real pages of the guide fly out into a Christmas-tree shape with a few ornaments, they fall back in, the box closes, turns into a Deep Violet gift, and an end card shows the headline. It is stop-motion style: real-looking props swapped frame by frame.

The video is built in After Effects. **Your job is only the props:** 8 photographic plates (7 of one cardboard box in different states, plus 1 sheet of 5 ornaments). The guide pages, the Truvio logo, the headline and the end card are all added in After Effects. Never generate text or logos.

See `90_DO-NOT-ATTACH_reference-clip-beats.png` for the clip we are copying the motion from (it is another brand's ad, for your eyes only), and `91_...mock-tree.png` / `92_...storyboard_mock.png` for where your props end up (flat mock, not the final look).

## Files in this zip
| File | Use |
|---|---|
| `higgsfield-prompt-box-and-ornaments.md` | The prompts. Each plate has its own heading (`## 01_box_open_front` ...). Paste the paragraph under the heading as one block. |
| `01_ATTACH_layout_...` to `08_ATTACH_layout_...` | Flat layout drawings, one per plate. Attach as described in the run order. They fix framing and size, not the look. |
| `90_DO-NOT-ATTACH_reference-clip-beats.png` | The original ad, 6 beats. Contains another company's logo: never attach it. |
| `91_DO-NOT-ATTACH_where-the-props-go_mock-tree.png` | Our mock of the tree: shows how small the ornaments end up and where they sit. |
| `92_DO-NOT-ATTACH_video-storyboard_mock.png` | 8 frames of the whole video, flat mock. |
| `HANDOFF.md` | This file. |

## Settings (every run)
- **Model:** Nano Banana Pro
- **Resolution:** 2K
- **Batch:** 2 per run (never 4)
- **Aspect ratio:** 1:1 for plates 01-06, 4:5 for 07 (use 3:4 if 4:5 is not offered), 16:9 for 08

## Run order and what to attach
The box must look like **the same box** in every plate. So plate 01 is made first, and 02-04 are edits of the one you pick.

| Step | Plate | Paste prompt under heading | Attach |
|---|---|---|---|
| 1 | 01 open box, front | `01_box_open_front` | `01_ATTACH_layout_box-open-front.png` |
| 2 | Pick the best 01. Save it as `01_box_open_front.png`. Everything after depends on it. | | |
| 3 | 02 flaps up | `02_box_flaps_up_front` | your `01_box_open_front.png` + `02_ATTACH_layout_box-flaps-up.png` |
| 4 | 03 closed, front | `03_box_closed_front` | your `01_box_open_front.png` + `03_ATTACH_layout_box-closed-front.png` |
| 5 | 04 closed, from above | `04_box_closed_top` | your `01_box_open_front.png` + `04_ATTACH_layout_box-closed-top.png` |
| 6 | Pick the best 04. Save it as `04_box_closed_top.png`. | | |
| 7 | 05 gift, from above | `05_gift_top` | your `04_box_closed_top.png` + `05_ATTACH_layout_gift-top.png` |
| 8 | 06 gift bow | `06_gift_bow` | `06_ATTACH_layout_gift-bow.png` |
| 9 | 07 cardboard close-up | `07_cardboard_closeup` | your `04_box_closed_top.png` + `07_ATTACH_layout_cardboard-closeup.png` |
| 10 | 08 ornaments | `08_ornaments_sheet` | `08_ATTACH_layout_ornaments-sheet.png` |

If a result comes back flat, cartoon-like or copies the drawing's plain colours, run it again **without the layout drawing** (keep the 01 or 04 photo attached for the edits). The prompt's percentages carry the layout.

## What a good plate looks like
- A photo, not an illustration: real corrugated cardboard, soft folds, satin sheen, glossy highlights.
- Pure white background (except 07, which is cardboard edge to edge), with a soft shadow to the lower right. Light from the top left on every plate.
- 01 to 04 are clearly the same box: same tan colour, same proportions, same size in the frame.
- Tape and gift wrap read Deep Violet (#400685), not blue or plum. Gift ribbon, gift bow and jingle bell read warm gold (#FFB310), not orange or brass.
- Ornaments (08), left to right: gingerbread man (brown, white icing, green buttons), gold jingle bell, violet-and-white candy cane, blue satin bow, glossy green bauble. Not touching, all about the same height.
- **No text, letters, numbers or logos anywhere**, including on the tape and the gingerbread. No smile on the gingerbread.
- The whole object is inside the frame with white space around it (except 07).

If a batch misses, the fixes are at the end of the prompt file (`## Fixes if a batch misses`). Try at most 3 runs per plate, then send back your best with a note on what is still wrong.

## Send back
Up to 2 picks per plate, full resolution, named exactly:
`01_box_open_front.png`, `02_box_flaps_up_front.png`, `03_box_closed_front.png`, `04_box_closed_top.png`, `05_gift_top.png`, `06_gift_bow.png`, `07_cardboard_closeup.png`, `08_ornaments_sheet.png`
(add `_b` for a second pick, e.g. `05_gift_top_b.png`). Don't remove backgrounds or retouch: cut-outs, colour checks and the Truvio logo on the tape are done in After Effects.
