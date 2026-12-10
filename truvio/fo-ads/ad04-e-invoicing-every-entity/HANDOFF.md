# Handoff: Ad 04 "Strands" motion (from Klickpin reference)

Ad 04 of the F&O Products campaign, e-invoicing for every entity. This turns the Klickpin chatbot reference into a Truvio e-invoicing loop, built as an After Effects script.

- Reference: `~/Downloads/From Klickpin.com- Lovely sweet text ideas ... pin-id-1119918632363765613.mp4`, 8.1 s, 16:9, 736x414, 30 fps
- Output: 4:5, 1080x1350, 30 fps, about 10 s (the 8 s flow plus a 2 s end hold)
- Build: an After Effects .jsx through ae-script-copycat. No Higgsfield. All UI, lines and type are live layers. Colours sit on a CONTROLS null and in Essential Graphics, so later versions are copy swaps, not rebuilds.
- Folder: `OUTPUTS/Ads - F&O Products/Ad 04 - E-Invoicing Every Entity/AE/`, with finals in `Export/`

## Decisions (Grady, 2026-12-09)
- Story: e-invoicing, Ad 04. Five channels become five entities and formats.
- Format: 4:5, about 10 s.
- Tool: AE script only, chosen because it's the cheapest and easiest to scale.
- Look: lavender #E6E8FC ground, strands in the primary gradient (#400685, #008FC4, #2DB34A, #FFB310), Deep Violet #400685 type, Truvio-style UI cards. It ends on the logo.

## Reference breakdown, and the Truvio swap for each beat

| Time (ref) | Reference | Truvio version | Ad copy it shows |
|---|---|---|---|
| 0.0–0.5 s | A "Schedule a meeting" card hangs on one thin violet line. The line splits into 5 strands fanning up. | A "D365 F&O" card (Dynamics-style tile, no Microsoft logo) on one gradient line. It splits into 5 strands. | the setup |
| 0.5–1.75 s | The camera tilts down the strands. 5 channel tiles pop on (stagger about 0.1 s), title "Omnichannel Outreach" | 5 entity tiles pop on, each with a format tag: Peppol, XRechnung, FatturaPA, KSeF, Factur-X. Title: "Every entity, its own e-invoicing workaround?" | headline |
| 1.75–2.5 s | Tiles and title push up out of frame. One strand curves away. | Same. The strands merge back into one gradient line and it curves. | "Same process for every entity" |
| 2.5–3.75 s | The curve ends in a chat bubble with a "Pick A Date" button. | The curve ends in a white e-invoice card: an outgoing invoice, a green "Sent" chip, and a received one coming back with a "Received" chip. | "Send and receive in one place" |
| 3.75–6.5 s | Whip, blur. Chat bubbles, a map card and a PDF card float in shallow 3D around "Watch your…" | Invoice cards (sent and received, five entity names, a green "Compliant" tick chip) float around "One e-invoicing setup…" | "Compliant by design inside D365 F&O" |
| 6.5–8.1 s | The text completes: "…Agent go to work" | The text completes: "…for every entity" | caption headline |
| 8.1–10 s | (none) | The cards ease out, the Truvio logo lands, hold. | lockup |

## Motion notes measured from the reference
- The strands are hairlines (about 2 px at 414p, so about 4 px at 1080). They draw on with Trim Paths from the split point, eased out.
- The tiles pop with a scale overshoot (about 0 to 110 to 100 percent over 8 frames) and a soft violet drop shadow.
- The camera is a vertical move only (a null on the layers) until the 3.75 s whip. The whip uses a 4-frame directional blur.
- The floating cards drift at different depths (3D layers, a camera with gentle dolly and parallax). The cards closest to the lens are blurred (depth of field).
- The end line types or completes in two parts: the first half holds, then the second half fades and slides in.

## New words needing copy-owner sign-off
- The format tags: Peppol, XRechnung, FatturaPA, KSeF, Factur-X (already allowed in the Ad 04 intake)
- The chips "Sent", "Received", "Compliant"
- The entity names on the cards (fictional, for example "Truvio NL B.V.", "Truvio DE GmbH")

## Build order
1. ae-script-copycat writes the .jsx with a CONTROLS null + Essential Graphics. Dry-run it in the jsc mock.
2. Quarter-res draft. Grady reviews.
3. Full render on his OK: MP4 (H.264) plus GIFs with the split palette.

## Open
- CTA: none supplied, none on canvas.
- Whether a 1:1 or 16:9 version is wanted later. The comp is built so that resizing is a comp change.
