# Ad 01 photo plate — first pass log (2026-12-08)

Images: `first pass/` (10 images). Overview: `contact-sheet.png`. The red line marks 50% of the height, where the top of the head should be.

**Credits:** 12.48 used. The cap was 20.
- Soul 2.0: 4 images × 0.12 = 0.48.
- Nano Banana Pro 2K: 6 images × 2 = 12.

The account history also shows 4 Nano Banana Pro charges (8 credits) at 06:38:50 and 06:38:59 UTC. This job didn't make them: they came from another session or the web app.

**Runs:** 5 of the 5-run cap (10 images).

## The one problem that kept failing

Reject rule #1 is "head too high". No model put the top of the head at 50% when asked for 50%:

| Asked for | Model | Got |
|---|---|---|
| 50% (+ the "Head too high" fix) | Soul 2.0 | 17–25% |
| 50% | Nano Banana Pro | 30–34% |
| 55% | Nano Banana Pro | 36–39% |
| 65% | Nano Banana Pro | 35–41% |

Under the strict rule (head top no higher than about 45%), **no image passes**. Run 4 b, at about 41%, is the closest.

The plates still work in the comp. The photo only shows below y 690, and the panel covers everything above it. So instead of placing the photo with its top edge at y 0, Grady can **slide it down** until the top of the head lands at y 690. The only cost is the bottom strip of desk. Shift per pick (photo at 1080×1350):

- P1 run4-a: head at about 35% → move the photo down about 210 px. You lose the phone's bottom edge and the desk front.
- P2 run1-a: head at about 36% → move it down about 200 px.

## Run log

### Run 1: P1, Soul 2.0
- **Model label on result:** `text2image_soul_v2`.
- **Settings:** 3:4 (Soul offers no 4:5), 2K, batch 2.
- **Prompt:** P1 exactly as written in the handoff.
- **a:** FAIL #1 (head top at about 17%). Borderline #3: the monitor faces the camera with blurred interface content on it. Skin and hands look real.
- **b:** FAIL #1 (head top at about 25%) and #2 (an Apple logo on a background monitor). The expression edges toward pained.

### Run 2: P1, Soul 2.0
- **Model label on result:** `text2image_soul_v2`. Same settings as run 1.
- **Prompt:** P1 with two fixes from the fixes table:
  - "Readable screen": "There are no readable words, letters, numbers or logos anywhere in the image." moved to the start, and "the phone screen is an unreadable soft glow" added after the phone.
  - "Head too high": "The top of the head sits exactly at half the frame height, the upper half is empty soft background." added at the end.
- **a:** FAIL #1 (about 18%) and #2 (faint text on the phone screen).
- **b:** FAIL #1 (about 17%). Otherwise excellent: real skin and hands, a quiet fed-up look, a blank phone, cool light.

### Run 3: P1, Nano Banana Pro
- **Model label on result:** `nano_banana_2`. **This label changed:** I requested `nano_banana_pro`, the request echoed `nano_banana_pro`, and billing reads "Nano Banana Pro", but the job status shows `nano_banana_2`.
- **Settings:** 4:5 native, 2K, batch 2.
- **Why the prompt changed:** you switched the job to Nano Banana Pro and asked me to recheck the prompt. The changes go beyond the fixes table:
  - The hex codes became colour words, so this text-capable model doesn't print them.
  - Added: "framed as a wide medium shot from a few metres back so she sits low in the frame".
  - Added: "camera at desk height".
  - Monitor: "seen edge-on from behind, only its dark back and thin side visible".
  - Added: "no computers or screens in the background".
  - Phone: "a blank, softly glowing screen".
  - Mug: "filled to the brim".
  - Hands: "five fingers each".
  - Kept from the fixes table: no-text moved to the start, "a quiet, tired, everyday frustration", "candid, unposed", "blue-lavender grade".
  - The composition block now leads with "Composition, which matters most" and keeps the percentage targets.
- **a:** FAIL #1 (about 34%). Everything else passes. The person reads slightly stock.
- **b:** FAIL #1 (about 30%). Everything else passes: steam, blank phone, cool light, natural hands.

### Run 4: P2, Nano Banana Pro
- **Model label on result:** `nano_banana_2`. Same settings as run 3.
- **Prompt:** the run 3 prompt, with the person changed to the handoff's P2 man (shirt as "pale blue", no hex code). Head target overshot to "below the middle of the image, about 55 percent of the way down". Desk edge at about 90%. Added "a lot of empty space above him".
- **a:** FAIL #1 (about 36%). Everything else passes: front-facing, squinting, tired, steam, blank phone, monitor on the right edge.
- **b:** FAIL #1 (about 39%). Everything else passes, with a nice lavender wall. The head is turned slightly down.

### Run 5: P1, Nano Banana Pro
- **Model label on result:** `nano_banana_2`. Same settings as run 3.
- **Prompt:** the run 4 prompt with the woman back in. Head target "well below the middle of the image, about 65 percent of the way down". Desk edge "at the very bottom of the image, at about 95 percent". "More than the entire upper half of the image is empty".
- Saved as `P1-run4-a/b`, because it is the fourth P1 run.
- **a:** FAIL #1 (about 35%). Everything else passes: front-facing, a fed-up look that isn't dramatic, real hands, blank phone, faint steam. The desk is warm wood (a prop change Grady can live with).
- **b:** Borderline #1 (about 41%). Everything else passes, with a soft lavender wall. Two catches:
  - She is in three-quarter view, looking down at the desk. The face is visible, but this edges on #8.
  - She sits left of the target (about 37% of the width), and the monitor is wider than asked.

## Picks

- **P1: `ad01-photo-P1-run4-a.png`.** It's the only P1 with a face square to the camera, a tired-not-dramatic look and clean hands. Slide the photo down about 210 px so the head lands at y 690.
  - Runner-up: `P1-run4-b`. Closest to the height target, but she's in three-quarter view.
- **P2: `ad01-photo-P2-run1-a.png`.** Square to the camera, the most "third login of the morning" face of the set, real hands, steam, a blank phone. It's also the closest match to the reference's mood. Slide it down about 200 px.

## Comp notes
- None of the plates has readable text. Still check the phone glow at 100% zoom before export.
- Nano Banana Pro's grade is already cool and lavender. Run 4 a has a warm wooden desk: cool it, or let the panel and the crop hide most of it.
- Both picks leave the icon zones (left of the head, right of the shoulder) on plain blurred wall or window.
