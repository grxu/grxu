# Ad 08 – Rekeying Digital Invoices – Higgsfield first pass

## Update: drift review and reruns (approved by Grady)
A drift review against the layout refs found two problems. (1) Both G1 picks had him leaning in with a hand at the keyboard, which reads as typing and cuts against the "nobody retypes" message. (2) F1 pick2 had the invoice moved to the centre and drawn as a heavy grey-block wireframe. Grady approved reruns past the G1 cap. The replaced files are in `superseded/`.

- **G1, 2 extra runs (8 credits, beyond the 20-credit cap, approved).** Prompt changes: "relaxed, sitting back a little in his chair with" became "sitting back in his chair, relaxed, with". "One hand rests loosely on the desk beside the laptop." became "Both hands are away from the keyboard: one rests on the desk beside the laptop, the other in his lap." "a silver aluminium notebook" became "a plain unbranded silver aluminium notebook with a smooth blank lid". Results: 0 of 4 lids had a logo, even with the levels pushed. 2 of 4 had the relaxed pose. New pick1 = f975735c-70b7-434d-affa-90c588ee3d1b (floor lamp like the ref, sitting back, one hand on the desk, the other in his lap). New pick2 = fe170e87-126b-4daa-97e0-847e99335dcd (desk arm-lamp, same pose). Rejected: af16e661 (hand on the trackpad), a5db772b (hand at the keyboard).
- **F1, run 3/5 (4 credits, F1 total 12/20).** Same prompt as run 2. New pick2 = 907487cc-b4b2-4626-aedb-bf96b9579954: realistic grey-line invoice, almost exactly on the layout, monitor edge close to the ref, five fingers each, no readable text. Arguably as strong as pick1, with no window sliver. Rejected: b298b2f7 (invoice drifted to the centre again).
- **Credits:** these reruns used 12 (6 images). The account balance fell 1013.74 -> 973.74 (40) over the same period. The other 28 credits are 14 Nano Banana Pro charges that did not come from this session (16:36-16:42 UTC and four around 16:44 UTC).

The original first-pass report follows. Where it names G1 picks or F1 pick2, the update above replaces it.


```
F1 Typing hands: runs used 2/5 (credits 8/20). Model shown: job label "nano_banana_2", billed as "Nano Banana Pro" (see note). Pick1 = baaa856c-a3cb-424f-a1e8-1a11c0e7e95c, pick2 = 47dbeb38-1bc9-4b7f-ab1c-067ff07694d5.
  Invoice blank of text: yes (pick1 grey lines; tiny unreadable squiggle in the header box top left. pick2 solid grey blocks, very clean but reads a bit more like a wireframe). Hands check: fine, five fingers each on both picks. Screen visible: no.
  Known issues for Photoshop: pick1: invoice smaller and lower than the ref, a bright window sliver on the left edge, key legends faintly readable at 100%. pick2: invoice not tilted, a window sliver at the top right, key legends faintly readable at 100%. Prompt changes: run 2 used the "Readable text on the invoice" fix row (moved "No readable words, letters, numbers or logos" to the start and added "the invoice is a blank form of grey bars"). Rejected: run 1 A ("TOTAL" readable in the total bar), run 2 B ("Total" readable).
G1 AP specialist: runs used 5/5 (credits 20/20). Model shown: job label "nano_banana_2", billed as "Nano Banana Pro". Pick1 = 3a5447ec-61c6-4b72-8097-60ad91c55403, pick2 = 006daaac-609e-483d-8baa-fd91dc3706f3.
  Expression: natural, closed-lip half-smile, eyes on the laptop, no eye contact. Face check: fine on both. Screen or logo visible: screen no. Logo: pick1 none (only a faint shapeless smudge on the lid, left side). Pick2 has a very faint ghost of the Apple logo, hardly visible at normal contrast but clear when you push the levels.
  Known issues for Photoshop: pick2: heal the logo ghost on the lid (left third, mid-height). Both picks: a black floor lamp with a dome shade instead of a desk lamp; a dark chair back visible at the right edge of pick2. Prompt changes: none. All 5 runs used the prompt unchanged. The failure was the Apple logo on the lid, in 7 of 10 images, and the fixes table has no row for it. Rejected: run 1 A and B, run 2 A, run 3 A and B, run 4 A and B, all for the lid logo. Faces and composition were good in all of them.
H1 Tile + card: runs used 1/5 (credits 4/20). Model shown: job label "nano_banana_2", billed as "Nano Banana Pro". Pick1 = b80ca8a4-2845-40ff-b85d-dd88244201a5, pick2 = 1b34d80b-e605-4420-b08a-6539efaa0140.
  Faces blank: yes (also checked with the levels pushed hard). Front-on: yes. Materials match: yes.
  Known issues for Photoshop: the lavender on the bevel is slightly stronger than "faint" (stronger on pick1, which also shows more edge thickness). Very clean, almost CG-clean surfaces. Background measures an even #9D9D9D corner to corner. Prompt changes: none.
Credits used in total: 32 (balance 1045.74 -> 1013.74).
```

## Model label note
Every job comes back from the API labelled `nano_banana_2`, even though `nano_banana_pro` was requested on every call. The billing log shows all 16 charges as **"Nano Banana Pro"** (2 credits each). The outputs are at Pro's native 2K sizes: 1536×2752 for 9:16, 1696×2528 for 2:3 and 2752×1536 for 16:9. So the label looks like Higgsfield's internal job name, not a downgrade. There was nothing to switch back to.

## Settings used
Nano Banana Pro, 2K, 2 images per run, F1 9:16, G1 2:3 (offered), H1 16:9. Only the matching layout ref was attached each time. No finished-ad mock or earlier render was ever attached.

## Higgsfield job IDs
| File | Job ID |
|---|---|
| Ad08_F1_TypingHands_pick1.png | baaa856c-a3cb-424f-a1e8-1a11c0e7e95c |
| Ad08_F1_TypingHands_pick2.png | 907487cc-b4b2-4626-aedb-bf96b9579954 (was 47dbeb38…) |
| Ad08_G1_APSpecialist_pick1.png | f975735c-70b7-434d-affa-90c588ee3d1b (was 3a5447ec…) |
| Ad08_G1_APSpecialist_pick2.png | fe170e87-126b-4daa-97e0-847e99335dcd (was 006daaac…) |
| Ad08_H1_TileCard_pick1.png | b80ca8a4-2845-40ff-b85d-dd88244201a5 |
| Ad08_H1_TileCard_pick2.png | 1b34d80b-e605-4420-b08a-6539efaa0140 |

All six are the original PNGs downloaded straight from Higgsfield. None were cropped, resized, retouched or upscaled.
