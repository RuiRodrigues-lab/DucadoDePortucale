(function () {
  "use strict";
  var TAU = Math.PI * 2, fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var suave = C.suave, acaso = C.acaso, BAYER = C.BAYER;
  var CEU = ["0b0822", "0f0b2b", "140f36", "1a1443", "221a52", "2c2162", "382a72", "46347f"].map(C.cor), SERRA = [C.cor("1f194c"), C.cor("15113a")];

  function Cena(bytes) {
    return C.faixa(bytes, function (F) {
      var atras, estrelas;
      function serra(k, n) { return n ? 71 - 3.2 * Math.sin(k / 37 + 1) - 2 * Math.sin(k / 13.7) - .8 * Math.sin(k / 5.3) : 66 - 5 * Math.sin(k / 59 + 2.4) - 2.4 * Math.sin(k / 21) - 1.1 * Math.sin(k / 8.1 + 1); }
      function mede(w, h) {
        atras = new Uint32Array(w * h); estrelas = [];
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
          var X = x - F.dx, Y = y + F.y0, n = Math.max(0, Math.min(7, (Y - 24) / 6.6 + BAYER[(Y & 3) * 4 + (x & 3)] - .5));
          atras[y * w + x] = Y > serra(X, 1) ? SERRA[1] : Y > serra(X, 0) ? SERRA[0] : CEU[Math.floor(n)];
        }
        for (var k = -400; k < 1100; k += 9) {
          var a = k + Math.floor(acaso(k) * 9), b = 2 + Math.floor(acaso(k + .5) * 58), i = (b - F.y0) * w + a + F.dx;
          if (a + F.dx >= 0 && a + F.dx < w && b >= F.y0 && b < serra(a, 0) - 3 && !F.fundo[F.linha(b) * F.W + F.cols[a + F.dx]]) estrelas.push([i, acaso(k + 7), a + F.dx]);
        }
      }
      function pinta(t) {
        var P = F.P, buf = F.buf, w = F.w, h = F.h, i, j, x, y, s, a, treme = 1 + .07 * Math.sin(t * 7.1) + .05 * Math.sin(t * 11.3 + 1) + .05 * Math.sin(t * 2.9);
        P.set(F.pal); for (i = F.D.quente; i < 256; i++) P[i] = C.mistura(0xff180a14, F.pal[i], Math.max(0, Math.min(256, Math.round(232 * treme))));
        for (y = 0, j = 0; y < h; y++) { var lin = F.linha(y + F.y0) * F.W; for (x = 0; x < w; x++, j++) { i = F.fundo[lin + F.cols[x]]; buf[j] = i ? P[i] : atras[j]; } }
        estrelas.forEach(function (e) { buf[e[0]] = C.mistura(buf[e[0]], 0xfff0dcd0, Math.round(256 * F.claro(e[2]) * (.25 + .5 * e[1]) * (.75 + .25 * Math.sin(t * (.6 + e[1]) + e[1] * 40)))); });

        s = (t + 1) % 9; F.figura("halfling", Math.round(4.5 + 4.5 * Math.sin(t * .55)), P);
        F.figura("podengo", s > 5.2 && s < 8 ? Math.round(4.5 - 4.5 * Math.cos((s - 5.2) / 2.8 * 4 * TAU)) : 0, P);
        s = (t + .9) % 11; F.figura("humano", s < 7.5 ? Math.round(4.5 - 4.5 * Math.cos(s / 7.5 * 5 * TAU)) : 0, P);
        s = (t + 6) % 17; F.figura("gigante", Math.round(9 * (suave(12, 13.1, s) - suave(15, 16.2, s))), P);

        a = F.D.foco + F.dx; F.luz(a, 80, 44, C.cor("ff8a30"), .15 * treme); F.luz(a, 80, 19, C.cor("ffd070"), .26 * treme);
        F.chama(a, 87, 10, 21, t, 5); F.faulhas(a, 72, 7, 52, t, 15, .24);
      }
      return { mede: mede, pinta: pinta };
    });
  }

  if (fora) module.exports = { Cena: Cena, escala: C.escala }; else C.arranca({ Cena: Cena, escala: C.escala, ficheiro: "cena-personagem.bin", alfa: true });
})();
