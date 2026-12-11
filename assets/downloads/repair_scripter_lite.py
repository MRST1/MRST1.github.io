"""Make Scripter Lite case-insensitive, with automatic doubled-letter ligatures.

Requires: pip install fonttools brotli
Usage: python repair_scripter_lite.py ScripterLite-Regular.ttf
"""

from pathlib import Path
import argparse
from fontTools.ttLib import TTFont
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString


def repair_font(source: Path):
    font = TTFont(str(source))
    if 'GSUB' in font:
        raise ValueError('This script expects the original font without existing GSUB substitutions.')
    glyphs = set(font.getGlyphOrder())
    for char in 'abcdefghijklmnopqrstuvwxyz':
        if char not in glyphs or char.upper() not in glyphs:
            raise ValueError(f'Missing single or double glyph for {char!r}')

    # A-Z and a-z both produce the single-letter glyph at the cmap stage.
    # Uppercase glyphs are kept as unencoded, special *double-letter* glyphs.
    for subtable in font['cmap'].tables:
        for uppercase in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
            up_code, low_code = ord(uppercase), ord(uppercase.lower())
            if up_code in subtable.cmap and low_code in subtable.cmap:
                subtable.cmap[up_code] = subtable.cmap[low_code]

    # 'aa' -> the old A glyph, 'bb' -> the old B glyph, etc.
    rules = '\n'.join(f'    sub {ch} {ch} by {ch.upper()};'
                      for ch in 'abcdefghijklmnopqrstuvwxyz')
    addOpenTypeFeaturesFromString(font, f'feature liga {{\n{rules}\n}} liga;')

    # Avoid conflicting with the original font in installed font menus/caches.
    names = {
        1: 'Scripter Lite Auto',
        2: 'Regular',
        3: 'Scripter Lite Auto Regular',
        4: 'Scripter Lite Auto Regular',
        6: 'ScripterLiteAuto-Regular',
        16: 'Scripter Lite Auto',
        17: 'Regular',
    }
    for rec in font['name'].names:
        if rec.nameID in names:
            rec.string = names[rec.nameID].encode(rec.getEncoding())

    out_ttf = source.with_name('ScripterLite-Auto.ttf')
    out_woff2 = source.with_name('ScripterLite-Auto.woff2')
    font.save(str(out_ttf))
    font.flavor = 'woff2'
    font.save(str(out_woff2))
    print(f'Created {out_ttf}')
    print(f'Created {out_woff2}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('font', type=Path, help='Path to original ScripterLite-Regular.ttf')
    args = parser.parse_args()
    repair_font(args.font)
