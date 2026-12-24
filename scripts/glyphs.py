"""Extract Archivo outlines (weight 900, width 125%) for the big hero title.

Run from the project root: python scripts/glyphs.py
"""

import json

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

FONT = "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"
OUTPUT = "src/glyphs.json"
# every letter used in the hero title; add new ones here before changing the words
LETTERS = "FULSTACKDEVOPR"

font = instantiateVariableFont(TTFont(FONT), {"wght": 900, "wdth": 125})
glyph_set = font.getGlyphSet()
cmap = font.getBestCmap()
# normalise to 1000 units per em
scale = 1000 / font["head"].unitsPerEm

glyphs = {}
for letter in LETTERS:
    glyph = glyph_set[cmap[ord(letter)]]

    path = SVGPathPen(glyph_set, lambda value: str(round(value)))
    # flip the y axis: fonts point up, SVG points down
    glyph.draw(TransformPen(path, (scale, 0, 0, -scale, 0, 0)))
    bounds = BoundsPen(glyph_set)
    glyph.draw(bounds)

    width = round(glyph.width * scale)
    glyphs[letter] = {"w": width, "d": path.getCommands()}
    print(letter, width, [round(value * scale) for value in bounds.bounds])

with open(OUTPUT, "w") as file:
    json.dump(glyphs, file)
