"use strict";
const VERSAO = "ducado-a8bc7c2731f3";
const FICHEIROS = [
  "cena-comum.js",
  "cena-lendas.js",
  "cena-mapa.js",
  "cena-mesa.js",
  "cena-personagem.js",
  "cena-regras.js",
  "cena.js",
  "en/fichas-dados.js",
  "en/fichas.html",
  "en/gm.html",
  "en/index.html",
  "en/lendas.html",
  "en/manifest.json",
  "en/mapa.html",
  "en/mesa.html",
  "en/personagem.html",
  "en/pregeradas.html",
  "en/pregeradas/1-trastamiro-ducado.json",
  "en/pregeradas/2-mendo-ducado.json",
  "en/pregeradas/3-loba-ducado.json",
  "en/pregeradas/4-zuleima-ducado.json",
  "en/pregeradas/5-froila-ducado.json",
  "en/pregeradas/6-marina-ducado.json",
  "en/procura-dados.js",
  "en/regras.html",
  "estilo.css",
  "favicon.ico",
  "fichas-dados.js",
  "fichas-print.css",
  "fichas.css",
  "fichas.html",
  "fichas.js",
  "fontes/OFL-alegreya-sans.txt",
  "fontes/OFL-uncial-antiqua.txt",
  "fontes/alegreya-sans-400-italic-latin.woff2",
  "fontes/alegreya-sans-400-latin-ext.woff2",
  "fontes/alegreya-sans-400-latin.woff2",
  "fontes/alegreya-sans-500-latin.woff2",
  "fontes/alegreya-sans-700-latin.woff2",
  "fontes/alegreya-sans-sc-500-latin.woff2",
  "fontes/alegreya-sans-sc-700-latin.woff2",
  "fontes/uncial-antiqua-400-latin.woff2",
  "gm-dados.js",
  "gm.css",
  "gm.html",
  "gm.js",
  "img/cena-largo.webp",
  "img/cena-lendas-largo.webp",
  "img/cena-lendas-tablet.webp",
  "img/cena-lendas-telemovel.webp",
  "img/cena-lendas-ultralargo.webp",
  "img/cena-lendas.bin",
  "img/cena-mapa-largo.webp",
  "img/cena-mapa-tablet.webp",
  "img/cena-mapa-telemovel.webp",
  "img/cena-mapa-ultralargo.webp",
  "img/cena-mapa.bin",
  "img/cena-mesa-largo.webp",
  "img/cena-mesa-tablet.webp",
  "img/cena-mesa-telemovel.webp",
  "img/cena-mesa-ultralargo.webp",
  "img/cena-mesa.bin",
  "img/cena-personagem-largo.webp",
  "img/cena-personagem-tablet.webp",
  "img/cena-personagem-telemovel.webp",
  "img/cena-personagem-ultralargo.webp",
  "img/cena-personagem.bin",
  "img/cena-portatil.webp",
  "img/cena-regras-largo.webp",
  "img/cena-regras-tablet.webp",
  "img/cena-regras-telemovel.webp",
  "img/cena-regras-ultralargo.webp",
  "img/cena-regras.bin",
  "img/cena-telemovel.webp",
  "img/cena.bin",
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
  "img/mapa-ducado-en.webp",
  "img/mapa-ducado.webp",
  "img/pregeradas/froila.webp",
  "img/pregeradas/loba.webp",
  "img/pregeradas/marina.webp",
  "img/pregeradas/mendo.webp",
  "img/pregeradas/trastamiro.webp",
  "img/pregeradas/zuleima.webp",
  "img/qr-en.svg",
  "img/qr.svg",
  "index.html",
  "lendas.html",
  "manifest.json",
  "mapa.html",
  "mesa.html",
  "personagem.html",
  "pregeradas.html",
  "pregeradas/1-trastamiro-ducado.json",
  "pregeradas/2-mendo-ducado.json",
  "pregeradas/3-loba-ducado.json",
  "pregeradas/4-zuleima-ducado.json",
  "pregeradas/5-froila-ducado.json",
  "pregeradas/6-marina-ducado.json",
  "procura-dados.js",
  "procura.js",
  "regras.html",
  "site.js"
];
const PAGINAS = FICHEIROS.filter(f => f.endsWith(".html"));
const BASE = self.registration.scope;
const INICIO = new URL("index.html", BASE).href, INICIO_EN = new URL("en/index.html", BASE).href;
const ESPERA = 3000;

function chave(req) {
  const u = new URL(req.url);
  let p = (u.origin + u.pathname).slice(BASE.length);
  if (req.mode === "navigate") {
    if (p === "" || p.endsWith("/")) p += "index.html";
    else if (!p.includes(".") && PAGINAS.includes(p + ".html")) p += ".html";
    else if (!p.includes(".") && PAGINAS.includes(p + "/index.html")) p += "/index.html";
  }
  return new URL(p, BASE).href;
}

async function limpa(r) {
  return r.redirected ? new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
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
    for (const k of await caches.keys())
      if (k.startsWith("ducado-") && k !== VERSAO) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function local(event) {
  const req = event.request, k = chave(req), u = new URL(req.url);
  if (req.mode === "navigate" && k.endsWith("/index.html") && !u.pathname.endsWith("/") && !u.pathname.endsWith(".html"))
    return Response.redirect(u.origin + u.pathname + "/" + u.search, 302);
  const cache = await caches.open(VERSAO), copia = await cache.match(k);
  if (copia && req.destination === "font") return copia;
  let guardar = Promise.resolve();
  const pedido = req.mode === "navigate" ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(req, { cache: "no-cache" });
  const rede = fetch(pedido).then(r => {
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

function semCopia(req) {
  if (req.mode !== "navigate") return Response.error();
  const u = new URL(req.url), k = chave(req);
  if (k === INICIO || k === INICIO_EN) return Response.error();
  if (u.pathname.length > 1 && u.pathname.endsWith("/")) return Response.redirect(u.origin + u.pathname.slice(0, -1), 302);
  return Response.redirect(k.startsWith(BASE + "en/") ? BASE + "en/" : BASE, 302);
}

self.addEventListener("fetch", event => {
  const req = event.request, u = new URL(req.url);
  if (req.method !== "GET" || (req.cache === "only-if-cached" && req.mode !== "same-origin")) return;
  if (u.origin === location.origin && !u.pathname.endsWith(".pdf")) event.respondWith(local(event));
});
