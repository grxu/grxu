# Ad 04 "Strands": e-invoicing for every entity

F&O Products campaign, Ad 04. It's an After Effects build of the Klickpin "Omnichannel Outreach" reference, retold as Truvio e-invoicing. One D365 F&O line splits into five entities, each with its own format. The five merge back into one line, the line lands in a single e-invoice card that sends and receives, and invoice cards float around the end line before the logo. The brief is `../HANDOFF.md`.

4:5, 1080x1350, 30 fps, 10 s, silent. Every element is a live layer. The only imported file is the logo.

## Files
- `build_ad04_strands.jsx` builds the whole comp.
- `assets/Truvio_logo.png` is the full-colour logo, copied from `truvio/booth-425-convergence/logos/`. For the end card, a vector version can replace it.
- `dryrun/ae_dryrun.js` dry-runs the script against a strict mock of the AE scripting API (see below).
- `dryrun/schematic-frames.png` is a rough drawing of seven frames from the dry run. It shows layout and framing only, not the look: no eases, a stand-in font, and blur that is only approximated.

## Build it in After Effects
1. Activate **Museo Slab 700** and **Be Vietnam Pro Medium**. The script sets them by PostScript name (`MuseoSlab-700`, `BeVietnamPro-Medium`). If AE reports a different name, change `FONT_HEAD` and `FONT_BODY` at the top of the script.
2. Keep `assets/` next to the .jsx. Then File > Scripts > Run Script File, and pick `build_ad04_strands.jsx`.
3. It creates the `Ad04_Strands_4x5` comp and its precomps in an `Ad04 Strands` folder, opens the comp, and shows an alert. The alert names any missing fonts and anything that couldn't go into Essential Graphics.
4. For a quarter-resolution draft: in the Render Queue, set Resolution to Quarter.

The script refuses to run if the project already has a comp called `Ad04_Strands_4x5`. Don't rename that comp, because every expression finds CONTROLS and COPY_ through its name.

**It has not been run in After Effects yet.** None is available where it was written. It passes the dry run, but treat the first AE run as the real test.

## Changing it
- **Colours:** the `CONTROLS` null has six Color Controls (Ground, Deep Violet, Blue, Green, Yellow, Card) and two sliders, Strand Width (4 px) and Shadow Opacity (18%). Every fill, stroke, text colour, shadow and the strand gradient reads from them.
- **Copy:** the `COPY_` text layers at the top of the main comp. They're guide layers at 0% opacity, so they never render. Every visible text layer, in the main comp and in the card precomps, reads its words from them, so changing `COPY_Entity_1` updates the tile, the e-invoice row and the floating card together. Chips and anchors size themselves to the text, so longer words stay centred, and pills grow leftwards from their right edge.
- **Essential Graphics:** all 23 copy fields, the six colours and both sliders are in the template (AE 2018 or later).
- **Timing:** the `F` table near the top of the script, in frames. Change it and run the script again in a fresh project.
- **Other sizes (1:1, 16:9):** change `W` and `H`, then move the world constants (`TILE_X`, `TILE_Y`, `CAM_A`, the floating-card positions). Everything else follows.

## Layers in the main comp, top to bottom
CONTROLS, COPY_ x23, CAM_RIG (2D null that moves the "camera" down the strands), WHIP_BLUR (adjustment layer), Truvio_Logo, End_2, End_1, CAM_3D, Float_5 to Float_1 (3D card precomps), Row_Received, Row_Sent, EInvoice_Card, Headline, Tile5 to Tile1 (each with its _Code, _Format_Chip and _Format_Text), FO_Label, FO_Card, STRANDS (shape layer, hidden: the alpha matte), STRAND_GRADIENT (precomp of three gradient ramps, matted by STRANDS), BG.

Acts 1 and 2 are parented to CAM_RIG. All the lines (stem, five splits, five merges, the curve) are groups in STRANDS, each drawn on with its own Trim Paths. The gradient runs left to right, so every strand gets its own hue: violet, blue, green and yellow across the five entities.

## Timing (30 fps)
| Time | Frames | What happens |
|---|---|---|
| 0.00 | 0 | D365 F&O card on lavender. |
| 0.00–0.90 | 0–27 | The line draws down from the card, then splits into five strands (Trim Paths, eased out). |
| 0.47–1.53 | 14–46 | Camera tilts down the strands. Tiles pop 0 to 110 to 100% over 8 frames, 0.1 s apart: NL Peppol, DE XRechnung, IT FatturaPA, PL KSeF, FR Factur-X. |
| 1.13–1.53 | 34–46 | Headline: "Every entity, its own e-invoicing workaround?" |
| 1.67–2.67 | 50–80 | Camera keeps going. Tiles and headline push up and out. The five strands merge into one, and the line curves away. |
| 2.73–3.60 | 82–108 | The curve lands in the e-invoice card (112%). The Truvio NL B.V. row comes in with a green "Sent" chip, then the Truvio DE GmbH row slides in from the right with a blue "Received" chip. |
| 4.00–4.20 | 120–126 | Whip: the rig flies up and out, with a 4-frame vertical directional blur. |
| 4.03–4.77 | 121–143 | Five invoice cards rise into shallow 3D, one per entity: Sent, Received, a green "Compliant" tick chip. The near ones are out of focus. They drift, and the camera dollies in slowly. |
| 4.27–4.73 | 128–142 | "One e-invoicing setup" fades and slides in, then holds. |
| 6.50–6.97 | 195–209 | "for every entity" fades and slides in. |
| 8.20–8.80 | 246–264 | The cards ease back and out. The end line moves up. |
| 8.47–9.00 | 254–270 | The Truvio logo lands. It holds to 10 s. |

## Changes from the handoff
- **The flow runs top to bottom.** The reference fans up and then reverses. Here the F&O card sits at the top, the strands fan down to the tiles and merge below them, and the camera keeps travelling down. That's one direction all the way, which fits the "tilts down" and "push up out of frame" notes and reads like a feed scroll.
- **On-screen copy is only the headline and the end line,** as agreed on 8 Dec. The other beats are told by the cards and chips.
- **No invoice numbers or card titles.** The cards show only the entity, the format and the chip, so the only words needing sign-off are the ones listed in the handoff.

## Needs sign-off or a check in AE
- Copy owner: the chips "Sent", "Received" and "Compliant", and the fictional entity names (Truvio NL B.V., Truvio DE GmbH, Truvio IT S.r.l., Truvio PL Sp. z o.o., Truvio FR SAS).
- The Drop Shadow opacity is scaled as 0–255, which is how AE stores it. If the shadows look far too strong or too faint, change the `* 2.55` in the shadow expression.
- The depth-of-field strength is the camera's Aperture (60) and Blur Level (100) on CAM_3D.

## Dry run
```bash
cd AE/dryrun && npm i acorn && node ae_dryrun.js ../build_ad04_strands.jsx
```
It runs the script against a mock of the AE scripting API and fails on:
- ES3 syntax ExtendScript can't read
- unknown match names
- references used after `addProperty` made them invalid
- `setValue` on a keyed property
- wrong value dimensions or ease-array lengths
- parenting to a layer whose scale is 0
- expressions that point at a missing comp, layer, effect or parameter

The `--legacy-matte` flag tests the pre-2023 track-matte path. Adding `--frames out.html 0,48,100` writes the schematic frames. Current result: no problems on either matte path. It caught 8 of 8 deliberately broken versions of the script.
