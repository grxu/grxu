# Higgsfield handoff: Ad04A finger plate

**For:** a Claude session with the Higgsfield MCP connected.
**From:** Truvio marketing design, 2026-12-23.
**Job:** generate one still photo for a LinkedIn ad: a woman's hand in office finance clothes, index finger pressing down, on a flat green background. We cut the hand out and animate it on our side, so it presses a key on a calculator we already have. Don't add the calculator or a button, and don't make a video. The image must have **no words**.

## In this zip
| File | What it is |
|---|---|
| `HANDOFF.md` | This file: the prompt, the settings, the checks and what to send back. |
| `reference-plate.png` | Layout reference, 2160x2160. A flat drawing of the hand's position, angle and size, with the cuff and sleeve. Attach it as the image reference. It shows layout only: the drawn hand shape is not the look to copy. |

## Settings
- Model: **Nano Banana 3**, High Thinking
- Aspect ratio: **1:1**
- Resolution: **2K**
- Batch: **4**
- Image reference: `reference-plate.png`. Attach nothing else: no logo, no earlier renders.

## Prompt (paste exactly)
Studio photo of one woman's right hand pressing down with her index finger, shot from directly above with the camera looking straight down, isolated on a perfectly flat, solid chroma green background (hex #00B140) that is the same green from edge to edge. The hand is palm down, so we see the back of the hand and the fingernails. The index finger is extended in a straight, relaxed line and its fingertip presses gently downward, as if pushing a small button, with a slight natural bend at the last joint. The middle, ring and little fingers are loosely curled under the palm, and the thumb is relaxed and tucked close to the hand, below the index finger. She is a finance professional in her thirties: a natural, well-kept hand with realistic skin texture, fine knuckle lines and short, clean, natural nails without coloured polish. She wears no rings, no watch and no bracelet. A crisp white shirt cuff shows clearly past the sleeve of a tailored charcoal grey blazer in fine wool. The forearm comes in from the bottom right corner and rises slightly toward the camera, so the hand looks a little shorter than when laid flat. Soft daylight from the upper left, gentle shading on the lower right side of the fingers, everything in sharp focus from fingertip to sleeve, true-to-life skin colour, high-end commercial photography. The hand casts no shadow on the green background, and there is no green light or green reflection on the skin, the cuff or the sleeve. There is no button, no calculator, no phone, no desk and no other object in the frame. Only one hand, with one thumb and four fingers. No text, no letters, no logo. The hand points diagonally toward the upper left at 45 degrees. The tip of the index finger sits at 18 percent from the left and 18 percent from the top of the frame. The white cuff sits at about 60 percent from the left and 60 percent from the top, and the blazer sleeve runs off the frame at the bottom right corner. The fingertip, all the fingers and the whole hand are fully inside the frame, with empty green around them. The top right and bottom left areas are empty green.

## Check every result
Pass or fail each one:
1. **Correct hand.** One right hand with one thumb and four fingers, natural joints and lengths. The thumb is on the lower left side of the index finger. This check matters most.
2. **Pressing pose.** The index finger is extended and pushes down, seen from above with its nail visible. The other fingers are curled.
3. **View from above.** We look straight down on the back of the hand. It is not a side view, and the palm doesn't show.
4. **Direction.** The finger points to the upper left at about 45 degrees, and the sleeve leaves the frame at the bottom right corner.
5. **Fully in frame.** The fingertip and every finger are inside the image, with green around them. Only the sleeve is cut off.
6. **Finance look.** A white shirt cuff is clearly visible between the hand and a charcoal grey blazer sleeve.
7. **Bare and natural.** Short natural nails. No coloured polish, rings, watch or bracelet.
8. **Clean green.** One flat green from edge to edge: no gradient, texture or shadow on it.
9. **No green on the hand.** No green tint or glow on the skin, the cuff or the sleeve edges.
10. **Sharp.** Fingertip, hand and cuff are all in focus, with clean edges.
11. **Nothing else.** No button, device, desk, text or logo.
12. **Photo look.** It reads as a real photographed hand, not a 3D render, a drawing or waxy skin.

## If a batch misses
Change only what the symptom needs, then run one more batch of 4. Stop after **3 batches** and report back. If the exact shade of green is the only thing that's off, don't run another batch: any flat, even green works.
- Extra, missing or fused fingers: move "Only one hand, with one thumb and four fingers." to the start of the prompt.
- It copies the flat drawing style: add "The reference image shows position and angle only. Make a real photograph."
- The hand is seen from the side: add "Top-down view: the camera is directly above the back of the hand."
- It's a left hand (thumb on the upper right side): add "It is a right hand: the thumb is on the lower left side of the index finger."
- There is a shadow on the green: add "The hand floats high above the background, so no shadow falls on it."
- The cuff is hidden or thin: add "About two centimetres of white shirt cuff are visible."
- A button or device appears: change "as if pushing a small button" to "pointing down at nothing".
- Skin looks waxy or like a 3D render: add "real photograph, visible pores and fine skin lines, no retouching".
- Hex codes appear as text in the image: delete the hex code from the prompt and keep the colour name.

## Send back
- Every image generated, at full 2K resolution, named `ad04a-finger_b<batch>-<n>.png`.
- A short `RESULTS.md`: for each image, pass or fail on every check, then your top 2 picks and why. List every prompt change you made, word for word.
- Zip everything as `Ad04A-finger-plate_results.zip`.

Don't retouch, upscale, cut out or remove the background. That happens on our side.
