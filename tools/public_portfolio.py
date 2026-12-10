"""Make the public copy of the visual portfolio for the website.

The application build (cv updates/build/portfolio_v13.pdf) names the employer it was sent to.
This rewrites those lines with neutral wording and writes public/Roshan_Kerketta_Visual_Portfolio.pdf.
Usage: python tools/public_portfolio.py <source.pdf> <fonts dir>
"""
import sys
import pymupdf

SRC, FONTS = sys.argv[1], sys.argv[2]
OUT = "public/Roshan_Kerketta_Visual_Portfolio.pdf"
GOLD, GREY = (0xFC / 255, 0xBE / 255, 0x26 / 255), (0x98 / 255, 0xA0 / 255, 0xAA / 255)
F = {w: f"{FONTS}/mont{w}.ttf" for w in (400, 600, 700)}


def width(font, text, size, track):
    return sum(font.text_length(c, fontsize=size) for c in text) + track * (len(text) - 1)


def put(page, x, y, text, w, size, color, track=0.0):
    font = pymupdf.Font(fontfile=F[w])
    page.insert_font(fontname=f"m{w}", fontfile=F[w])
    for c in text:
        page.insert_text((x, y), c, fontname=f"m{w}", fontsize=size, color=color)
        x += font.text_length(c, fontsize=size) + track


def lines(page):
    for b in page.get_text("rawdict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(c["c"] for sp in l["spans"] for c in sp["chars"])
            yield l, t


def take(page, test, right=None):
    """Redact the first line whose text passes test; return (bbox, baseline y, size).
    right caps the redaction's right edge so a neighbouring span (the page number) survives."""
    for l, t in lines(page):
        if test(t):
            sp = l["spans"][0]
            r = pymupdf.Rect(l["bbox"]) + (-1, -1, 1, 1)
            if right is not None:
                r.x1 = min(r.x1, right)
            page.add_redact_annot(r, fill=False)
            return l["bbox"], sp["chars"][0]["origin"][1], sp["size"]
    raise SystemExit(f"line not found on page {page.number + 1}")


doc = pymupdf.open(SRC)

# Sheet 1: role line and header.
p = doc[0]
role = take(p, lambda t: "D E W A N" in t)
head = take(p, lambda t: t.startswith("A P P L I C A T I O N"), right=1146)
p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
put(p, role[0][0], role[1], "AI & AUTOMATION ENGINEER  ·  DUBAI, UAE", 700, role[2], GOLD, track=2.4)
txt = "PORTFOLIO · AI & AUTOMATION ENGINEER"
f6 = pymupdf.Font(fontfile=F[600])
put(p, 1136 - width(f6, txt, head[2], 3.1), head[1], txt, 600, head[2], GREY, track=3.1)

# Sheet 13: closing sentence.
p = doc[12]
a = take(p, lambda t: t.startswith("Happy to give a live walkthrough"))
b = take(p, lambda t: t.strip() == "automation goals.")
p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
put(p, a[0][0], a[1], "Happy to give a live walkthrough of any tool, or to talk about your team's digital", 400, a[2], GREY)
put(p, b[0][0], b[1], "transformation and automation goals.", 400, b[2], GREY)

doc.save(OUT, garbage=3, deflate=True)
print("saved", OUT)
