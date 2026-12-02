# Gera as páginas do site dos jogadores (../docs/) a partir de paginas/ e de posicoes.json,
# e o service worker (../docs/sw.js) que guarda o site para funcionar sem rede (PWA).
# Uso: python -I site.py        (sem argumentos; os caminhos são relativos a esta pasta)
# SÓ material para jogadores: nada de segredos aqui.
# estilo.css, site.js, manifest.json, _headers (os cabeçalhos de segurança do Netlify) e img/ ficam em ../docs/
# e não são gerados aqui; mas, quando mudam, corre-se este script outra vez para o sw.js mudar de versão
# e os browsers os irem buscar.
import sys, os, json, re, html, hashlib
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "paginas")
pos_json = os.path.join(HERE, "posicoes.json")
guia_html = os.path.join(SRC, "guia-personagem.html")
OUT = os.path.normpath(os.path.join(HERE, "..", "docs"))

MENU = [("index.html", "Início"), ("mapa.html", "Mapa"), ("regras.html", "Regras"),
        ("personagem.html", "Personagem"), ("fichas.html", "Fichas"), ("lendas.html", "Lendas"), ("mesa.html", "À mesa"), ("gm.html", "GM")]
# Ficheiros que só uma página usa: (no <head>, no fim do <body>)
EXTRA = {
    "fichas.html": ('<link rel="stylesheet" href="fichas.css">\n<link rel="stylesheet" href="fichas-print.css" media="print">\n',
                    '<script src="fichas-dados.js" defer></script>\n<script src="fichas.js" defer></script>\n'),
    "gm.html": ('<link rel="stylesheet" href="gm.css">\n',
                '<script src="gm-dados.js" defer></script>\n<script src="gm.js" defer></script>\n'),
}
FONTES_URL = "https://fonts.googleapis.com/css2?family=Uncial+Antiqua&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+Sans+SC:wght@500;700&display=swap"

def page(fname, title, desc, body, wide=False):
    cur = ' aria-current="page"'
    nav = "".join('<li><a href="%s"%s>%s</a></li>' % (h, cur if h == fname else "", t) for h, t in MENU)
    full_title = "Ducado de Portucale" if fname == "index.html" else f"{title} · Ducado de Portucale"
    head_extra, body_extra = EXTRA.get(fname, ("", ""))
    return f"""<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{full_title}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#0b0716">
<link rel="manifest" href="manifest.json">
<link rel="icon" type="image/png" sizes="192x192" href="img/icone-192.png">
<link rel="apple-touch-icon" href="img/icone-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTES_URL}">
<link rel="stylesheet" href="estilo.css">
{head_extra}</head>
<body>
<header class="site-header">
  <div class="inner">
    <a class="brand" href="index.html">Ducado de Portucale</a>
    <nav class="site-nav" aria-label="Menu principal"><ul>{nav}</ul></nav>
  </div>
</header>
<main class="wrap{' wide' if wide else ''}">
{body}
</main>
<footer class="site-footer">
  <div class="inner">
    <p>Ducado de Portucale: uma campanha Daggerheart™ Compatible para a nossa mesa. Não é um produto oficial da Darrington Press nem da Critical Role.</p>
    <p><strong>Copyright/Attribution:</strong> This product includes materials from the Daggerheart System Reference Document 2.0, © Critical Role, LLC. under the terms of the Darrington Press Community Gaming (DPCGL) License. More information can be found at <a href="https://www.daggerheart.com">https://www.daggerheart.com</a>. There are no previous modifications by others.</p>
    <p>O SRD 2.0 está em <a href="https://www.daggerheart.com/srd">daggerheart.com/srd</a> e é licenciado nos termos da <a href="https://darringtonpress.com/license">Darrington Press Community Gaming License</a>. As regras foram resumidas e traduzidas para português por nós.</p>
  </div>
</footer>
<script src="site.js" defer></script>
{body_extra}</body>
</html>
"""

def read(n):
    return open(os.path.join(SRC, n), encoding="utf-8").read()

# ---------- lugares (texto para jogadores) ----------
CAT = {"cidade": ("Cidades", "Cidade"), "vila": ("Vilas", "Vila"), "aldeia": ("Aldeias", "Aldeia"), "outro": ("Outros lugares", "Castelo, mosteiro ou ruína")}
L = {
 "Portucale": ("Porto", "A capital do Ducado e o porto que lhe deu o nome, na foz do Douro, com um burgo em cada margem. Marinheiros, mercadores, pescadores e almocreves que sobem o rio. Manda a gente do Grande Duque. Normandos na costa, ondinas no Douro e barcos que não voltam."),
 "Braga": ("Braga", "A velha Bracara Augusta romana, cidade do bispo Gundisalvo e a mais eclesiástica do Ducado. Clérigos, peregrinos a caminho de Santiago e ladrões de relíquias. Na Fonte do Ídolo, um santuário antigo escavado na rocha, ainda há quem deixe oferendas."),
 "Lamego": ("Lamego", "Cidade do bispo Ornato, a sul do Douro, entre vinhas e a serra de Montemuro. Almocreves do rio, contrabandistas e viajantes vindos de Viseu. Diz-se que há mouras nos penedos sobre o Douro."),
 "Viseu": ("Viseu", "Cidade do interior, perto da fronteira, que sofre com os raides. Governa-a Ufo Ufes, velho e farto. A filha, Santa Senhorinha, faz milagres; o filho, Gervásio, anda a monte. Perto fica a Cava de Viriato, um enorme recinto de terra que se diz do herói lusitano."),
 "Eminio": ("Coimbra", "A cidade do Mondego, sede do Condado de Coimbra e do conde Mônio Guterres. É a última grande cidade antes da fronteira sul: moçárabes, mercadores de Córdoba e espiões dos dois lados."),
 "Chaves": ("Chaves", "A romana Aquae Flaviae, com a sua ponte e as termas, no limite nordeste do Ducado. Daqui partem e aqui chegam os raides da Galiza e de Leão."),
 "Vimaranes": ("Guimarães", "A corte da Duquesa Mumadona, que manda construir um mosteiro no vale do Ave. Canteiros, nobres a pedir audiência, e no monte por cima da vila um castro com a Fonte da Moura."),
 "Maia": ("Maia", "Terra senhorial a norte de Portucale, de Lovesendo Ramires, que se prepara para casar com Zayra, prima do Califa. Há gente de Córdoba na Maia, e quem não queira o casamento."),
 "Vieira do Minho": ("Vieira do Minho", "Terra de serra entre o Gerês e a Cabreira, onde Ufo Ufes é capitão-general. Pastores e caçadores, lobos e peeiras, olharapos nas penedias e corredores do fado nas noites de lua."),
 "Terra de Santa Maria": ("Santa Maria da Feira", "Terras entre o Douro e o Vouga, com um castelo que guarda a estrada para sul, governadas por Gonçalo Moniz, filho do conde de Eminio. Salteadores na estrada de Portucale a Eminio e soldados de passagem."),
 "Anégia": ("perto de Penafiel", "Sede de território junto ao Tâmega. Os senhores locais andam em guerra uns com os outros, e há salteadores no rio."),
 "Seia": ("Seia", "Sede de território na Serra da Estrela, no limite do domínio cristão. Lobos, frio e olharapos; um castelo de fronteira."),
 "Montemor-o-Velho": ("Montemor-o-Velho", "Castelo sobre o Mondego, tomado aos mouros há cerca de um século. Conta-se que mortos sem cabeça guardam as muralhas."),
 "Trancoso": ("Trancoso", "Um dos castelos da família da Duquesa na fronteira leste, com uma torre moçárabe."),
 "Cale": ("Vila Nova de Gaia", "O burgo antigo na margem sul do Douro, em frente a Portucale. Contrabando entre as duas margens e normandos que sobem o rio."),
 "Quinta de Azevedo": ("perto de Baião", "Senhorio de Ero Baião, vassalo de Portucale, junto ao Douro."),
 "Lourosa": ("Oliveira do Hospital", "Aldeia com uma igreja moçárabe que tem a data de 912 gravada numa pedra sobre a porta. Moçárabes da fronteira e pastores da Estrela."),
 "S. Pedro do Sul": ("S. Pedro do Sul", "Aldeia moçárabe com termas romanas, nas terras de Lafões."),
 "Soure": ("Soure", "Aldeia moçárabe a sul do Mondego: a fronteira mais exposta, quase terra de ninguém."),
 "Dume": ("Dume, junto a Braga", "Mosteiro antigo fundado por S. Martinho de Dume e sede do bispo Rosendo, famoso por libertar escravos. Monges, libertos, pobres e doentes."),
 "Citânia de Briteiros": ("Guimarães", "Um grande castro antigo perto de Vimaranes, cheio de pedras gravadas e de histórias de mouras."),
 "Cête": ("Paredes", "Mosteiro de S. Pedro, a leste de Portucale. Há monges aqui pelo menos desde 924."),
 "Arouca": ("Arouca", "Mosteiro aos pés da serra da Freita, terra de lobos e das \"pedras parideiras\", penedos que largam pedras como quem dá à luz."),
 "Lorvão": ("Penacova", "Mosteiro nas serras junto a Coimbra. Diz-se que um abade de Lorvão ajudou a tomar Montemor aos mouros, e que os monges ainda sabem pegar em armas."),
 "Vacariça": ("Mealhada", "Mosteiro com abades desde o início do século, nos caminhos da Bairrada. Ladrões de relíquias rondam por perto."),
 "Conímbriga": ("Condeixa", "As ruínas de uma grande cidade romana, perto de Eminio. Muralhas, termas e canos antigos."),
 "Moreira de Rei": ("Moreira de Rei", "Castelo da fronteira leste, com uma necrópole de sepulturas escavadas na rocha."),
 "Penedono": ("Penedono", "Castelo da fronteira leste, no alto de um penedo."),
 "Sernancelhe": ("Sernancelhe", "Castelo da fronteira leste, com restos de construções mais antigas."),
 "Longroiva": ("Longroiva", "Castelo da fronteira leste, entre o Douro e o Côa."),
 "Numão": ("Numão", "Castelo da fronteira leste, perto do Douro."),
 "Souto dos Magos": ("Vila Nova de Cerveira", "Um souto de castanheiros nos montes sobre o Minho, perto de Cerveira, nas terras a que o povo chama do Rei Cervo. Fica já fora do Ducado, na Galiza: a fronteira é o Lima. Ali vivem os magos de Vimara, o Ruivo."),
 "Alavário": ("Aveiro", "Aldeia de salineiros e pescadores na margem da laguna, junto à foz do Vouga. As salinas são da Duquesa Mumadona. Daqui para sul, pelas dunas, vive a gente das salinas; nas rochas da barra há hirãs, e nas noites de maré viva os afogados saem da água."),
 "Casconha": ("Vale do Alva, perto de Arganil", "Senhorio de fronteira no vale do Alva, a leste de Eminio, vassalo do conde. Mandam Egas Moniz e a mulher, Doria, fartos dos raides que vêm do sul."),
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


def slug(s):
    import unicodedata
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

pos = json.load(open(pos_json, encoding="utf-8"))
places = pos["lugares"]
missing = [p["nome"] for p in places if p["nome"] not in L]
assert not missing, missing


def vizinhos(nome):
    out = []
    for a, k, d, c in DIST:
        x, y = [t.strip() for t in a.split("→")]
        if nome in (x, y):
            out.append(f"{y if nome == x else x}: {d} ({c})")
    if not out:
        return ""
    return "        <p class=\"dist\"><span>Distâncias</span>" + " · ".join(html.escape(o) for o in out) + "</p>" + chr(10)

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
        hoje, txt = L[p["nome"]]
        sid = "lugar-" + slug(p["nome"])
        nome = "Eminio (Coimbra)" if p["nome"] == "Eminio" else p["nome"]
        cards.append(f'''      <article class="card place" id="{sid}" data-cat="{cat}">
        <div class="card-top"><strong>{html.escape(nome)}</strong><span class="chip">{CAT[cat][1]}</span></div>
        <p class="today">Hoje: {html.escape(hoje)}</p>
        <p>{html.escape(txt)}</p>
{vizinhos(p["nome"])}        <p><a href="#mapa" class="ver-no-mapa" data-lugar="{sid}">Ver no mapa</a></p>
      </article>''')
    groups.append(f'''    <h3>{CAT[cat][0]}</h3>
    <div class="place-list">
{chr(10).join(cards)}
    </div>''')

dist_rows = chr(10).join(f'          <tr><td>{a}</td><td class="num">{k}</td><td>{d}</td><td>{c}</td></tr>' for a, k, d, c in DIST)

mapa_body = f'''  <header class="page-head">
    <p class="eyebrow">O condado em 950 · do Lima ao Mondego</p>
    <h1>O mapa do Ducado</h1>
    <p class="lead">Toca num lugar do mapa para ler o que se sabe dele. As localizações são aproximadas.</p>
    <nav class="steps plain-links" aria-label="Nesta página">
      <a href="#mapa">Mapa</a><a href="#lugares">Lugares</a><a href="#distancias">Distâncias</a><a href="#fora">Fora do Ducado</a>
    </nav>
  </header>

  <section id="mapa">
    <div class="filters" role="group" aria-label="Mostrar no mapa">
      <button type="button" class="filter" data-filtro="todos" aria-pressed="true">Todos</button>
      <button type="button" class="filter" data-filtro="cidade" aria-pressed="false">Cidades</button>
      <button type="button" class="filter" data-filtro="vila" aria-pressed="false">Vilas</button>
      <button type="button" class="filter" data-filtro="aldeia" aria-pressed="false">Aldeias</button>
      <button type="button" class="filter" data-filtro="outro" aria-pressed="false">Castelos, mosteiros e ruínas</button>
    </div>
    <figure class="map-figure">
      <div class="map">
        <img src="img/mapa-ducado.png" width="{pos["largura"]}" height="{pos["altura"]}" alt="Mapa do Ducado de Portucale por volta de 950, do rio Lima ao Mondego, com as cidades, vilas, aldeias, castelos e mosteiros.">
        {"".join(pins)}
      </div>
      <figcaption class="legend"><span>■ Cidade</span><span>● Vila</span><span>• Aldeia</span><span>▲ Castelo, mosteiro ou ruína</span><span>– – Estrada romana</span><span>· · Caminho incerto</span><span>Portucale é a capital</span></figcaption>
    </figure>
    <div class="box place-panel" id="painel" aria-live="polite" hidden></div>
  </section>

  <section id="lugares">
    <h2 class="section-head">Lugares</h2>
{chr(10).join(groups)}
  </section>

  <section id="distancias">
    <h2 class="section-head">Distâncias</h2>
    <p>A pé fazem-se cerca de 25 km por dia; a cavalo, 40 a 50. Valores aproximados, só para orientar. As estradas romanas (tracejado no mapa) são o caminho mais seguro.</p>
    <div class="table-scroll">
      <table class="compact">
        <thead><tr><th>De → para</th><th class="num">~km</th><th>A pé</th><th>Caminho</th></tr></thead>
        <tbody>
{dist_rows}
        </tbody>
      </table>
    </div>
  </section>

  <section id="fora">
    <h2 class="section-head">Fora do Ducado (mas importa)</h2>
    <div class="table-scroll">
      <table class="compact">
        <thead><tr><th>Lugar</th><th>Porquê</th></tr></thead>
        <tbody>
          <tr><td>Santiago de Compostela</td><td>Destino dos peregrinos que atravessam o Ducado</td></tr>
          <tr><td>Celanova</td><td>Mosteiro na Galiza, ligado ao bispo Rosendo</td></tr>
          <tr><td>Tui</td><td>Bispado logo a norte do Minho; as terras do bispo descem até ao Lima, e o Souto dos Magos fica nelas</td></tr>
          <tr><td>León</td><td>A corte do rei Ramiro II e de Ordonho III</td></tr>
          <tr><td>Salamanca</td><td>Onde se estuda</td></tr>
          <tr><td>Córdoba</td><td>Capital do Califado; a melhor escola da Península</td></tr>
          <tr><td>Tortosa</td><td>Terra da Ordem da Machadinha</td></tr>
        </tbody>
      </table>
    </div>
  </section>'''

# ---------- personagem: o corpo do guia publicado ----------
g = open(guia_html, encoding="utf-8").read()
body = g[g.index('<div class="wrap">') + len('<div class="wrap">'): g.index("<footer>")].rstrip()
body = body.replace("<header>", '<header class="page-head">', 1).replace('<div class="diffs">', '<div class="box diffs">')

pages = [
    ("index.html", "Início", "Campanha Daggerheart™ Compatible no Portugal lendário do ano 950: o pitch, o mundo e as regras da mesa.", read("index.body.html"), False),
    ("mapa.html", "Mapa", "Mapa clicável do Ducado de Portucale por volta de 950, com os lugares e as distâncias.", mapa_body, True),
    ("regras.html", "Regras", "Resumo das regras do SRD 2.0 (Daggerheart™ Compatible) para os jogadores do Ducado de Portucale.", read("regras.body.html"), False),
    ("personagem.html", "Personagem", "Guia para criar personagens no Ducado de Portucale (Daggerheart™ Compatible).", body, False),
    ("fichas.html", "Fichas", "Fichas de personagem do Ducado de Portucale: criar, guardar, marcar durante o jogo e imprimir. Funciona sem rede.", read("fichas.body.html"), True),
    ("lendas.html", "Lendas", "O que o povo do Ducado conta sobre as criaturas das lendas.", read("lendas.body.html"), False),
    ("mesa.html", "À mesa", "Princípios de jogador, notas de mesa, sessão zero e segurança.", read("mesa.body.html"), False),
    ("gm.html", "Ecrã do GM", "Ecrã do GM do Ducado de Portucale: Fear, countdowns, Battle Points, adversários de tier 1 do SRD, regras e geradores. Funciona sem rede.", read("gm.body.html"), True),
]
os.makedirs(OUT, exist_ok=True)
for fname, title, desc, b, wide in pages:
    open(os.path.join(OUT, fname), "w", encoding="utf-8", newline="\n").write(page(fname, title, desc, b, wide))
    print("escrito", fname)

# ---------- service worker (PWA): guarda tudo o que está em docs/ para funcionar sem rede ----------
SW = r'''// Service worker do site dos jogadores: guarda o site no telemóvel ou no computador para funcionar sem rede.
// GERADO por fonte/site.py: não editar à mão. A VERSAO muda sempre que muda um ficheiro de docs/;
// então o browser vai buscar tudo de novo e apaga a cópia antiga.
"use strict";
const VERSAO = "ducado-__VERSAO__";
const FONTES = "ducado-fontes";       // as letras do Google Fonts ficam à parte: não mudam com o site
const FONTES_URL = "__FONTES_URL__";
const FICHEIROS = __FICHEIROS__;
const PAGINAS = FICHEIROS.filter(f => f.endsWith(".html"));
const BASE = self.registration.scope;
const INICIO = new URL("index.html", BASE).href;
const ESPERA = 3000;                  // ms: com rede lenta, ao fim deste tempo abre-se a cópia guardada

// A cópia de cada pedido. No Netlify a mesma página abre como "/", "/mapa" ou "/mapa.html":
// todas usam a mesma cópia. O "?…" e o "#…" do endereço não contam.
function chave(req) {
  const u = new URL(req.url);
  let p = (u.origin + u.pathname).slice(BASE.length);
  if (req.mode === "navigate") {
    if (p === "" || p === "index") p = "index.html";
    else if (!p.includes(".") && PAGINAS.includes(p + ".html")) p += ".html";
  }
  return new URL(p, BASE).href;
}

// Uma resposta que veio por redirecionamento não pode servir uma página: copia-se para uma nova.
async function limpa(r) {
  return r.redirected ? new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
}

// A folha do Google Fonts e os ficheiros de letra latinos que ela pede (só da primeira vez).
async function guardaFontes() {
  const cache = await caches.open(FONTES);
  if (await cache.match(FONTES_URL, { ignoreVary: true })) return;
  const r = await fetch(FONTES_URL, { mode: "cors" });
  if (!r.ok) return;
  const css = await r.clone().text(), urls = [];
  for (const bloco of css.split("/* ").slice(1))
    if (/^latin(-ext)? \*\//.test(bloco)) urls.push(...(bloco.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g) || []));
  await Promise.all(urls.map(async u => { const f = await fetch(u, { mode: "cors" }); if (f.ok) await cache.put(u, f); }));
  await cache.put(FONTES_URL, r);
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
    await Promise.all(FICHEIROS.map(async f => {
      const r = await fetch(new Request(f, { cache: "reload" }));
      if (!r.ok) throw new Error(f + ": " + r.status);
      await cache.put(new URL(f, BASE).href, await limpa(r));
    }));
    await guardaFontes().catch(() => {});
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys())
      if (k.startsWith("ducado-") && k !== VERSAO && k !== FONTES) await caches.delete(k);
    await self.clients.claim();
  })());
});

// Ficheiros do site (páginas, estilo, script, imagens): primeiro a rede, para estar sempre como no
// servidor; sem rede, com o servidor em baixo ou se a rede demorar, a cópia guardada. O que chega
// da rede fica guardado (se não mudou, pela etag, não se escreve outra vez).
async function local(event) {
  const req = event.request, k = chave(req), cache = await caches.open(VERSAO);
  const copia = await cache.match(k);
  let guardar = Promise.resolve();
  // "no-cache": o browser pergunta sempre ao servidor se o ficheiro mudou (um 304 é barato), em vez de usar uma cópia
  // da sua cache HTTP que um servidor sem Cache-Control deixa ficar velha durante horas.
  const pedido = req.mode === "navigate" ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(req, { cache: "no-cache" });
  const rede = fetch(pedido).then(r => {
    const tag = r.headers.get("etag");
    if (r.ok && r.type === "basic" && !r.redirected && !(tag && copia && copia.headers.get("etag") === tag))
      guardar = cache.put(k, r.clone());
    return copia && r.status >= 500 ? copia : r;
  });
  event.waitUntil(rede.then(() => guardar, () => {}));
  if (copia) return Promise.race([rede.catch(() => copia), new Promise(ok => setTimeout(() => ok(copia), ESPERA))]);
  return rede.catch(() => semCopia(req));
}

// Sem rede e sem cópia: "/mapa/" passa a "/mapa"; outra página qualquer vai para o início.
function semCopia(req) {
  if (req.mode !== "navigate") return Response.error();
  const u = new URL(req.url);
  if (u.pathname.length > 1 && u.pathname.endsWith("/")) return Response.redirect(u.origin + u.pathname.slice(0, -1), 302);
  return chave(req) === INICIO ? Response.error() : Response.redirect(BASE, 302);
}

// Letras do Google Fonts: a cópia guardada (os ficheiros não mudam); o que falta vem da rede.
// A folha pede-se em modo cors para se saber se veio bem: uma resposta com erro nunca fica guardada.
async function fonte(event) {
  const req = event.request, cache = await caches.open(FONTES);
  const copia = await cache.match(req, { ignoreVary: true });
  if (copia) return copia;
  const r = await fetch(req.mode === "no-cors" ? new Request(req.url, { mode: "cors", credentials: "omit" }) : req).catch(() => fetch(req));
  if (r.ok) event.waitUntil(cache.put(req.url, r.clone()));
  return r;
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || (req.cache === "only-if-cached" && req.mode !== "same-origin")) return;
  const u = new URL(req.url);
  if (u.origin === location.origin) event.respondWith(local(event));
  else if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") event.respondWith(fonte(event));
});
'''
# o sw.js não se guarda a si próprio; o _headers e o _redirects são do Netlify, que os lê e não os publica
NAO_GUARDAR = ("sw.js", "_headers", "_redirects")
ficheiros = sorted(os.path.relpath(os.path.join(d, f), OUT).replace(os.sep, "/")
                   for d, _, fs in os.walk(OUT) for f in fs if not f.startswith(".") and f not in NAO_GUARDAR)
h = hashlib.sha256()
for f in ficheiros:
    h.update(f.encode() + b"\0" + open(os.path.join(OUT, f), "rb").read() + b"\0")
lista = "[\n" + ",\n".join(f'  "{f}"' for f in ficheiros) + "\n]"
sw = SW.replace("__VERSAO__", h.hexdigest()[:12]).replace("__FONTES_URL__", FONTES_URL).replace("__FICHEIROS__", lista)
open(os.path.join(OUT, "sw.js"), "w", encoding="utf-8", newline="\n").write(sw)
print("escrito sw.js", f"({len(ficheiros)} ficheiros, versão {h.hexdigest()[:12]})")
