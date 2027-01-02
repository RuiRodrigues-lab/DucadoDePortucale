import sys, os
sys.path.insert(0, sys.argv[1])
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "docs", "img"))
FONTES = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts")
BG, BG2, OURO, OURO2 = (18, 12, 31), (47, 33, 82), (232, 189, 98), (176, 136, 58)

def letra(px):
    for f in ("OLDENGL.TTF", "georgiab.ttf"):
        p = os.path.join(FONTES, f)
        if os.path.exists(p): return ImageFont.truetype(p, px)
    return ImageFont.load_default(px)

def icone(lado):
    S = 2048
    im = Image.new("RGB", (S, S), BG)
    halo = Image.new("L", (S, S), 0)
    ImageDraw.Draw(halo).ellipse((S * .12, S * .12, S * .88, S * .88), fill=255)
    halo = halo.filter(ImageFilter.GaussianBlur(S * .12))
    im.paste(Image.new("RGB", (S, S), BG2), (0, 0), halo)
    d = ImageDraw.Draw(im)
    c = S / 2
    for r, w, cor in ((.385, .022, OURO), (.345, .008, OURO2)):
        d.ellipse((c - S * r, c - S * r, c + S * r, c + S * r), outline=cor, width=round(S * w))
    f = letra(round(S * .46))
    x0, y0, x1, y1 = d.textbbox((0, 0), "D", font=f)
    d.text((c - (x0 + x1) / 2, c - (y0 + y1) / 2), "D", font=f, fill=OURO)
    return im.resize((lado, lado), Image.LANCZOS)

os.makedirs(OUT, exist_ok=True)
for lado in (192, 512, 180):
    icone(lado).quantize(256, method=Image.Quantize.MEDIANCUT).save(os.path.join(OUT, f"icone-{lado}.png"), optimize=True)
    print("escrito", f"img/icone-{lado}.png")
icone(256).save(os.path.join(OUT, "..", "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
print("escrito favicon.ico")


TEXTOS = {
    "pt": ("PORTUGAL LENDÁRIO · ANO 950", ("Uma campanha de RPG de mesa", "com as lendas portuguesas"), "partilha.jpg"),
    "en": ("LEGENDARY PORTUGAL · YEAR 950", ("A tabletop RPG campaign", "built on Portuguese legends"), "partilha-en.jpg"),
}

def partilha(lingua):
    cima, baixo, ficheiro = TEXTOS[lingua]
    W, H, M = 1200, 630, 44
    FT = os.path.join(OUT, "..", "fontes")
    fonte = lambda f, px: ImageFont.truetype(os.path.join(FT, f), px)
    im = Image.new("RGB", (W, H), BG)
    halo = Image.new("L", (W, H), 0)
    ImageDraw.Draw(halo).ellipse((-260, -300, 760, 700), fill=255)
    im.paste(Image.new("RGB", (W, H), BG2), (0, 0), halo.filter(ImageFilter.GaussianBlur(150)))
    mapa = Image.open(os.path.join(OUT, "mapa-ducado.png")).convert("RGB")
    ImageDraw.Draw(mapa).rectangle((18, 696, 326, 1135), fill=mapa.getpixel((200, 650)))
    mapa = mapa.crop((265, 120, 1125, 1135))
    mh = H - 2 * M; mw = round(mapa.width * mh / mapa.height)
    x = W - M - mw
    im.paste(mapa.resize((mw, mh), Image.LANCZOS), (x, M))
    d = ImageDraw.Draw(im)
    d.rectangle((x - 7, M - 7, x + mw + 6, M + mh + 6), outline=OURO, width=3)
    d.rectangle((x - 13, M - 13, x + mw + 12, M + mh + 12), outline=OURO2, width=1)
    tx = 72
    d.text((tx, 118), cima, font=fonte("alegreya-sans-sc-500-latin.woff2", 30), fill=OURO2)
    for i, linha in enumerate(("Ducado de", "Portucale")):
        d.text((tx, 168 + i * 108), linha, font=fonte("uncial-antiqua-400-latin.woff2", 88), fill=OURO)
    for i, linha in enumerate(baixo):
        d.text((tx, 402 + i * 44), linha, font=fonte("alegreya-sans-400-latin.woff2", 36), fill=(236, 230, 248))
    d.text((tx, 528), "ducado.netlify.app", font=fonte("alegreya-sans-500-latin.woff2", 28), fill=(169, 156, 198))
    im.save(os.path.join(OUT, ficheiro), quality=86, optimize=True, progressive=True)
    print("escrito img/" + ficheiro)

for lingua in TEXTOS: partilha(lingua)
