// Service worker do site dos jogadores: guarda o site no telemóvel ou no computador para funcionar sem rede.
// GERADO por fonte/site.py: não editar à mão. A VERSAO muda sempre que muda um ficheiro de docs/;
// então o browser vai buscar tudo de novo e apaga a cópia antiga.
"use strict";
const VERSAO = "ducado-e8a9d0518780";
const FONTES = "ducado-fontes";       // as letras do Google Fonts ficam à parte: não mudam com o site
const FONTES_URL = "https://fonts.googleapis.com/css2?family=Uncial+Antiqua&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+Sans+SC:wght@500;700&display=swap";
const FICHEIROS = [
  "estilo.css",
  "favicon.ico",
  "fichas-dados.js",
  "fichas-print.css",
  "fichas.css",
  "fichas.html",
  "fichas.js",
  "gm-dados.js",
  "gm.css",
  "gm.html",
  "gm.js",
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
  "index.html",
  "lendas.html",
  "manifest.json",
  "mapa.html",
  "mesa.html",
  "personagem.html",
  "regras.html",
  "site.js"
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
