(function () {
  "use strict";
  var CICLO = 30;
  var fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var BAYER = C.BAYER, suave = C.suave, acaso = C.acaso, cor = C.cor, cores = C.cores, mistura = C.mistura;

  var VULTOS = [[415, 42, -1, "ffd35a", 13, 2, 1], [563, 18, 0, "ffb84a", 17, 2, 1], [453, 18, 0, "ff9a5a", 23, 4, 0], [612, 38, 1, "b8f06a", 15, 2, 1], [347, 36, 1, "b8f06a", 19, 2, 0], [645, 45, -1, "ffd35a", 16, 2, 1], [262, 44, 1, "ffb84a", 21, 2, 1], [725, 37, -1, "ff9a5a", 18, 2, 0], [114, 42, -1, "ff9a5a", 20, 2, 0], [48, 45, 1, "ffd35a", 23, 2, 1]];
  var FOGACHOS = [[386, 52, 0], [626, 52, 2.1], [500, 15, 3.3], [268, 48, 4.4], [60, 50, 1.2]];
  function continua(k) { return k < 30 ? 338 - (30 - k) % 308 : k > 736 ? 661 + (k - 736) % 75 : k; }

  function linha(Y) { return Y < 0 ? 12 - Math.abs(12 + Y % 24) : Y; }

  function Cena(bytes) {
    var aberto = C.abre(bytes), D = aberto.dados, plano = aberto.plano, W = D.w, H = D.h, cx = D.caixa, CW = cx[2] - cx[0], CH = cx[3] - cx[1], S = D.sombra, i, j, k, x, y;
    var frio = plano(W * H), quente = plano(W * H);
    function fitas(n, tam) { var r = []; for (var k = 0; k < n; k++) { var p = plano(tam).slice(); if (k) for (var i = 0; i < tam; i++) p[i] ^= r[k - 1][i]; r.push(p); } return r; }
    var moura = fitas(D.n, CW * CH), donzela = fitas(D.n, S[2] * S[3]), serpente = plano(S[2] * S[3]), muro = plano(S[2] * S[3]);
    var pal = new Uint32Array(256), agua = D.agua.map(cores), ceu = cores(D.ceu); pal.set(cores(D.pal));
    var banda = new Uint8Array(256).fill(4); banda[0] = 3; D.banda.forEach(function (d, g) { for (var k = 0; k < D.tons; k++) banda[1 + g * D.tons + k] = d; });

    var NEVOA = C.nevoa(H);
    var w = 0, h = 0, sobre = false, y0, dx, buf, poe, luz, coluna, ceuA, fundir, LUT = [];
    for (i = 0; i < 8; i++) LUT.push(new Uint32Array(256));
    var BRUMA = ["3a3290", "4a3fa0", "584db0", "6c62c0", "8078cc", "9a98dc", "b6bcee"].map(cor), FORCA = [0, 24, 48, 74, 102, 130, 156];

    function mede(nw, nh, comTitulo) {
      w = nw; h = nh; sobre = comTitulo === undefined ? w / h >= 4.9 : comTitulo; y0 = Math.min(H - h, 12); buf = new Uint32Array(w * h); var p = C.pinceis(buf, w, h, y0); poe = p.poe; luz = p.luz;
      dx = Math.round(w * (w / h < 3.55 ? .465 : .71)) - D.foco;
      coluna = new Uint16Array(w); ceuA = new Uint8Array(w * h); fundir = new Uint8Array(w * h);
      for (x = 0; x < w; x++) coluna[x] = continua(x - dx);
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        var Y = y + y0, b = BAYER[(Y & 3) * 4 + (x & 3)], sx = (x - dx - 578) * .5, sy = Y - 4;
        ceuA[y * w + x] = Math.max(0, Math.min(13, 4.6 + 4.2 * Math.exp(-Math.pow((Y - 46) / 19, 2)) + 3.4 * Math.exp(-Math.sqrt(sx * sx + sy * sy) / 34) + b - .5));
        fundir[y * w + x] = suave(h - 19, h - 2, y) > .04 + .5 * b + .44 * acaso((x - dx) * 3.7 + Y * 57.3) ? 1 : 0;
      }
    }

    function pinta(t) {
      var c = t % CICLO, a, u, v, d, n, m;
      var P = LUT[0], treme = 1 + .05 * Math.sin(t * 2.3) + .03 * Math.sin(t * 5.9 + 1), passo = Math.floor(t * 4), forte = Math.round(232 * treme);
      P.set(pal); P[0] = ceu[6];
      for (i = D.quente; i < D.agua0; i++) P[i] = mistura(0xff180a14, pal[i], Math.min(256, forte));
      for (k = 0; k < 3; k++) for (i = 0; i < 16; i++) P[D.agua0 + 16 * k + i] = agua[k][D.onda[(i + passo) & 15]];
      for (k = 1; k < 7; k++) for (i = 0; i < 256; i++) LUT[k][i] = mistura(P[i], BRUMA[k], FORCA[k]);
      for (i = 0; i < 256; i++) LUT[7][i] = mistura(pal[i], 0xff260a14, 190);
      var va = Math.floor(t * 2.4), vb = Math.floor(t * 1.5) + 90, raio = new Float32Array(w + h);
      for (i = 0; i < w + h; i++) { a = i - dx; raio[i] = Math.max(0, .6 * Math.sin(a / 21 + .5 * Math.sin(t * .13)) + .55 * Math.sin(a / 8.7 + 1 + t * .05) + .05) * (.8 + .2 * Math.sin(t * .4 + a / 40)) * (.45 + .55 * Math.exp(-Math.pow((a - 560) / 190, 2))); }
      for (y = 0; y < h; y++) {
        var Y = y + y0, l = linha(Y), lin = l * W, na = l * 256, nb = (H - 1 - l) * 256,
             baixa = Math.exp(-Math.pow((Y - 50) / 13, 2)), rente = Math.exp(-Math.pow((Y - 74) / 6, 2)), desce = 3.4 * (1 - Y / 96);
        for (x = 0, j = y * w; x < w; x++, j++) {
          i = quente[lin + coluna[x]]; d = banda[i];
          if (d === 4) { buf[j] = P[i]; continue; }
          n = NEVOA[na + (x + va & 255)] + NEVOA[nb + (x - vb & 255)] - 1;
          v = d === 0 ? rente * (.7 + n * 2.6) - .3 : (d === 1 ? -.6 : d === 2 ? -.3 : -.1) + baixa * (d === 1 ? .9 : 1.5) + n * 3.2 + raio[x + (l >> 1)] * desce * (d === 1 ? .6 : 1);
          k = Math.floor(v + BAYER[(Y & 3) * 4 + (x & 3)]); k = k < 0 ? 0 : k > 6 ? 6 : k;
          buf[j] = i ? LUT[k][i] : k ? mistura(ceu[ceuA[j]], BRUMA[k], FORCA[k]) : ceu[ceuA[j]];
        }
      }

      function longe(x, y, cr, f) { x = Math.round(x); y = Math.round(y); if (x < 0 || x >= w || y < y0 || y >= y0 + h) return; var b = banda[quente[linha(y) * W + coluna[x]]]; if (b > 0 && b < 4) poe(x, y, cr, f); }
      function claro(x) { return !sobre ? 1 : .15 + .85 * suave(.585, .62, x / w); }
      for (k = 0; k < FOGACHOS.length; k++) {
        m = FOGACHOS[k]; u = m[0] + dx + 20 * Math.sin(t * .17 + m[2]) + 4 * Math.sin(t * .8 + k); v = m[1] + (m[1] < 20 ? 2 : 5) * Math.sin(t * .31 + m[2] * 2); a = (.4 + .6 * suave(-.6, .4, Math.sin(t * .43 + m[2]))) * claro(u);
        for (y = -8; y <= 8; y++) for (x = -8; x <= 8; x++) { d = 1 - Math.sqrt(x * x + y * y) / 8.5; if (d > 0) { n = Math.floor(d * d * 5 + BAYER[(Math.round(v) + y & 3) * 4 + (Math.round(u) + x & 3)] * .9) / 5; if (n) longe(u + x, v + y, 0xffc0e05f, n * .55 * a); } }
        longe(u, v, 0xfff4fff0, a); longe(u, v - 1, 0xffdcffc8, a); longe(u + (Math.sin(t * 6 + k) > 0 ? 1 : 0), v - 2, 0xffc8f08c, a * .8); longe(u - 1, v, 0xffd0f4a0, a * .6); longe(u + 1, v, 0xffd0f4a0, a * .6);
      }
      VULTOS.forEach(function (o, k) {
        var conta = t + 9 + k * 5.3, s = conta % o[4], dur = 6 + acaso(k) * 2; if (s > dur) return;
        var e = suave(0, .9, s) * (1 - suave(dur - .7, dur, s)), cr = cor(o[3]), corpo = 0xff2e0d12, X = o[0] + dx + Math.round(o[2] * (-6 + 11 * e)), Y = o[1] + (o[2] ? 0 : Math.round(9 - 9 * e)), olha = s > 3 && s < 4.4 ? 1 : 0;
        if (X < 6 || X > w - 7) return;
        for (var y = -5; y <= 20; y++) for (var x = -5; x <= 5; x++) if (y < 1 ? x * x / 26 + y * y / 26 <= 1 : Math.abs(x) <= (y < 4 ? 4 : 5) && BAYER[(Y + y & 3) * 4 + (X + x & 3)] > (y - 8) / 12) longe(X + x, Y + y, corpo, 1);
        if (o[6]) { longe(X - 4, Y - 6, corpo, 1); longe(X - 4, Y - 5, corpo, 1); longe(X + 4, Y - 6, corpo, 1); longe(X + 4, Y - 5, corpo, 1); longe(X - 3, Y - 5, corpo, 1); longe(X + 3, Y - 5, corpo, 1); }
        if (e < .8) return;
        var br = claro(X);
        var fecha = s > dur - .8 || Math.abs(s - 2.1) < .1 || Math.abs(s - 2.5) < .08 || Math.abs(s - 4.9) < .1;
        for (var l = 0; l < 2; l++) {
          u = X - 3 + l * 4 + olha; v = Y - 1; m = fecha ? .4 * br : br;
          longe(u, v, cr, m); longe(u + 1, v, cr, m); if (!fecha) { longe(u, v - 1, cr, .6 * br); longe(u + 1, v - 1, cr, .6 * br); }
          if (o[5] > 2) longe(X - 2 + l * 3 + olha, v - 3, cr, m);
        }
      });

      var pente = t % 5.6, pos = pente < .7 ? 0 : pente < 3.2 ? suave(.7, 3.2, pente) : pente < 3.8 ? 1 : 1 - suave(3.8, 5.6, pente), f = Math.round(pos * (D.n - 1));
      var bicha = c < 15 ? 1 - suave(6, 7.6, c) : suave(20, 21.6, c), sd = donzela[f], L7 = LUT[7];
      for (y = 0; y < S[3]; y++) {
        v = y + S[1]; if (v < y0 || v >= y0 + h) continue;
        var vai = Math.round(bicha * 2.2 * Math.sin(t * 1.25 - y * .11) * (1 - y / S[3])), treme2 = Math.sin(t * 2.3 + y * .4) * .35;
        for (x = 0; x < S[2]; x++) {
          i = y * S[2] + x; if (!muro[i]) continue; u = x + vai; if (u < 0 || u >= S[2]) continue;
          d = serpente[y * S[2] + u] * bicha + sd[i] * (1 - bicha) - S[4] + treme2; u = x + S[0] + dx;
          if (u >= 0 && u < w && d + (BAYER[(v & 3) * 4 + (u & 3)] - .5) * 2.2 > 0) buf[(v - y0) * w + u] = L7[frio[v * W + x + S[0]]];
        }
      }
      if (bicha > .97) {
        vai = Math.round(2.2 * Math.sin(t * 1.25 - .8) * .85); u = S[0] + dx - vai; poe(u + 19, S[1] + 7, 0xff5ab4f0); poe(u + 20, S[1] + 7, 0xff3c7ec8, .8);
        k = t % 2.7; if (k > .9 && k < 1.5) for (i = 0, m = k < 1.0 || k > 1.4 ? 2 : 5; i < m; i++) { poe(u + 10 - i, S[1] + 11 + (i >> 1), 0xff2a0c1c); if (i > 2) poe(u + 10 - i, S[1] + 9 + i - 3 + (k * 20 & 1), 0xff2a0c1c); }
      }

      var fig = moura[f];
      for (y = 0; y < CH; y++) { v = y + cx[1] - y0; if (v < 0 || v >= h) continue; for (x = 0; x < CW; x++) { k = fig[y * CW + x]; u = x + cx[0] + dx; if (k && u >= 0 && u < w) buf[v * w + u] = P[k]; } }
      m = D.pente[f]; a = Math.max(0, Math.sin(t * 3.1)) * (pente > .5 && pente < 3.4 ? 1 : .3); poe(m[0] + dx, m[1], 0xfff0ffff, a); poe(m[0] + dx + 1, m[1], 0xffb0f0ff, a * .5); poe(m[0] + dx, m[1] - 1, 0xffb0f0ff, a * .4);

      var ax = D.foco - 21 + dx; luz(ax, 62, 34, cor("ff9a3a"), .20 * treme); luz(ax, 66, 15, cor("ffe08a"), .30 * treme);
      for (k = 0; k < 9; k++) { a = (t * (.10 + .05 * acaso(k)) + acaso(k + 20)) % 1; poe(ax - 15 + 30 * acaso(k + 40) + 3 * Math.sin(t * .9 + k * 2), 66 - a * (26 + 18 * acaso(k + 60)), 0xff8ce6ff, Math.sin(a * Math.PI) * .8); }
      k = t % 3.1; if (k < .5) poe(ax, 46 + 62 * k * k, 0xffd8f8ff, .9); else if (k < 1.5) { a = (k - .5); for (i = -1; i <= 1; i += 2) { u = a * 13; poe(ax + i * u, 64, 0xffd8ffff, 1 - a); poe(ax + i * (u - 1), 64, 0xffb0f0ff, .6 - a * .6); poe(ax + i * u * .7, 62, 0xffd8ffff, .8 - a * .8); poe(ax + i * u * .7, 66, 0xffd8ffff, .8 - a * .8); } }

      for (i = Math.max(0, h - 19) * w, j = w * h; i < j; i++) if (fundir[i]) buf[i] = 0;
      return buf;
    }
    return { mede: mede, pinta: pinta };
  }

  if (fora) module.exports = { Cena: Cena, escala: C.escala }; else C.arranca({ Cena: Cena, escala: C.escala, ficheiro: "cena-lendas.bin", alfa: true });
})();
