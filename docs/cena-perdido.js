(function () {
  "use strict";
  var fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var suave = C.suave, acaso = C.acaso, cor = C.cor, BAYER = C.BAYER, VOLTA = 17, COMECO = 7.6, LARGO = 37, ALTO = 32;
  var CEU = ["0c0a26", "120f34", "1a1644", "241e56", "302868", "3e347a", "4e428a"].map(cor), LUA = ["6a5ea6", "8c80c0", "b6acdc", "dcd6f2"].map(cor);
  var PAPEL = ["5c3628", "9c6c42", "cc9f64", "ebc888", "fbe5b2"].map(cor), TINTA = { x: cor("c8302a"), r: cor("4d79ae"), s: cor("7d4c32"), a: cor("66803c") };
  var BRANCO = cor("fff6e2"), PRETO = cor("150c1c"), PELE = cor("d98e58"), PELE2 = cor("f6c890"), PALPEBRA = cor("6a4a44"), OURO = cor("ffcf5a"), SOMBRA = cor("140c22"), VERMELHO = cor("ef4a44");
  var DENTADAS = [3.6, 6.4, 9.8, 10.15, 10.5];
  var COME = [[[27, 9, 4.6], [32, 13, 5], [34, 8, 4]], [[19, 11, 4.6], [24, 16, 5.4], [30, 20, 5.6], [35, 23, 5]], [[11, 12, 5.5], [16, 19, 6], [23, 25, 6], [31, 29, 6]], [[4, 14, 6], [9, 22, 6.4], [15, 29, 6.4], [25, 31, 5]]];
  var BURRO = [[0, 7], [1.5, 6], [1.65, 0], [3.2, 1], [3.3, 2], [3.42, 3], [3.6, 4], [3.85, 5], [4, 0], [4.15, 6], [4.3, -1], [5.6, 6], [5.75, 0], [6.05, 1], [6.15, 2], [6.25, 3], [6.4, 4], [6.65, 5], [6.8, 0], [6.95, 6], [7.1, -1], [9.1, 6], [9.25, 0], [9.5, 1], [9.58, 2], [9.66, 3], [9.8, 4], [10, 3], [10.15, 4], [10.35, 3], [10.5, 4], [10.8, 5], [10.95, 0], [11.1, 6], [11.25, -1], [15.9, 7]];
  var ANDA = [[0, 0], [5.6, 0], [6, -7], [9.1, -7], [9.5, -15], [14.8, -15], [16.2, 0], [17, 0]];
  var GENTE = [[0, 0], [1.3, 3], [2.5, 0], [4.4, 3], [5.5, 0], [6.9, 3], [9.3, 0], [10.9, 4], [12, 0], [12.15, 1], [12.25, 2], [12.35, 7], [14.5, 1], [14.6, 0], [14.9, 5], [15, 6], [15.6, 5], [15.75, 0]];
  var OLHA = [[0, 0, 0], [1.2, -1, 0], [2.3, 0, -1], [3.1, 1, -1], [3.65, 0, 0], [4.3, -1, 0], [5.4, 0, -1], [6, 1, -1], [6.45, 0, 0], [6.8, -1, 0], [8.4, -1, -1], [9.2, 0, 0], [10.6, 0, 1], [12, 1, 0], [14.5, 0, 1], [15.7, 0, 0]];
  var PISCA = [0.8, 3.7, 5.2, 6.5, 9.3, 11.3, 11.55, 13.5, 15.9], LETRA = { "?": ["01110", "11011", "00011", "00110", "00100", "00000", "00100"], "!": ["11", "11", "11", "11", "00", "11", "11"] };
  var LANTERNA = ["...fff...", "..f...f..", "...bff...", "..bffff..", ".fffffff.", "..fvvvf..", "..fvvvf..", "..fvvvf..", "..fvvvf..", "..fvvvf..", ".bffffff."], FERRO = cor("2e1c26"), FERRO2 = cor("7a4a34");

  function agora(tabela, s) { for (var i = tabela.length - 1; i > 0; i--) if (s >= tabela[i][0]) return tabela[i]; return tabela[0]; }
  function entre(tabela, s) { for (var i = 1; i < tabela.length; i++) if (s < tabela[i][0]) { var a = tabela[i - 1], b = tabela[i]; return a[1] + (b[1] - a[1]) * suave(a[0], b[0], s); } return tabela[tabela.length - 1][1]; }

  function desenhaMapa() {
    var tinta = new Uint32Array(LARGO * ALTO), dente = new Uint8Array(LARGO * ALTO), i, u, v;
    function risca(u, v, c) { u = Math.round(u); v = Math.round(v); if (u >= 0 && u < LARGO && v >= 0 && v < ALTO) tinta[v * LARGO + u] = c; }
    for (v = 1; v < ALTO - 1; v++) { u = 12 + 2.6 * Math.sin(v * .33) + v * .09; risca(u, v, TINTA.r); risca(u + 1, v, TINTA.r); }
    [[4, 7], [8, 5], [20, 6]].forEach(function (p) { for (i = 0; i < 4; i++) { risca(p[0] - i, p[1] + i - 1, TINTA.s); risca(p[0] + i, p[1] + i - 1, TINTA.s); } });
    [[3, 17], [7, 15], [6, 19], [21, 25], [25, 27], [18, 27], [31, 4], [33, 27]].forEach(function (p) { risca(p[0], p[1], TINTA.a); risca(p[0] - 1, p[1] + 1, TINTA.a); risca(p[0], p[1] + 1, TINTA.a); risca(p[0] + 1, p[1] + 1, TINTA.a); risca(p[0], p[1] + 2, TINTA.s); });
    for (i = 0; i <= 26; i++) if (i % 3 < 2) { u = i / 26; risca(4 + 19 * u, 27 - 11 * u - 3.4 * Math.sin(u * 5.4), TINTA.x); }
    for (i = -2; i <= 2; i++) { risca(26 + i, 14 + i, TINTA.x); risca(26 + i, 14 - i, TINTA.x); risca(25 + i, 14 + i, TINTA.x); }
    for (v = 0; v < ALTO; v++) for (u = 0; u < LARGO; u++) {
      var d = v > 4 + 1.8 * Math.abs(Math.sin(u * .52 + 1)) ? 5 : 0;
      for (i = COME.length - 1; i >= 0; i--) if (COME[i].some(function (c) { return Math.hypot(u - c[0], v - c[1]) < c[2]; })) d = i + 1;
      if ((u === 0 || u === LARGO - 1 || v === ALTO - 1) && acaso(u * 3 + v * 7) > .66) d = 9;
      dente[v * LARGO + u] = d;
    }
    for (i = 1; i <= COME.length; i++) {
      var presos = new Uint8Array(LARGO * ALTO), pilha = []; for (u = 0; u < LARGO; u++) pilha.push(u);
      while (pilha.length) { var p = pilha.pop(), d1 = dente[p]; if (presos[p] || d1 === 9 || d1 && d1 <= i) continue; presos[p] = 1; u = p % LARGO; if (u) pilha.push(p - 1); if (u < LARGO - 1) pilha.push(p + 1); if (p >= LARGO) pilha.push(p - LARGO); if (p < LARGO * (ALTO - 1)) pilha.push(p + LARGO); }
      for (u = 0; u < dente.length; u++) if (!presos[u] && dente[u] !== 9 && (!dente[u] || dente[u] > i)) dente[u] = i;
    }
    return { tinta: tinta, dente: dente };
  }

  function Cena(bytes) {
    return C.faixa(bytes, function (F) {
      var D = F.D, W = F.W, H = F.H, NEVOA = C.nevoa(H), M = desenhaMapa(), L = [], banda = new Uint8Array(256), ceu, i, k, X0 = D.foco - 18, TOPO = 54;
      D.banda.forEach(function (d, g) { for (k = 0; k < D.tons; k++) banda[1 + g * D.tons + k] = d; });
      for (i = 0; i < 4; i++) { L.push(new Uint32Array(256)); for (k = 0; k < 256; k++) L[i][k] = C.mistura(F.pal[k], cor("675ca8"), i * 46); }
      function mede(w, h) {
        ceu = new Float32Array(w * h);
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var X = x - F.dx - D.foco + 44, Y = y + F.y0; ceu[y * w + x] = Math.max(0, Math.min(6, (Y - 14) / 9 + 2.4 * Math.exp(-Math.pow(X / 120, 2) - Math.pow((Y - 46) / 26, 2)))); }
      }
      function papel(x, y, u, v, t, aberto, comidas) {
        var d = M.dente[v * LARGO + u], o = v * LARGO + u; if (d === 9 || d && d <= comidas || v >= aberto) return;
        function falta(a, b) { if (a < 0 || b < 0 || a >= LARGO || b >= ALTO) return false; var q = M.dente[b * LARGO + a]; return q && q <= comidas; }
        var s = 3.75 - u * .028 + (u % 12 < 6 ? .3 : -.35) + .28 * Math.sin(u * .42 + t * 1.4) - (v === 16 ? .9 : 0) - (v > ALTO - 3 || u < 1 || u > LARGO - 2 ? .9 : 0), c = M.tinta[o];
        if (falta(u - 1, v) || falta(u + 1, v) || falta(u, v - 1) || falta(u, v + 1)) { F.poe(x + u, y + v, PAPEL[1]); return; }
        F.poe(x + u, y + v, c ? C.mistura(PAPEL[2], c, 214) : PAPEL[Math.max(1, Math.min(4, Math.floor(s + BAYER[(v & 3) * 4 + (u & 3)] - .5)))]);
      }
      function letra(q, x, y, c, a) {
        var g = LETRA[q]; if (a <= 0) return;
        for (var f = 0; f < 2; f++) for (var v = 0; v < g.length; v++) for (var u = 0; u < g[v].length; u++) if (g[v][u] === "1") {
          if (f) F.poe(x + u, y + v, c, a); else for (var b = -1; b < 2; b++) for (var e = -1; e < 2; e++) F.poe(x + u + e, y + v + b, SOMBRA, a * .8);
        }
      }
      function olho(x, y, gx, gy, fecha, bravo) {
        for (var v = 0; v < 3; v++) for (var u = -1; u < 2; u++) F.poe(x + u, y + v - 1, fecha ? (v === 1 ? PRETO : PELE) : BRANCO);
        if (!fecha) { F.poe(x + gx, y + gy, PRETO); if (!bravo) F.poe(x + gx, y + gy + (gy > 0 ? -1 : 1), PRETO); }
        if (bravo) { F.poe(x - 1, y - 3, PRETO); F.poe(x, y - 3, PRETO); F.poe(x + 1, y - 3, PRETO); }
      }
      function farrapo(x, y, n, t, cruz) {
        var b = Math.round(.8 * Math.sin(t * 5));
        for (var v = 0; v < n; v++) for (var u = -2; u < 3; u++) if (acaso(u * 5 + v * 11) > (v === n - 1 ? .45 : .06)) F.poe(x + u + (v > 2 ? b : 0), y + v, cruz && (u === v - 3 || u === 3 - v) && Math.abs(u) < 2 ? TINTA.x : PAPEL[u < 0 ? 4 : 3]);
      }

      function pinta(t) {
        var buf = F.buf, w = F.w, h = F.h, P = F.P, x, y, j, Y, v, u, n, d, s = (t + COMECO) % VOLTA, va = Math.floor(t * 2.3), vb = Math.floor(t * 1.5) + 90, treme = 1 + .05 * Math.sin(t * 6.1) + .04 * Math.sin(t * 9.7 + 1);
        P.set(F.pal); for (i = D.quente; i < 240; i++) P[i] = C.mistura(0xff180a14, F.pal[i], Math.max(0, Math.min(256, Math.round(238 * treme))));
        for (y = 0, j = 0; y < h; y++) {
          Y = y + F.y0; var l = F.linha(Y), lin = l * W, na = l * 256, baixa = Math.exp(-Math.pow((Y - 66) / 13, 2));
          for (x = 0; x < w; x++, j++) {
            i = F.fundo[lin + F.cols[x]]; d = banda[i]; var b = BAYER[(Y & 3) * 4 + (x & 3)];
            n = NEVOA[na + (x - F.dx + va & 255)] + NEVOA[(H - 1 - l) * 256 + (x - F.dx - vb & 255)] - 1;
            if (!i) {
              u = x - F.dx - D.foco + 52; v = Math.hypot(u, Y - 45);
              if (v < 18) { buf[j] = LUA[Math.max(0, Math.min(3, Math.floor(3.3 - (v > 16.6 ? 1.2 : 0) - 2.6 * suave(.42, .62, NEVOA[((l + 30) % H) * 256 + (Math.floor(x - F.dx + t * 1.3) & 255)]) + b - .3)))]; continue; }
              v = ceu[j] + n * 2.4 + 1.6 * suave(34, 18, v) + b - .5; buf[j] = CEU[Math.floor(Math.max(0, Math.min(6, v)))]; continue;
            }
            if (!d || i >= D.quente) { buf[j] = P[i]; continue; }
            v = Math.floor(baixa * 1.5 + n * 3.4 + b); buf[j] = L[v < 0 ? 0 : v > 3 ? 3 : v][i];
          }
        }

        var todos = s > 12.9 && s < 14.6;
        [[-88, 73], [-132, 69], [118, 71], [152, 68], [-196, 71]].forEach(function (p, k) {
          var q = (t * .7 + k * 5.3) % 11, a = todos || q < 6.5 && !(q > 3 && q < 3.2); if (!a) return;
          x = D.foco + F.dx + p[0]; n = F.claro(x); F.poe(x, p[1], 0xff6ad8f0, n); F.poe(x + 3, p[1], 0xff6ad8f0, n);
        });
        n = (t % 6.3) < .18 || todos && s > 13.9 && s < 14.1; d = todos ? 0 : (s % 5) < 1.2 ? -1 : 1;
        D.mocho.forEach(function (p) { x = Math.round(p[0]) + F.dx; y = Math.round(p[1]); for (v = -1; v < 2; v++) for (u = -1; u < 2; u++) if (!n && Math.abs(u) + Math.abs(v) < 2) F.poe(x + u, y + v, OURO); if (!n) F.poe(x + d, y, PRETO); else F.poe(x, y, PALPEBRA); });
        x = Math.round(D.lanterna[0]) + F.dx; y = Math.round(D.lanterna[1]) - LANTERNA.length; F.luz(x, y + 6, 26, cor("ffa83c"), .24 * treme);
        LANTERNA.forEach(function (r, v) { for (u = 0; u < r.length; u++) if (r[u] !== ".") F.poe(x - 4 + u, y + v, r[u] === "f" ? FERRO : r[u] === "b" ? FERRO2 : C.mistura(cor("f08a2c"), cor("ffe89a"), Math.round(190 * treme))); }); F.chama(x, y + 9, 1, 4, t * 1.2, 1); F.poe(x, y + 9, 0xffe0fcff);

        var comidas = 0, puxa = 0, kg = agora(GENTE, s)[1], kb = agora(BURRO, s)[1], mastiga = kb < 0, X = X0 + F.dx, passo = Math.round(entre(ANDA, s)); if (mastiga) kb = todos && s > 13.7 && s < 14.3 ? 7 : [8, 7, 9, 7][Math.floor(s * 4.2) % 4];
        DENTADAS.forEach(function (q, k) { if (s >= q && s < 15.75) { comidas = k + 1; if (s < q + .3) puxa = Math.floor(s * 14) % 2 ? 1 : 2; } });
        n = (s > 12.35 && s < 12.6) ? -1 : 0; F.figura("halfling", kg, P, puxa > 1 ? 1 : 0, n);
        var g = agora(OLHA, s), fecha = PISCA.some(function (q) { return s >= q && s < q + .13; });
        D.olhos[kg].forEach(function (e) { if (e[2]) olho(Math.round(e[0]) + F.dx + (puxa > 1 ? 1 : 0), Math.round(e[1]) + n, g[1], g[2], fecha && kg !== 7, kg === 7); });

        if (kg === 7) for (v = 0; v < 2; v++) for (u = 0; u < 2; u++) F.poe(Math.round(D.boca_h[0]) + F.dx + u, Math.round(D.boca_h[1]) + n + v, cor("5a1c24"));

        var aberto = s >= 15.75 ? Math.round(4 + (ALTO - 4) * suave(16, 16.8, s)) : ALTO, cai = s - 14.55, mx = X + (puxa ? puxa - 1 : 0), my = TOPO;
        if (s < 14.55 || s >= 15.75) for (v = 0; v < ALTO; v++) for (u = 0; u < LARGO; u++) papel(mx, my, u, v, t, aberto, comidas);
        else if (cai < .9) for (v = 0; v < 8; v++) for (u = 0; u < LARGO; u++) papel(mx + Math.round(3 * Math.sin(cai * 7)), my + Math.round(30 * suave(0, .9, cai) + 1.5 * Math.sin(u * .2 + cai * 9)), u, v, t, ALTO, 5);
        if (aberto < ALTO && s >= 15.75) for (v = 0; v < 4; v++) for (u = -1; u <= LARGO; u++) F.poe(mx + u, my + aberto - 3 + v, u < 0 || u === LARGO ? PAPEL[0] : PAPEL[[3, 4, 2, 1][v]]);
        if (kg !== 5 && kg !== 6) D.maos.forEach(function (p, k) { x = Math.round(p[0]) + F.dx + (puxa ? puxa - 1 : 0); for (v = 0; v < 4; v++) for (u = 0; u < 4; u++) if (!((v === 0 || v === 3) && (u === 0 || u === 3))) F.poe(x - 2 + u, TOPO - 1 + v, v === 3 || u === (k ? 3 : 0) ? PELE : PELE2); });

        var bx = passo - D.desvio, olhando = kb < 6; F.figura("burro", kb, P, bx, 0);
        D.burro[kb].forEach(function (p) { x = Math.round(p[0]) + F.dx + passo; y = Math.round(p[1]); d = olhando ? -1 : 0; for (u = -1; u < 2; u++) { F.poe(x + u, y - 1, PALPEBRA); F.poe(x + u, y, BRANCO); } F.poe(x + d, y, PRETO); if (olhando) F.poe(x + d, y + 1, PRETO); else F.poe(x, y + 1, PALPEBRA); });
        d = 0; DENTADAS.forEach(function (q, k) { if (s >= q) d = k < 2 ? Math.ceil(7 * (1 - suave(q + .9, q + 2.6, s))) : Math.ceil(7 * (1 - suave(13, 15.4, s))); }); if (s > 15.4) d = 0;
        if (d > 1) farrapo(Math.round(D.boca[kb][0]) + F.dx + passo, Math.round(D.boca[kb][1]), d, t, comidas > 1);
        DENTADAS.forEach(function (q, k) { var a = s - q; if (a > 0 && a < .9) for (var z = 0; z < 6; z++) F.poe(X + [27, 20, 13, 8, 4][k] + (acaso(z + k * 9) - .5) * 26 * a + 4, TOPO + 12 - 16 * a * acaso(z + 40) + 46 * a * a, PAPEL[2 + z % 3], 1 - suave(.6, .9, a)); });

        x = D.foco + F.dx + 11;
        if (s > 1.6 && s < 3.4) letra("?", x, 35 - Math.round(suave(1.6, 1.8, s)), OURO, suave(1.6, 1.75, s) * (1 - suave(3.2, 3.4, s)));
        if (s > 7 && s < 9.3) letra("?", x, 35 - Math.round(suave(7, 7.2, s)) + (Math.sin(t * 3) > .6 ? 1 : 0), OURO, suave(7, 7.15, s) * (1 - suave(9.1, 9.3, s)));
        if (s > 12.35 && s < 14.5) letra("!", D.foco + F.dx - 15, 36 - Math.round(suave(12.35, 12.5, s)), VERMELHO, 1 - suave(14.3, 14.5, s));
        if (s > 13.5 && s < 15.3) { d = s - 13.5; n = suave(0, .15, d) * (1 - suave(1.4, 1.8, d)); ["01010", "11111", "11111", "01110", "00100"].forEach(function (r, v) { for (u = 0; u < 5; u++) if (r[u] === "1") F.poe(D.foco + F.dx + 50 + passo + u + Math.round(Math.sin(d * 4)), 41 - Math.round(d * 4) + v, v === 1 && u === 1 ? 0xffd0c8ff : VERMELHO, n); }); }

        for (y = Math.max(0, 76 - F.y0); y < h; y++) {
          Y = y + F.y0; l = F.linha(Y); n = suave(74, 90, Y);
          for (x = 0; x < w; x++) { v = n * (NEVOA[((l * 2) % H) * 256 + (Math.floor((x - F.dx) * .6 + t * 3.2) & 255)] - .46) * 7 + BAYER[(Y & 3) * 4 + (x & 3)] - .5; if (v > .5) F.poe(x, Y, cor("5c529c"), (v > 1.3 ? .42 : .24) * F.claro(x)); }
        }
      }
      return { mede: mede, pinta: pinta };
    });
  }

  if (fora) module.exports = { Cena: Cena, escala: C.escala }; else C.arranca({ Cena: Cena, escala: C.escala, ficheiro: "cena-perdido.bin", alfa: true });
})();
