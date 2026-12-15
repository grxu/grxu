# Handoff: Ad 02 clock layers (Truvio, F&O Products LinkedIn ad)

15 December 2026. Work by Grady with Claude. Repo folder: `truvio/fo-ads/ad02-clock-layers/` on branch `claude/wizardly-hopper-vdbdyj` (grxu/grxu).

## Where it stands
- Every moving layer of the Ad 02 stop-motion now has a Higgsfield pick: a full-circle clock, loose paper sheets, and runner poses 2, 3 and 4.
- Pose 1 is not in this folder. It sits in Grady's "Ad02 Man Poses" Higgsfield handoff zip, as `Ad02_Man_pose1_on-lavender_1856x2304.png` and his AE cutout.
- The After Effects build has not started. Grady owns it.
- Nothing is blocking. The open items below are review calls for Grady.

## Next steps
1. Grady: open `contact_run-cycle_p1-p2-p3-p4.jpg` and `contact_clock_full.jpg` and confirm the picks.
2. Grady: pick the clock height in AE. Use `mock_clock_in-layout_centre109pct.png` or `mock_clock_in-layout_centre104pct.png` as the guide.
3. Grady: cut out the poses, sheets and clock in AE. Mask the clock with a circle and put it on a lavender solid.
4. Claude, only on Grady's request: rerun a layer with Higgsfield. Runs left per the original handoff limits: sheets 1, pose 3 1, pose 4 1. Pose 2 and the clock have used their limit.

## Open items

| Item | Who | Why it matters |
|---|---|---|
| Clock height: centre at 109% (layout) or 104% | Grady | At 109% the bottom edge cuts the 10 and the 2. At 104% the rim sits at about 59% instead of 64%. |
| Pose 2 pick 1 cleanup check | Grady | A ghost hand was painted out with a flat fill. Faint marks remain behind the knee and right of the bundle. Check them on the cutout. |
| Pose 4 free arm stays forward | Grady | The brief asked for the right arm to swing back. Accept it or spend the last pose 4 run. |
| Sheet background darker than #E6E8FC | Grady | Sheets pick 1 samples about #CACFED. The sheets get cut out, so it is fine to keep. |
| Model label | unknown, ask Grady | Jobs were sent as `nano_banana_pro`. Status reads `nano_banana_2` for the same job, so it is most likely an internal name. Higgsfield has not confirmed it. |

## Brief
Grady's asks, as given:
- "Help me to execute this zip file with HF. But tbh I prefer we do render new than editing a current AI generation."
- "Extract these 3 zip and execute the Higgsfield."
- "Let's start fresh for the clock. The clock can be in a full circle, so we can just crop it later on. That doesn't matter. I just feel like we're going around only for clock generation which is crazy. What do you need for me to make the next run successful."
- "package everything into a handoff zip"

The three Higgsfield handoffs he sent: "Ad02 Clock Only" (fresh render, no hands, layout panel), "Ad02 Paper Sheets" (six single sheets, none overlapping), and "Ad02 Man Poses" (poses 2 to 4 as edits of pose 1). The first zip, "Ad02 Clock CleanPlate", asked for an edit that removes the hands. Grady dropped it in favour of a fresh render.

## Decisions

Grady chose (15 December 2026):
- Fresh renders over edits of an AI image. Editing the old plate kept the hands and broke the 1.
- Any similar man for the clock scene, no identity match needed.
- Clock face 10, 11, 12, 1, 2 with no ticks. Later replaced by the full circle below.
- Poses 2 to 4 as edits of pose 1. The four frames need the same face, suit and size.
- One run per layer, then review. He approved round 2 for the clock and pose 2.
- Clock as a full circle, cropped in AE. All 12 numerals, 4K square. The model kept placing the cropped arc too high, so placement moved to AE.
- Folder moved to `truvio/fo-ads/ad02-clock-layers/`. The zip holds every file in the folder (about 80 MB), outputs only.

Claude's calls (not reviewed yet):
- Clock rounds 1 and 2 ran without the layout panel. The panel shows ticks and no 10, so it clashed with Grady's change.
- Pose 2 round 2 prompt got one extra line: "He has exactly two hands: the right hand moves back with the arm, and no hand or part of a hand is left in the air in front of him." It didn't fix the ghost hand.
- Ghost hands in both pose 2 takes were painted out with a flat background fill. The untouched files are kept as `_raw`.
- Pick order: sheets pick 1 has bars closest to the old look. Pose 2 pick 1 has the arm swing closest to the brief. Clock pick 1 is the larger clock.
- Pose 4 pick 1 kept with the arm forward, read as "a slightly different hand gesture" from the fine-to-keep list.

## What was made

Run cycle, pose 1 (Grady's, from his zip) then poses 2, 3 and 4. Pose 2 has the ghost hand painted out.

![Run cycle poses 1 to 4](contact_run-cycle_p1-p2-p3-p4.jpg)

Full-circle clocks, pick 1 and pick 2, then pick 1 in the 4:5 layout. The flat lavender band at the top of the third panel is a mock fill, not part of the render.

![Full-circle clocks](contact_clock_full.jpg)

Clock pick 1 placed in the 1856x2304 frame, centre at 109% and at 104%. These are mocks built with Python, circle-masked onto #E6E8FC.

![Clock at 109 percent](mock_clock_in-layout_centre109pct.png)
![Clock at 104 percent](mock_clock_in-layout_centre104pct.png)

Round 1 clock and sheet takes. The two cropped clocks are superseded.

![Round 1 clocks and sheets](contact_clock-sheets.jpg)

## Files

| File | What it is |
|---|---|
| `Ad02_Clock_full_pick1_4096.png` | Final pick. Full clock, 4096 square, about 3,500px across. |
| `Ad02_Clock_full_pick2_4096.png` | Second pick. Smaller clock (75% of frame). |
| `Ad02_Clock_only_pick1.png`, `Ad02_Clock_only_pick2.png` | Superseded. Round 1 cropped clocks, rim at 46% and 50%. |
| `Ad02_Clock_only_r2_pick1.png` | Superseded. Round 2 cropped clock, rim at 55%. |
| `Ad02_Sheets_pick1.png`, `Ad02_Sheets_pick2.png` | Final picks. Six sheets each, none overlapping, 1856x2304. |
| `Ad02_Man_pose2_pick1.png`, `Ad02_Man_pose2_pick2.png` | Final picks, ghost hand painted out by Claude. |
| `Ad02_Man_pose2_pick1_raw.png`, `Ad02_Man_pose2_pick2_raw.png` | Untouched Higgsfield output for pose 2, ghost hand in place. |
| `Ad02_Man_pose3_pick1.png`, `Ad02_Man_pose3_pick2.png` | Final picks. The two are almost the same. |
| `Ad02_Man_pose4_pick1.png` | Final pick. Arm stays forward. |
| `mock_clock_in-layout_centre109pct.png`, `mock_clock_in-layout_centre104pct.png` | Placement mocks, not finals. |
| `contact_*.jpg` | Review contact sheets. |
| `REPORT-run1.md` | Run-by-run report: prompts changed, job IDs, checks, credits. |
| `handoff-ad02-clock-layers.md` | This file. |

## How to edit
- For a new Claude session: load `truvio-work` and `truvio-higgsfield-ad` (repo path `.claude/skills/`). Read `REPORT-run1.md` for the exact prompts and job IDs.
- Higgsfield settings used: model `nano_banana_pro`, 2K 4:5 for sheets and poses, 4K 1:1 for the full clock. Pose edits attach pose 1 as `image_references`.
- Keep these rules: paste handoff prompts word for word, change them only through the handoff fix tables, and log every change. Stop at the run limits. Grady sets placement and type in AE, so no generation fixes layout.
- Grady's Higgsfield handoffs are not in the repo. Ask Grady for the zips to rerun a pose. Pose 1 is the reference for every pose edit.

## QA results
- All poses measured against pose 1 (man bounding box height 822px): pose 2 picks 813 and 832, pose 3 picks 826 and 841, pose 4 pick 834.
- Pose 4 pick 1 sits about 40px left of pose 1.
- Clock rim top (cropped takes): 45.5% and 49.8% in round 1, 55.2% in round 2. The target was 64%.
- Full clock pick 1: diameter about 85% of the 4096 frame. Scaling it to 111% of 1856 means a 0.59 downscale, so it stays sharp.
- Sheets pick 1 background samples about #CACFED (target #E6E8FC).
- Credits: 20 in round 1, 8 in round 2, 8 for the full clock. 36 in total.

## Session log
- 15 December 2026: Grady sent the Clock CleanPlate zip, then dropped the edit route for a fresh render.
- 15 December 2026: round 1 ran all three handoffs, one run each (10 images). Pose 2 failed with a ghost hand. Clocks came out too small and too high. Commit ec8ce79.
- 15 December 2026: round 2 ran the clock (fix row "Clock too high, low or big") and pose 2 (fix row "Size or position drifted" plus the two-hands line). The clock improved to 55% but stayed too high. Pose 2 kept the ghost hand, painted out after. Commit b68b163.
- 15 December 2026: full-circle 4K clock, first try clean. Commit 8983c71.
- 15 December 2026: folder moved to `truvio/fo-ads/ad02-clock-layers/` and packed as this handoff.

## Related
- `truvio/fo-ads/ad04-e-invoicing-every-entity/`: repo path, the next ad in the same F&O series.
- `Ad02-Cash-Position-first-pass/`: repo path, an earlier Ad 02 concept (subway and rooftop plates).
- `.claude/skills/truvio-higgsfield-ad/`: repo path, the skill that writes Higgsfield prompts for Truvio ads.
