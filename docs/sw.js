// Service worker do site dos jogadores: guarda o site no telemóvel ou no computador para funcionar sem rede.
// GERADO por fonte/site.py: não editar à mão. A VERSAO muda sempre que muda um ficheiro de docs/;
// então o browser pergunta ao servidor por cada ficheiro, descarrega só os que mudaram e apaga a cópia antiga.
"use strict";
const VERSAO = "ducado-046d4029fd5d";
const FICHEIROS = [
  "estilo.css",
  "favicon.ico",
  "fichas-dados.js",
  "fichas-print.css",
  "fichas.css",
  "fichas.html",
  "fichas.js",
  "fontes/OFL-alegreya-sans.txt",
  "fontes/OFL-uncial-antiqua.txt",
  "fontes/alegreya-sans-400-italic-latin-ext.woff2",
  "fontes/alegreya-sans-400-italic-latin.woff2",
  "fontes/alegreya-sans-400-latin-ext.woff2",
  "fontes/alegreya-sans-400-latin.woff2",
  "fontes/alegreya-sans-500-latin-ext.woff2",
  "fontes/alegreya-sans-500-latin.woff2",
  "fontes/alegreya-sans-700-latin-ext.woff2",
  "fontes/alegreya-sans-700-latin.woff2",
  "fontes/alegreya-sans-sc-500-latin-ext.woff2",
  "fontes/alegreya-sans-sc-500-latin.woff2",
  "fontes/alegreya-sans-sc-700-latin-ext.woff2",
  "fontes/alegreya-sans-sc-700-latin.woff2",
  "fontes/uncial-antiqua-400-latin-ext.woff2",
  "fontes/uncial-antiqua-400-latin.woff2",
  "gm-dados.js",
  "gm.css",
  "gm.html",
  "gm.js",
  "google714248eed761958e.html",
  "img/dominios/arcana.png",
  "img/dominios/blade.png",
  "img/dominios/bone.png",
  "img/dominios/codex.png",
  "img/dominios/dread.png",
  "img/dominios/grace.png",
  "img/dominios/midnight.png",
  "img/dominios/sage.png",
  "img/dominios/splendor.png",
  "img/dominios/valor.png",
  "img/icone-180.png",
  "img/icone-192.png",
  "img/icone-512.png",
  "img/mapa-ducado.png",
  "img/partilha.jpg",
  "img/pregeradas/froila.jpg",
  "img/pregeradas/loba.jpg",
  "img/pregeradas/marina.jpg",
  "img/pregeradas/mendo.jpg",
  "img/pregeradas/trastamiro.jpg",
  "img/pregeradas/zuleima.jpg",
  "index.html",
  "lendas.html",
  "manifest.json",
  "mapa.html",
  "mesa.html",
  "personagem.html",
  "pregeradas.html",
  "pregeradas/1-trastamiro-ducado.json",
  "pregeradas/1-trastamiro-ducado.pdf",
  "pregeradas/2-mendo-ducado.json",
  "pregeradas/2-mendo-ducado.pdf",
  "pregeradas/3-loba-ducado.json",
  "pregeradas/3-loba-ducado.pdf",
  "pregeradas/4-zuleima-ducado.json",
  "pregeradas/4-zuleima-ducado.pdf",
  "pregeradas/5-froila-ducado.json",
  "pregeradas/5-froila-ducado.pdf",
  "pregeradas/6-marina-ducado.json",
  "pregeradas/6-marina-ducado.pdf",
  "regras.html",
  "robots.txt",
  "site.js",
  "sitemap.xml"
];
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

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
    // "no-cache": o servidor confirma cada ficheiro (pela etag); o que não mudou vem da cache HTTP do browser
    // (um 304, sem descarregar outra vez os ~3 MB do site a cada versão nova).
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

// Tudo o que o site usa é do próprio site (as letras incluídas): o que é de fora não passa por aqui.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || (req.cache === "only-if-cached" && req.mode !== "same-origin")) return;
  if (new URL(req.url).origin === location.origin) event.respondWith(local(event));
});
