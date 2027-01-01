# Gera as páginas do site dos jogadores (../docs/) a partir de paginas/ e de posicoes.json,
# a versão inglesa das mesmas páginas (../docs/en/, a partir de en/), o en/manifest.json,
# o robots.txt e o sitemap.xml (com as datas de datas.json) para os motores de busca, o llms.txt para os assistentes de IA,
# o índice da procura (../docs/procura-dados.js e ../docs/en/procura-dados.js),
# e o service worker (../docs/sw.js) que guarda o site para funcionar sem rede (PWA).
# Uso: python -I site.py                  (os caminhos são relativos a esta pasta)
#      python -I site.py --ingles-em-dia  (depois de pôr o inglês em dia com o português: ver EM_DIA, mais abaixo)
# SÓ material para jogadores: nada de segredos aqui.
# estilo.css, site.js, procura.js, manifest.json, _headers (os cabeçalhos de segurança do Netlify) e img/ ficam em ../docs/
# e não são gerados aqui; mas, quando mudam, corre-se este script outra vez para o sw.js mudar de versão
# e os browsers os irem buscar.
import sys, os, json, re, html, hashlib, datetime
from html.parser import HTMLParser
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "paginas")
pos_json = os.path.join(HERE, "posicoes.json")
guia_html = os.path.join(SRC, "guia-personagem.html")
OUT = os.path.normpath(os.path.join(HERE, "..", "docs"))

# ---------- as duas línguas ----------
# O português é o site de sempre (docs/); o inglês é o mesmo site em docs/en/, com os mesmos nomes de ficheiro.
# As páginas inglesas usam o estilo, os scripts e as imagens de docs/ (com "../"); só os dados das fichas
# (en/fichas-dados.js, gerado pelo _mapa/fichas_dados.py) e as pré-geradas (en/pregeradas/) são seus.
# Os textos ingleses das páginas estão em en/ (um .body.html por página, como em paginas/); os dos lugares,
# das distâncias e das pré-geradas estão aqui, ao lado dos portugueses. Os nomes próprios ficam em português.
SRC_EN = os.path.join(HERE, "en")
LINGUAS = {
    #      lang do <html>, og:locale, pasta, caminho para docs/
    "pt": ("pt-PT", "pt_PT", "", ""),
    "en": ("en", "en_US", "en/", "../"),
}
MENU = {
    "pt": [("index.html", "Início"), ("mapa.html", "Mapa"), ("regras.html", "Regras"), ("personagem.html", "Personagem"),
           ("pregeradas.html", "Pré-geradas"), ("fichas.html", "Fichas"), ("lendas.html", "Lendas"), ("mesa.html", "À mesa"), ("gm.html", "GM")],
    "en": [("index.html", "Home"), ("mapa.html", "Map"), ("regras.html", "Rules"), ("personagem.html", "Character"),
           ("pregeradas.html", "Pre-gens"), ("fichas.html", "Sheets"), ("lendas.html", "Legends"), ("mesa.html", "At the table"), ("gm.html", "GM")],
}
# Ficheiros que só uma página usa: (no <head>, no fim do <body>). {R} é o caminho para docs/ ("" ou "../").
EXTRA = {
    "fichas.html": ('<link rel="stylesheet" href="{R}fichas.css">\n<link rel="stylesheet" href="{R}fichas-print.css" media="print">\n',
                    '<script src="fichas-dados.js" defer></script>\n<script src="{R}fichas.js" defer></script>\n'),
    "gm.html": ('<link rel="stylesheet" href="{R}gm.css">\n',
                '<script src="{R}gm-dados.js" defer></script>\n<script src="{R}gm.js" defer></script>\n'),
}

# ---------- para os motores de busca e para as pré-visualizações das ligações ----------
# O endereço público do site: se mudar de domínio, muda-se só aqui (e corre-se este script).
SITE = "https://ducado.netlify.app/"
NOME = "Ducado de Portucale"
# 1200 × 630, geradas pelo icones.py (sem "Daggerheart": a licença não o deixa em títulos)
PARTILHA = {"pt": "img/partilha.jpg", "en": "img/partilha-en.jpg"}
PARTILHA_ALT = {"pt": "O título Ducado de Portucale ao lado do mapa do Ducado no ano 950, do rio Lima ao Mondego.",
                "en": "The title Ducado de Portucale beside the map of the Ducado in the year 950, from the Lima river to the Mondego."}
# A verificação do Google Search Console, na página inicial. É o segundo método; o primeiro é o ficheiro
# docs/google714248eed761958e.html. Não apagar nenhum dos dois: o Google confirma-os de tempos a tempos.
GOOGLE = "T6tZu_dvnxWjKeBhYAo40U3GswSrRKxlwEVIviEE7Rg"
# As letras que todas as páginas mostram logo no topo (o título, o texto e o menu): o browser pede-as logo com o
# estilo, em vez de só depois de o ler, e o texto aparece com a letra certa sem trocar a meio.
LETRAS_CEDO = ("uncial-antiqua-400-latin", "alegreya-sans-400-latin", "alegreya-sans-sc-500-latin")


def url(fname, lingua="pt"):
    """O endereço canónico de uma página: o Netlify serve /mapa e /mapa.html, e liga as páginas como /mapa."""
    base = SITE + LINGUAS[lingua][2]
    return base if fname == "index.html" else base + fname[:-len(".html")]


def page(fname, title, desc, body, wide=False, lingua="pt"):
    lang, locale, _, R = LINGUAS[lingua]
    en = lingua == "en"
    cur = ' aria-current="page"'
    nav = "".join('<li><a href="%s"%s>%s</a></li>' % (h, cur if h == fname else "", t) for h, t in MENU[lingua])
    head_extra, body_extra = (x.replace("{R}", R) for x in EXTRA.get(fname, ("", "")))
    t, d = html.escape(title), html.escape(desc)
    w, h = tamanho_jpg(os.path.join(OUT, PARTILHA[lingua]))
    # a mesma página na outra língua: para os motores de busca (hreflang) e para o seletor PT · EN no canto do cabeçalho
    alt = "".join(f'<link rel="alternate" hreflang="{LINGUAS[l][0]}" href="{url(fname, l)}">\n' for l in LINGUAS)
    alt += f'<link rel="alternate" hreflang="x-default" href="{url(fname)}">\n'
    outra = "pt" if en else "en"
    ATUAL = ' aria-current="true"'
    seletor = "".join(
        f'<a href="{fname if l == lingua else ("../" + fname if en else "en/" + fname)}" hreflang="{LINGUAS[l][0]}" lang="{LINGUAS[l][0]}" '
        f'title="{nome}"{ATUAL if l == lingua else ""}>{l.upper()}</a>'
        for l, nome in (("pt", "Português"), ("en", "English")))
    ld = ""
    if fname == "index.html" and not en:   # o nome do site nos resultados do Google (em vez de "netlify.app")
        dados = {"@context": "https://schema.org", "@type": "WebSite", "name": NOME, "alternateName": "Ducado",
                 "url": SITE, "inLanguage": "pt-PT", "description": desc}
        # um bloco de dados, não um script: o browser não o corre (a CSP continua sem scripts inline)
        ld = '<script type="application/ld+json">' + json.dumps(dados, ensure_ascii=False).replace("</", "<\\/") + "</script>\n"
        ld += f'<meta name="google-site-verification" content="{GOOGLE}">\n'
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t}</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url(fname, lingua)}">
{alt}<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{NOME}">
<meta property="og:locale" content="{locale}">
<meta property="og:locale:alternate" content="{LINGUAS[outra][1]}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{url(fname, lingua)}">
<meta property="og:image" content="{SITE}{PARTILHA[lingua]}">
<meta property="og:image:width" content="{w}">
<meta property="og:image:height" content="{h}">
<meta property="og:image:alt" content="{html.escape(PARTILHA_ALT[lingua])}">
<meta name="twitter:card" content="summary_large_image">
{ld}<meta name="theme-color" content="#0b0716">
<link rel="manifest" href="manifest.json">
<link rel="icon" type="image/png" sizes="192x192" href="{R}img/icone-192.png">
<link rel="apple-touch-icon" href="{R}img/icone-180.png">
<link rel="stylesheet" href="{R}estilo.css">
{"".join(f'<link rel="preload" href="{R}fontes/{f}.woff2" as="font" type="font/woff2" crossorigin>' + chr(10) for f in LETRAS_CEDO)}{head_extra}</head>
<body>
<header class="site-header">
  <div class="inner">
    <a class="brand" href="index.html">Ducado de Portucale</a>
    <button type="button" class="cab-botao procura-botao" id="procura-abrir" aria-haspopup="dialog" aria-keyshortcuts="/ Control+K" aria-label="{'Search the site' if en else 'Procurar no site'}" title="{'Search' if en else 'Procurar'} (/)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15zM16 16l5 5"/></svg></button>
    <button type="button" class="cab-botao menu-botao" id="menu-botao" aria-controls="menu" aria-expanded="false" aria-label="Menu"><span class="barras" aria-hidden="true"><i></i><i></i><i></i></span></button>
    <div class="menu" id="menu">
      <nav class="site-nav" aria-label="{'Main menu' if en else 'Menu principal'}"><ul>{nav}</ul></nav>
      <nav class="lingua" aria-label="{'Language' if en else 'Língua'}">{seletor}</nav>
    </div>
  </div>
</header>
<main class="wrap{' wide' if wide else ''}">
{body}
</main>
<footer class="site-footer">
  <div class="inner">
    <p>{'Ducado de Portucale: a Daggerheart™ Compatible campaign for our table. It is not an official product of Darrington Press or Critical Role.' if en else
        'Ducado de Portucale: uma campanha Daggerheart™ Compatible para a nossa mesa. Não é um produto oficial da Darrington Press nem da Critical Role.'}</p>
    <p><strong>Copyright/Attribution:</strong> This product includes materials from the Daggerheart System Reference Document 2.0, © Critical Role, LLC. under the terms of the Darrington Press Community Gaming (DPCGL) License. More information can be found at <a href="https://www.daggerheart.com">https://www.daggerheart.com</a>. There are no previous modifications by others.</p>
    <p>{'The SRD 2.0 is at <a href="https://www.daggerheart.com/srd">daggerheart.com/srd</a> and is licensed under the <a href="https://darringtonpress.com/license">Darrington Press Community Gaming License</a>. The rules on this site are our own summary.' if en else
        'O SRD 2.0 está em <a href="https://www.daggerheart.com/srd">daggerheart.com/srd</a> e é licenciado nos termos da <a href="https://darringtonpress.com/license">Darrington Press Community Gaming License</a>. As regras foram resumidas e traduzidas para português por nós.'}</p>
  </div>
</footer>
<script src="{R}site.js" defer></script>
<script src="{R}procura.js" defer></script>
{body_extra}</body>
</html>
"""

def read(n):
    return open(os.path.join(SRC, n), encoding="utf-8").read()

# ---------- lugares (texto para jogadores) ----------
# Cada lugar: (hoje, o que se sabe) em português e em inglês. Os nomes próprios ficam em português nas duas línguas.
CAT = {"pt": {"cidade": ("Cidades", "Cidade"), "vila": ("Vilas", "Vila"), "aldeia": ("Aldeias", "Aldeia"), "outro": ("Outros lugares", "Castelo, mosteiro ou ruína")},
       "en": {"cidade": ("Cities", "City"), "vila": ("Towns", "Town"), "aldeia": ("Villages", "Village"), "outro": ("Other places", "Castle, monastery or ruin")}}
L = {
 "Portucale": ("Porto", "A capital do Ducado e o porto que lhe deu o nome, na foz do Douro, com um burgo em cada margem. Marinheiros, mercadores, pescadores e almocreves que sobem o rio. Manda a gente do Grande Duque. Normandos na costa, ondinas no Douro e barcos que não voltam.",
               "Porto", "The capital of the Ducado and the port that gave it its name, at the mouth of the Douro, with a burgh on each bank. Sailors, merchants, fishermen and muleteers who travel up the river. The Grand Duke's people rule here. Northmen on the coast, ondinas (water spirits) in the Douro and boats that never come back."),
 "Braga": ("Braga", "A velha Bracara Augusta romana, cidade do bispo Gundisalvo e a mais eclesiástica do Ducado. Clérigos, peregrinos a caminho de Santiago e ladrões de relíquias. Na Fonte do Ídolo, um santuário antigo escavado na rocha, ainda há quem deixe oferendas.",
           "Braga", "The old Roman Bracara Augusta, city of Bishop Gundisalvo and the most churchly city in the Ducado. Clergy, pilgrims on their way to Santiago and relic thieves. At the Fonte do Ídolo, an ancient shrine carved into the rock, some people still leave offerings."),
 "Lamego": ("Lamego", "Cidade do bispo Ornato, a sul do Douro, entre vinhas e a serra de Montemuro. Almocreves do rio, contrabandistas e viajantes vindos de Viseu. Diz-se que há mouras nos penedos sobre o Douro.",
            "Lamego", "City of Bishop Ornato, south of the Douro, among vineyards and the Montemuro hills. River muleteers, smugglers and travelers from Viseu. They say there are mouras (enchanted maidens) on the crags above the Douro."),
 "Viseu": ("Viseu", "Cidade do interior, perto da fronteira, que sofre com os raides. Governa-a Ufo Ufes, velho e farto. A filha, Santa Senhorinha, faz milagres; o filho, Gervásio, anda a monte. Perto fica a Cava de Viriato, um enorme recinto de terra que se diz do herói lusitano.",
           "Viseu", "An inland city near the border that suffers from the raids. It is ruled by Ufo Ufes, old and weary. His daughter, Santa Senhorinha, works miracles; his son, Gervásio, is on the run. Nearby is the Cava de Viriato, a huge earthwork said to belong to the Lusitanian hero."),
 "Eminio": ("Coimbra", "A cidade do Mondego, sede do Condado de Coimbra e do conde Mônio Guterres. É a última grande cidade antes da fronteira sul: moçárabes, mercadores de Córdoba e espiões dos dois lados.",
            "Coimbra", "The city on the Mondego, seat of the County of Coimbra and of Count Mônio Guterres. It is the last great city before the southern border: Mozarabs, merchants from Córdoba and spies from both sides."),
 "Chaves": ("Chaves", "A romana Aquae Flaviae, com a sua ponte e as termas, no limite nordeste do Ducado. É por aqui que entram os raides vindos da Galiza e de Leão.",
            "Chaves", "The Roman Aquae Flaviae, with its bridge and hot baths, on the northeastern edge of the Ducado. This is where the raids from Galicia and León come in."),
 "Vimaranes": ("Guimarães", "A corte da Duquesa Mumadona, que manda construir um mosteiro no vale do Ave. Canteiros, nobres a pedir audiência, e no monte por cima da vila um castro com a Fonte da Moura.",
               "Guimarães", "The court of Duchess Mumadona, who is having a monastery built in the Ave valley. Stonemasons, nobles seeking an audience and, on the hill above the town, a castro (an ancient hillfort) with the Fonte da Moura."),
 "Maia": ("Maia", "Terra senhorial a norte de Portucale, de Lovesendo Ramires, que se prepara para casar com Zayra, prima do Califa. Há gente de Córdoba na Maia, e quem não queira o casamento.",
          "Maia", "A lordship north of Portucale, held by Lovesendo Ramires, who is getting ready to marry Zayra, the Caliph's cousin. There are people from Córdoba in Maia, and people who don't want the wedding."),
 "Vieira do Minho": ("Vieira do Minho", "Terra de serra entre o Gerês e a Cabreira, onde Ufo Ufes é capitão-general. Pastores e caçadores, lobos e peeiras, olharapos nas penedias e corredores do fado nas noites de lua.",
                     "Vieira do Minho", "Mountain country between the Gerês and the Cabreira, where Ufo Ufes is captain-general. Shepherds and hunters, wolves and peeiras (girls who run with the wolves), olharapos (one-eyed giants) on the crags and corredores do fado (cursed wolf-runners) on moonlit nights."),
 "Terra de Santa Maria": ("Santa Maria da Feira", "Terras entre o Douro e o Vouga, com um castelo que guarda a estrada para sul, governadas por Gonçalo Moniz, filho do conde de Eminio. Salteadores na estrada de Portucale a Eminio e soldados de passagem.",
                          "Santa Maria da Feira", "Lands between the Douro and the Vouga, with a castle guarding the road south, governed by Gonçalo Moniz, son of the count of Eminio. Highwaymen on the road from Portucale to Eminio, and soldiers passing through."),
 "Anégia": ("perto de Penafiel", "Sede de território junto ao Tâmega. Os senhores locais andam em guerra uns com os outros, e há salteadores no rio.",
            "near Penafiel", "Seat of a territory by the Tâmega. The local lords are at war with each other, and there are bandits on the river."),
 "Seia": ("Seia", "Sede de território na Serra da Estrela, no limite do domínio cristão. Lobos, frio e olharapos; um castelo de fronteira.",
          "Seia", "Seat of a territory in the Serra da Estrela, at the edge of Christian rule. Wolves, cold and olharapos; a border castle."),
 "Montemor-o-Velho": ("Montemor-o-Velho", "Castelo sobre o Mondego, tomado aos mouros há cerca de um século. Conta-se que mortos sem cabeça guardam as muralhas.",
                      "Montemor-o-Velho", "A castle above the Mondego, taken from the Moors about a century ago. They say headless dead men guard the walls."),
 "Trancoso": ("Trancoso", "Um dos castelos da família da Duquesa na fronteira leste, com uma torre moçárabe.",
              "Trancoso", "One of the Duchess's family castles on the eastern border, with a Mozarabic tower."),
 "Cale": ("Vila Nova de Gaia", "O burgo antigo na margem sul do Douro, em frente a Portucale. Contrabando entre as duas margens e normandos que sobem o rio.",
          "Vila Nova de Gaia", "The old burgh on the south bank of the Douro, facing Portucale. Smuggling between the two banks, and Northmen who sail up the river."),
 "Quinta de Azevedo": ("perto de Baião", "Senhorio de Ero Baião, vassalo de Portucale, junto ao Douro.",
                       "near Baião", "Estate of Ero Baião, a vassal of Portucale, by the Douro."),
 "Lourosa": ("Oliveira do Hospital", "Aldeia com uma igreja moçárabe que tem a data de 912 gravada numa pedra sobre a porta. Moçárabes da fronteira e pastores da Estrela.",
             "Oliveira do Hospital", "A village with a Mozarabic church that has the year 912 carved on a stone above the door. Border Mozarabs and shepherds from the Estrela."),
 "S. Pedro do Sul": ("S. Pedro do Sul", "Aldeia moçárabe com termas romanas, nas terras de Lafões.",
                     "S. Pedro do Sul", "A Mozarabic village with Roman baths, in the lands of Lafões."),
 "Soure": ("Soure", "Aldeia moçárabe a sul do Mondego: a fronteira mais exposta, quase terra de ninguém.",
           "Soure", "A Mozarabic village south of the Mondego: the most exposed stretch of the border, almost no man's land."),
 "Dume": ("Dume, junto a Braga", "Mosteiro antigo fundado por S. Martinho de Dume e sede do bispo Rosendo, famoso por libertar escravos. Monges, libertos, pobres e doentes.",
          "Dume, next to Braga", "An old monastery founded by St. Martin of Dume and seat of Bishop Rosendo, famous for freeing slaves. Monks, freedmen, the poor and the sick."),
 "Citânia de Briteiros": ("Guimarães", "Um grande castro antigo perto de Vimaranes, cheio de pedras gravadas e de histórias de mouras.",
                          "Guimarães", "A great ancient castro near Vimaranes, full of carved stones and stories of mouras."),
 "Cête": ("Paredes", "Mosteiro de S. Pedro, a leste de Portucale. Há monges aqui pelo menos desde 924.",
          "Paredes", "The monastery of St. Peter, east of Portucale. There have been monks here since at least 924."),
 "Arouca": ("Arouca", "Mosteiro aos pés da serra da Freita, terra de lobos e das \"pedras parideiras\", penedos que largam pedras como quem dá à luz.",
            "Arouca", "A monastery at the foot of the Serra da Freita, land of wolves and of the \"pedras parideiras\" (birthing stones), crags that drop stones the way a mother gives birth."),
 "Lorvão": ("Penacova", "Mosteiro nas serras junto a Coimbra. Diz-se que um abade de Lorvão ajudou a tomar Montemor aos mouros, e que os monges ainda sabem pegar em armas.",
            "Penacova", "A monastery in the hills near Coimbra. They say an abbot of Lorvão helped take Montemor from the Moors, and that the monks still know how to take up arms."),
 "Vacariça": ("Mealhada", "Mosteiro com abades desde o início do século, nos caminhos da Bairrada. Ladrões de relíquias rondam por perto.",
              "Mealhada", "A monastery with abbots since the start of the century, on the roads of the Bairrada. Relic thieves prowl nearby."),
 "Conímbriga": ("Condeixa", "As ruínas de uma grande cidade romana, perto de Eminio. Muralhas, termas e canos antigos.",
                "Condeixa", "The ruins of a great Roman city, near Eminio. Walls, baths and old water pipes."),
 "Moreira de Rei": ("Moreira de Rei", "Castelo da fronteira leste, com uma necrópole de sepulturas escavadas na rocha.",
                    "Moreira de Rei", "A castle on the eastern border, with a necropolis of graves carved into the rock."),
 "Penedono": ("Penedono", "Castelo da fronteira leste, no alto de um penedo.",
              "Penedono", "A castle on the eastern border, on top of a crag."),
 "Sernancelhe": ("Sernancelhe", "Castelo da fronteira leste, com restos de construções mais antigas.",
                 "Sernancelhe", "A castle on the eastern border, with the remains of older buildings."),
 "Longroiva": ("Longroiva", "Castelo da fronteira leste, entre o Douro e o Côa.",
               "Longroiva", "A castle on the eastern border, between the Douro and the Côa."),
 "Numão": ("Numão", "Castelo da fronteira leste, perto do Douro.",
           "Numão", "A castle on the eastern border, near the Douro."),
 "Souto dos Magos": ("Vila Nova de Cerveira", "Um souto de castanheiros nos montes sobre o Minho, perto de Cerveira, nas terras a que o povo chama do Rei Cervo. Fica já fora do Ducado, na Galiza: a fronteira é o Lima. Ali vivem os magos de Vimara, o Ruivo.",
                     "Vila Nova de Cerveira", "A chestnut grove in the hills above the Minho, near Cerveira, in the lands people call the Rei Cervo's (the Stag King's). It lies outside the Ducado, in Galicia: the border is the Lima. The mages of Vimara the Red live there."),
 "Alavário": ("Aveiro", "Aldeia de salineiros e pescadores na margem da laguna, junto à foz do Vouga. As salinas são da Duquesa Mumadona. Daqui para sul, pelas dunas, vive a gente das salinas; nas rochas da barra há hirãs, e nas noites de maré viva os afogados saem da água.",
              "Aveiro", "A village of salt workers and fishermen on the shore of the lagoon, by the mouth of the Vouga. The salt pans belong to Duchess Mumadona. South of here, along the dunes, live the salt-pan folk; there are hirãs (sea serpents) on the rocks at the sandbar, and on spring-tide nights the drowned come out of the water."),
 "Casconha": ("Vale do Alva, perto de Arganil", "Senhorio de fronteira no vale do Alva, a leste de Eminio, vassalo do conde. Mandam Egas Moniz e a mulher, Doria, fartos dos raides que vêm do sul.",
              "Alva valley, near Arganil", "A border lordship in the Alva valley, east of Eminio, a vassal of the count. It is ruled by Egas Moniz and his wife, Doria, who are sick of the raids from the south."),
}

DIST = [
    ('Portucale → Maia', 12, 'meio dia', 'estrada romana'),
    ('Portucale → Terra de Santa Maria', 30, '1 dia', 'estrada romana'),
    ('Portucale → Braga', 55, '2 dias', 'estrada romana'),
    ('Portucale → Vimaranes', 55, '2 dias', 'caminho'),
    ('Braga → Vimaranes', 25, '1 dia', 'caminho'),
    ('Braga → Vieira do Minho', 35, '1–2 dias', 'estrada romana, pela serra'),
    ('Braga → Chaves', 120, '5 dias', 'estrada romana, pela serra'),
    ('Portucale → Lamego', 100, '4 dias', 'caminho, ao longo do Douro'),
    ('Lamego → Viseu', 65, '2–3 dias', 'caminho incerto, pela serra'),
    ('Viseu → Eminio', 90, '3–4 dias', 'caminho incerto, pela fronteira'),
    ('Portucale → Eminio', 120, '5 dias', 'estrada romana'),
    ('Braga → Souto dos Magos', 60, '2–3 dias', 'estrada romana (via XIX) até Ponte de Lima, depois caminho pelos montes'),
    ('Eminio → Casconha', 40, '1½–2 dias', 'caminho, pelo Mondego e pelo Alva'),
    ('Terra de Santa Maria → Alavário', 40, '1½–2 dias', 'caminho, pela laguna'),
]
# as palavras das distâncias em inglês (cada uma tem de estar aqui)
DIST_EN = {"meio dia": "half a day", "1 dia": "1 day", "2 dias": "2 days", "1–2 dias": "1–2 days", "5 dias": "5 days", "4 dias": "4 days",
           "2–3 dias": "2–3 days", "3–4 dias": "3–4 days", "1½–2 dias": "1½–2 days",
           "estrada romana": "Roman road", "caminho": "path", "estrada romana, pela serra": "Roman road, through the mountains",
           "caminho, ao longo do Douro": "path, along the Douro", "caminho incerto, pela serra": "uncertain path, through the mountains",
           "caminho incerto, pela fronteira": "uncertain path, along the border",
           "estrada romana (via XIX) até Ponte de Lima, depois caminho pelos montes": "Roman road (Via XIX) to Ponte de Lima, then a path through the hills",
           "caminho, pelo Mondego e pelo Alva": "path, along the Mondego and the Alva", "caminho, pela laguna": "path, by the lagoon"}


def slug(s):
    import unicodedata
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

pos = json.load(open(pos_json, encoding="utf-8"))
places = pos["lugares"]
missing = [p["nome"] for p in places if p["nome"] not in L]
assert not missing, missing
assert all(len(v) == 4 for v in L.values()), "cada lugar tem (hoje, texto) em português e em inglês"
assert all(d in DIST_EN and c in DIST_EN for _, _, d, c in DIST), "falta o inglês de uma distância em DIST_EN"


def mapa_body(lingua):
    en = lingua == "en"
    t = lambda pt, ing: ing if en else pt
    dist = (lambda x: DIST_EN[x]) if en else (lambda x: x)
    R = LINGUAS[lingua][3]

    def vizinhos(nome):
        out = []
        for a, k, d, c in DIST:
            x, y = [s.strip() for s in a.split("→")]
            if nome in (x, y):
                out.append(f"{y if nome == x else x}: {dist(d)} ({dist(c)})")
        if not out:
            return ""
        return f"        <p class=\"dist\"><span>{t('Distâncias', 'Distances')}</span>" + " · ".join(html.escape(o) for o in out) + "</p>" + chr(10)

    pins = []
    for p in places:
        sid = "lugar-" + slug(p["nome"])
        pins.append(f'<button class="pin" type="button" data-lugar="{sid}" data-cat="{p["cat"]}" style="left:{p["x"]}%;top:{p["y"]}%" aria-label="{html.escape(p["nome"])}"></button>')

    groups = []
    for cat in ["cidade", "vila", "aldeia", "outro"]:
        cards = []
        for p in places:
            if p["cat"] != cat:
                continue
            hoje, txt = L[p["nome"]][2:] if en else L[p["nome"]][:2]
            sid = "lugar-" + slug(p["nome"])
            nome = "Eminio (Coimbra)" if p["nome"] == "Eminio" else p["nome"]
            cards.append(f'''      <article class="card place" id="{sid}" data-cat="{cat}">
        <div class="card-top"><strong>{html.escape(nome)}</strong><span class="chip">{CAT[lingua][cat][1]}</span></div>
        <p class="today">{t("Hoje", "Today")}: {html.escape(hoje)}</p>
        <p>{html.escape(txt)}</p>
{vizinhos(p["nome"])}        <p><a href="#mapa" class="ver-no-mapa" data-lugar="{sid}">{t("Ver no mapa", "Show on the map")}</a></p>
      </article>''')
        groups.append(f'''    <h3>{CAT[lingua][cat][0]}</h3>
    <div class="place-list">
{chr(10).join(cards)}
    </div>''')

    dist_rows = chr(10).join(f'          <tr><td>{a}</td><td class="num">{k}</td><td>{dist(d)}</td><td>{dist(c)}</td></tr>' for a, k, d, c in DIST)
    fora = [("Santiago de Compostela", "Destino dos peregrinos que atravessam o Ducado", "Where the pilgrims crossing the Ducado are headed"),
            ("Celanova", "Mosteiro na Galiza, ligado ao bispo Rosendo", "A monastery in Galicia, linked to Bishop Rosendo"),
            ("Tui", "Bispado logo a norte do Minho; as terras do bispo descem até ao Lima, e o Souto dos Magos fica nelas",
             "A bishopric just north of the Minho; the bishop's lands reach down to the Lima, and the Souto dos Magos lies in them"),
            ("León", "A corte do rei Ramiro II e de Ordonho III", "The court of King Ramiro II and of Ordonho III"),
            ("Salamanca", "Onde se estuda", "Where people go to study"),
            ("Córdoba", "Capital do Califado; a melhor escola da Península", "Capital of the Caliphate; the best school in the Peninsula"),
            ("Tortosa", "Terra da Ordem da Machadinha", "Home of the Order of the Hatchet")]
    fora_rows = chr(10).join(f'          <tr><td>{a}</td><td>{ing if en else pt}</td></tr>' for a, pt, ing in fora)

    return f'''  <header class="page-head">
    <p class="eyebrow">{t("O Ducado em 950 · do Lima ao Mondego", "The Ducado in 950 · from the Lima to the Mondego")}</p>
    <h1>{t("O mapa do Ducado", "Map of the Ducado")}</h1>
    <p class="lead">{t("Toca num lugar do mapa para ler o que se sabe dele. As localizações são aproximadas.",
                       "Tap a place on the map to read what people know about it. Locations are approximate.")}</p>
    <nav class="steps plain-links" aria-label="{t("Nesta página", "On this page")}">
      <a href="#mapa">{t("Mapa", "Map")}</a><a href="#lugares">{t("Lugares", "Places")}</a><a href="#distancias">{t("Distâncias", "Distances")}</a><a href="#fora">{t("Fora do Ducado", "Beyond the Ducado")}</a>
    </nav>
  </header>

  <section id="mapa">
    <div class="filters" role="group" aria-label="{t("Mostrar no mapa", "Show on the map")}">
      <button type="button" class="filter" data-filtro="todos" aria-pressed="true">{t("Todos", "All")}</button>
      <button type="button" class="filter" data-filtro="cidade" aria-pressed="false">{t("Cidades", "Cities")}</button>
      <button type="button" class="filter" data-filtro="vila" aria-pressed="false">{t("Vilas", "Towns")}</button>
      <button type="button" class="filter" data-filtro="aldeia" aria-pressed="false">{t("Aldeias", "Villages")}</button>
      <button type="button" class="filter" data-filtro="outro" aria-pressed="false">{t("Castelos, mosteiros e ruínas", "Castles, monasteries and ruins")}</button>
    </div>
    <figure class="map-figure">
      <div class="map">
        <picture><source srcset="{R}img/{t("mapa-ducado.webp", "mapa-ducado-en.webp")}" type="image/webp"><img src="{R}img/{t("mapa-ducado.png", "mapa-ducado-en.png")}" fetchpriority="high" width="{pos["largura"]}" height="{pos["altura"]}" alt="{t("Mapa do Ducado de Portucale por volta de 950, do rio Lima ao Mondego, com as cidades, vilas, aldeias, castelos e mosteiros.",
                                                                                                                      "Map of the Ducado de Portucale around 950, from the Lima river to the Mondego, with its cities, towns, villages, castles and monasteries.")}"></picture>
        {"".join(pins)}
      </div>
      <figcaption class="legend">{t("<span>■ Cidade</span><span>● Vila</span><span>• Aldeia</span><span>▲ Castelo, mosteiro ou ruína</span><span>– – Estrada romana</span><span>· · Caminho incerto</span><span>Portucale é a capital</span>",
                                    "<span>■ City</span><span>● Town</span><span>• Village</span><span>▲ Castle, monastery or ruin</span><span>– – Roman road</span><span>· · Uncertain path</span><span>Portucale is the capital</span>")}</figcaption>
    </figure>
    <div class="box place-panel" id="painel" aria-live="polite" hidden></div>
  </section>

  <section id="lugares">
    <h2 class="section-head">{t("Lugares", "Places")}</h2>
{chr(10).join(groups)}
  </section>

  <section id="distancias">
    <h2 class="section-head">{t("Distâncias", "Distances")}</h2>
    <p>{t("A pé fazem-se cerca de 25 km por dia; a cavalo, 40 a 50. Valores aproximados, só para orientar. As estradas romanas (tracejado no mapa) são o caminho mais seguro.",
          "On foot you cover about 25 km a day; on horseback, 40 to 50. These are rough figures, just a guide. The Roman roads (dashed on the map) are the safest way to travel.")}</p>
    <div class="table-scroll">
      <table class="compact">
        <thead><tr><th>{t("De → para", "From → to")}</th><th class="num">~km</th><th>{t("A pé", "On foot")}</th><th>{t("Caminho", "Route")}</th></tr></thead>
        <tbody>
{dist_rows}
        </tbody>
      </table>
    </div>
  </section>

  <section id="fora">
    <h2 class="section-head">{t("Fora do Ducado (mas importa)", "Beyond the Ducado (but it matters)")}</h2>
    <div class="table-scroll">
      <table class="compact">
        <thead><tr><th>{t("Lugar", "Place")}</th><th>{t("Porquê", "Why it matters")}</th></tr></thead>
        <tbody>
{fora_rows}
        </tbody>
      </table>
    </div>
  </section>'''


# ---------- personagem: o corpo do guia publicado ----------
g = open(guia_html, encoding="utf-8").read()
# o corpo vai do <div class="wrap"> ao <footer>: cada um tem de aparecer uma só vez (num comentário, cortava o guia)
assert g.count('<div class="wrap">') == 1 and g.count("<footer>") == 1, "guia-personagem.html: o <div class=\"wrap\"> e o <footer> têm de aparecer uma só vez"
guia_pt = g[g.index('<div class="wrap">') + len('<div class="wrap">'): g.index("<footer>")].rstrip()
guia_pt = guia_pt.replace("<header>", '<header class="page-head">', 1).replace('<div class="diffs">', '<div class="box diffs">')

# ---------- pré-geradas: as fichas de docs/pregeradas/ (postas lá pelo _mapa/pregeradas.py), com a arte de docs/img/pregeradas/ ----------
# O que cada uma faz na mesa, numa frase (o resto vem da ficha).
PAPEL = {"pt": {
    "pregen-trastamiro": "Linha da frente: aguenta os golpes, atira os inimigos para longe e não deixa ninguém para trás.",
    "pregen-mendo": "Bate com o espadalhão, põe-se à frente dos golpes que iam para os outros e cura com as mãos.",
    "pregen-loba": "Acerta de muito longe, é difícil de apanhar e fala com os bichos e as plantas.",
    "pregen-zuleima": "Fogo e caos à distância, e o anel da mãe como amuleto que protege quem o segura.",
    "pregen-froila": "Dá ânimo à companhia, adormece inimigos com magia e fala por todos.",
    "pregen-marina": "Prende os inimigos com raízes e envolve-se em sombras para fugir aos golpes.",
}, "en": {
    "pregen-trastamiro": "Front line: takes the hits, hurls enemies away and never leaves anyone behind.",
    "pregen-mendo": "Swings a greatsword, steps in front of blows meant for others and heals with his hands.",
    "pregen-loba": "Hits from very far away, is hard to catch and talks to animals and plants.",
    "pregen-zuleima": "Fire and chaos at range, and her mother's ring as a charm that protects whoever holds it.",
    "pregen-froila": "Lifts the company's spirits, puts enemies to sleep with magic and speaks for everyone.",
    "pregen-marina": "Pins enemies down with roots and wraps herself in shadows to slip past blows.",
}}
TRACOS = ["agility", "strength", "finesse", "instinct", "presence", "knowledge"]
ALCANCES = ("Very Close", "Very Far", "Melee", "Close", "Far")


def tamanho_jpg(f):
    """(largura, altura) de um JPEG, lidas do cabeçalho (sem bibliotecas de fora)."""
    b = open(f, "rb").read(); i = 2
    while i < len(b):
        m, n = b[i + 1], int.from_bytes(b[i + 2:i + 4], "big")
        if m in (0xC0, 0xC1, 0xC2): return int.from_bytes(b[i + 7:i + 9], "big"), int.from_bytes(b[i + 5:i + 7], "big")
        i += 2 + n
    raise ValueError(f)


def muda_traco(feature):
    """As partes da feature do equipamento que mudam um trait (Cumbersome: −1 to Finesse; Very Heavy: −1 to Agility):
    a ficha guarda o trait sem elas, por isso o cartão tem de as dizer."""
    return [x for x in (feature or "").split(" · ") if re.search(r"[+−-]\d+ to (Agility|Strength|Finesse|Instinct|Presence|Knowledge)\b", x)]


def arma(a):
    if not a["nome"]: return ""
    alc = next((r for r in ALCANCES if a["traco"].endswith(r)), "")
    tr = a["traco"][:len(a["traco"]) - len(alc)].strip()
    return f'{html.escape(a["nome"])} <span class="note">({" · ".join(html.escape(x) for x in [tr, alc, a["dano"]] + muda_traco(a["feature"]))})</span>'


def armadura(a):
    mt = muda_traco(a["feature"])
    return html.escape(a["nome"]) + (f' <span class="note">({" · ".join(html.escape(x) for x in mt)})</span>' if mt else "")


e = html.escape


def pregeradas_body(lingua):
    """A página das pré-geradas de uma língua: as fichas de docs/pregeradas/ ou docs/en/pregeradas/."""
    en = lingua == "en"
    t = lambda pt, ing: ing if en else pt
    R = LINGUAS[lingua][3]
    D_PRE = os.path.join(OUT, LINGUAS[lingua][2], "pregeradas")
    pre = []
    for f in sorted(os.listdir(D_PRE)) if os.path.isdir(D_PRE) else []:
        if not f.endswith(".json"): continue
        p = json.load(open(os.path.join(D_PRE, f), encoding="utf-8"))["personagens"][0]
        curto, chave = p["id"][len("pregen-"):], f[:-len(".json")]
        # o fichas.js só abre ?pregerada=<ficheiro> com estes carateres; e entram sem escape nos endereços e no id do cartão
        assert re.fullmatch(r"[a-z0-9-]{1,40}", chave) and re.fullmatch(r"[a-z0-9-]{1,40}", curto), f"{f}: o nome do ficheiro e o id pregen-<nome> só podem ter a-z, 0-9 e hífenes"
        img = os.path.join(OUT, "img", "pregeradas", curto + ".jpg")
        arte = ""
        if os.path.exists(img):
            w, h = tamanho_jpg(img)
            arte = (f'<figure class="pregen-arte"><picture><source srcset="{R}img/pregeradas/{curto}.webp" type="image/webp">'
                    f'<img src="{R}img/pregeradas/{curto}.jpg" width="{w}" height="{h}" loading="lazy" alt="{t("Retrato de", "Portrait of")} {e(p["nome"])}"></picture></figure>')
        c, cs = p["cartas"], [x for x in p["cartas"]["dominio"] if x]
        tracos = "".join(f'<li><span>{tr.capitalize()}</span><b>{e(p["tracos"][tr])}</b></li>' for tr in TRACOS)
        armas = t(" e ", " and ").join(x for x in (arma(p["armas"]["primaria"]), arma(p["armas"]["secundaria"])) if x)
        exps = " · ".join(f'{e(x["texto"])} {e(x["bonus"])}' for x in p["experiences"] if x["texto"])
        hist = "".join(f'<p class="qs"><span>{e(q["pergunta"])}</span>{e(q["resposta"])}</p>' for q in p["background"] if q["resposta"])
        pdf = f'<a href="pregeradas/{chave}.pdf" download>{t("PDF para imprimir", "Printable PDF")}</a>' if os.path.exists(os.path.join(D_PRE, chave + ".pdf")) else ""
        lig = "".join(f'<p class="qs"><span>{e(q["pergunta"])}</span>{e(q["resposta"])}</p>' for q in p["ligacoes"] if q["resposta"])
        pre.append((curto, p, f'''  <article class="pregen box" id="{curto}">
    {arte}
    <div class="pregen-texto">
      <header class="pregen-topo">
        <p class="pregen-alcunha">{t("«", "“")}{e(p["pronomes"])}{t("»", "”")}</p>
        <h2>{e(p["nome"])}</h2>
        <ul class="tags"><li>{e(p["classe"])} · {e(p["subclasse"])}</li><li>{e(p["heritage"])}</li></ul>
      </header>
      <p>{e(p["descricao"])}</p>
      <p class="callout"><b>{t("Na mesa:", "At the table:")}</b> {e(PAPEL[lingua][p["id"]])}</p>
      <ul class="pregen-numeros">
        <li><span>Evasion</span><b>{e(p["evasion"])}</b></li><li><span>Armor</span><b>{e(p["armor"])}</b></li>
        <li><span>HP</span><b>{p["hp"]["max"]}</b></li><li><span>Stress</span><b>{p["stress"]["max"]}</b></li>
        <li><span>Thresholds</span><b>{e(p["limiares"]["major"])} / {e(p["limiares"]["severe"])}</b></li>
      </ul>
      <ul class="pregen-tracos">{tracos}</ul>
      <dl class="pregen-dados">
        <dt>{t("Armas", "Weapons")}</dt><dd>{armas}</dd>
        <dt>{t("Armadura", "Armor")}</dt><dd>{armadura(p["armadura"])}</dd>
        <dt>Experiences</dt><dd>{exps}</dd>
        <dt>{t("Cartas de domínio", "Domain cards")}</dt><dd>{" · ".join(e(x) for x in cs)}</dd>
      </dl>
      <details class="pregen-historia">
        <summary>{t("A história e as ligações", "Background and connections")}</summary>
        <div class="pregen-historia-corpo">
          <h3>Background</h3>
          {hist}
          <h3>Connections</h3>
          {lig}
        </div>
      </details>
      <p class="pregen-acoes"><a class="pregen-usar" href="fichas.html?pregerada={chave}">{t("Usar esta personagem", "Use this character")}</a>{pdf}<a href="pregeradas/{f}" download>{t("Ficheiro para importar", "File to import")}</a></p>
    </div>
  </article>'''))
    if not en:
        global PRE_PT
        PRE_PT = pre
    else:   # o inglês tem as mesmas pré-geradas, com os mesmos números (o _mapa/pregeradas.py confirma o resto)
        assert [c for c, _, _ in pre] == [c for c, _, _ in PRE_PT], "en/pregeradas/ não tem as mesmas pré-geradas que pregeradas/"

    return f'''  <header class="page-head">
    <p class="eyebrow">{t("Para jogar já · nível 1", "Ready to play · level 1")}</p>
    <h1>{t("Personagens pré-geradas", "Pre-generated characters")}</h1>
    <p class="lead">{t("Seis personagens prontas a jogar, com as regras do Ducado já aplicadas e as histórias ligadas umas às outras. Escolhe uma, carrega em «Usar esta personagem» e a ficha abre na página de fichas, para jogar, mudar ou imprimir.",
                       "Six ready-to-play characters, with the Ducado's rules already applied and their stories tied to one another. Pick one, press “Use this character” and the sheet opens on the sheets page, ready to play, change or print.")}</p>
    <nav class="steps plain-links" aria-label="{t("As pré-geradas", "The pre-gens")}">
      {"".join(f'<a href="#{c}">{e(p["nome"].split()[0])}</a>' for c, p, _ in pre)}
    </nav>
  </header>

  <section class="box">
    <h2>{t("Antes de escolher", "Before you choose")}</h2>
    <ul class="plain">''' + (f'''
      <li>The sheet is saved only in your browser, like the others on the sheets page. To take it to another device, use “File to import” and, there, “Import”.</li>
      <li>The “Printable PDF” is the sheet on two A4 pages, front and back: the numbers on the front, the background, connections and cards on the back.</li>
      <li>The connections already have answers and refer to the other pre-gens. If one of them isn't at the table, swap the name for someone else in the company or delete the answer.</li>
      <li>The name, nickname and background are suggestions: you can change anything on the sheet. The numbers are already right for level 1.</li>''' if en else f'''
      <li>A ficha fica guardada só no teu browser, como as outras da página de fichas. Para a levar para outro aparelho, usa «Ficheiro para importar» e, lá, «Importar».</li>
      <li>O «PDF para imprimir» é a ficha em duas páginas A4, frente e verso: os números à frente, a história, as ligações e as cartas atrás.</li>
      <li>As ligações (Connections) já têm resposta e falam das outras pré-geradas. Se alguma não estiver na mesa, troca o nome por outra pessoa da companhia ou apaga a resposta.</li>
      <li>O nome, a alcunha e a história são uma sugestão: podes mudar tudo na ficha. Os números já estão certos para o nível 1.</li>''') + f'''
    </ul>
  </section>

{chr(10).join(x for _, _, x in pre)}'''


def read_en(n):
    return open(os.path.join(SRC_EN, n), encoding="utf-8").read()


# (página, título, descrição, corpo, larga). O título e a descrição são o que aparece nos resultados do Google e quando
# se partilha a ligação: as palavras que se procuram primeiro, ~60 carateres no título e ~160 na descrição.
# "Daggerheart" nunca no título (a licença não deixa); na descrição só como "Daggerheart™ Compatible".
PAGES = {"pt": [
    ("index.html", f"{NOME} · RPG de mesa no Portugal lendário do ano 950",
     "RPG de mesa Daggerheart™ Compatible no Portugal lendário do ano 950: mouras encantadas, olharapos e intriga entre Leão e Córdoba. Mapa, regras, fichas e lendas.",
     read("index.body.html"), False),
    ("mapa.html", f"Mapa do {NOME} em 950: lugares e distâncias",
     f"Mapa clicável do {NOME} por volta de 950, do Lima ao Mondego: {len(places)} cidades, vilas, castelos e mosteiros, com o que se sabe de cada um e as distâncias a pé.",
     mapa_body("pt"), True),
    ("regras.html", f"Regras do jogo em português: resumo do SRD 2.0 · {NOME}",
     "Resumo das regras do SRD 2.0 (Daggerheart™ Compatible) em português: Hope e Fear, rolagens, combate, dano, Stress, condições, alcances, descanso e morte.",
     read("regras.body.html"), False),
    ("personagem.html", f"Criar personagem: classes, herança e background · {NOME}",
     f"Guia passo a passo para criar personagem no {NOME} (Daggerheart™ Compatible): classe, subclasse, ancestralidade, comunidade, traits, equipamento e cartas.",
     guia_pt, False),
    ("pregeradas.html", f"Personagens pré-geradas de nível 1, prontas a jogar · {NOME}",
     f"Seis personagens pré-geradas de nível 1 para o {NOME}, com retrato, história e ficha em PDF para imprimir, prontas a abrir na página de fichas.",
     pregeradas_body("pt"), True),
    ("fichas.html", f"Fichas de personagem online para preencher e imprimir · {NOME}",
     "Fichas de personagem grátis (Daggerheart™ Compatible): assistente de criação, marcar HP, Stress e Hope durante o jogo e imprimir em A4. Funciona sem rede.",
     read("fichas.body.html"), True),
    ("lendas.html", f"Lendas portuguesas: mouras encantadas, olharapos e trasgos · {NOME}",
     "Lendas do povo português para o RPG de mesa: mouras encantadas, olharapos, trasgos, bruxas, afogados e almas penadas, arrumadas pelos sítios onde aparecem.",
     read("lendas.body.html"), False),
    ("mesa.html", f"Sessão zero, segurança e princípios de jogador · {NOME}",
     f"Notas de mesa da campanha {NOME}: princípios de jogador, perguntas para a sessão zero e ferramentas de segurança para jogar RPG em grupo.",
     read("mesa.body.html"), False),
    ("gm.html", f"Ecrã do GM: Fear, countdowns e Battle Points · {NOME}",
     "Ecrã do GM grátis (Daggerheart™ Compatible): Fear, countdowns, Battle Points e as fichas dos adversários de tier 1 do SRD, regras, dados e nomes. Funciona sem rede.",
     read("gm.body.html"), True),
], "en": [
    ("index.html", f"{NOME} · Tabletop RPG in legendary Portugal, 950 AD",
     "A Daggerheart™ Compatible tabletop RPG campaign in legendary Portugal, 950 AD: enchanted mouras, one-eyed giants and intrigue between León and Córdoba.",
     read_en("index.body.html"), False),
    ("mapa.html", f"Map of the {NOME} in 950: places and distances",
     f"Clickable map of the {NOME} around 950, from the Lima to the Mondego: {len(places)} cities, towns, castles and monasteries, what is known of each and travel times.",
     mapa_body("en"), True),
    ("regras.html", f"Rules summary of the SRD 2.0 for players · {NOME}",
     "A player-friendly summary of the SRD 2.0 rules (Daggerheart™ Compatible): Hope and Fear, rolls, combat, damage, Stress, conditions, ranges, rest and death.",
     read_en("regras.body.html"), False),
    ("personagem.html", f"Character creation: class, heritage and background · {NOME}",
     f"Step-by-step character creation guide for the {NOME} (Daggerheart™ Compatible): class, subclass, ancestry, community, traits, equipment and cards.",
     read_en("personagem.body.html"), False),
    ("pregeradas.html", f"Level 1 pre-generated characters, ready to play · {NOME}",
     f"Six level 1 pre-generated characters for the {NOME}, with portraits, backgrounds and printable PDF sheets, ready to open on the sheets page.",
     pregeradas_body("en"), True),
    ("fichas.html", f"Online character sheets to fill in and print · {NOME}",
     "Free character sheets (Daggerheart™ Compatible): a creation wizard, mark HP, Stress and Hope during play, and print on A4. Works offline.",
     read_en("fichas.body.html"), True),
    ("lendas.html", f"Portuguese legends: enchanted mouras, olharapos and trasgos · {NOME}",
     "Portuguese folk legends for tabletop RPGs: enchanted mouras, one-eyed olharapos, trasgos, witches, the drowned and restless souls, sorted by where they appear.",
     read_en("lendas.body.html"), False),
    ("mesa.html", f"Session zero, safety tools and player principles · {NOME}",
     f"Table notes for the {NOME} campaign: player principles, session zero questions and safety tools for playing tabletop RPGs as a group.",
     read_en("mesa.body.html"), False),
    ("gm.html", f"GM screen: Fear, countdowns and Battle Points · {NOME}",
     "Free GM screen (Daggerheart™ Compatible): Fear, countdowns, Battle Points and the SRD tier 1 adversary stat blocks, rules, dice and names. Works offline.",
     read_en("gm.body.html"), True),
]}
assert [p[0] for p in PAGES["pt"]] == [p[0] for p in PAGES["en"]] == [h for h, _ in MENU["pt"]] == [h for h, _ in MENU["en"]]

# ---------- o índice da procura (procura-dados.js, que o procura.js lê quando se abre a procura) ----------
# Sai do corpo das páginas, por isso nunca diz nada que não esteja nelas e não há uma segunda lista para manter: cada
# secção, cartão (lugar, lenda, comunidade…), quadro e linha de algumas tabelas é uma entrada, com o texto que é só seu.
# Cada entrada abre no seu sítio da página: as que ainda não têm id ganham um aqui, tirado do título português, e o
# inglês usa os mesmos (o seletor de língua leva a âncora).
SO_A_PAGINA = {"fichas.html"}                         # a ficha só se vê com uma personagem aberta: não há sítio para onde saltar
# As tabelas em que cada linha é uma coisa que se procura pelo nome: (página, secção) e quais das tabelas dela (None: todas).
# No passo 7 são a dos ofícios e a dos saberes: as outras são exemplos e sugestões por classe, que ficam no texto.
LINHAS = {("personagem.html", "passo-1"): None, ("personagem.html", "passo-7"): (1, 2), ("regras.html", "especiais"): None,
          ("regras.html", "alcances"): None, ("mapa.html", "fora"): None}
# Outras palavras que levam à entrada com este título: quem não sabe o termo inglês do jogo procura-o em português, e há
# quem procure pelo singular ou pelo que quer fazer. (Os lugares também respondem pelo nome de hoje: Porto, Guimarães…)
TAMBEM = {"pt": {
    "Bard": "bardo", "Druid": "druida", "Guardian": "guardião", "Ranger": "patrulheiro", "Rogue": "ladino", "Seraph": "serafim",
    "Sorcerer": "feiticeiro", "Warrior": "guerreiro", "Wizard": "mago", "Assassin": "assassino", "Warlock": "bruxo", "Witch": "bruxa",
    "Anões": "anão anã", "\"Hobbits\"": "pequenos", "Hope e Fear": "esperança medo", "Hope": "esperança", "Fear": "medo",
    "Reaction roll": "reação", "Avoid Death": "pvp", "Hidden": "escondido", "Restrained": "preso agarrado", "Vulnerable": "vulnerável", "Dano, HP, Armor e Stress": "vida armadura ferimentos",
    "Traits": "atributos", "Combate": "iniciativa ataque", "Alcances": "distância", "Descanso e downtime": "descansar dormir acampar",
    "Morte": "morrer", "Experiences": "perícias habilidades", "Ouro": "dinheiro moedas", "Ecrã do GM": "mestre",
    "Notas de mesa": "one-shot", "Fichas de personagem": "imprimir exportar importar assistente"}, "en": {
    "Small folk": "hobbit", "Avoid Death": "pvp", "Character sheets": "print export import wizard", "Experiences": "skills", "Gold": "money coins"}}
VAZIAS = {"meta", "link", "br", "img", "hr", "input", "source", "col", "wbr", "path"}
JUNTO = {"a", "b", "strong", "em", "i", "span", "small", "abbr", "output", "sup", "sub"}      # tags que não separam palavras
FORA_DO_TEXTO = {"nav", "button", "form", "select", "label", "script", "svg", "dialog", "figure", "thead", "h1", "h2"}
FORA_CLASSES = {"card-top", "chip", "dist", "eyebrow", "step-head", "ver-no-mapa", "pregen-acoes", "pregen-tracos", "pregen-topo", "gm-sr", "gm-novo", "gm-topo",
                "gm-fear-cabeca", "gm-fear-pe", "gm-fear-rest", "gm-fear-ctl", "gm-vazio", "gm-saida", "gm-regras-barra"}


class Arvore(HTMLParser):
    """O corpo de uma página numa árvore simples: cada nó é um dicionário com a tag, os atributos, os filhos e a posição no texto."""
    def __init__(self, t):
        super().__init__()
        self.linhas = [0] + [m.end() for m in re.finditer("\n", t)]
        self.raiz = self.no = dict(tag="", a={}, cl=set(), f=[], pai=None, pos=0)
        self.feed(t)

    def handle_starttag(self, tag, attrs):
        l, c = self.getpos(); a = dict(attrs)
        n = dict(tag=tag, a=a, cl=set((a.get("class") or "").split()), f=[], pai=self.no, pos=self.linhas[l - 1] + c)
        self.no["f"].append(n)
        if tag not in VAZIAS: self.no = n

    def handle_endtag(self, tag):
        if tag not in VAZIAS: self.no = self.no["pai"]

    def handle_data(self, d): self.no["f"].append(d)


def nos(n):
    for x in n["f"]:
        if isinstance(x, dict):
            yield x; yield from nos(x)


def limpo(s): return re.sub(r"\s+([,.;:!?)])", r"\1", re.sub(r"\s+", " ", s)).strip(" ·:")


def texto(n, saltar=()):
    """O texto que se lê num nó, sem os botões, os títulos e as entradas que estão lá dentro (saltar)."""
    if isinstance(n, str): return n
    if any(n is s for s in saltar) or n["tag"] in FORA_DO_TEXTO or n["cl"] & FORA_CLASSES or n["a"].get("aria-hidden") == "true" or "hidden" in n["a"]: return " "
    if n["tag"] == "tr":
        c = [limpo("".join(texto(x, saltar) for x in td["f"])) for td in n["f"] if isinstance(td, dict)]
        return c[0] + ": " + " · ".join(c[1:]) + " · "
    t = "".join(texto(x, saltar) for x in n["f"])
    if n["tag"] in ("h3", "h4", "dt", "summary") or (n["tag"] == "span" and "qs" in n["pai"]["cl"]): return " " + t + ": "
    if n["tag"] in ("li", "p", "dd", "td") and t.strip() and not re.search(r"[.,!?:;…·]\s*$", t): return " " + t + " · "
    return t if n["tag"] in JUNTO and n["pai"]["cl"] != {"gm-duas"} and not (n["tag"] == "span" and n["pai"]["tag"] == "li") else " " + t + " "


def titulo(n): return limpo("".join(x if isinstance(x, str) else titulo(x) for x in n["f"]))
def curto(s): return re.split(r" ?[(:]", s)[0]                  # "Alcances (mapa sem grelha)" → "Alcances"


def entrada_de(n, fname, seccao, tabela):
    """Se o nó é uma entrada da procura: (o nó do título, o subtítulo, os nós com o texto); senão, None."""
    def primeiro(cond): return next((x for x in nos(n) if cond(x)), None)
    if n["tag"] == "section" and fname != "gm.html":
        h = primeiro(lambda x: x["tag"] == "h2"); return h and (h, "", n["f"])
    if n["tag"] == "article" and "card" in n["cl"]:
        ch = primeiro(lambda x: "chip" in x["cl"]); return primeiro(lambda x: x["tag"] == "strong"), titulo(ch) if ch else "", n["f"]
    if n["tag"] == "article" and "pregen" in n["cl"]:
        return primeiro(lambda x: x["tag"] == "h2"), titulo(primeiro(lambda x: x["tag"] == "li")), n["f"]
    if (n["tag"] == "details" and "painel" in n["cl"]) or (n["tag"] == "div" and "box" in n["cl"]):
        h = primeiro(lambda x: x["tag"] == "h3"); return h and (h, "", n["f"])
    if n["tag"] == "h3" and n["pai"]["tag"] == "section":       # um subtítulo: o texto é o que vem a seguir, até ao próximo
        irmaos = n["pai"]["f"]; i = next(k for k, x in enumerate(irmaos) if x is n) + 1; seg = []
        while i < len(irmaos) and not (isinstance(irmaos[i], dict) and irmaos[i]["tag"] == "h3"): seg.append(irmaos[i]); i += 1
        return n, "", seg
    if n["tag"] == "tr" and n["pai"]["tag"] == "tbody" and (fname, seccao) in LINHAS and tabela in (LINHAS[fname, seccao] or (tabela,)):
        c = [x for x in n["f"] if isinstance(x, dict)]; return c[0], "", c[1:]
    return None


IDS = {}       # por página, os ids que o português deu às entradas que não tinham


def indexa(fname, corpo, lingua):
    """(o corpo com um id em cada entrada, as entradas da procura): [âncora, título, subtítulo, onde está, texto, outras palavras]."""
    arv = Arvore(corpo).raiz
    lead = next(x for x in nos(arv) if "lead" in x["cl"])
    h1 = titulo(next(x for x in nos(arv) if x["tag"] == "h1"))
    achados, por_id, conta = [], [], {}
    usados = {x["a"]["id"] for x in nos(arv) if x["a"].get("id")}

    def anda(n, onde, seccao):
        sub_ = ""                                                # o subtítulo (h3) por baixo do qual se vai
        for x in n["f"]:
            if not isinstance(x, dict): continue
            if x["tag"] == "table": conta[seccao] = conta.get(seccao, -1) + 1
            e_ = entrada_de(x, fname, seccao, conta.get(seccao)) if fname not in SO_A_PAGINA else None
            if e_:
                achados.append((x, *e_, onde if x["tag"] == "h3" else " · ".join(y for y in (onde, sub_) if y)))
                if x["tag"] == "h3": sub_ = curto(titulo(x))
            if e_ and x["tag"] == "section": anda(x, curto(titulo(e_[0])), x["a"].get("id"))
            elif e_ and x["tag"] in ("div", "article", "details"): anda(x, curto(titulo(e_[0])), seccao)
            else: anda(x, " · ".join(y for y in (onde, sub_) if y), x["a"].get("id", seccao) if x["tag"] == "section" else seccao)
    anda(arv, "", None)
    todos = [x for x, *_ in achados]
    # um subtítulo não está à volta do seu texto: o que é dele sai do texto da secção
    de_h3 = [y for x, _, _, seg, _ in achados if x["tag"] == "h3" for y in seg if isinstance(y, dict)]
    ent = [["", h1, "", "", limpo(titulo(lead)), TAMBEM[lingua].get(h1, "")]]
    for x, no_tit, sub, seg, onde in achados:
        tit, ident = titulo(no_tit), x["a"].get("id")
        saltar = [y for y in todos + (de_h3 if x["tag"] == "section" else []) if y is not x] + [no_tit]
        txt = limpo(" ".join(texto(y, saltar) for y in seg))
        if not txt:                                              # só tem outras entradas lá dentro: diz quais são
            dentro = [y for s in seg if isinstance(s, dict) for y in [s, *nos(s)]]
            filhos = [(y, titulo(h)) for y, h, *_ in achados if any(y is z for z in dentro)]
            txt = " · ".join([f for y, f in filhos if y["tag"] == "h3"] or [f for _, f in filhos])
        if not ident:
            if lingua == "pt":
                base = ident = slug(curto(tit)); k = 2
                while ident in usados: ident = f"{base}-{k}"; k += 1
                usados.add(ident)
            else: ident = IDS[fname][len(por_id)]
            por_id.append((x["pos"] + 1 + len(x["tag"]), ident))
        hoje_ = next((titulo(y).split(":", 1)[1].strip() for y in nos(x) if "today" in y["cl"]), "") if "place" in x["cl"] else ""
        ent.append(["#" + ident, tit, sub, onde, txt, hoje_ or TAMBEM[lingua].get(curto(tit), "")])
    if lingua == "pt": IDS[fname] = [i for _, i in por_id]
    assert len(por_id) == len(IDS[fname]), f"{fname}: o inglês tem {len(por_id)} entradas da procura sem id, e o português {len(IDS[fname])}"
    for p, ident in sorted(por_id, reverse=True): corpo = corpo[:p] + f' id="{ident}"' + corpo[p:]
    return corpo, ent


PROCURA = {}
for lingua, pages in PAGES.items():
    PROCURA[lingua] = [(f, *indexa(f, b, lingua)) for f, _, _, b, _ in pages]
    sem = set(TAMBEM[lingua]) - {t for _, _, ent in PROCURA[lingua] for x in ent for t in (x[1], curto(x[1]))}
    assert not sem, f"TAMBEM ({lingua}): não há nenhuma entrada com o título {sorted(sem)} (o título mudou na página?)"
    PAGES[lingua] = [(f, t, d, c, w) for (f, t, d, _, w), (_, c, _) in zip(pages, PROCURA[lingua])]
for lingua, pages in PAGES.items():
    pasta = os.path.join(OUT, LINGUAS[lingua][2])
    os.makedirs(pasta, exist_ok=True)
    for fname, title, desc, b, wide in pages:
        open(os.path.join(pasta, fname), "w", encoding="utf-8", newline="\n").write(page(fname, title, desc, b, wide, lingua))
        print("escrito", LINGUAS[lingua][2] + fname)
    nomes = dict(MENU[lingua])
    linhas = [[i, *x] for i, (_, _, ent) in enumerate(PROCURA[lingua]) for x in ent]
    open(os.path.join(pasta, "procura-dados.js"), "w", encoding="utf-8", newline="\n").write(
        "// O índice da procura do site. GERADO por fonte/site.py a partir das páginas: não editar à mão.\n"
        "// Cada entrada: [página, âncora, título, subtítulo, onde está, texto, outras palavras que levam lá].\n"
        "// This file includes materials from the Daggerheart System Reference Document 2.0, © Critical Role, LLC, under the DPCGL.\n"
        "window.DUCADO_PROCURA = {\n\"paginas\": " + json.dumps([[f, nomes[f]] for f, *_ in pages], ensure_ascii=False) + ",\n\"entradas\": [\n"
        + ",\n".join(json.dumps(x, ensure_ascii=False) for x in linhas) + "\n]};\n")
    print("escrito", LINGUAS[lingua][2] + "procura-dados.js", f"({len(linhas)} entradas)")

# O manifest da versão inglesa: o do português (docs/manifest.json, feito à mão), com a descrição e a língua em inglês.
# A app instalada a partir das páginas inglesas abre no início inglês (o "./" do en/manifest.json é docs/en/).
man = json.load(open(os.path.join(OUT, "manifest.json"), encoding="utf-8"))
man.update(description="The players' site for the Ducado de Portucale: the world, the map, the rules, character creation and the legends. Works offline.",
           lang="en", icons=[dict(i, src="../" + i["src"]) for i in man["icons"]])
open(os.path.join(OUT, "en", "manifest.json"), "w", encoding="utf-8", newline="\n").write(
    "{\n" + ",\n".join(f"  {json.dumps(k)}: " + (json.dumps(v, ensure_ascii=False) if k != "icons" else
                       "[\n" + ",\n".join("    " + json.dumps(i, ensure_ascii=False).replace('{"', '{ "').replace('"}', '" }') for i in v) + "\n  ]")
                       for k, v in man.items()) + "\n}\n")
print("escrito en/manifest.json")

# ---------- o inglês está em dia com o português? ----------
# en/origem.json guarda o hash de cada fonte portuguesa no dia em que a versão inglesa foi posta em dia com ela.
# Quando uma fonte portuguesa muda, o site.py avisa (e o teste J falha) até se atualizar o inglês e correr
# site.py --ingles-em-dia. Os lugares, as distâncias e o papel das pré-geradas estão neste ficheiro, ao lado do inglês;
# os textos dos scripts estão em pares T("português", "inglês"); os dados das fichas, no en/fichas-dados.json.
EM_DIA = os.path.join(SRC_EN, "origem.json")


def fontes_pt():
    fs = {n: os.path.join(SRC, n) for n in ("index.body.html", "regras.body.html", "guia-personagem.html", "lendas.body.html",
                                            "mesa.body.html", "fichas.body.html", "gm.body.html")}
    d = os.path.join(OUT, "pregeradas")
    fs.update({"pregeradas/" + f: os.path.join(d, f) for f in sorted(os.listdir(d)) if f.endswith(".json")})
    return {n: hashlib.sha256(open(f, encoding="utf-8").read().replace("\r\n", "\n").encode()).hexdigest()[:16] for n, f in fs.items()}


if "--ingles-em-dia" in sys.argv:
    open(EM_DIA, "w", encoding="utf-8", newline="\n").write(json.dumps(fontes_pt(), indent=1) + "\n")
    print("escrito en/origem.json: o inglês está em dia com o português")
velho = json.load(open(EM_DIA, encoding="utf-8")) if os.path.exists(EM_DIA) else {}
atrasado = [n for n, h in fontes_pt().items() if velho.get(n) != h]
if atrasado:
    print("AVISO: o português mudou e o inglês ainda não acompanhou:", ", ".join(atrasado))

# ---------- robots.txt e sitemap.xml: o que os motores de busca podem ver e que páginas há ----------
# A <lastmod> de cada página só muda quando a página muda: o fonte/datas.json guarda, por página, o hash e o dia
# em que mudou (o Google só confia nas datas se forem certas). Corre-se sempre no mesmo dia em que se muda a página.
DATAS = os.path.join(HERE, "datas.json")
datas = json.load(open(DATAS, encoding="utf-8")) if os.path.exists(DATAS) else {}
hoje = datetime.date.today().isoformat()
locs, chaves = [], []
for lingua, pages in PAGES.items():
    for fname, *_ in pages:
        k = LINGUAS[lingua][2] + fname       # "mapa.html" ou "en/mapa.html"
        hp = hashlib.sha256(open(os.path.join(OUT, k), "rb").read()).hexdigest()[:16]
        if datas.get(k, [None])[0] != hp: datas[k] = [hp, hoje]
        locs.append(f"  <url>\n    <loc>{url(fname, lingua)}</loc>\n    <lastmod>{datas[k][1]}</lastmod>\n  </url>")
        chaves.append(k)
datas = {k: datas[k] for k in chaves}
open(DATAS, "w", encoding="utf-8", newline="\n").write(json.dumps(datas, indent=1, ensure_ascii=False) + "\n")
open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8", newline="\n").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(locs) + "\n</urlset>\n")
open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8", newline="\n").write(
    f"# Gerado por fonte/site.py. Os motores de busca podem ver o site todo; o sitemap diz que páginas há.\nUser-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
print("escrito sitemap.xml e robots.txt")

# ---------- llms.txt: o site em poucas linhas, para os assistentes de IA (o formato é o do llmstxt.org, v2.1) ----------
# O título, o resumo e as notas são daqui; a lista das páginas sai das PAGES, com os mesmos títulos e descrições.
# As regras da casa não se repetem aqui por extenso, para não ficarem diferentes das páginas: diz-se quais são e onde estão.


def llms_paginas(lingua):
    return "\n".join(f"- [{titulo.removesuffix(' · ' + NOME)}]({url(fname, lingua)}): {desc}" for fname, titulo, desc, *_ in PAGES[lingua])


open(os.path.join(OUT, "llms.txt"), "w", encoding="utf-8", newline="\n").write(f"""# {NOME}

> Site dos jogadores do {NOME}, uma campanha de RPG de mesa Daggerheart™ Compatible no Portugal lendário do ano 950: o mundo, o mapa, as regras, a criação de personagem, as fichas, as lendas e um ecrã do GM. Está em português de Portugal e em inglês, com as mesmas páginas.

Notas para quem responde a perguntas com este site:

- O Ducado é ficção: uma realidade alternativa, inspirada mais em mitos e lendas portuguesas do que em factos. Não serve de fonte para a história do século X.
- As regras são as do SRD 2.0, com diferenças. As ancestralidades são só Giant, Human, Halfling e Dwarf, não há transformações e a campanha é toda de nível 1. Há duas regras da casa (uma sobre a Fear, outra sobre o Avoid Death) e uma interpretação da casa sobre o movimento em combate: o texto de cada uma está na página das regras.
- Os termos de jogo (Hope, Fear, Stress, Evasion…) ficam em inglês, também nas páginas portuguesas.
- As fichas e o ecrã do GM precisam de JavaScript e guardam tudo só no browser de quem os usa: não há contas nem API. Os dados de jogo que mostram estão nos ficheiros da última secção.
- É um projeto de fãs, sem fins comerciais. Não é um produto oficial da Darrington Press nem da Critical Role.

In English: this is the players' site for {NOME}, a Daggerheart™ Compatible tabletop RPG campaign set in a legendary, fictional Portugal in 950 AD. The rules are those of the SRD 2.0 with a few differences (four ancestries, no transformations, level 1 only, two house rules and one house reading of movement in combat), explained on the home and rules pages. Portuguese names of places, people and creatures are kept in the English pages.

This product includes materials from the Daggerheart System Reference Document 2.0, © Critical Role, LLC. under the terms of the Darrington Press Community Gaming (DPCGL) License. More information can be found at https://www.daggerheart.com. There are no previous modifications by others.

## Páginas em português

{llms_paginas("pt")}

## Pages in English

{llms_paginas("en")}

## Dados de jogo / Game data

- [Dados das fichas]({SITE}fichas-dados.js): classes, subclasses, ancestralidades, comunidades, cartas de nível 1, armas e armaduras de tier 1, com o texto do SRD em inglês e o que é do Ducado em português (JSON dentro de um ficheiro JavaScript).
- [Character sheet data]({SITE}en/fichas-dados.js): the same data, with the Ducado's own texts in English too (JSON inside a JavaScript file).
- [Dados do ecrã do GM]({SITE}gm-dados.js): as fichas dos adversários de tier 1 do SRD, em inglês, e os nomes para personagens do Ducado (JSON dentro de um ficheiro JavaScript).
""")
print("escrito llms.txt")

# ---------- service worker (PWA): guarda tudo o que está em docs/ para funcionar sem rede ----------
SW = r'''// Service worker do site dos jogadores: guarda o site no telemóvel ou no computador para funcionar sem rede.
// GERADO por fonte/site.py: não editar à mão. A VERSAO muda sempre que muda um ficheiro da cópia (a lista FICHEIROS);
// então o browser pergunta ao servidor por cada ficheiro, descarrega só os que mudaram e apaga a cópia antiga.
"use strict";
const VERSAO = "ducado-__VERSAO__";
const FICHEIROS = __FICHEIROS__;
const PAGINAS = FICHEIROS.filter(f => f.endsWith(".html"));
const BASE = self.registration.scope;
const INICIO = new URL("index.html", BASE).href, INICIO_EN = new URL("en/index.html", BASE).href;
const ESPERA = 3000;                  // ms: com rede lenta, ao fim deste tempo abre-se a cópia guardada

// A cópia de cada pedido. No Netlify a mesma página abre como "/", "/mapa" ou "/mapa.html" (e a inglesa como
// "/en/", "/en/mapa" ou "/en/mapa.html"): todas usam a mesma cópia. O "?…" e o "#…" do endereço não contam.
function chave(req) {
  const u = new URL(req.url);
  let p = (u.origin + u.pathname).slice(BASE.length);
  if (req.mode === "navigate") {
    if (p === "" || p.endsWith("/")) p += "index.html";          // "/" e "/en/"
    else if (!p.includes(".") && PAGINAS.includes(p + ".html")) p += ".html";
    else if (!p.includes(".") && PAGINAS.includes(p + "/index.html")) p += "/index.html";   // "/en"
  }
  return new URL(p, BASE).href;
}

// Uma resposta que veio por redirecionamento não pode servir uma página: copia-se para uma nova.
async function limpa(r) {
  return r.redirected ? new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
    // "no-cache": o servidor confirma cada ficheiro (pela etag); o que não mudou vem da cache HTTP do browser
    // (um 304, sem descarregar outra vez os ~2 MB da cópia a cada versão nova).
    await Promise.all(FICHEIROS.map(async f => {
      const r = await fetch(new Request(f, { cache: "no-cache" }));
      if (!r.ok) throw new Error(f + ": " + r.status);
      await cache.put(new URL(f, BASE).href, await limpa(r));
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // apaga as cópias de versões antigas (e a "ducado-fontes", do tempo em que as letras vinham do Google Fonts)
    for (const k of await caches.keys())
      if (k.startsWith("ducado-") && k !== VERSAO) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Ficheiros do site (páginas, estilo, script, imagens): primeiro a rede, para estar sempre como no
// servidor; sem rede, com o servidor em baixo ou se a rede demorar, a cópia guardada. O que chega
// da rede fica guardado (se não mudou, pela etag, não se escreve outra vez). As letras vêm logo da cópia.
async function local(event) {
  const req = event.request, k = chave(req), u = new URL(req.url);
  // "/en" sem a barra vai logo para "/en/", como no Netlify, também sem rede: aberta em "/en", a página inglesa
  // contava as ligações relativas a partir da raiz, e o menu levava às páginas portuguesas
  if (req.mode === "navigate" && k.endsWith("/index.html") && !u.pathname.endsWith("/") && !u.pathname.endsWith(".html"))
    return Response.redirect(u.origin + u.pathname + "/" + u.search, 302);
  const cache = await caches.open(VERSAO), copia = await cache.match(k);
  // as letras nunca mudam (e, se mudassem, mudava a VERSAO e a cópia nova já as trazia): vêm logo da cópia, sem
  // esperar pela rede, e o texto não troca de letra a meio
  if (copia && req.destination === "font") return copia;
  let guardar = Promise.resolve();
  // "no-cache": o browser pergunta sempre ao servidor se o ficheiro mudou (um 304 é barato), em vez de usar uma cópia
  // da sua cache HTTP que um servidor sem Cache-Control deixa ficar velha durante horas.
  const pedido = req.mode === "navigate" ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(req, { cache: "no-cache" });
  const rede = fetch(pedido).then(r => {
    // o servidor mandou para outro endereço (o Netlify manda "/en" para "/en/"): o browser vai lá, para as ligações
    // relativas da página contarem a partir do endereço certo
    if (r.redirected && req.mode === "navigate") return Response.redirect(r.url, 302);
    const tag = r.headers.get("etag");
    if (r.ok && r.type === "basic" && !r.redirected && !(tag && copia && copia.headers.get("etag") === tag))
      guardar = cache.put(k, r.clone());
    return copia && r.status >= 500 ? copia : r;
  });
  event.waitUntil(rede.then(() => guardar, () => {}));
  if (copia) return Promise.race([rede.catch(() => copia), new Promise(ok => setTimeout(() => ok(copia), ESPERA))]);
  return rede.catch(() => semCopia(req));
}

// Sem rede e sem cópia: "/mapa/" passa a "/mapa"; outra página qualquer vai para o início (o inglês, se era inglesa).
function semCopia(req) {
  if (req.mode !== "navigate") return Response.error();
  const u = new URL(req.url), k = chave(req);
  if (k === INICIO || k === INICIO_EN) return Response.error();
  if (u.pathname.length > 1 && u.pathname.endsWith("/")) return Response.redirect(u.origin + u.pathname.slice(0, -1), 302);
  return Response.redirect(k.startsWith(BASE + "en/") ? BASE + "en/" : BASE, 302);
}

// Tudo o que o site usa é do próprio site (as letras incluídas): o que é de fora não passa por aqui.
// Os PDFs também não: são para descarregar (ficam no aparelho), por isso não se guardam e vão sempre à rede.
self.addEventListener("fetch", event => {
  const req = event.request, u = new URL(req.url);
  if (req.method !== "GET" || (req.cache === "only-if-cached" && req.mode !== "same-origin")) return;
  if (u.origin === location.origin && !u.pathname.endsWith(".pdf")) event.respondWith(local(event));
});
'''
# o sw.js não se guarda a si próprio; o _headers e o _redirects são do Netlify, que os lê e não os publica
NAO_GUARDAR = ("sw.js", "_headers", "_redirects")


def fora_da_copia(f):
    """O que também fica fora da cópia offline, para a primeira visita não descarregar ~6 MB em segundo plano (o browser
    vai buscá-lo quando for preciso): os PDFs (são para descarregar e ficam no aparelho), as imagens de partilha (só as
    redes sociais as veem), as letras latin-ext (servem só a nomes escritos nas fichas), menos a do texto normal, que
    desenha o † da lista de nomes do ecrã do GM, os PNG e JPG que têm um WebP ao lado (as páginas mostram o WebP; ficam
    para os browsers antigos) e o que é só para os motores de busca e para os assistentes de IA."""
    return bool(f.endswith(".pdf") or f.startswith("img/partilha")
                or (f.endswith("-latin-ext.woff2") and f != "fontes/alegreya-sans-400-latin-ext.woff2")
                or (f.endswith((".png", ".jpg")) and os.path.exists(os.path.join(OUT, f.rsplit(".", 1)[0] + ".webp")))
                or re.fullmatch(r"google[0-9a-f]+\.html|robots\.txt|sitemap\.xml|llms\.txt", f))


ficheiros = sorted(f for f in (os.path.relpath(os.path.join(d, x), OUT).replace(os.sep, "/")
                               for d, _, fs in os.walk(OUT) for x in fs if not x.startswith(".") and x not in NAO_GUARDAR)
                   if not fora_da_copia(f))
h = hashlib.sha256()
for f in ficheiros:
    h.update(f.encode() + b"\0" + open(os.path.join(OUT, f), "rb").read() + b"\0")
lista = "[\n" + ",\n".join(f'  "{f}"' for f in ficheiros) + "\n]"
sw = SW.replace("__VERSAO__", h.hexdigest()[:12]).replace("__FICHEIROS__", lista)
open(os.path.join(OUT, "sw.js"), "w", encoding="utf-8", newline="\n").write(sw)
print("escrito sw.js", f"({len(ficheiros)} ficheiros, versão {h.hexdigest()[:12]})")
