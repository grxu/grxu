"""Assemble proof PNGs into states of the finished card: closed, and each leaf flipped up."""
from PIL import Image, ImageDraw
from pathlib import Path
P = Path(__file__).resolve().parent.parent / "proof"
K, B = 8, 3  # px per mm, bleed mm
def trim(name):
    im = Image.open(P / f"{name}.png").convert("RGBA")
    return im.crop((B * K, B * K, im.width - B * K, im.height - B * K))
card = trim("01-card-front")
fronts = [trim(n) for n in ("03-leaf-cover-front", "05-leaf-day1-front", "07-leaf-day2-front")]
backs = [trim(n) for n in ("04-leaf-cover-back", "06-leaf-day1-back", "08-leaf-day2-back")]
X, HINGE, GLUE = 6 * K, 24 * K, 5 * K
def state(flipped):
    top_extra = (fronts[flipped - 1].height - GLUE) if flipped else 0
    c = Image.new("RGBA", (card.width + 40, card.height + top_extra + 40), "#E9E9EE")
    ox, oy = 20, 20 + top_extra
    c.alpha_composite(card, (ox, oy))
    for i in (2, 1, 0):  # day 2 first, cover on top
        if i < flipped:
            continue
        c.alpha_composite(fronts[i], (ox + X, oy + HINGE))
    if flipped:
        bk = backs[flipped - 1]
        # flipped leaf hangs above the hinge, glue strip stays down
        c.alpha_composite(bk.crop((0, 0, bk.width, bk.height - GLUE)), (ox + X, oy + HINGE + GLUE - (bk.height - GLUE) - GLUE))
    return c
states = [state(n) for n in range(4)]
H = max(s.height for s in states)
sheet = Image.new("RGBA", (sum(s.width for s in states), H), "#E9E9EE")
x = 0
for s in states:
    sheet.alpha_composite(s, (x, H - s.height)); x += s.width
sheet.convert("RGB").save(P / "assembled-states.png")
states[0].convert("RGB").save(P / "assembled-closed.png")
print(sheet.size)
