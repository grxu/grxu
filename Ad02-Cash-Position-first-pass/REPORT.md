# Ad 02 Cash Position: Higgsfield plates, first pass (2026-12-08)

```
A1 Subway: runs used 1/3. Model shown: nano_banana_2 (submitted as nano_banana_pro; see note). Pick1 = job 9d34675d-264d-4809-8c80-ef18ea546c5b, pick2 = job d0ee3518-6343-4fd0-bf1c-7f6f1ed66ce4.
  Face blank: yes (contrast-stretched check shows only grain, no ghost marks). Lightbox square-on: yes. Blur only on train: yes.
  Known issues for Photoshop: face samples ~RGB(238,238,253), slightly cooler/bluer than #F8F9FE. Train windows carry a cool teal interior light (not orange/red/green).
  Pick2 has a faint dark blurred blob low in the right-hand train window that could read as a seated figure at 200%; clone it out if you use pick2.
  Prompt changes: none.
A1-S: not run (A1 blur reads as real).
B1 Rooftop: runs used 1/3. Model shown: nano_banana_2 (submitted as nano_banana_pro). Pick1 = job 9b410e87-c06d-4380-a7ea-afe656325524, pick2 = job 4c5c4518-62cf-4d9f-9fc7-f0ed5dd2524b.
  Face blank: yes. Low angle, all corners in frame: yes. Sky: deep blue.
  Known issues for Photoshop: pick1 has a soft diagonal light falloff across the face (~RGB 225,225,238, cool). Pick2's face is warmer/greyer (~RGB 226,221,223), and a small green tree sprig sits in the bottom-right corner; crop or clone it.
  The board is a little more frontal than the ref (top edge recedes only slightly), but the board is still clearly seen from below.
  Prompt changes: none.
Credits used: 8.00 (corrected; see the B1 v2 section). User budget cap: 20.
```

## Model label note
Every job was submitted with model `nano_banana_pro`. The job status reports `nano_banana_2`. Higgsfield's catalog also has an entry `nano_banana_2_shots` titled "Nano Banana Pro", so `nano_banana_2` looks like Pro's internal job type, not a fallback to the separate "Nano Banana 2" model. There was no other Pro option to switch to.

## Output size
At 4:5 / 2K, Nano Banana Pro returns 1856x2304 (not 2160x2700). The files are untouched originals.

## Result URLs
- A1 pick1: https://d8j0ntlcm91z4.cloudfront.net/user_3F9g5MvyxWEcBzuFjPmI97hrMM7/hf_20261208_063850_9d34675d-264d-4809-8c80-ef18ea546c5b.png
- A1 pick2: https://d8j0ntlcm91z4.cloudfront.net/user_3F9g5MvyxWEcBzuFjPmI97hrMM7/hf_20261208_063850_d0ee3518-6343-4fd0-bf1c-7f6f1ed66ce4.png
- B1 pick1: https://d8j0ntlcm91z4.cloudfront.net/user_3F9g5MvyxWEcBzuFjPmI97hrMM7/hf_20261208_063859_9b410e87-c06d-4380-a7ea-afe656325524.png
- B1 pick2: https://d8j0ntlcm91z4.cloudfront.net/user_3F9g5MvyxWEcBzuFjPmI97hrMM7/hf_20261208_063859_4c5c4518-62cf-4d9f-9fc7-f0ed5dd2524b.png

---

# B1 v2: level rectangular billboard (2026-12-08, after Grady's review)

Grady rejected the v1 trapezoid. The new ref is `ref-b-v2/ad02-scene-b-rooftop-v2-plate-ref_2160x2700.png`, a true rectangle, level by Grady's choice. The prompt and the logged changes are in `ref-b-v2/B1-v2-prompt.md`.

```
B1 v2 Rooftop: runs used 1. Model shown: nano_banana_2 (submitted as nano_banana_pro).
  Pick1 = job 4161aba2-eee6-4369-9e70-ff3398e29f4c, pick2 = job 20c3ca33-9826-4c28-a78a-405e8c73e968.
  Face blank: yes, no text. Very faint panel seams appear only under extreme contrast stretch
  (pick1: vertical centre line and light mottling; pick2: horizontal and vertical lines). They are invisible
  at 200% and covered by the poster.
  Rectangle, level, all corners in frame: yes, both. Sky: deep cobalt.
  Known issues for Photoshop:
    pick1: face is warm grey (~RGB 228,218,209). Use a masked Curves toward #F8F9FE.
      Face about x 276-1584, y 213-1469 of 1856x2304. Closest to the ref layout.
    pick2: face is strongly sun-warmed cream (~RGB 239,222,197) and needs a bigger Curves move.
      The board is smaller (face about x 359-1509, y 421-1532), and the tower runs to the top edge.
      Thin seams sit at the midpoints of the frame (frame only).
  Prompt changes: see ref-b-v2/B1-v2-prompt.md.
```

## Credits (corrected)
My jobs: 3 runs × 2 images × 2 credits = **12 credits** (06:38:50 A1, 06:38:59 B1, 06:52:25 B1 v2).
The 8.48 reported for the first pass was wrong. It included 0.48 of Soul V2 charges I didn't start, so the real figure is 8.00.
The account also shows 6 Nano Banana Pro images (12 credits) at 06:47–06:50 and the Soul V2 charges. Those came from somewhere else on the account, not this session.
Budget left of the 20-credit cap: 8 credits.

Result URLs:
- B1 v2 pick1: https://d8j0ntlcm91z4.cloudfront.net/user_3F9g5MvyxWEcBzuFjPmI97hrMM7/hf_20261208_065225_4161aba2-eee6-4369-9e70-ff3398e29f4c.png
- B1 v2 pick2: https://d8j0ntlcm91z4.cloudfront.net/user_3F9g5MvyxWEcBzuFjPmI97hrMM7/hf_20261208_065225_20c3ca33-9826-4c28-a78a-405e8c73e968.png
