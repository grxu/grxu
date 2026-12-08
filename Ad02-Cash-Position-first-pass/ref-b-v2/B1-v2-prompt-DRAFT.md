# B1 v2: rooftop billboard, rectangular and slanted (DRAFT, not run yet)

**What changed from v1:** the board is a true rectangle rotated about 3 degrees counter-clockwise (right side higher). It has no keystone and the top edge doesn't recede. The camera still looks up from the street, but the board faces it nearly square on. The sky is deep blue.

Attach: `ad02-scene-b-rooftop-v2-plate-ref_2160x2700.png` only. Never attach the `-mock` file.

## Face corners in the 1080x1350 ref (for Free Distort / comp)
Inner face, clockwise from top left: (141, 146), (900, 107), (939, 838), (180, 877).
The face is 760x732 before rotation, at -3 degrees. In the comp, rebuild the poster at 760x732 and **rotate** it -3 degrees. No distort is needed if the plate holds the rectangle.

## Prompt (paste as one paragraph)
```
Photorealistic editorial photograph of a large square billboard mounted on the roof of a modern city building, shot from street level with a 50mm lens from far back, looking slightly up, so the billboard faces the camera almost square on and its face reads as a true rectangle with parallel edges and no perspective taper. The whole billboard is tilted a few degrees counter-clockwise, its right side a little higher than its left, like a camera rotated slightly. The billboard has a thick brushed warm-grey metal frame, and its face is completely blank: a smooth, matte off-white panel, evenly lit from edge to edge, with no print, no words, no marks, no seams and no shadows on it. Two short steel struts hold it above the flat roof. Below it, the top floors of the building fill the bottom of the frame: pale stone cladding panels in a clean grid, one small square window. On the right edge, a sliver of a taller neighbouring tower with warm tan horizontal balcony bands, cut off by the frame. The sky is a clear, deep, saturated cobalt blue at the top, lightening slightly toward the roofline, with no clouds. Soft late-afternoon sun from the left lights the board face evenly. Crisp architectural photography, natural contrast, true-to-life colour, slight film grain. There are no readable words, letters, numbers, logos or signs anywhere in the image. No people, no birds, no lamps, no trees, no other billboards, nothing else in the frame. Layout for a 4:5 portrait frame: the billboard fills most of the frame with sky visible on every side of it. Its outer frame runs from about 11 to 89 percent of the frame width and from 5 to 68 percent of the frame height, rotated about 3 degrees counter-clockwise. The roofline runs level across at about 70 percent of the height, with the building filling the frame below. The neighbouring tower runs from 92 percent of the width to the right edge.
```

Prompt changes vs v1, logged:
- "low angle ... bottom and right edge nearer and larger" → "50mm from far back, looking slightly up, almost square on, true rectangle, no perspective taper". This removes the keystone.
- Added the counter-clockwise tilt sentence.
- Dropped the hex code (the comp covers the face anyway; this avoids the "hex printed" failure).
- Sky set to "deep, saturated cobalt blue" up front (the v1 fixes-table option).
- Added "no trees" (v1 pick2 had a green sprig).
- Replaced the 4-corner coordinates with a box plus rotation, which models follow better.

## Reject if (updated)
1. The face has any letters, numbers, an ad, seams or ghost text.
2. The board is visibly keystoned (top edge clearly shorter than the bottom, or sides converging).
3. Any corner of the board or its frame is cut by the image edge.
4. The sky is pale or cloudy.
5. A person, bird, lamp, tree, another billboard, a sign or a logo appears.
6. It looks drawn, cartoon-like or like a 3D render.

A slight tilt in either direction, or none, is fine. Grady can rotate the poster to match.

Budget: 1 run (2 images) ≈ 4.24 credits. 11.52 left of the 20-credit cap, so up to 2 runs.
