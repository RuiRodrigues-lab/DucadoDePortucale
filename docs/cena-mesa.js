(function () {
  "use strict";
  var TAU = Math.PI * 2, fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var suave = C.suave, acaso = C.acaso, BAYER = C.BAYER, LAR = 241, VIDRO = 240;
  var BRASA = ["140712", "2a0d16", "4a161a", "7a2a1c", "ac461e", "dc7428"].map(C.cor), NOITE = ["141238", "1b1a4a", "24265e", "303574", "414a8c"].map(C.cor);

  function Cena(bytes) {
    return C.faixa(bytes, function (F) {
      var D = F.D, lar = D.lar, vela = D.vela, J = D.janela, W = F.W, fundo = F.fundo;
      function noLar(x, y) { x -= F.dx; return x >= 0 && x < W && y >= 0 && y < F.H && fundo[y * W + x] === LAR; }
      function pinta(t) {
        var P = F.P, buf = F.buf, w = F.w, h = F.h, i, j, x, y, X, Y, b, s, a, k, treme = 1 + .05 * Math.sin(t * 6.3) + .04 * Math.sin(t * 10.1 + 1) + .04 * Math.sin(t * 2.7);
        P.set(F.pal); for (i = D.quente; i < VIDRO; i++) P[i] = C.mistura(0xff180a14, F.pal[i], Math.max(0, Math.min(256, Math.round(236 * treme))));
        s = (t + 20) % 53; a = s < 1.6 ? suave(0, .25, s) * (1 - suave(.3, 1.6, s)) : 0;
        for (y = 0, j = 0; y < h; y++) {
          Y = y + F.y0; var lin = F.linha(Y) * W;
          for (x = 0; x < w; x++, j++) {
            X = F.cols[x]; i = fundo[lin + X]; if (i < VIDRO) { buf[j] = P[i]; continue; }
            b = BAYER[(Y & 3) * 4 + (x & 3)];
            if (i === LAR) { k = 5.4 * treme * Math.exp(-Math.pow((X - lar[0]) / 15, 2) - Math.pow((lar[1] - 4 - Y) / 17, 2)) + .4; buf[j] = BRASA[Math.max(0, Math.min(5, Math.floor(k + b - .5)))]; continue; }
            k = 1.1 + 1.5 * (Y - J[1]) / (J[3] - J[1]) + 2.2 * a; var c = X + Math.floor((Y - J[1]) * .34), q = (Y * .9 - t * (34 + 10 * acaso(c)) + acaso(c + 9) * 40) % 17; if (q < 0) q += 17;
            if (q > 13.2) k += 1.5;
            var g = acaso(X * 1.7 + 3); if (g > .72) { q = ((t * (.9 + 2 * g) + g * 90) % 40) + J[1] - 6; if (Y <= q && Y > q - 3) k += Y > q - 1 ? 2.2 : .8; }
            buf[j] = NOITE[Math.max(0, Math.min(4, Math.floor(k + b - .5)))];
          }
        }
        x = lar[0] + F.dx; F.chama(x, lar[1] - 1, 13, 17, t, 5, noLar); F.luz(x, lar[1] - 6, 46, C.cor("ff8a30"), .10 * treme);

        s = (t + 3) % 7; F.figura("gato", s > 3.5 ? Math.round(3.5 - 3.5 * Math.cos((s - 3.5) / 3.5 * 2 * TAU)) : 0, P);
        s = (t + 4) % 13; a = suave(1, 2.2, s) - suave(7.2, 8.6, s); F.figura("velho", Math.round(7 * Math.max(0, Math.min(1, a - .24 * a * (.5 + .5 * Math.sin(t * 4.2))))), P);
        s = (t + 5) % 19; F.figura("mulher", Math.round(7 * (suave(13, 14.1, s) - suave(16, 17.2, s))), P);

        x = vela[0] + F.dx; F.luz(x, vela[1] - 3, 20, C.cor("ffc060"), .16 * treme); F.chama(x, vela[1], 2, 7, t * 1.3, 1); F.poe(x, vela[1], 0xff9ad8ff);
        F.faulhas(lar[0] + F.dx, lar[1] - 12, 8, 13, t, 4, .3);
      }
      return { pinta: pinta };
    });
  }

  if (fora) module.exports = { Cena: Cena, escala: C.escala }; else C.arranca({ Cena: Cena, escala: C.escala, ficheiro: "cena-mesa.bin", alfa: true });
})();
