# Gera os ícones da app (PWA) do site: docs/img/icone-192.png, icone-512.png, icone-180.png (iPhone),
# docs/favicon.ico e as imagens de partilha docs/img/partilha.jpg e partilha-en.jpg (a da versão inglesa),
# a partir do mapa e das letras de docs/fontes/.
# Uso: python -I fonte/icones.py <pasta-com-Pillow>     (só é preciso correr se o desenho ou o mapa mudarem)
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
    # 256 cores chegam (não se nota diferença) e o ficheiro fica com menos de metade: o 512 passa de ~83 para ~40 KB
    icone(lado).quantize(256, method=Image.Quantize.MEDIANCUT).save(os.path.join(OUT, f"icone-{lado}.png"), optimize=True)
    print("escrito", f"img/icone-{lado}.png")
# o favicon.ico na raiz do site: muitos browsers pedem-no sempre, mesmo com o <link rel="icon">
icone(256).save(os.path.join(OUT, "..", "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
print("escrito favicon.ico")


# A imagem que aparece quando se partilha uma ligação do site (WhatsApp, Discord, redes sociais, motores de busca):
# 1200 × 630, o tamanho que todos aceitam. O mapa do Ducado numa moldura de ouro e o título nas letras do site.
# Sem a palavra "Daggerheart" (a licença não a deixa em títulos nem na capa).
# Os textos de cada língua: (linha de cima, as duas linhas de baixo, o ficheiro).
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
    halo = Image.new("L", (W, H), 0)                       # o mesmo brilho violeta do topo das páginas
    ImageDraw.Draw(halo).ellipse((-260, -300, 760, 700), fill=255)
    im.paste(Image.new("RGB", (W, H), BG2), (0, 0), halo.filter(ImageFilter.GaussianBlur(150)))
    mapa = Image.open(os.path.join(OUT, "mapa-ducado.png")).convert("RGB")
    ImageDraw.Draw(mapa).rectangle((18, 696, 326, 1135), fill=mapa.getpixel((200, 650)))   # tapa a legenda com o mar
    mapa = mapa.crop((265, 120, 1125, 1135))               # do Lima ao Mondego, da costa à fronteira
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
