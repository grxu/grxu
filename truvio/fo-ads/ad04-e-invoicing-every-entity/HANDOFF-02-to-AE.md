# Handoff 02: Ad 04 "Strands", run it in After Effects

To: the Claude session on Grady's Mac that has After Effects and ae-script-copycat.
From: the cloud session that wrote the build script (9 Dec 2026). That session could write and dry-run the script but had no After Effects, so **the script has never run in real AE**. Your job is that first run.

Read `HANDOFF.md` (the original brief) for the story. This file covers what changed since, what's done, and what you do now.

## Your job, and where to stop
1. Get the files into Grady's OUTPUTS folder.
2. Run the script in After Effects.
3. Fix whatever breaks or looks wrong, in the .jsx, not only in the AE project.
4. Render a quarter-res draft.
5. **Stop.** Send Grady the draft and a short report. Don't render finals (full MP4, GIFs) until he says OK. That's build step 3 in `HANDOFF.md`.

## 1. Get the files
Grady gives you `Ad04-Strands-AE-handoff.zip` along with this file. It holds one folder, `Ad 04 - E-Invoicing Every Entity/`, containing `AE/`, `HANDOFF.md` and this file. Unzip it into:

`OUTPUTS/Ads - F&O Products/`

That's the same OUTPUTS folder `HANDOFF.md` names, in Grady's workspace, so the files land in `OUTPUTS/Ads - F&O Products/Ad 04 - E-Invoicing Every Entity/AE/`. If that folder already exists, look at what's in it before you overwrite anything. From then on, the OUTPUTS copy is the master: Grady chose that over working from the repo.

```bash
cd "<workspace>/OUTPUTS/Ads - F&O Products" && unzip -n "<path to>/Ad04-Strands-AE-handoff.zip"
```

`-n` never overwrites existing files. It skips them. If anything was skipped, compare the two versions before you replace any of them.

Same files, if you don't have the zip: GitHub repo `grxu/grxu`, branch `claude/tender-carson-801ikx`, folder `truvio/fo-ads/ad04-e-invoicing-every-entity/`.

What's in `AE/`:
- `build_ad04_strands.jsx` builds everything from live layers.
- `assets/Truvio_logo.png` is the only imported file (2437x806, full colour).
- `README.md` has the layer map, the timing table, and how to change copy and colours. **Read it before you run anything.**
- `dryrun/ae_dryrun.js` is a Node mock of the AE scripting API that the script passes. It's optional for you: ae-script-copycat's jsc mock is the house check, and this is a second one.
- `dryrun/schematic-frames.png` shows the intended layout at 7 frames. It's a rough SVG drawing, not a render: no eases, a stand-in font, and blur far stronger than the real depth of field. Use it to judge whether AE's framing matches.

## What Grady decided after HANDOFF.md
| Topic | Decision |
|---|---|
| Build path | The .jsx is written in the cloud and rendered on the Mac. |
| On-screen copy | Only the headline ("Every entity, its own / e-invoicing workaround?") and the two-part end line ("One e-invoicing setup" / "for every entity"). The other "Ad copy it shows" entries in HANDOFF.md are the intent of each beat, not supers. |
| End line | Use the HANDOFF.md wording as written. It's final, pending copy-owner sign-off. |
| Fonts | Museo Slab 700 for the headline, end line, F&O label and tile codes. Be Vietnam Pro Medium for everything else. |
| Logo | `Truvio_logo.png`, full colour on the lavender ground. |
| Entities | Truvio NL B.V. (Peppol), Truvio DE GmbH (XRechnung), Truvio IT S.r.l. (FatturaPA), Truvio PL Sp. z o.o. (KSeF), Truvio FR SAS (Factur-X). Fictional, and they need copy-owner sign-off, as do the chips Sent, Received and Compliant. |
| CTA | None. |

Two calls the cloud session made that Grady hasn't overruled yet. Leave both as they are:
- **The flow runs top to bottom.** The F&O card sits at the top, the strands fan down to the tiles, merge below them, and curve into the e-invoice card. The camera only ever travels down. The reference fans up and then reverses, which is awkward in 4:5.
- **The cards show only the entity, the format and a chip.** No invoice numbers or titles, so there are no new words to sign off.

## 2. Run it
1. Check the fonts are active first. The script sets them by PostScript name: `MuseoSlab-700` and `BeVietnamPro-Medium`. If AE reports other names for them, change `FONT_HEAD` and `FONT_BODY` near the top of the .jsx. When it's done, the script alerts any font that came back substituted.
2. Open a **new, empty project**. The script refuses to run if the project already has a comp called `Ad04_Strands_4x5`.
3. File > Scripts > Run Script File, then pick `AE/build_ad04_strands.jsx`. Keep `assets/` next to it.
4. It should create the `Ad04_Strands_4x5` comp (1080x1350, 30 fps, 10 s) and eight precomps (the strand gradient, two e-invoice rows and five floating cards) in an `Ad04 Strands` folder, open the comp, and end with an alert. If it stops early, the alert gives the error and the line number.

## 3. What to check, most likely trouble first
The dry run checks names, references, dimensions and expression links. It can't check how AE behaves. These are the guesses most likely to be wrong:

| # | Check | If it's wrong |
|---|---|---|
| 1 | **Expression errors** (the orange banner) on any layer | Most likely in the COPY_ links: `"" + comp("Ad04_Strands_4x5").layer("COPY_x").text.sourceText` is relied on to give plain text. If text shows `[object Object]` or loses its style, change `copyExpr()` to end in `.text.sourceText.value.text`, or whatever your AE version needs. |
| 2 | **Drop shadows** far too strong or too faint | `shadow()` assumes Drop Shadow opacity is stored 0–255 (`* 2.55` on an 18% slider). If it's actually 0–100, drop the `* 2.55`. |
| 3 | **The strand gradient** | STRANDS (hidden) is the alpha matte for STRAND_GRADIENT. It uses `setTrackMatte` on AE 2023 and later, and the legacy `trackMatteType` before that. The lines should run violet to blue to green to yellow, left to right, about 4 px wide. If they're invisible or show a full-frame gradient, the matte didn't take. |
| 4 | **Text position** | Anchors are `sourceRectAtTime` expressions: centred text sits on the middle of its letters, and card text is left-aligned on a mid line. Compare with `schematic-frames.png`. The tile codes should sit in the top half of each tile, with the format chip below. |
| 5 | **Chips** | Pills size themselves to their text, and card chips grow leftwards from the right edge. Look for pills too tight or too loose around "Received" and "Compliant", and check the tick in "Compliant". |
| 6 | **Headline line break** | The headline copy uses `\r` for the break. It should be two lines. |
| 7 | **Act 3 depth of field** | CAM_3D is a one-node camera, zoom 1500, at z -1500. Focus distance is an expression that tracks the z = 0 plane. Aperture is 60 and Blur Level 100. The near cards (NL, PL) should be soft but recognisable. Tune the aperture if they're mush or not blurred at all. |
| 8 | **Whip** | 4.00–4.20 s: CAM_RIG flies everything up, and WHIP_BLUR (Directional Blur, 0°, peak 160 at 4.10 s) smears it vertically. It should read as one fast cut, not a slide. |
| 9 | **Essential Graphics** | 23 copy fields, 6 colours and 2 sliders. If the alert says some couldn't be added, note the AE version in your report. |
| 10 | **Logo** | It lands at 8.5–9.0 s, 440 px wide, centred at y 800 under the end line. |

Frames worth stepping to, to compare with the schematic:
- **0 s:** the F&O card alone.
- **0.67 s:** strands fanning out.
- **1.6 s:** five tiles with the headline.
- **3.33 s:** the e-invoice card, with the Received row sliding in.
- **5 s and 7.17 s:** floating cards around the end line.
- **9.97 s:** the lockup.

Timing is the `F` table near the top of the .jsx, in frames. The README has the timing table in seconds.

## 4. Fix in the .jsx, then rebuild
Make every fix in `build_ad04_strands.jsx`, so a rebuild reproduces it and later versions (1:1, 16:9, other languages) inherit it. Use ae-script-copycat and its jsc mock as usual. If Node is on the Mac, also run the repo's dry run after each edit:

```bash
cd "<workspace>/OUTPUTS/Ads - F&O Products/Ad 04 - E-Invoicing Every Entity/AE/dryrun" && npm i acorn && node ae_dryrun.js ../build_ad04_strands.jsx
```

Then rebuild in a fresh project. Don't patch by hand in AE without carrying the change back into the script. Keep the script ES3: no `let` or `const`, no trailing commas, no function declarations inside blocks.

Don't change the copy, colours, story or flow direction on your own. Raise them with Grady.

## 5. Render the quarter-res draft
- Comp `Ad04_Strands_4x5`, full 10 s, Resolution set to **Quarter** in the Render Queue (270x338).
- H.264 MP4: AE's own H.264 output on 2023 and later, or queue it to Media Encoder.
- Save to `OUTPUTS/Ads - F&O Products/Ad 04 - E-Invoicing Every Entity/Export/Ad04_Strands_4x5_draft-quarter.mp4`.
- Save the AE project next to `AE/` as `Ad04_Strands.aep`.

## 6. Report back to Grady, then stop
Keep it short:
- The draft's path.
- Your AE version, and whether the script ran first time.
- Each fix you made in the .jsx, one line each, and why.
- Anything you checked in section 3 that looked off but you didn't fix.
- Open questions for him.

## Still open (not yours to close)
- Copy-owner sign-off on the chips (Sent, Received, Compliant) and the five entity names.
- Whether 1:1 or 16:9 versions are wanted. The script is built so that resizing means changing the comp size and moving a few constants. The README explains how.
- The final render (MP4 plus split-palette GIFs), after Grady approves the draft.
