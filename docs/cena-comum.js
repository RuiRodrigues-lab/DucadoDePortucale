(function (raiz) {
  "use strict";
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(function (v) { return v / 16 + 1 / 32; });

  function suave(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function acaso(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function cor(h) { var v = parseInt(h.replace("#", ""), 16); return (255 << 24 | (v & 255) << 16 | (v >> 8 & 255) << 8 | v >> 16) >>> 0; }
  function cores(s) { var r = new Uint32Array(s.length / 6); for (var i = 0; i < r.length; i++) r[i] = cor(s.substr(i * 6, 6)); return r; }
  function mistura(a, b, n) {
    var m = 256 - n;
    return (255 << 24 | (((a & 0xff00ff) * m + (b & 0xff00ff) * n) / 256) & 0xff00ff | (((a & 0xff00) * m + (b & 0xff00) * n) / 256) & 0xff00) >>> 0;
  }

  function pinceis(buf, w, h, y0) {
    function poe(x, y, c, a) {
      x = Math.round(x); y = Math.round(y) - y0;
      if (x < 0 || y < 0 || x >= w || y >= h || a <= 0) return;
      var i = y * w + x; buf[i] = a === undefined || a >= 1 ? c : mistura(buf[i], c, Math.round(a * 256));
    }
    function luz(x, y, r, c, a) {
      if (a <= .01) return;
      x = Math.round(x); y = Math.round(y);
      for (var v = -r; v <= r; v++) for (var u = -r; u <= r; u++) {
        var d = 1 - Math.sqrt(u * u + v * v) / r; if (d <= 0) continue;
        var f = Math.floor(d * d * 6 + BAYER[(y + v & 3) * 4 + (x + u & 3)] * .9) / 6;
        if (f > 0) poe(x + u, y + v, c, f * a);
      }
    }
    return { poe: poe, luz: luz };
  }

  function abre(bytes) {
    var fim = bytes.indexOf(10), onde = fim + 1;
    return { dados: JSON.parse(new TextDecoder().decode(bytes.subarray(0, fim))), plano: function (n) { var p = bytes.subarray(onde, onde + n); onde += n; return p; } };
  }

  function nevoa(h) {
    var n = new Float32Array(256 * h);
    function r(x, y, px, s) {
      var ix = Math.floor(x), iy = Math.floor(y), u = suave(0, 1, x - ix), v = suave(0, 1, y - iy); function q(a, b) { return acaso((ix + a) % px + (iy + b) * 131 + s); }
      return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - v) + (q(0, 1) * (1 - u) + q(1, 1) * u) * v;
    }
    for (var y = 0; y < h; y++) for (var x = 0; x < 256; x++) n[y * 256 + x] = r(x / 32, y / 9, 8, 7) * .55 + r(x / 16, y / 5, 16, 77) * .3 + r(x / 8, y / 3, 32, 177) * .15;
    return n;
  }

  function escala(ch) { var k = Math.max(1, Math.ceil(ch / 88)); return k > 2 && ch / k < 72 ? k - 1 : k; }
  function poeira(X, Y, x, y, h) { return suave(h - 19, h - 2, y) > .04 + .5 * BAYER[(Y & 3) * 4 + (x & 3)] + .44 * acaso(X * 3.7 + Y * 57.3); }

  function faixa(bytes, feito) {
    var A = abre(bytes), D = A.dados, W = D.w, H = D.h, E = D.espelho, fundo = A.plano(W * H), figuras = {}, cai, cena;
    Object.keys(D.caixas).forEach(function (n) {
      var c = D.caixas[n], w = c[2] - c[0], h = c[3] - c[1], q = [];
      for (var k = 0; k < c[4]; k++) { var p = A.plano(w * h).slice(); if (k) for (var i = 0; i < p.length; i++) p[i] ^= q[k - 1][i]; q.push(p); }
      figuras[n] = { x: c[0], y: c[1], w: w, h: h, q: q };
    });
    var F = { D: D, W: W, H: H, fundo: fundo, figuras: figuras, plano: A.plano, pal: new Uint32Array(256), P: new Uint32Array(256) }; F.pal.set(cores(D.pal));
    F.coluna = function (k) { var m; if (k < 0) { m = -k % (2 * E[0]); return m > E[0] ? 2 * E[0] - m : m; } if (k >= W) { m = (k - W + 1) % (2 * E[1]); return W - 1 - (m > E[1] ? 2 * E[1] - m : m); } return k; };
    F.linha = function (Y) { return Y < 0 ? -Y : Y >= H ? H - 1 : Y; };
    F.claro = function (x) { return !F.sobre ? 1 : .15 + .85 * suave(.585, .62, x / F.w); };
    F.figura = function (n, k, P, x, y, so) {
      var f = figuras[n], q = f.q[k]; x = f.x + (x || 0); y = f.y + (y || 0);
      for (var v = 0; v < f.h; v++) { var b = y + v - F.y0; if (b < 0 || b >= F.h) continue; for (var u = 0; u < f.w; u++) { var i = q[v * f.w + u], a = x + u + F.dx; if (i && a >= 0 && a < F.w && (!so || so(x + u, y + v))) F.buf[b * F.w + a] = P[i]; } }
    };
    var CHAMA = ["5a1420", "a82a1c", "e85c1c", "ffa02c", "ffd860", "fff6c0"].map(cor);
    F.chama = function (x, y, w, h, t, linguas, so) {
      for (var v = 0; v <= h; v++) for (var u = -w; u <= w; u++) {
        var calor = 0;
        for (var j = 0; j < linguas; j++) {
          var c = linguas > 1 ? (j / (linguas - 1) * 2 - 1) * .62 : 0, alto = h * (1 - .55 * c * c) * (.78 + .22 * Math.sin(t * (4.1 + j * 1.3) + j * 2.4)), q = v / alto; if (q >= 1) continue;
          var larg = w * (linguas > 1 ? .5 : .95) * Math.pow(1 - q, .7) * (.72 + .28 * Math.sin(Math.min(1, q * 2.2) * Math.PI)), meio = c * w + Math.sin(t * (3.3 + j * .7) - v * .33 + j) * q * w * .28;
          calor = Math.max(calor, (1 - Math.abs(u - meio) / larg) * (1.15 - q));
        }
        if (calor <= .02 || so && !so(Math.round(x) + u, Math.round(y) - v)) continue;
        F.poe(x + u, y - v, CHAMA[Math.max(0, Math.min(5, Math.floor(calor * 6.4 + BAYER[(v & 3) * 4 + (u & 3)] * .9)))]);
      }
    };
    F.faulhas = function (x, y, w, h, t, n, ritmo) {
      for (var k = 0; k < n; k++) {
        var a = (t * ritmo * (.7 + .6 * acaso(k + 3)) + acaso(k + 20)) % 1, sobe = h * (.45 + .55 * acaso(k + 60));
        F.poe(x - w + 2 * w * acaso(k + 40) + (2 + 5 * a) * Math.sin(t * (.9 + .5 * acaso(k + 9)) + k * 2), y - a * sobe, a < .35 ? 0xff90e8ff : a < .7 ? 0xff40a8ff : 0xff2860e0, Math.min(1, 2.4 * (1 - a)) * Math.min(1, a * 9));
      }
    };
    function mede(w, h, comTitulo) {
      var x, y; F.w = w; F.h = h; F.sobre = comTitulo === undefined ? w / h >= 4.9 : comTitulo; F.y0 = H - D.baixo - h; F.buf = new Uint32Array(w * h); var p = pinceis(F.buf, w, h, F.y0); F.poe = p.poe; F.luz = p.luz;
      F.dx = w / h < 3.55 ? Math.round(w * .465) - D.foco : Math.round(w * .71) - (F.sobre ? D.largo : D.foco + 20);
      F.cols = new Uint16Array(w); for (x = 0; x < w; x++) F.cols[x] = F.coluna(x - F.dx);
      cai = new Uint8Array(w * h); for (y = Math.max(0, h - 19); y < h; y++) for (x = 0; x < w; x++) cai[y * w + x] = poeira(x - F.dx, y + F.y0, x, y, h) ? 1 : 0;
      if (cena.mede) cena.mede(w, h);
    }
    function pinta(t) { cena.pinta(t); var b = F.buf; for (var i = Math.max(0, F.h - 19) * F.w; i < b.length; i++) if (cai[i]) b[i] = 0; return b; }
    cena = feito(F); return { mede: mede, pinta: pinta };
  }

  function arranca(c) {
    var EN = document.documentElement.lang.slice(0, 2) === "en";
    function T(pt, en) { return EN ? en : pt; }
    var tela = document.getElementById("cena"), botao = document.getElementById("cena-pausa"), ficheiro = document.currentScript && new URL("img/" + c.ficheiro, document.currentScript.src).href;
    if (!tela || !botao || !ficheiro || !window.DecompressionStream || !window.ResizeObserver || !window.IntersectionObserver) return;
    var caixa = tela.parentNode, texto = caixa.nextElementSibling, sobre = false, ctx, cena, imagem, pedido = 0, ultimo = 0, tempo = 0, aVista = true, parada = false, densidade = 1;
    var calma = window.matchMedia("(prefers-reduced-motion: reduce)");
    try { parada = localStorage.getItem("ducado-cena") === "parada"; } catch (e) {}
    parada = parada || calma.matches;

    function pinta() { imagem.data.set(new Uint8Array(cena.pinta(tempo).buffer)); ctx.putImageData(imagem, 0, 0); }
    function mede() {
      var r = densidade = window.devicePixelRatio || 1, cw = Math.round(caixa.clientWidth * r), ch = Math.round(caixa.clientHeight * r); if (!cw || !ch) return;
      var k = c.escala(ch), w = Math.ceil(cw / k), h = Math.ceil(ch / k), antes = sobre;
      sobre = !!texto && texto.getBoundingClientRect().top < caixa.getBoundingClientRect().bottom - 20;
      if (w !== tela.width || h !== tela.height || sobre !== antes || !imagem) { tela.width = w; tela.height = h; imagem = ctx.createImageData(w, h); cena.mede(w, h, sobre); }
      tela.style.width = w * k / r + "px"; tela.style.height = h * k / r + "px";
      pinta();
    }
    function passo(agora) {
      pedido = 0; if (parada || !aVista) return;
      pedido = requestAnimationFrame(passo);
      if (agora - ultimo < 78) return;
      tempo += Math.min(.25, (agora - ultimo) / 1000); ultimo = agora;
      if ((window.devicePixelRatio || 1) !== densidade) mede(); else pinta();
    }
    function anda() { if (!pedido && !parada && aVista) { ultimo = performance.now(); pedido = requestAnimationFrame(passo); } }
    function rotulo() {
      var x = parada ? T("Pôr a cena a mexer", "Play the animation") : T("Parar a animação", "Stop the animation");
      botao.classList.toggle("parada", parada); botao.setAttribute("aria-label", x); botao.title = x;
    }
    botao.addEventListener("click", function () {
      parada = !parada; rotulo(); anda();
      try { if (parada) localStorage.setItem("ducado-cena", "parada"); else localStorage.removeItem("ducado-cena"); } catch (e) {}
    });

    fetch(ficheiro).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (b) {
      var m = new Uint8Array(b, 0, 2);
      if (m[0] !== 0x1f || m[1] !== 0x8b) return b;
      return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    }).then(function (b) {
      ctx = tela.getContext("2d", { alpha: !!c.alfa }); cena = c.Cena(new Uint8Array(b)); mede();
      caixa.classList.add("viva"); botao.hidden = false; rotulo();
      new ResizeObserver(mede).observe(caixa);
      new IntersectionObserver(function (x) { aVista = x[x.length - 1].isIntersecting; anda(); }).observe(caixa);
      anda();
    }).catch(function () {});
  }

  var COMUM = { BAYER: BAYER, suave: suave, acaso: acaso, cor: cor, cores: cores, mistura: mistura, pinceis: pinceis, abre: abre, nevoa: nevoa, escala: escala, faixa: faixa, arranca: arranca };
  if (typeof module !== "undefined" && module.exports) module.exports = COMUM; else raiz.DUCADO_CENA = COMUM;
})(this);
