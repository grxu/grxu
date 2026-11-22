# GTM Kick-Off 2027 guidebook: flip-card template

A pocket guidebook for the Truvio Global GTM Kick-Off, Amsterdam, 28 to 30 January 2027. It follows the format of the reference video: a card in a sleeve, with one flip leaf per day. The print piece carries headlines only. A QR code on the back links to the live web guide.

Status: editable template, v1. Photos, QR link and final copy still to come.

![Closed card, then each leaf flipped](proof/assembled-states.png)

![Card back and flat sleeve](proof/back-and-sleeve.png)

## How it works

- The card is 100 x 170 mm. It holds the logo at the top, the Day 3 agenda in the middle and the theme line at the foot.
- Three leaves stack on top of Day 3: Day 2, then Day 1, then the cover. Each leaf is 9 mm shorter than the one beneath it, so the Day 1, Day 2 and Day 3 tabs stay visible when the card is closed.
- Each leaf hinges at the top. Flip one up and its back shows a photo above the next day's agenda.
- The leaves glue along a 5 mm strip at the hinge, shown as a magenta guide on the card front.
- The sleeve is 104 x 174 mm, open at the top, with a thumb notch on the front.

## Files

| File | What it is |
|---|---|
| `print/01-card-front.svg` | Card front: logo, Day 3 panel, theme line, glue guide |
| `print/02-card-back.svg` | Card back: Amsterdam line art, Welcome to Amsterdam, QR slot |
| `print/03` to `08-leaf-*.svg` | Cover, Day 1 and Day 2 leaves, front and back |
| `print/09-sleeve-flat.svg` | Flat sleeve with dieline (magenta cut, cyan dashed fold) |
| `print/*.pdf` | The same sheets as PDFs, guides removed, for proofing |
| `GTM-Kickoff-2027-guidebook-print-proof.pdf` | All 9 sheets in one PDF, for review and sign-off |
| `source/build.py` | Generates the SVGs. All copy sits in `CONTENT` at the top |
| `source/render.js`, `source/composite.py` | Render the PDFs, PNG proofs and the assembled views |

Every sheet is in millimetres with 3 mm bleed. The blue dashed `Trim_guide` is non-printing.

## Editing in Illustrator

1. Open an SVG and Save As `.ai` once to get a native file.
2. Fonts are named Museo Slab 700 and Be Vietnam Pro Regular and ExtraBold. Illustrator asks for them on open. The proofs use Arvo as a stand-in for Museo Slab.
3. Photos: each `Photo_slot` group is a placeholder. Place your photo, clip it to the slot rectangle and delete the label.
4. QR: replace `QR_placeholder` once the web guide link exists.
5. Dieline: set the magenta cut path to a spot swatch named `CutContour` with overprint, as your printer asks.
6. Convert colours to CMYK in Illustrator before sending. Deep Violet shifts in CMYK, so ask for a hard proof.

To change copy across all sheets at once, edit `CONTENT` in `source/build.py`, then run:

```bash
cd source && python3 build.py && node render.js && python3 composite.py
```

## Photos needed (4)

| Slot | Shows when | Size with bleed |
|---|---|---|
| Cover hero | Card closed | 94 x 105 mm, title sits on the lower 40% |
| Back of cover | Day 1 open | 94 x 105 mm |
| Back of Day 1 | Day 2 open | 94 x 114 mm |
| Back of Day 2 | Day 3 open | 94 x 123 mm |

Use 300 ppi at these sizes, about 1,110 x 1,450 px or larger. Leaf backs are drawn upright as seen when flipped. Ask the printer to print them head-to-foot (tumble) against the fronts.

## Open questions

- Hotel name: the agenda spells it "Radison" once and "Radisson" twice. The template uses Radisson Blu Amsterdam City Center. Confirm the exact name.
- Day 2 dinner: shortened to "Awards night dinner, offsite". Add the venue name once it is confirmed.
- Day 3 ends with "Lunch to go" at 12:00. Add departure or transfer details if there are any.
- QR link: where should the live guide live?
- Quantity and printer: die-cut, glued work usually needs 2 to 3 weeks plus a proof round. Artwork should lock by mid-December to arrive before 28 January. Confirm with the printer.

## Next

- Web guide for the QR code, using the same content and flip interaction.
- Swap in photos and run a hard proof.
