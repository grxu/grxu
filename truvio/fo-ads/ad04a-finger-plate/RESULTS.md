# Ad04A finger plate: results

**Use `ad04a-finger_b3-1.png`** (batch 3, no reference image).

Grady rejected batches 1 and 2: the index finger looks too big. The reference drawing has an oversized index finger and the model copied it. The batch 1 and 2 notes below are kept as a record.

## Batch 3: natural hand, no reference image
Same settings (Nano Banana 3, High Thinking, 1:1, 2K, 2 images), nothing attached.

| Check | b3-1 | b3-2 |
|---|---|---|
| 1 to 3: correct hand, pressing pose, view from above | Pass | Pass |
| 4: direction | Pass, the finger is a little steeper than 45 degrees | Pass, same |
| 5 to 7: in frame, finance look, bare and natural | Pass | Pass |
| 8: clean green | Pass (0.4% darkened) | **Fail**, soft shadow (11.7% darkened) |
| 9: no green on the hand | Pass | **Fail**, faint tint on cuff and sleeve edges |
| 10 to 12: sharp, nothing else, photo look | Pass | Pass |
| Extra: natural index finger size | Pass | Pass |

**Layout changed.** The fingertip is at 25% / 25% (b3-1), not 18% / 18%. The cuff sits lower and further right, and more wrist shows. Reposition the hand when you place it on the calculator.

### Prompt changes from batch 2
- Removed: "and the fingernails" after "the back of the hand".
- Added: "The hand has natural, true-to-life adult female proportions: the index finger is slender, tapers gently toward the tip, and is the same thickness as the other fingers. It is not enlarged, thickened or elongated, and it is no longer than the back of the hand. Shot from a distance with a long 100mm lens, so there is no perspective distortion and no part of the hand looks closer or bigger than the rest."
- "extended in a straight, relaxed line" became "extended in a relaxed line", and "at the last joint" became "at the joints".
- Removed: "and rises slightly toward the camera, so the hand looks a little shorter than when laid flat".
- The exact percent positions became: "with the index fingertip in the upper left part of the frame, the white cuff just below and to the right of the centre, and the blazer sleeve running off the frame at the bottom right corner."

---

# Batches 1 and 2 (rejected: index finger too big)

## Settings
Nano Banana 3, High Thinking, 1:1, 2K (2048 x 2048), with `reference-plate.png` as the only image reference.
Grady changed the limits for this job: 2 images per batch (not 4) and 2 batches at most (not 3). Batch 3 was a new request after his review.

## Checks
| # | Check | b1-1 | b1-2 | b2-1 | b2-2 |
|---|---|---|---|---|---|
| 1 | Correct hand | Pass | Pass | Pass | Pass |
| 2 | Pressing pose | Pass* | Pass* | Pass* | Pass* |
| 3 | View from above | Pass | Pass | Pass | Pass |
| 4 | Direction | Pass | Pass | Pass | Pass |
| 5 | Fully in frame | Pass | Pass | Pass | Pass |
| 6 | Finance look | Pass | Pass | Pass | Pass |
| 7 | Bare and natural | Pass | Pass | Pass | Pass |
| 8 | Clean green | **Fail** | **Fail** | Pass | Pass |
| 9 | No green on the hand | **Fail** | **Fail** | Pass | Pass |
| 10 | Sharp | Pass | Pass | Pass | Pass |
| 11 | Nothing else | Pass | Pass | Pass | Pass |
| 12 | Photo look | Pass | Pass | Pass | Pass |

\* The bend at the last joint is very slight on all four. The finger reads as extended and touching, not pushing hard. The press has to come from the animation.

## Why batch 1 failed
- Check 8: a soft shadow sits on the green beside the hand, cuff and sleeve.
- Check 9: a faint green tint shows on the sleeve edges and the little-finger side of the hand.

| Measured | b1-1 | b1-2 | b2-1 | b2-2 |
|---|---|---|---|---|
| Green area darkened by shadow | 8.4% | 7.7% | 0.3% | 0.1% |
| Hand and clothing pixels leaning green (includes soft edge pixels) | 2.9% | 2.4% | 0.9% | 0.4% |
| Fingertip, from left / from top (target 18 / 18) | 18 / 18 | 18 / 18 | 19 / 18 | 19 / 18 |

## Top 2 before Grady's review
1. **b2-2.** Cleanest green and least green on the edges, so it should be the easiest to cut out. The green is about #00B13F, almost exactly the target.
2. **b2-1.** Same pose and quality, with a slightly darker sleeve. The green is slightly less even (about #00AE3C), and a little more of it shows at the edges.

## Prompt changes
**Batch 1:** none. The handoff prompt was pasted as written.

**Batch 2:** two sentences added, right after "...no green light or green reflection on the skin, the cuff or the sleeve." Nothing removed.
1. "The hand floats high above the background, so no shadow falls on it." (the handoff's shadow fix)
2. "The outer edges of the hand, the cuff and the charcoal sleeve are neutral in colour, with no green tint." (new, the handoff had no fix for tint)

No retouching, upscaling, cutout or background removal was done.
