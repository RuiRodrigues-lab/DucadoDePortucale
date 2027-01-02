(function () {
  "use strict";
  var CICLO = 13, ROLA = 1.7, fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var suave = C.suave, acaso = C.acaso, BAYER = C.BAYER;
  var ALGARISMOS = ["75557", "26227", "71747", "71717", "55711", "74717", "74757", "71122", "75757", "75717"];

  function Cena(bytes) {
    return C.faixa(bytes, function (F) {
      var D = F.D, N = F.figuras.dado.q.length, vela = D.vela, OURO = C.cor("ffc848"), ROXO = C.cor("b070ff");
      var P2 = new Uint32Array(256), c1 = 1 + D.dado * D.tons, c2 = 1 + D.dado2 * D.tons, q1 = D.quente + D.dado * D.tons, q2 = D.quente + D.dado2 * D.tons;
      function valor(n, d) { return n === 0 ? (d ? 5 : 9) : 1 + Math.floor(acaso(n * 2.37 + d * 17.3) * 12); }
      function numero(n, x, y, c) {
        var s = String(n), l = s.length * 4 - 1; x = Math.round(x - l / 2 + .01); y -= 2;
        for (var k = 0; k < s.length; k++) for (var v = 0; v < 5; v++) for (var u = 0; u < 3; u++) if (+ALGARISMOS[+s[k]][v] >> (2 - u) & 1) F.poe(x + k * 4 + u, y + v, c);
      }
      function pinta(t) {
        var P = F.P, buf = F.buf, w = F.w, h = F.h, i, j, x, y, k, treme = 1 + .035 * Math.sin(t * 5.3) + .03 * Math.sin(t * 9.1 + 1) + .03 * Math.sin(t * 2.1);
        P.set(F.pal); for (i = D.quente; i < 256; i++) P[i] = C.mistura(0xff180a14, F.pal[i], Math.max(0, Math.min(256, Math.round(238 * treme))));
        for (y = 0, j = 0; y < h; y++) { var lin = F.linha(y + F.y0) * F.W; for (x = 0; x < w; x++, j++) buf[j] = P[F.fundo[lin + F.cols[x]]]; }
        P2.set(P); for (k = 0; k < D.tons; k++) { P2[c1 + k] = P[c2 + k]; P2[q1 + k] = P[q2 + k]; }

        var conta = t + 3, n = Math.floor(conta / CICLO), s = conta - n * CICLO, anda = s < ROLA && n > 0, a = valor(n, 0), b = valor(n, 1);
        var dados = [0, 1].map(function (d) {
          var q = anda ? Math.max(0, Math.min(1, (s - d * .12) / (ROLA - .15))) : 1, z = q >= 1 || q <= 0 ? 0 : q < .55 ? 10 * Math.sin(q / .55 * Math.PI) : q < .83 ? 4 * Math.sin((q - .55) / .28 * Math.PI) : Math.sin((q - .83) / .17 * Math.PI);
          return { q: q, z: Math.round(z), x: Math.round((d ? 7 : -7) * Math.sin(Math.PI * Math.min(1, q * 1.1)) * (q < 1 ? 1 : 0)), k: Math.round(N * 2 * (1 - Math.pow(1 - q, 1.8))) % N };
        });
        dados.forEach(function (o, d) {
          var X = D.dados[d][0] + F.dx + o.x + 5 + (o.z >> 1), Y = D.dados[d][1] + 12, r = 17 - o.z * .3;
          for (var v = -6; v <= 6; v++) for (var u = -19; u <= 19; u++) { var e = 1 - u * u / (r * r) - v * v / 30; if (e > 0 && e * 1.6 + BAYER[(Y + v & 3) * 4 + (X + u & 3)] * .6 > .45) F.poe(X + u, Y + v, 0xff1c0c18, .5 - o.z * .012); }
        });
        var brilho = n === 0 ? 1 : suave(ROLA, ROLA + .9, s) * (1 - suave(CICLO - .6, CICLO, s)), pulsa = .8 + .2 * Math.sin(t * 1.7);
        if (a >= b) F.luz(D.dados[0][0] + F.dx, D.dados[0][1], 38, OURO, .80 * brilho * pulsa); if (b >= a) F.luz(D.dados[1][0] + F.dx, D.dados[1][1], 38, ROXO, .85 * brilho * pulsa);
        dados.forEach(function (o, d) {
          F.figura("dado", o.k, d ? P2 : P, D.dados[d][0] - D.dados[0][0] + o.x, D.dados[d][1] - D.dados[0][1] - o.z);
          if (o.q >= 1) numero(d ? b : a, D.dados[d][0] + F.dx, D.dados[d][1] - D.face, d ? 0xffffe8f8 : 0xff10204a);
        });
        x = vela[0] + F.dx; F.luz(x, vela[1] - 4, 40, C.cor("ffa848"), .13 * treme); F.luz(x, vela[1] - 4, 13, C.cor("ffe8a0"), .30 * treme); F.chama(x, vela[1], 3, 11, t, 1); F.poe(x, vela[1], 0xff805040); F.poe(x, vela[1] - 1, 0xffd09060, .7);
        for (k = 0; k < 7; k++) { i = (t * .05 + acaso(k + 2)) % 1; F.poe(x - 30 + 90 * acaso(k + 11) + 6 * Math.sin(t * .3 + k), vela[1] + 16 - 40 * i, 0xff90d8ff, .5 * Math.sin(i * Math.PI)); }
      }
      return { pinta: pinta };
    });
  }

  if (fora) module.exports = { Cena: Cena, escala: C.escala }; else C.arranca({ Cena: Cena, escala: C.escala, ficheiro: "cena-regras.bin", alfa: true });
})();
