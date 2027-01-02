(function () {
  "use strict";
  var TAU = Math.PI * 2, CICLO = 104;
  var fora = typeof module !== "undefined" && module.exports, C = fora ? require("./cena-comum.js") : window.DUCADO_CENA;
  if (!C) return;
  var BAYER = C.BAYER, suave = C.suave, acaso = C.acaso, cor = C.cor, cores = C.cores, mistura = C.mistura;

  var BARCA = ["........m........", "...ssSSssSSss....", "...ssSSssSSsss...", "...ssSSssSSsss...", "...ssSSssSSsss...", "....sSSssSSss....", "....sSSssSSss....",
    "........m........", "........m..p.....", "H..p....m..p....H", "hHHHHHHHHHHHHHHh.", ".hhhhhhhhhhhhhh..", "..hhhhhhhhhhhh..."];
  var CEGONHA = ["..b..", "bbb..", ".bb..", ".bbp.", "..r..", "..r.."];
  var TINTA = { h: ["2a1028", "0b0b24"], H: ["8f4d39", "343a70"], m: ["4a2434", "1a1a44"], s: ["ffe0a8", "98a2d6"], S: ["d4503c", "62508c"], p: ["241030", "0b0b24"], b: ["ffeed2", "c3ccf0"], r: ["c8504a", "6a5088"] };
  Object.keys(TINTA).forEach(function (k) { TINTA[k] = TINTA[k].map(cor); });

  function Cena(bytes) {
    var aberto = C.abre(bytes), D = aberto.dados, plano = aberto.plano;
    var F = D.fundo, P = D.frente, N = D.nuvens, i, k;
    var fundo = [plano(F.w * F.h), plano(F.w * F.h)], nuvens = N.h.map(function (h) { return [plano(N.w * h), plano(N.w * h)]; });
    var PH = F.h - P.topo, base = [plano(P.w * PH), plano(P.w * PH)], cx = P.caixa, CW = cx[2] - cx[0], CH = cx[3] - cx[1], quadros = [];
    for (k = 0; k < P.n; k++) {
      var q = [plano(CW * CH).slice(), plano(CW * CH).slice()];
      for (var z = 0; z < 2; z++) for (i = 0; i < CW * CH; i++) q[z][i] ^= k ? quadros[k - 1][z][i] : base[z][(cx[1] - P.topo + (i / CW | 0)) * P.w + cx[0] + i % CW];
      quadros.push(q);
    }
    var ceu = D.ceu.map(cores), cn = D.cn.map(cores), pp = D.pp.map(cores), agua = D.agua.map(function (x) { return x.map(cores); });
    var pf = D.pf.map(function (s) { var r = new Uint32Array(256); r.set(cores(s)); return r; });
    var w = 0, h = 0, y0, dx, px, buf, poe, luz, ceuA, ceuB, fundir, estrelas, coluna, noite = 0, FUNDO_PAG = cor("120c1f");

    function mede(nw, nh) {
      w = nw; h = nh; y0 = F.h - h; buf = new Uint32Array(w * h); var p = C.pinceis(buf, w, h, y0); poe = p.poe; luz = p.luz;
      dx = Math.round(Math.max(Math.min(w * .69, w - 150), w + F.vila - F.w)) - F.vila; px = w - P.w;
      ceuA = new Uint8Array(w * h); ceuB = new Uint8Array(w * h); fundir = new Uint8Array(w * h);
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var Y = y + y0, d = (BAYER[(Y & 3) * 4 + (x & 3)] - .5) * .5, v = Math.pow(Math.min(1, Y / F.hor), 1.35), sx = (x - F.sol - dx) * .62, sy = (Y - F.hor + 8) * 1.15;
        ceuA[y * w + x] = Math.max(0, Math.min(13, v * 9.2 + 5.5 * Math.exp(-Math.sqrt(sx * sx + sy * sy) / 42) + d));
        ceuB[y * w + x] = Math.max(0, Math.min(13, v * 9.5 + d));
        var b = Math.max(0, (y - h + 24) / 24);
        fundir[y * w + x] = Math.max(0, Math.min(4, Math.floor(Math.pow(b, 1.5) * 4.6 + d * 1.9)));
      }
      coluna = new Uint16Array(w); for (x = 0; x < w; x++) { b = Math.abs(x - dx); coluna[x] = x >= dx ? b : 200 - Math.abs(200 - b % 400); }
      estrelas = [];
      for (var i = 0; i < w * h / 420; i++) estrelas.push([acaso(i) * w | 0, Math.pow(acaso(i + 500), 1.3) * (F.hor - y0 - 12) | 0, acaso(i + 900) * TAU, acaso(i + 1300)]);
    }

    function figura(f, x, y, vira) {
      for (var v = 0; v < f.length; v++) for (var u = 0; u < f[v].length; u++) {
        var l = TINTA[f[v][vira ? f[v].length - 1 - u : u]]; if (l) poe(x + u, y + v, mistura(l[0], l[1], noite));
      }
    }
    function tom(a, b) { return mistura(cor(a), cor(b), noite); }

    var A = new Uint32Array(256), B = new Uint32Array(256);
    function paletas(t, n) {
      A.set(pf[0]); B.set(pf[1]);
      var passo = Math.floor(t * 5);
      for (var c = 0; c < 4; c++) for (var f = 0; f < 16; f++) {
        var o = D.onda[(f + passo) & 15], i = F.agua + 16 * c + f; A[i] = agua[0][c][o]; B[i] = agua[1][c][o];
      }
      F.janelas.forEach(function (j, k) {
        var a = Math.round(256 * suave(.25 + k * .17, .4 + k * .17, n)); A[j] = B[j] = mistura(pf[0][j], pf[1][j], a);
      });
    }

    var FUMO = [[472, 113], [523, 112], [466, 149], [512, 143]];
    var FOGACHOS = [[536, 166], [556, 178], [571, 160], [590, 170], [432, 186], [520, 190], [608, 164]];

    function pinta(t) {
      var c = t % CICLO, n = suave(24, 42, c) - suave(84, 99, c), x, y, i, j, k, a; noite = Math.round(n * 256);
      paletas(t, n);
      var hor = F.hor - y0, sx = F.sol + dx, lim = Math.min(h, hor + 2);
      for (i = 0, j = lim * w; i < j; i++) buf[i] = noite === 0 ? ceu[0][ceuA[i]] : noite === 256 ? ceu[1][ceuB[i]] : mistura(ceu[0][ceuA[i]], ceu[1][ceuB[i]], noite);
      if (n > .3) {
        for (i = 0; i < estrelas.length; i++) {
          var e = estrelas[i]; a = (n - .3) / .7 * (.55 + .45 * Math.sin(t * 1.7 + e[2])) * (e[3] > .8 ? 1 : .62);
          poe(e[0], e[1] + y0, 0xffffeef4, a);
          if (e[3] > .95) { a *= .4; poe(e[0] - 1, e[1] + y0, 0xffffd8d0, a); poe(e[0] + 1, e[1] + y0, 0xffffd8d0, a); poe(e[0], e[1] + y0 - 1, 0xffffd8d0, a); poe(e[0], e[1] + y0 + 1, 0xffffd8d0, a); }
        }
        k = (t % 19 - 9) / .9;
        if (k > 0 && k < 1) { var q = Math.floor(t / 19); for (i = 0; i < 16; i++) poe(w * (.35 + .4 * acaso(q)) - k * 46 + i * 1.6, y0 + 8 + 20 * acaso(q + 7) + k * 20 - i * .7, 0xfff0f8ff, (1 - i / 16) * Math.sin(k * Math.PI) * n); }
      }
      var sy = F.hor - 10 + (c < 60 ? 32 * suave(6, 36, c) : 18 * suave(84, 104, c) - 18), claro = c < 60 ? 1 : 1 - n;
      luz(sx, sy, 34, cor("fff0a8"), .5 * (1 - n));
      for (y = -17; y <= 17; y++) { a = Math.round(Math.sqrt(300 - y * y)); for (x = -a; x <= a; x++) if (sy + y < F.hor + 1) poe(sx + x, sy + y, y + (x + y & 1) < 2 ? 0xffc6f7ff : 0xff9ae6ff, claro); }
      k = (c - 33) / 54;
      if (k > 0 && k < 1) {
        var lx = F.lua + dx - 32 + 50 * k, ly = y0 - 12 + (F.hor + 26 - y0) * Math.pow(k, 1.15);
        luz(lx, ly, 40, cor("8f9cf0"), .5 * n);
        for (y = -10; y <= 10; y++) { a = Math.round(Math.sqrt(108 - y * y)); for (x = -a; x <= a; x++) poe(lx + x, ly + y, x + y > 9 ? 0xfff0d2c8 : 0xfffff4f2); }
        [[-5, -4, 3, 2], [-6, -3, 5, 2], [2, 2, 4, 3], [-3, 5, 3, 2], [4, -5, 2, 2], [-1, -1, 2, 1]].forEach(function (m) { for (var v = 0; v < m[3]; v++) for (var u = 0; u < m[2]; u++) poe(lx + m[0] + u, ly + m[1] + v, 0xffe6c4bc); });
      }
      [[1, F.hor - 46, 1.5, 300], [0, Math.max(y0 - 8, 28), .8, 846]].forEach(function (f) {
        var s = nuvens[f[0]], alt = N.h[f[0]], anda = Math.floor(f[3] + N.w * 40 - t * f[2] - dx);
        for (var v = 0; v < alt; v++) {
          var Y = f[1] + v - y0; if (Y < 0 || Y >= hor) continue;
          for (var u = 0; u < w; u++) { var o = v * N.w + (u + anda) % N.w, m = s[0][o]; if (m) buf[Y * w + u] = mistura(cn[0][m - 1], cn[1][s[1][o] - 1], noite); }
        }
      });
      if (n < .9) for (i = 0; i < 6; i++) {
        x = sx + 150 - (t * 7 + 30) % 330 + (i % 2 ? i * 4.5 : -i * 2); y = F.hor - 46 + (i % 2 ? i * 2.4 : i * 1.2) + 5 * Math.sin(t * .35 + i * .3);
        a = Math.sin(t * 7 + i * 1.3) > 0 ? -1 : 0; var cb = tom("3a1746", "0b0b24"); poe(x, y, cb, 1 - n); poe(x - 1, y + a, cb, 1 - n); poe(x + 1, y + a, cb, 1 - n); poe(x - 2, y + a * 2 + 1, cb, .6 - n); poe(x + 2, y + a * 2 + 1, cb, .6 - n);
      }

      var fa = fundo[0], fb = fundo[1];
      for (y = 0; y < h; y++) for (x = 0, i = y * w; x < w; x++, i++) if (fa[j = (y + y0) * F.w + coluna[x]]) buf[i] = noite === 0 ? A[fa[j]] : noite === 256 ? B[fb[j]] : mistura(A[fa[j]], B[fb[j]], noite);

      var ox = F.olho + dx - 2, oy = 103, abre = suave(.8, 1, n) * (c > 50 && c < 83 ? 1 : 0), pisca = (t + 1.5) % 6.5; if (pisca < .28 || c < 50.3 || c > 82.7) abre *= .45;
      var som = tom("54296a", "171a4c");
      for (i = -8; i <= 8; i++) { poe(ox + i, oy - 5 + (Math.abs(i) > 5 ? 1 : 0) + (i < -6 ? 1 : 0), som, .8); if (Math.abs(i) < 7) poe(ox + i, oy - 4, som, .45); }
      for (i = 0; i < 5; i++) { poe(ox - 2, oy + 5 + i, som, .5); poe(ox + 3, oy + 7 + i / 2, som, .5); }
      if (abre < .2) for (i = -5; i <= 5; i++) poe(ox + i, oy + (Math.abs(i) > 3 ? 0 : 1), som, .9);
      else {
        luz(ox, oy, 15, cor("ffb24a"), .5); a = abre < .7 ? 1 : 3; var vai = Math.round(2.4 * Math.sin(Math.floor(t / 2.6) * 2.1));
        for (y = -a; y <= a; y++) for (x = -6; x <= 6; x++) if (x * x / 40 + y * y / (a * a + 1.5) <= 1) poe(ox + x, oy + y, Math.abs(x - vai) < 2 && Math.abs(y) < 3 ? 0xff24102a : y < 0 ? 0xff8ae0ff : 0xff4ab4ff);
        if (a > 1) poe(ox + vai - 1, oy - 1, 0xfff0fcff);
      }

      figura(CEGONHA, 464 + dx, 90 + (Math.sin(t * .8) > .93 ? 1 : 0), false);
      for (k = 0; k < FUMO.length; k++) for (i = 0; i < 9; i++) {
        a = (t * .13 + i / 9 + k * .31) % 1; var fx = FUMO[k][0] + dx + a * 15 + 2.2 * Math.sin(a * 7 + t * .6 + k), fy = FUMO[k][1] - a * 25, g = a < .25 ? 1 : a < .6 ? 2 : 3, cf = tom("e9b4a0", "7c86c4");
        for (y = 0; y < g; y++) for (x = 0; x < g; x++) poe(fx + x, fy + y, cf, .42 * (1 - a));
      }
      var ida = (t * .011 + .32) % 1, volta = ida > .5; ida = volta ? 2 - 2 * ida : 2 * ida;
      var bx = 352 + 72 * ida + dx, by = 184 + Math.round(.7 * Math.sin(t * 1.3)) - Math.round(6 * ida);
      figura(BARCA, bx, by, volta);
      for (i = 1; i < 15; i++) for (y = 0; y < 4; y++) if ((i + y + Math.floor(t * 3)) % 3) poe(bx + i + (y & 1), by + 13 + y, tom("2a1346", "0a0c28"), .55 - y * .12);
      for (i = 0; i < 7; i++) poe(bx + (volta ? 17 + i * 1.7 : -1 - i * 1.7), by + 12 + (i & 1) + (i > 3 ? 1 : 0), tom("ffc890", "8d9ad8"), .6 - i * .08);
      if (n > .4) { luz(bx + (volta ? 15 : 2), by + 7, 9, cor("ffb050"), .7 * n); poe(bx + (volta ? 15 : 2), by + 7, 0xffa0e8ff, n); for (y = 0; y < 7; y++) if ((y + Math.floor(t * 4)) % 3) poe(bx + (volta ? 15 : 2) + (y & 1), by + 14 + y, 0xff5ab4ff, .5 * n * (1 - y / 8)); }

      if (n > .5) for (k = 0; k < FOGACHOS.length; k++) {
        x = FOGACHOS[k][0] + dx + 11 * Math.sin(t * .21 + k * 2.3) + 3 * Math.sin(t * .9 + k); y = FOGACHOS[k][1] + 6 * Math.sin(t * .33 + k * 1.7); a = (n - .5) * 2 * (.35 + .65 * suave(-.5, .5, Math.sin(t * .47 + k * 1.9)));
        luz(x, y, 9, cor("5fe0c0"), .62 * a); poe(x, y, 0xfff4fff0, a); poe(x, y - 1, 0xffdcffc8, a); poe(x + (Math.sin(t * 6 + k) > 0 ? 1 : 0), y - 2, 0xffc8f08c, a * .8); poe(x - 1, y, 0xffd0f4a0, a * .6); poe(x + 1, y, 0xffd0f4a0, a * .6); poe(x, y + 1, 0xffc8f08c, a * .7);
      }

      var qd = Math.floor(t * 10) % P.n, treme = 1 + .035 * Math.sin(t * 9) + .03 * Math.sin(t * 23.7), pn = pp[1];
      for (y = Math.max(0, P.topo - y0); y < h; y++) {
        var Yp = y + y0, dentro = Yp >= cx[1] && Yp < cx[3];
        for (x = Math.max(0, px); x < w; x++) {
          var u = x - px, va, vb;
          if (dentro && u >= cx[0] && u < cx[2]) { j = (Yp - cx[1]) * CW + u - cx[0]; va = quadros[qd][0][j]; vb = quadros[qd][1][j]; }
          else { j = (Yp - P.topo) * P.w + u; va = base[0][j]; vb = base[1][j]; }
          if (!va) continue;
          buf[y * w + x] = noite === 0 ? pp[0][va] : mistura(pp[0][va], vb >= P.quente ? mistura(0xff000000, pn[vb], Math.min(256, Math.round(238 * treme))) : pn[vb], noite);
        }
      }
      k = P.lanterna[qd]; luz(k[0] + px, k[1], 30, cor("ff9a3a"), (.07 + .36 * n) * treme); luz(k[0] + px, k[1], 11, cor("ffd27a"), (.18 + .5 * n) * treme);

      for (i = (h - 26) * w, j = w * h; i < j; i++) if (fundir[i]) buf[i] = mistura(buf[i], FUNDO_PAG, fundir[i] * 64);
      return buf;
    }
    return { mede: mede, pinta: pinta };
  }

  function escala(ch) { return Math.max(1, Math.ceil(ch / 240), Math.floor(ch / 176)); }

  if (fora) module.exports = { Cena: Cena, escala: escala }; else C.arranca({ Cena: Cena, escala: escala, ficheiro: "cena.bin" });
})();
