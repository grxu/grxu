"""Build the GTM Kick-Off 2027 flip-card guidebook as Illustrator-ready SVGs.

usage: python3 build.py            (writes ../print/*.svg)

Every sheet is drawn in millimetres with 3 mm bleed. Groups carry ids that Illustrator
shows as named groups: Bleed_guide, Artwork, Photo_slot, Text, Logo, Dieline.
Edit CONTENT below and rebuild, or edit the SVGs directly in Illustrator.
"""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "print"
OUT.mkdir(exist_ok=True)

# ---------------------------------------------------------------- content
CONTENT = {
    "event": "GTM Kick-Off 2027",
    "theme": "Built Together. Ready to Scale.",
    "where_when": "Amsterdam · 28–30 January 2027",
    "dates": "28–30 January 2027",
    "venue": "Radisson Blu Amsterdam City Center",
    "qr_label": "Scan for the live guide",
    "days": [
        {"tab": "Day 1", "date": "Thursday 28 January", "short": "Thu 28 Jan",
         "title": ["Alignment &", "Momentum"],
         "rows": [("12:00", "Registration and lunch"),
                  ("14:00", "Main sessions"),
                  ("18:30", "Welcome cocktail reception")]},
        {"tab": "Day 2", "date": "Friday 29 January", "short": "Fri 29 Jan",
         "title": ["Enablement &", "Collaboration"],
         "rows": [("07:00", "Breakfast at the hotel"),
                  ("09:00", "Sessions and breakouts"),
                  ("19:00", "Awards night dinner, offsite")]},
        {"tab": "Day 3", "date": "Saturday 30 January", "short": "Sat 30 Jan",
         "title": ["Functional", "Breakouts"],
         "rows": [("07:00", "Breakfast at the hotel"),
                  ("09:00", "Functional breakouts"),
                  ("12:00", "Lunch to go")]},
    ],
}

# ---------------------------------------------------------------- brand
VIOLET, BLUE, GREEN, GOLD = "#400685", "#008FC4", "#2DB34A", "#FFB310"
ATLAS, LAVENDER, OFFWHITE, GRAY = "#00476D", "#E6E8FC", "#F8F9FE", "#6D757A"
TAB_COLOURS = [BLUE, GREEN, GOLD]
SLAB = "MuseoSlab-700, 'Museo Slab', Arvo, serif"          # Arvo is the preview stand-in
BODY = "BeVietnamPro-Regular, 'Be Vietnam Pro', sans-serif"
BODY_XB = "BeVietnamPro-ExtraBold, 'Be Vietnam Pro', sans-serif"
PT = 0.3528  # mm per point

# ---------------------------------------------------------------- geometry (mm)
BLEED = 3
CARD_W, CARD_H = 100, 170
LEAF_X, LEAF_W = 6, 88
HINGE = 24            # top of every leaf on the card
GLUE = 5              # glue strip at the top of each leaf, hidden under the leaf above
TAB_H = 9             # visible tab strip at the foot of each leaf
STACK_END = 150       # foot of the Day 3 panel printed on the card
# feet of the leaves: cover, day 1, day 2. Day 3 is printed on the card.
LEAF_FOOT = [STACK_END - 3 * TAB_H, STACK_END - 2 * TAB_H, STACK_END - TAB_H]
SLEEVE_W, SLEEVE_H = 104, 174
NOTCH_R = 13

# ---------------------------------------------------------------- helpers
def t(x, y, s, size_pt, family=BODY, fill=VIOLET, anchor="start", weight=None, extra=""):
    s = s.replace("&", "&amp;")
    w = f' font-weight="{weight}"' if weight else ""
    return (f'<text x="{x:.2f}" y="{y:.2f}" font-family="{family}"{w} font-size="{size_pt * PT:.3f}" '
            f'fill="{fill}" text-anchor="{anchor}"{extra}>{s}</text>')

_logo_src = (HERE / "truvio-lockup-reversed.svg").read_text()
_logo_inner = re.search(r"</defs>(.*)</svg>", _logo_src, re.S).group(1)
_logo_grad = re.search(r"(<linearGradient.*?</linearGradient>)", _logo_src, re.S).group(1)
_logo_n = 0

def logo(x, y, width, word=VIOLET):
    """Official lockup, mark keeps its gradient, wordmark recoloured."""
    global _logo_n
    _logo_n += 1
    gid = f"logo-grad-{_logo_n}"
    k = width / 584.7
    grad = _logo_grad.replace('id="linear-gradient"', f'id="{gid}"')
    inner = (_logo_inner.replace('class="st1"', f'fill="{word}"')
             .replace('class="st0"', f'fill="url(#{gid})"'))
    return (f'<g id="Logo"><defs>{grad}</defs>'
            f'<g transform="translate({x:.2f} {y:.2f}) scale({k:.5f})">{inner}</g></g>')

def gradient_def(gid, stops=(VIOLET, BLUE, GREEN, GOLD)):
    n = len(stops) - 1
    s = "".join(f'<stop offset="{i / n:.3f}" stop-color="{c}"/>' for i, c in enumerate(stops))
    return (f'<linearGradient id="{gid}" x1="0" y1="0.5" x2="1" y2="0.5" '
            f'gradientTransform="rotate(-25.4 .5 .5)">{s}</linearGradient>')

def photo_slot(x, y, w, h, label, gid):
    """Placeholder the designer replaces with a photo (File > Place, then clip)."""
    cx, cy = x + w / 2, y + h / 2
    return (f'<g id="Photo_slot">'
            f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0.4" y2="1">'
            f'<stop offset="0" stop-color="{ATLAS}"/><stop offset="1" stop-color="{VIOLET}"/></linearGradient></defs>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#{gid})"/>'
            f'<g opacity="0.35" stroke="{LAVENDER}" stroke-width="0.25" fill="none">'
            f'<line x1="{x}" y1="{y}" x2="{x + w}" y2="{y + h}"/><line x1="{x + w}" y1="{y}" x2="{x}" y2="{y + h}"/></g>'
            f'<rect x="{cx - 26}" y="{cy - 5}" width="52" height="10" rx="1.5" fill="{VIOLET}" opacity="0.85"/>'
            + t(cx, cy + 1.1, label, 6.5, BODY_XB, LAVENDER, "middle") + "</g>")

def sheet(name, w, h, body, defs="", note=""):
    """Wrap trim-space artwork with bleed. body is drawn in trim coordinates (0,0 = trim corner)."""
    W, H = w + 2 * BLEED, h + 2 * BLEED
    fonts = ("<style>@font-face{font-family:Arvo;font-weight:700;src:url(../source/fonts/arvo-latin-700-normal.woff2)}"
             "@font-face{font-family:'Be Vietnam Pro';font-weight:400;src:url(../source/fonts/be-vietnam-pro-latin-400-normal.woff2)}"
             "@font-face{font-family:'Be Vietnam Pro';font-weight:800;src:url(../source/fonts/be-vietnam-pro-latin-800-normal.woff2)}"
             "text[font-family^=BeVietnamPro-ExtraBold]{font-weight:800}</style>")
    guide = (f'<g id="Trim_guide" fill="none" stroke="#00AEEF" stroke-width="0.1" stroke-dasharray="1 1">'
             f'<rect x="{BLEED}" y="{BLEED}" width="{w}" height="{h}"/></g>')
    svg = (f'<?xml version="1.0" encoding="UTF-8"?>\n'
           f'<!-- {note} -->\n'
           f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}mm" height="{H}mm" viewBox="0 0 {W} {H}">'
           f'<title>{name}</title><defs>{fonts}{defs}</defs>'
           f'<g transform="translate({BLEED} {BLEED})">{body}</g>{guide}</svg>\n')
    (OUT / f"{name}.svg").write_text(svg)
    return svg

# ---------------------------------------------------------------- pieces
def day_face(i, top, foot, x=LEAF_X, w=LEAF_W, bleed_sides=False):
    """One day's agenda face, drawn at card coordinates. Used for leaves and the card."""
    d, col = CONTENT["days"][i], TAB_COLOURS[i]
    pad = 7
    tx = x + pad
    grow = BLEED if bleed_sides else 0
    g = [f'<g id="Artwork_day{i + 1}">',
         f'<rect x="{x - grow}" y="{top - grow}" width="{w + 2 * grow}" height="{foot - top + grow}" fill="{VIOLET}"/>',
         # gradient corner glow, quiet
         f'<rect x="{x - grow}" y="{top - grow}" width="{w + 2 * grow}" height="{foot - top + grow}" fill="url(#glow)" opacity="0.35"/>',
         "</g>", '<g id="Text">']
    y = top + GLUE + 11
    g.append(t(tx, y, f'{d["tab"]} · {d["date"]}', 7.5, BODY_XB, col if i else LAVENDER))
    y += 10
    for line in d["title"]:
        g.append(t(tx, y, line, 17, SLAB, "#FFFFFF", weight=700))
        y += 7
    y += 1
    g.append(f'<rect x="{tx}" y="{y - 2}" width="22" height="0.8" fill="url(#rule)"/>')
    y += 8
    for time, item in d["rows"]:
        g.append(t(tx, y, time, 8.5, BODY_XB, "#FFFFFF"))
        g.append(t(tx + 15, y, item, 8.5, BODY, LAVENDER))
        y += 6.8
    g.append(t(tx, foot - TAB_H - 4.5, CONTENT["venue"], 6.5, BODY, LAVENDER, extra=' opacity="0.75"'))
    g.append("</g>")
    # tab strip
    ty = foot - TAB_H
    g += ['<g id="Tab_strip">',
          f'<rect x="{x - grow}" y="{ty}" width="{w + 2 * grow}" height="{TAB_H}" fill="#FFFFFF"/>',
          f'<rect x="{x - grow}" y="{ty}" width="{w + 2 * grow}" height="0.25" fill="{VIOLET}" opacity="0.2"/>',
          f'<rect x="{tx}" y="{ty + 2.6}" width="1.4" height="3.8" rx="0.4" fill="{col}"/>',
          t(tx + 4, ty + 5.9, d["tab"], 9, SLAB, VIOLET, weight=700),
          t(x + w - pad, ty + 5.9, d["short"], 7.5, BODY, GRAY, "end"),
          "</g>"]
    return "\n".join(g)

COMMON_DEFS = (gradient_def("rule", (BLUE, GREEN, GOLD))
               + '<radialGradient id="glow" cx="1" cy="0" r="1.1">'
                 f'<stop offset="0" stop-color="{BLUE}"/><stop offset="0.6" stop-color="{VIOLET}" stop-opacity="0"/></radialGradient>')

def cover_face(top, foot, x=LEAF_X, w=LEAF_W, grow=0):
    tx = x + 7
    x, w, top, foot = x - grow, w + 2 * grow, top - grow, foot + grow
    h = foot - top
    scrim_y = top + h * 0.42
    g = [photo_slot(x, top, w, h, "Photo: cover hero", "ph-cover"),
         '<g id="Scrim">',
         f'<defs><linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">'
         f'<stop offset="0" stop-color="{VIOLET}" stop-opacity="0"/><stop offset="0.55" stop-color="{VIOLET}" stop-opacity="0.92"/>'
         f'<stop offset="1" stop-color="{VIOLET}"/></linearGradient></defs>',
         f'<rect x="{x}" y="{scrim_y}" width="{w}" height="{foot - scrim_y}" fill="url(#scrim)"/></g>',
         '<g id="Text">']
    y = foot - grow - 30
    g.append(t(tx, y, CONTENT["event"], 8, BODY_XB, LAVENDER))
    y += 9
    g.append(t(tx, y, "Built Together.", 18, SLAB, "#FFFFFF", weight=700))
    y += 7.4
    g.append(t(tx, y, "Ready to Scale.", 18, SLAB, "#FFFFFF", weight=700))
    y += 4
    g.append(f'<rect x="{tx}" y="{y}" width="22" height="0.8" fill="url(#rule)"/>')
    y += 6.5
    g.append(t(tx, y, CONTENT["where_when"], 7.5, BODY, LAVENDER))
    g.append("</g>")
    return "\n".join(g)

def amsterdam_lineart(x0, base, scale=1.0, col=VIOLET):
    """Canal-house row with a bridge, drawn as strokes. Original artwork."""
    sw = 0.35
    parts = []
    houses = [("step", 11, 30), ("neck", 10, 35), ("bell", 12, 32), ("spout", 9, 37), ("step", 12, 29), ("neck", 10, 33)]
    x = 0
    for kind, w, h in houses:
        top = -h
        L, R, mid = x, x + w, x + w / 2
        if kind == "step":
            s = w / 6
            pts = [(L, 0), (L, top + 8), (L + s, top + 8), (L + s, top + 5), (L + 2 * s, top + 5), (L + 2 * s, top + 2),
                   (L + 2.5 * s, top + 2), (L + 2.5 * s, top), (R - 2.5 * s, top), (R - 2.5 * s, top + 2), (R - 2 * s, top + 2),
                   (R - 2 * s, top + 5), (R - s, top + 5), (R - s, top + 8), (R, top + 8), (R, 0)]
            parts.append("M" + " L".join(f"{a:.2f} {b:.2f}" for a, b in pts))
        elif kind == "neck":
            n = w * 0.22
            parts.append(f"M{L} 0 L{L} {top + 9} Q{L + n} {top + 9} {L + n * 1.3} {top + 5} L{L + n * 1.3} {top + 2.5} "
                         f"L{mid} {top} L{R - n * 1.3} {top + 2.5} L{R - n * 1.3} {top + 5} Q{R - n} {top + 9} {R} {top + 9} L{R} 0")
        elif kind == "bell":
            parts.append(f"M{L} 0 L{L} {top + 10} C{L + 1} {top + 10} {L + 3} {top + 7} {L + 3} {top + 4} "
                         f"C{L + 3} {top + 1} {R - 3} {top + 1} {R - 3} {top + 4} C{R - 3} {top + 7} {R - 1} {top + 10} {R} {top + 10} L{R} 0")
            parts.append(f"M{mid - 1} {top + 1.3} L{mid} {top - 0.6} L{mid + 1} {top + 1.3}")
        else:  # spout
            parts.append(f"M{L} 0 L{L} {top + 4} L{mid} {top} L{R} {top + 4} L{R} 0")
            parts.append(f"M{mid - 1.2} {top + 4} L{mid + 1.2} {top + 4} L{mid} {top + 1.6} Z")
        # windows: 3 floors x 2, plus a door
        for fl in range(3):
            wy = -h + 13 + fl * 6.5
            if wy > -8:
                break
            for c in (0.28, 0.72):
                parts.append(f"M{L + w * c - 1.1} {wy} h2.2 v3.4 h-2.2 Z")
        parts.append(f"M{mid - 1.2} 0 v-4.5 a1.2 1.2 0 0 1 2.4 0 v4.5")
        x += w + 0.6
    total = x
    bridge = (f"M{-6} 0 L{total + 6} 0 "
              f"M{total * 0.3} 4 Q{total * 0.5} -3 {total * 0.7} 4 "
              f"M{total * 0.36} 4 Q{total * 0.5} -0.5 {total * 0.64} 4")
    water = "".join(f"M{x1:.1f} {y1} q2 -0.8 4 0 t4 0 t4 0 " for x1, y1 in
                    [(4, 7), (total * 0.45, 9), (total - 18, 7.5), (total * 0.15, 11), (total * 0.62, 12.5)])
    d = " ".join(parts)
    return (f'<g id="Lineart_Amsterdam" transform="translate({x0} {base}) scale({scale})" fill="none" stroke="{col}" '
            f'stroke-width="{sw / scale:.3f}" stroke-linejoin="round" stroke-linecap="round">'
            f'<path d="{d}"/><path d="{bridge}"/><path d="{water}" opacity="0.6"/></g>'), total * scale

def qr_placeholder(x, y, s):
    cells, c = [], s / 25
    finder = lambda fx, fy: (f'<rect x="{fx}" y="{fy}" width="{7 * c}" height="{7 * c}" fill="{VIOLET}"/>'
                             f'<rect x="{fx + c}" y="{fy + c}" width="{5 * c}" height="{5 * c}" fill="#FFFFFF"/>'
                             f'<rect x="{fx + 2 * c}" y="{fy + 2 * c}" width="{3 * c}" height="{3 * c}" fill="{VIOLET}"/>')
    for fx, fy in [(x, y), (x + 18 * c, y), (x, y + 18 * c)]:
        cells.append(finder(fx, fy))
    return (f'<g id="QR_placeholder">{"".join(cells)}'
            f'<rect x="{x + 9 * c}" y="{y + 9 * c}" width="{14 * c}" height="{14 * c}" fill="none" stroke="{VIOLET}" '
            f'stroke-width="0.2" stroke-dasharray="0.8 0.8"/>'
            + t(x + 16 * c, y + 16.6 * c, "Place QR", 5, BODY_XB, VIOLET, "middle") + "</g>")

# ---------------------------------------------------------------- sheets
NOTE = ("Truvio GTM Kick-Off 2027 guidebook. mm units, 3 mm bleed. Fonts: Museo Slab 700, Be Vietnam Pro. "
        "Delete Photo_slot labels after placing photos. Trim_guide is non-printing.")

def card_front():
    b = [f'<rect x="{-BLEED}" y="{-BLEED}" width="{CARD_W + 2 * BLEED}" height="{CARD_H + 2 * BLEED}" fill="#FFFFFF"/>',
         logo((CARD_W - 30) / 2, 7.5, 30),
         f'<rect x="{LEAF_X}" y="{HINGE - 3.2}" width="{LEAF_W}" height="0.5" fill="url(#rule)"/>',
         day_face(2, HINGE, STACK_END),
         '<g id="Footer">',
         t(CARD_W / 2, 161.5, CONTENT["theme"], 10, SLAB, VIOLET, "middle", 700), "</g>",
         # hinge / glue guide, non-printing
         f'<g id="Glue_guide" fill="none" stroke="#EC008C" stroke-width="0.15" stroke-dasharray="0.6 0.6">'
         f'<rect x="{LEAF_X}" y="{HINGE}" width="{LEAF_W}" height="{GLUE}"/></g>']
    return sheet("01-card-front", CARD_W, CARD_H, "\n".join(b), COMMON_DEFS + gradient_def("brand"),
                 NOTE + " Day 3 is printed on the card. Leaves glue in the magenta strip, Day 2 first, cover last.")

def card_back():
    art, wid = amsterdam_lineart(0, 0, 1.0)
    b = [f'<rect x="{-BLEED}" y="{-BLEED}" width="{CARD_W + 2 * BLEED}" height="{CARD_H + 2 * BLEED}" fill="#FFFFFF"/>',
         art.replace(f'translate(0 0)', f'translate({(CARD_W - wid) / 2:.2f} 66)'),
         '<g id="Text">',
         t(CARD_W / 2, 89, "Welcome to", 10, BODY, VIOLET, "middle"),
         t(CARD_W / 2, 101, "Amsterdam", 30, SLAB, VIOLET, "middle", 700),
         f'<rect x="{CARD_W / 2 - 11}" y="{105}" width="22" height="0.8" fill="url(#rule)"/>',
         t(CARD_W / 2, 113, CONTENT["dates"], 7.5, BODY, GRAY, "middle"),
         "</g>",
         qr_placeholder(CARD_W / 2 - 11, 124, 22),
         t(CARD_W / 2, 151, CONTENT["qr_label"], 7, BODY_XB, VIOLET, "middle"),
         logo((CARD_W - 20) / 2, 157, 20)]
    return sheet("02-card-back", CARD_W, CARD_H, "\n".join(b), COMMON_DEFS, NOTE)

def leaf(idx, side):
    """idx 0 cover, 1 day 1, 2 day 2. Leaf art drawn in leaf-trim coordinates."""
    foot = LEAF_FOOT[idx]
    L = foot - HINGE
    if side == "front":
        # bleed underlay: violet above the tab strip, white beside and below it
        under = (f'<rect x="{-BLEED}" y="{-BLEED}" width="{LEAF_W + 2 * BLEED}" height="{L + 2 * BLEED}" fill="{VIOLET}"/>'
                 + (f'<rect x="{-BLEED}" y="{L - TAB_H}" width="{LEAF_W + 2 * BLEED}" height="{TAB_H + BLEED}" '
                    f'fill="#FFFFFF"/>' if idx else ""))
        inner = (cover_face(HINGE, foot, grow=BLEED) if idx == 0
                 else day_face(idx - 1, HINGE, foot, bleed_sides=True))
        body = under + f'<g transform="translate({-LEAF_X} {-HINGE})">{inner}</g>'
        name = ["03-leaf-cover-front", "05-leaf-day1-front", "07-leaf-day2-front"][idx]
        note = NOTE + " Top 5 mm is the glue strip, keep type out of it."
    else:
        # seen after the leaf flips up over the hinge: printed head-to-foot (tumble)
        label = ["Photo: back of cover", "Photo: back of Day 1", "Photo: back of Day 2"][idx]
        body = (f'<rect x="{-BLEED}" y="{-BLEED}" width="{LEAF_W + 2 * BLEED}" height="{L + 2 * BLEED}" fill="{VIOLET}"/>'
                + photo_slot(-BLEED, -BLEED, LEAF_W + 2 * BLEED, L + 2 * BLEED, label, f"ph-back{idx}"))
        name = ["04-leaf-cover-back", "06-leaf-day1-back", "08-leaf-day2-back"][idx]
        note = (NOTE + " Drawn upright as seen when flipped. Print head-to-foot (tumble) against the front. "
                "The 5 mm glue strip is at the bottom of this view.")
    return sheet(name, LEAF_W, L, body, COMMON_DEFS, note)

def sleeve():
    """Flat sleeve: glue flap | back | front, bottom flap under the front. Opens at the top."""
    G, F = 12, 16
    W, H = G + 2 * SLEEVE_W, SLEEVE_H + F
    bx, fx = G, G + SLEEVE_W
    cx = fx + SLEEVE_W / 2
    art = [f'<rect x="{bx - BLEED}" y="{-BLEED}" width="{2 * SLEEVE_W + 2 * BLEED}" height="{SLEEVE_H + BLEED}" fill="{VIOLET}"/>',
           f'<rect x="{fx}" y="{-BLEED}" width="{SLEEVE_W + BLEED}" height="{SLEEVE_H + BLEED}" fill="url(#sleeveglow)"/>',
           # spectrum bands on the front, 25.4 degrees
           f'<g id="Spectrum" clip-path="url(#frontclip)" opacity="0.9">'
           + "".join(f'<rect x="{fx - 40}" y="{118 + i * 5}" width="{SLEEVE_W + 80}" height="2.2" fill="{c}" '
                     f'transform="rotate(-25.4 {cx} {130})"/>' for i, c in enumerate([BLUE, GREEN, GOLD]))
           + "</g>",
           f'<rect x="{bx - BLEED}" y="{SLEEVE_H}" width="{SLEEVE_W + BLEED}" height="{BLEED}" fill="{VIOLET}"/>',
           f'<rect x="{fx}" y="{SLEEVE_H}" width="{SLEEVE_W + BLEED}" height="{F + BLEED}" fill="{VIOLET}"/>']
    m = 8
    text = ['<g id="Text_front">',
            logo(fx + m, 10, 32, "#FFFFFF"),
            t(fx + m, 44, "GTM", 34, SLAB, "#FFFFFF", weight=700),
            t(fx + m, 56, "Kick-Off", 34, SLAB, "#FFFFFF", weight=700),
            t(fx + m, 68, "2027", 34, SLAB, "#FFFFFF", weight=700),
            t(fx + m, 80, CONTENT["theme"], 10, BODY_XB, LAVENDER),
            t(fx + m, SLEEVE_H - 12, CONTENT["where_when"], 8, BODY, LAVENDER),
            "</g>",
            '<g id="Text_back">',
            t(bx + SLEEVE_W / 2, SLEEVE_H / 2 - 4, "Built Together.", 14, SLAB, "#FFFFFF", "middle", 700),
            t(bx + SLEEVE_W / 2, SLEEVE_H / 2 + 3, "Ready to Scale.", 14, SLAB, "#FFFFFF", "middle", 700),
            t(bx + SLEEVE_W / 2, SLEEVE_H - 12, CONTENT["venue"], 7, BODY, LAVENDER, "middle"),
            "</g>"]
    n = NOTCH_R
    cut = (f"M{bx} 0 L{fx} 0 L{cx - n} 0 A{n} {n} 0 0 0 {cx + n} 0 L{fx + SLEEVE_W} 0 L{fx + SLEEVE_W} {SLEEVE_H} "
           f"L{fx + SLEEVE_W - 3} {SLEEVE_H + F} L{fx + 3} {SLEEVE_H + F} L{fx} {SLEEVE_H} L{bx} {SLEEVE_H} "
           f"L{bx - G} {SLEEVE_H - 8} L{bx - G} 8 Z")
    folds = f"M{bx} 0 V{SLEEVE_H} M{fx} 0 V{SLEEVE_H} M{fx} {SLEEVE_H} H{fx + SLEEVE_W}"
    die = (f'<g id="Dieline"><path d="{cut}" fill="none" stroke="#EC008C" stroke-width="0.25"/>'
           f'<path d="{folds}" fill="none" stroke="#00AEEF" stroke-width="0.25" stroke-dasharray="1.5 1"/>'
           "</g>")
    labels = ('<g id="Production_notes" font-size="2">'
              + t(bx - G / 2, SLEEVE_H / 2, "Glue", 6, BODY_XB, "#EC008C", "middle",
                  extra=f' transform="rotate(-90 {bx - G / 2} {SLEEVE_H / 2})"')
              + t(fx + SLEEVE_W / 2, SLEEVE_H + F / 2 + 1, "Bottom flap, glues behind back", 6, BODY_XB, LAVENDER, "middle")
              + "</g>")
    defs = (COMMON_DEFS + f'<clipPath id="frontclip"><rect x="{fx}" y="-3" width="{SLEEVE_W + 3}" height="{SLEEVE_H + 3}"/></clipPath>'
            + f'<radialGradient id="sleeveglow" cx="1" cy="0" r="1.1"><stop offset="0" stop-color="{BLUE}" stop-opacity="0.55"/>'
              f'<stop offset="0.65" stop-color="{VIOLET}" stop-opacity="0"/></radialGradient>')
    body = f'<g id="Artwork">{"".join(art)}</g>' + "".join(text) + die + labels
    return sheet("09-sleeve-flat", W, H, body, defs,
                 NOTE + " Magenta = cut (incl. thumb notch), cyan dashed = fold. Back panel is left, front panel right.")

if __name__ == "__main__":
    card_front(); card_back()
    for i in range(3):
        leaf(i, "front"); leaf(i, "back")
    sleeve()
    print("\n".join(sorted(p.name for p in OUT.glob("*.svg"))))
