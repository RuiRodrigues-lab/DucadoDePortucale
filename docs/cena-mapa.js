(function () {
  "use strict";
  var fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var suave = C.suave, acaso = C.acaso, BAYER = C.BAYER, ANDA = 6.5, PASSO = 15.6;
  var CEU = ["161037", "1d1546", "271b55", "352465", "472f74", "5d3b80", "774a88", "93598a", "b06d88", "c98584"].map(C.cor), NUVEM = [C.cor("54387a"), C.cor("8a5686"), C.cor("c07f86")];
  var FILA = ["homem", "mula1", "mula2", "moco", "mula3", "cao"];

  function Cena(bytes) {
    return C.faixa(bytes, function (F) {
      var D = F.D, W = F.W, H = F.H, N = F.figuras.cao.q.length, tapa = F.plano(W * 60), NEVOA = C.nevoa(H), ceu, L = [], i, ESQ = D.foco - 80, DIR = D.foco + 116;
      for (i = 0; i < 4; i++) L.push(new Uint32Array(256));
      var banda = new Uint8Array(256); D.banda.forEach(function (d, g) { for (var k = 0; k < D.tons; k++) banda[1 + g * D.tons + k] = d; });
      for (i = 0; i < 4; i++) for (var k = 0; k < 256; k++) L[i][k] = C.mistura(F.pal[k], C.cor("9a7ab4"), i * 38);
      function mede(w, h) {
        ceu = new Float32Array(w * h);
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var X = x - F.dx - D.foco - 90, Y = y + F.y0; ceu[y * w + x] = Math.max(0, Math.min(9, (Y - 18) / 7.2 + 4.2 * Math.exp(-Math.pow(X / 210, 2) - Math.pow((Y - 62) / 24, 2)))); }
      }
      function visivel(X, Y) { return X > ESQ && X < DIR && (Y < 30 || Y >= 90 || !tapa[(Y - 30) * W + X]); }
      function pinta(t) {
        var buf = F.buf, w = F.w, h = F.h, x, y, j, Y, v, n, d, va = Math.floor(t * 1.1), vb = Math.floor(t * .7) + 90;
        for (y = 0, j = 0; y < h; y++) {
          Y = y + F.y0; var l = F.linha(Y), lin = l * W, na = l * 256, baixa = Math.exp(-Math.pow((Y - 68) / 8, 2)), alta = Math.exp(-Math.pow((Y - 40) / 13, 2));
          for (x = 0; x < w; x++, j++) {
            i = F.fundo[lin + F.cols[x]]; d = banda[i]; var b = BAYER[(Y & 3) * 4 + (x & 3)];
            if (!i) {
              n = NEVOA[((l * 2 + 20) % H) * 256 + (Math.floor((x - F.dx) / 2.5 + t * .9) & 255)]; v = (n - .56) * 9 * alta + b - .5;
              buf[j] = v > 0 && n > .56 ? NUVEM[Math.min(2, Math.floor(v * .8 + ceu[j] * .22))] : CEU[Math.floor(Math.max(0, Math.min(9, ceu[j] + b - .5)))]; continue;
            }
            if (!d || i >= D.quente) { buf[j] = F.pal[i]; continue; }
            n = NEVOA[na + (x - F.dx + va & 255)] + NEVOA[(H - 1 - l) * 256 + (x - F.dx - vb & 255)] - 1; v = Math.floor(baixa * 2.1 + n * 3 + b); buf[j] = L[v < 0 ? 0 : v > 3 ? 3 : v][i];
          }
        }
        for (k = 0; k < 26; k++) { x = -40 + k * 31 + Math.floor(20 * acaso(k)) + F.dx; y = 4 + Math.floor(34 * acaso(k + 50)); if (x >= 0 && x < w && y >= F.y0 && !F.fundo[F.linha(y) * W + F.cols[x]]) F.poe(x, y, 0xfff0e0e0, F.claro(x) * (.25 + .2 * Math.sin(t * (.5 + acaso(k + 9)) + k))); }
        F.poe(D.torre[0] + F.dx, D.torre[1] - 5, 0xff70c8ff, .75 + .15 * Math.sin(t * 3));
        v = (t + 22) % 46; if (v < 34) for (k = 0; k < 3; k++) { x = D.foco + F.dx + 120 - v * 7 + k * 9 + (k === 1 ? 2 : 0); y = 42 - v * .25 + (k === 1 ? -4 : k * 1.5) + Math.sin(t * .6 + k); n = F.claro(x) * suave(0, 2, v) * (1 - suave(31, 34, v)); d = Math.sin(t * 7 + k * 2) > -.2 ? 1 : -1; F.poe(x, y, 0xff2c1020, n); F.poe(x - 1, y - (d > 0 ? 1 : 0), 0xff2c1020, n); F.poe(x + 1, y - (d > 0 ? 1 : 0), 0xff2c1020, n); F.poe(x - 2, y - d, 0xff2c1020, n * .7); F.poe(x + 2, y - d, 0xff2c1020, n * .7); }

        var comp = D.lugar.cao - D.lugar.homem + 24, volta = DIR - ESQ + comp + 60, S = (t * ANDA + 232) % volta;
        for (k = 0; k < FILA.length; k++) {
          n = FILA[k]; var c = D.lugar[n], X = Math.round(ESQ - 12 + S - (D.lugar.cao - c)); if (X < ESQ - 24 || X > DIR + 24) continue;
          F.figura(n, Math.floor((X / PASSO * N % N + N) % N), F.pal, X - c, D.crista[Math.max(0, Math.min(W - 1, X + 2))] + 1 - D.pe, visivel);
        }
      }
      return { mede: mede, pinta: pinta };
    });
  }

  if (fora) module.exports = { Cena: Cena, escala: C.escala }; else C.arranca({ Cena: Cena, escala: C.escala, ficheiro: "cena-mapa.bin", alfa: true });
})();
