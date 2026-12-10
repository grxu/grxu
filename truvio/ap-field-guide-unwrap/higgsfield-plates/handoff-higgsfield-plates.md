# Handoff: Higgsfield prop plates (AP Field Guide Unwrap)

10 December 2026. Work by Grady with Claude. Repo folder: `truvio/ap-field-guide-unwrap/higgsfield-plates/` on branch `claude/trusting-lovelace-qqkedo` (grxu/grxu).

## Where it stands
- All 8 prop plates exist in Higgsfield and are saved here at full resolution. Each plate has a main pick, and every plate but 03 has a second pick.
- The picks are Claude's calls. Grady has not reviewed them yet.
- Nothing has gone into After Effects yet. No cut-outs, colour checks or logo work have happened.
- Spend: 40 credits of a 64-credit cap Grady set. Balance went from 955.74 to 915.74.

## Next steps
1. Grady reviews `picks/` against `contact-sheets/all-picks.jpg` and swaps any main pick for its `_b`.
2. Grady copies plates 01 to 07 into the After Effects project under `assets/box/`. Plate 08 goes to `assets/ornaments/ornaments_sheet.png`.
3. Grady cuts 08 into the five ornaments: orn_01 (bow), orn_02 (gingerbread), orn_03 (bell), orn_04 (candy cane), orn_05 (bauble).
4. Grady runs the brand colour check from `brief/higgsfield-prompt-box-and-ornaments.md`. The gold ribbon on 05 and 06 needs a masked Hue/Saturation pass (see QA).
5. Grady cuts out every plate except 07 and adds the Truvio logo to the tape in After Effects.

## Open items

| Item | Who | Why it matters |
|---|---|---|
| Review of Claude's picks | Grady | Every pick below is unreviewed. Plates 02 to 07 were built from the 01 and 04 picks, so a change to 01 or 04 means new runs. |
| Gold reads deep on 05 and 06 | Grady | The ribbon samples near (217, 145, 20) against #FFB310 (255, 179, 16). It reads amber gold, not orange, but sits below the brand value. |
| Higgsfield labelled every job "nano_banana_2" | unknown, ask Grady | The runs asked for Nano Banana Pro (model id `nano_banana_pro`). The label is likely an internal name. Output came back at 2K. |
| After Effects project location | unknown, ask Grady | The brief names `Truvio_AP_Field_Guide_Unwrap.jsx`. It is not in this repo. |

## Brief
The brief is the handoff Grady supplied, kept whole in `brief/`. `brief/HANDOFF.md` holds the job, settings, run order and QA list. `brief/higgsfield-prompt-box-and-ornaments.md` holds the prompts. From the handoff, word for word:

> Your job is only the props: 8 photographic plates (7 of one cardboard box in different states, plus 1 sheet of 5 ornaments). The guide pages, the Truvio logo, the headline and the end card are all added in After Effects. Never generate text or logos.

## Decisions

Grady chose (10 December 2026):
- Confirm every Higgsfield action before it runs. Each of the three rounds ran only after a yes in chat.
- Credit cap of 64 for the whole job. Claude had suggested 100.
- Stop a plate once one image is good enough. No plate got a run beyond the one that passed.

From the brief (Grady's handoff, written before this session):
- Nano Banana Pro, 2K, 2 images per run, at most 3 runs per plate.
- 01 first. 02, 03 and 04 are edits of the 01 pick. 05 and 07 are edits of the 04 pick.
- Layout drawings attached on every run. The three `DO-NOT-ATTACH` files were never uploaded.

Claude's calls (not reviewed yet):
- All main and `_b` picks. Reasons per plate are under "What was made".
- Plates 06 and 08 ran in the first round with 01. They depend on no pick.
- 08 run 2 changed the gingerbread line to the brief's fix and added "no mouth". The smile stayed.
- 08 run 3 edited the run-2 sheet instead of generating a new one. The edit removed the smile and kept the other four ornaments.
- The 04 pick and the 08 run-2 sheet went in as earlier Higgsfield job ids, not as new uploads.

## What was made

![All eight main picks](contact-sheets/all-picks.jpg)

Top row: 01, 02, 03, 04. Bottom row: 05, 06, 07, 08. These are generated props, not final art. Cut-outs, colour and the logo come later in After Effects.

- **01 open box.** Front face about 60% of frame width, top edge at mid-height, flaps out. `_b` runs too large and too square.
- **02 flaps up.** Same box, same framing. Both images pass.
- **03 closed, front.** Tape runs left to right along the seam. The second image ran the tape front to back and down the front face, so it sits in `rejects/`.
- **04 closed, top.** Lid about 1.4 times as wide as tall, about 60% of frame width. `_b` runs larger in frame.
- **05 gift, top.** Same box as 04 in violet wrap with a gold ribbon cross, no bow. The main pick has the closer violet.
- **06 gift bow.** Eight-loop rosette, no tails. It fills about 60% of frame width against a target of 45%.
- **07 cardboard close-up, 4:5.** Tape straight across, centred. The main pick has one soft scuff. `_b` has a small tear.
- **08 ornaments.** Gingerbread with two dot eyes and three green buttons, gold jingle bell with slot, violet and white candy cane, blue bow, green bauble.

![Round 3: 05 pair, then 07 pair](contact-sheets/round3_plates-05-07.jpg)

## Files

| File | What it is |
|---|---|
| `handoff-higgsfield-plates.md` | This file. |
| `picks/` | 15 PNGs, full resolution, untouched. Main picks use the names the brief asks for (`picks/01_box_open_front.png` to `picks/08_ornaments_sheet.png`). Second picks end in `_b`. Plate 03 has no `_b`. |
| `rejects/` | 5 PNGs that failed QA. The file name says why. `rejects/08_ornaments_run2b_reject-smile_edit-source.png` is the sheet the final 08 was edited from. |
| `contact-sheets/all-picks.jpg` | The 8 main picks on one sheet, for review. |
| `contact-sheets/round2_plates-02-04.jpg` | Round 2: the 01 pick, 02 a and b, 03 a (top), 03 b, 04 a and b (bottom). |
| `contact-sheets/round3_plates-05-07.jpg` | Round 3: 05 a and b, 07 a and b. |
| `brief/HANDOFF.md` | Grady's original handoff: settings, run order, QA list. |
| `brief/higgsfield-prompt-box-and-ornaments.md` | The prompts, one heading per plate, plus fixes. |
| `brief/01_ATTACH_layout_...` to `brief/08_ATTACH_layout_...` | Flat layout drawings attached to each run. Framing only. |
| `brief/90_DO-NOT-ATTACH_reference-clip-beats.png` | The reference clip. Carries another company's logo. For your eyes only, never upload. |
| `brief/91_DO-NOT-ATTACH_where-the-props-go_mock-tree.png`, `brief/92_DO-NOT-ATTACH_video-storyboard_mock.png` | Flat mocks of the tree and the storyboard. Not final. |

## How to edit
- Every run used the prompt under its heading in `brief/higgsfield-prompt-box-and-ornaments.md`, word for word, except plate 08.
- Settings: model `nano_banana_pro`, resolution 2k, aspect 1:1 for 01 to 06, 4:5 for 07, 16:9 for 08. Cost: 4 credits per 2 images.
- 08 run 2 replaced the gingerbread clause with "a plain gingerbread man cookie with a soft baked surface, with only white outline icing, two dot eyes and three green buttons (hex #2DB34A), and no mouth" and added "no mouth" to the exclusions.
- 08 run 3 attached the run-2 sheet as the only reference, with this prompt: "Edit the reference image. Remove the mouth from the gingerbread man: erase the white smile icing line completely and fill that area with plain baked gingerbread surface, so the face has only the two white dot eyes. Keep everything else exactly the same: the same five ornaments, same positions, same sizes, same colours, same light, same shadows and same white background. No text, no logos."
- To redo a box edit, attach the 01 pick (02 to 04) or the 04 pick (05, 07) plus that plate's layout drawing. Swap the pick first, then run.

## QA results
Colours are averaged RGB samples from the full-resolution files.

- Tape on 04 main pick: (81, 28, 131) against #400685 (64, 6, 133).
- Tape on 07: (74, 25, 120) on both images.
- Wrap on 05: main pick (77, 27, 128), `_b` (85, 34, 134).
- Ribbon on 05: about (217, 145, 20) against #FFB310 (255, 179, 16).
- Cardboard on 07: about (202, 157, 120) against the prompt's #D4A474 (212, 164, 116).
- Backgrounds on the white plates run 233 to 255 per channel, a light grey rather than pure #FFFFFF. Cut-out removes them.
- No text, letters or logos on any pick. Checked by eye.
- Output sizes: 2048 x 2048 (01 to 06), 1856 x 2304 (07), 2752 x 1536 (08).

## Session log
- 10 December 2026, round 1 (12 credits): 01, 06 and 08 from text with layout drawings. 01 and 06 passed. Both 08 sheets had a smiling gingerbread, and one had a hand bell in place of a jingle bell.
- Round 2 (16 credits): 02, 03 and 04 as edits of the 01 pick, and 08 with the brief's gingerbread fix. 02, 03 and 04 passed. 08 still smiled.
- Round 3 (12 credits): 05 and 07 as edits of the 04 pick, and 08 as an edit removing the mouth. All passed.

## Related
- `truvio/pim-ads/`: other Truvio campaign work in this repo.
- `truvio-higgsfield-ad` (skill): writes Higgsfield prompts for Truvio ad briefs.
