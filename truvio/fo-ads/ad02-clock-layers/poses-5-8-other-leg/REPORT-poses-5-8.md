# Ad 02 runner, poses 5 to 8 (other leg): Higgsfield report

15 December 2026. From Grady's "Ad02 Man Poses Other Leg" handoff. All runs edit pose 1 (Higgsfield media 4594978a-3207-4475-a438-54567e2422b6, the same file as the first poses handoff).
Model `nano_banana_pro`, 2K, 4:5, 2 images per run. Output 1856x2304. Credits used: 24 (12 images).
Pose 1 man height for reference: 822px, head top at y 658, lowest shoe at y 1480.

## Pose 5, support: no keeper (runs 2/2, stopped)
- Run 1, prompt as written. Jobs 9b996ffa, 93516606. Both are near copies of pose 1: same leg outline, arm still forward. Both are also 8-10% taller, because the planted foot sits lower.
- Run 2, prompt rewritten by outline (Grady approved): keep pose 1's leg outline, put the leg nearer the camera behind, swing the arm back. Fix rows "Floating extra hand" and "Size or position drifted" added. Jobs ffa0ac41, 9eef0168.
  - ffa0ac41: size is right (824px), but the free arm disappears and a ghost hand floats in front.
  - 9eef0168: two hands in front, one of them floating.
- Legs swapped: can't be seen. Both legs are the same navy in side view, so a swapped pose 5 has pose 1's outline.

## Pose 6, passing: no keeper (runs 2/2, stopped)
- Run 1, prompt as written. Jobs dd1c0be1, ac80e618. Both copy pose 1's legs (back leg stretched out, front planted). No leg swings through.
- Run 2, prompt rewritten by outline: the knees cross, no leg stretched out behind. Same two fix rows. Jobs edc4e9fc, 348e04cd.
  - Both still stretch the back leg out behind. 348e04cd also smears both legs.

## Pose 7, flight: 2 picks (runs 1/2)
- Pick1 = `Ad02_Man_pose7_pick1.png`, job 0fabd4d8-ffa6-40e8-bc01-e5ecc66170a4. Front leg reaches forward, back leg kicked up, free arm swung back behind the hip, as the brief asks.
  A ghost hand floated in front of him. Claude painted it out with a flat background fill. Untouched file: `Ad02_Man_pose7_pick1_raw.png`.
  Head at the same height. The front shoe hangs 93px below pose 1's lowest shoe, so he reads 11% taller. Check it against the rim in AE.
- Pick2 = `Ad02_Man_pose7_pick2.png`, job 950929f4-98d9-4956-8534-06a5eead8fa2. Same legs, 845px tall (+3%). The arm stays forward, so it reads close to pose 3.
- Prompt changes: none.

## Pose 8, contact: 2 picks (runs 1/2)
- Pick1 = `Ad02_Man_pose8_pick1.png`, job da633e8e-ff12-45b2-a2b7-8f62034563ec. Front heel and back toe down, arm forward. 839px (+2%). Where the thighs cross, the back leg sits on top, so the legs read swapped against pose 4.
- Pick2 = `Ad02_Man_pose8_pick2.png`, job 925c63b4-1fdc-4f39-906e-943d81f287ea. Same stance, 865px (+5%), sits a little lower.
- Prompt changes: none.

## What this means for the loop
- The edit model holds on to pose 1's leg outline. It changes arms and adds ghost hands sooner than it moves a leg.
- Poses 5 and 6 can't come from more pose 1 edits. Options for Grady: build pose 5 in AE from pose 1 with pose 7 pick1's back-swung arm, and build pose 6 by reusing pose 2 with a changed arm. Or start a fresh generation from a reference with the knees crossing.

Contact sheets: `contact_cycle_p1-p4_p7-p8.jpg` (poses 1, 2, 3, 4, 7, 8) and `contact_rejected_p5-p6.jpg` (row 1: pose 5 run 1 and run 2, row 2: pose 6 run 1 and run 2).

## Fresh renders for poses 5 and 6 (Grady's call), run 1, no keeper
Method: no edit. Two references: pose 1 for the man, and a grey mannequin pose guide drawn by Claude (`guide_pose5.png`, `guide_pose6.png`, made by `draw.py`). 8 credits.
- Pose 5, job 942d8e50: a copy of pose 1, arm forward. Job 99018bce: zoomed in about 2x, arm forward.
- Pose 6, job bc9bbedf: the swing leg is right, but pose 1's back leg stays too, so he has three legs. Job f21b2f32: a copy of pose 1.
- The model still copies pose 1 whenever pose 1 is attached. The guide only adds parts on top of it.
Contact sheet: `contact_fresh_p5-p6_guide-a-b.jpg` (each row: guide, take a, take b).

## Text and pose guide only, no pose 1 attached (Grady's call): picks for 5 and 6
Method: the pose guide is the only reference, and the prompt describes the man. 8 credits. All four takes drew him about 2x pose 1's size.
- Pose 5 pick1 = `Ad02_Man_pose5_pick1.png`, job 9656a41a-69c6-42dc-b182-b795bc527dfb. Pose 1's leg outline, free arm swung back behind the hip, flat lavender background.
- Pose 6 pick1 = `Ad02_Man_pose6_pick1.png`, job 99d78bab-3a72-4819-8868-1a72a1bd236d. A real passing stride: one leg planted straight, the other knee lifted in front, knees crossing, arm forward.
- `_fit-to-pose1` versions: Claude scaled them down (0.48 and 0.46) so the head top sits at y 658 and the lowest shoe at y 1480, as in pose 1. The space around them is filled with #E6E8FC.
- Drift against poses 1 to 4: a different face and fuller swept-up hair, a slimmer and more upright build, and a thicker bundle with no grey bars. Pose 6 stands more upright, so he reads smaller. It shows in an 8-frame cycle.
- Rejected: job 6336c088 (pose 5) has a grey gradient background and floor shadow. Job 8db613ac (pose 6) stretches the back leg out, so it isn't a passing pose.
- Credits for poses 5 to 8 in total: 40.
Contact sheets: `contact_cycle_8-frames.jpg` (poses 1 to 8, with 5 and 6 fitted) and `contact_text-guide_p5a-p5b-p6a-p6b.jpg`.
