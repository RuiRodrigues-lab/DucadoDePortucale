"""Desenha os QR codes do site (docs/img/qr.svg e qr-en.svg), com o D do Ducado no centro.

Uso:  python -I fonte/qr.py <pasta-com-segno-fonttools-e-brotli>
      (só é preciso quando o endereço do site muda)
"""
import os, re, sys
sys.path.insert(0, sys.argv[1])
import segno
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

AQUI = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.normpath(os.path.join(AQUI, "..", "docs"))
SITE = re.search(r'^SITE = "([^"]+)"', open(os.path.join(AQUI, "site.py"), encoding="utf-8").read(), re.M).group(1)
PAPEL, TINTA, VIOLETA, OURO = "#f6eeda", "#1d1532", "#5b3fa0", "#e8bd62"
MARGEM, VAZIO = 4, 4.9


def n(v):
    return f"{v:.3f}".rstrip("0").rstrip(".")


def letra(cx, cy, altura):
    fonte = TTFont(os.path.join(DOCS, "fontes", "uncial-antiqua-400-latin.woff2"))
    glifos = fonte.getGlyphSet()
    glifo = glifos[fonte.getBestCmap()[ord("D")]]
    caixa = BoundsPen(glifos)
    glifo.draw(caixa)
    x0, y0, x1, y1 = caixa.bounds
    e = altura / (y1 - y0)
    traco = SVGPathPen(glifos, ntos=n)
    glifo.draw(TransformPen(traco, (e, 0, 0, -e, cx - e * (x0 + x1) / 2, cy + e * (y0 + y1) / 2)))
    return traco.getCommands()


def desenha(url, ficheiro):
    m = [[bool(v) for v in linha] for linha in segno.make(url, error="h", micro=False, boost_error=False).matrix]
    lado, meio = len(m), len(m) / 2

    def tem(x, y):
        if not (0 <= x < lado and 0 <= y < lado) or not m[y][x]:
            return False
        if (x < 7 or x >= lado - 7) and y < 7 or x < 7 and y >= lado - 7:
            return False
        return (x + .5 - meio) ** 2 + (y + .5 - meio) ** 2 > VAZIO ** 2

    pontos = []
    for y in range(lado):
        for x in range(lado):
            if not tem(x, y):
                continue
            pontos.append(f"M{x} {n(y + .5)}a.5 .5 0 0 1 1 0a.5 .5 0 0 1-1 0z")
            if tem(x + 1, y):
                pontos.append(f"M{n(x + .5)} {y}h1v1h-1z")
            if tem(x, y + 1):
                pontos.append(f"M{x} {n(y + .5)}h1v1h-1z")
    olhos = "".join(
        f'<rect x="{x + .5}" y="{y + .5}" width="6" height="6" rx="1.9" fill="none" stroke="{TINTA}"/>'
        f'<rect x="{x + 2}" y="{y + 2}" width="3" height="3" rx=".95" fill="{VIOLETA}"/>'
        for x, y in ((0, 0), (lado - 7, 0), (0, lado - 7)))
    total = lado + 2 * MARGEM
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-MARGEM} {-MARGEM} {total} {total}" width="{total * 12}" height="{total * 12}">'
           f"<desc>{url}</desc>"
           f'<rect x="{-MARGEM}" y="{-MARGEM}" width="{total}" height="{total}" fill="{PAPEL}"/>'
           f'<path fill="{TINTA}" d="{"".join(pontos)}"/>{olhos}'
           f'<circle cx="{n(meio)}" cy="{n(meio)}" r="4.1" fill="{TINTA}"/>'
           f'<circle cx="{n(meio)}" cy="{n(meio)}" r="3.5" fill="none" stroke="{OURO}" stroke-width=".22"/>'
           f'<path fill="{OURO}" d="{letra(meio, meio, 3.9)}"/></svg>\n')
    open(os.path.join(DOCS, "img", ficheiro), "w", encoding="utf-8", newline="\n").write(svg)
    print("escrito", "img/" + ficheiro, f"({lado} × {lado}, {len(svg) // 1024 + 1} KB) para {url}")


desenha(SITE, "qr.svg")
desenha(SITE + "en/", "qr-en.svg")
