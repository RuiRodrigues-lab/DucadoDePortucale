# Gera os ícones da app (PWA) do site: docs/img/icone-192.png, icone-512.png, icone-180.png (iPhone)
# e docs/favicon.ico.
# Uso: python -I fonte/icones.py <pasta-com-Pillow>     (só é preciso correr se o desenho mudar)
# O fundo vai até às bordas e o desenho fica dentro do círculo central (40% do lado), por isso
# o mesmo ícone serve de "any" e de "maskable" (o Android pode cortá-lo em círculo ou em gota).
import sys, os
sys.path.insert(0, sys.argv[1])
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "docs", "img"))
FONTES = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts")
BG, BG2, OURO, OURO2 = (18, 12, 31), (47, 33, 82), (232, 189, 98), (176, 136, 58)   # cores do estilo.css

def letra(px):
    for f in ("OLDENGL.TTF", "georgiab.ttf"):
        p = os.path.join(FONTES, f)
        if os.path.exists(p): return ImageFont.truetype(p, px)
    return ImageFont.load_default(px)

def icone(lado):
    S = 2048                                               # desenha grande e reduz no fim (bordas suaves)
    im = Image.new("RGB", (S, S), BG)
    halo = Image.new("L", (S, S), 0)                       # brilho violeta no centro, como o topo das páginas
    ImageDraw.Draw(halo).ellipse((S * .12, S * .12, S * .88, S * .88), fill=255)
    halo = halo.filter(ImageFilter.GaussianBlur(S * .12))
    im.paste(Image.new("RGB", (S, S), BG2), (0, 0), halo)
    d = ImageDraw.Draw(im)
    c = S / 2
    for r, w, cor in ((.385, .022, OURO), (.345, .008, OURO2)):   # dois aros de ouro dentro da zona segura
        d.ellipse((c - S * r, c - S * r, c + S * r, c + S * r), outline=cor, width=round(S * w))
    f = letra(round(S * .46))
    x0, y0, x1, y1 = d.textbbox((0, 0), "D", font=f)
    d.text((c - (x0 + x1) / 2, c - (y0 + y1) / 2), "D", font=f, fill=OURO)
    return im.resize((lado, lado), Image.LANCZOS)

os.makedirs(OUT, exist_ok=True)
for lado in (192, 512, 180):
    icone(lado).save(os.path.join(OUT, f"icone-{lado}.png"), optimize=True)
    print("escrito", f"img/icone-{lado}.png")
# o favicon.ico na raiz do site: muitos browsers pedem-no sempre, mesmo com o <link rel="icon">
icone(256).save(os.path.join(OUT, "..", "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
print("escrito favicon.ico")
