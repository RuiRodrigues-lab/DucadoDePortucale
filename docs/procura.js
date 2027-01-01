// A procura do site: a lupa do cabeçalho, a tecla / ou Ctrl+K abrem uma janela que procura em todas as páginas.
// O índice (procura-dados.js, ao lado de cada página) sai das próprias páginas, pelo fonte/site.py, e só se descarrega
// quando alguém vai procurar. Não manda nada para lado nenhum: a procura é feita toda no browser, e funciona sem rede.
(function () {
  "use strict";
  var abrir = document.getElementById("procura-abrir");
  if (!abrir) return;
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) { abrir.hidden = true; abrir.style.display = "none"; return; }

  var EN = document.documentElement.lang === "en";
  function T(pt, en) { return EN ? en : pt; }
  var POR_GRUPO = 5;          // resultados de cada página à vista; os outros abrem com um toque
  var IDEIAS = EN ? ["Moura encantada", "Coimbra", "Short rest", "Minstrel", "Hidden", "Olharapo"]
                  : ["Moura encantada", "Coimbra", "Short rest", "Jogral", "Hidden", "Olharapo"];
  // palavras que não contam quando há outras na procura (também as das perguntas: "como descansar", "how far is Braga")
  var PEQUENAS = " a o as os um uma de do da dos das e é em no na nos nas ao à aos às por para com que se como qual quais quanto quanta quantos quantas onde quem " +
                 "the an of and to in on at for from with is are it how do does what where which who can my ";

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function icone(d) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", d); s.appendChild(p);
    return s;
  }

  // Sem ligar a acentos nem a maiúsculas ("agua" encontra "água"). Cada letra dá uma letra, para as posições
  // do texto normalizado servirem no original.
  function letra(c) { var n = c.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); return n.length === 1 ? n : c; }
  function normaliza(s) { return Array.prototype.map.call(s, letra).join(""); }
  function eLetra(c) { return !!c && /[a-z0-9]/.test(c); }

  // ---------------------------------------------------------------- o índice
  var pedido = null, pronto = false, paginas = [], entradas = [];
  function carrega() {
    if (pedido) return pedido;
    pedido = new Promise(function (ok, falha) {
      var s = document.createElement("script");
      s.src = "procura-dados.js";
      function falhou() { pedido = null; s.remove(); falha(); }
      s.onload = function () {
        if (!window.DUCADO_PROCURA) { falhou(); return; }      // veio outra coisa em vez do índice (a página de entrada de um Wi-Fi público)
        paginas = window.DUCADO_PROCURA.paginas;
        entradas = window.DUCADO_PROCURA.entradas.map(function (e) {
          return { pag: e[0], ancora: e[1], titulo: e[2], sub: e[3], onde: e[4], texto: e[5],
                   nTitulo: normaliza(e[2]), nSub: normaliza(e[3] + " " + e[6]), nOnde: normaliza(e[4]), nTexto: normaliza(e[5]) };
        });
        pronto = true; ok();
      };
      s.onerror = falhou;
      document.head.appendChild(s);
    });
    return pedido;
  }

  // ---------------------------------------------------------------- procurar
  // Os sítios onde uma palavra aparece num texto: no começo de uma palavra ou, se tiver 5 letras ou mais, também a meio
  // ("borne" encontra Highborne; "ouro" não encontra Lourosa).
  function sitios(texto, palavra) {
    var r = [], i = texto.indexOf(palavra);
    while (i >= 0) {
      var inicio = !eLetra(texto[i - 1]);
      if (inicio || palavra.length > 4) r.push({ i: i, n: palavra.length, inicio: inicio, inteira: inicio && !eLetra(texto[i + palavra.length]) });
      i = texto.indexOf(palavra, i + palavra.length);
    }
    return r;
  }
  // Cada palavra da procura também serve no singular e no plural: "mouras" encontra "Moura", "condição" encontra "Condições"
  // e "abilities" encontra "ability". (Um plural que só junta letras no fim já se encontra pelo começo da palavra.)
  var PLURAIS = [[/s$/, ""], [/oes$/, "ao"], [/aes$/, "ao"], [/ao$/, "oes"], [/ao$/, "aes"], [/ais$/, "al"], [/al$/, "ais"], [/eis$/, "el"], [/el$/, "eis"],
                 [/ns$/, "m"], [/m$/, "ns"], [/([rzs])es$/, "$1"], [/ies$/, "y"], [/([^aeiou])y$/, "$1ies"], [/ves$/, "f"], [/f$/, "ves"]];
  function formas(p) {
    var r = [p];
    if (p.length > 3) PLURAIS.forEach(function (x) { if (x[0].test(p)) { var f = p.replace(x[0], x[1]); if (r.indexOf(f) < 0) r.push(f); } });
    return r;
  }
  // Os sítios de uma palavra com as suas outras formas (k > 0), que só contam no começo de uma palavra.
  function acha(texto, fs) {
    var r = [];
    fs.forEach(function (f, k) { sitios(texto, f).forEach(function (s) { if (!k || s.inicio) { s.k = k; r.push(s); } }); });
    return r;
  }
  function palavrasDe(q) {
    var ps = normaliza(q.normalize("NFC")).split(/[^a-z0-9+\-]+/).filter(function (p) { return p.length > 1 || /[0-9]/.test(p); }), uteis = ps.filter(function (p) { return PEQUENAS.indexOf(" " + p + " ") < 0; });
    return (uteis.length ? uteis : ps).map(formas);
  }
  function valor(texto, fs, inteira, inicio, meio) {
    return acha(texto, fs).reduce(function (v, s) { return Math.max(v, (s.inteira ? inteira : s.inicio ? inicio : meio) * (s.k ? 0.9 : 1)); }, 0);
  }
  // As entradas que têm as palavras todas; se nenhuma tem, as que têm mais delas ("distância de Braga a Coimbra"), com parcial a true.
  function procura(q) {
    var ps = palavrasDe(q), frase = normaliza(q.normalize("NFC").trim()), mais = 0;
    if (!ps.length) return [];
    var rs = entradas.map(function (e) {
      var nota = 0, tem = 0;
      for (var k = 0; k < ps.length; k++) {
        var v = valor(e.nTitulo, ps[k], 60, 40, 12) + valor(e.nSub, ps[k], 30, 18, 6) + valor(e.nOnde, ps[k], 5, 4, 1) + valor(e.nTexto, ps[k], 9, 6, 2);
        if (v) tem++;
        nota += v;
      }
      if (!tem) return null;
      mais = Math.max(mais, tem);
      nota /= ps.length;
      if (e.nTitulo === frase) nota += 40;
      else if (e.nTitulo.indexOf(frase) === 0) nota += 25;
      else if (ps.length > 1 && e.nTexto.indexOf(frase) >= 0) nota += 8;
      if (!e.ancora) nota *= 1.25;                                         // a página toda
      if (paginas[e.pag][0] === "gm.html") nota *= 0.6;                    // o ecrã do GM repete regras: primeiro as dos jogadores
      return { e: e, nota: nota, tem: tem };
    }).filter(function (r) { return r && r.tem === mais; }).sort(function (a, b) { return b.nota - a.nota; });
    rs.parcial = rs.length > 0 && mais < ps.length;
    return rs;
  }

  // Nada encontrado: o título com a palavra mais parecida ("olharpo" → Olharapo), para quem troca uma letra.
  function distancia(a, b) {
    var ant = [], i, j;
    for (j = 0; j <= b.length; j++) ant[j] = j;
    for (i = 1; i <= a.length; i++) {
      var lin = [i];
      for (j = 1; j <= b.length; j++) lin[j] = Math.min(ant[j] + 1, lin[j - 1] + 1, ant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      ant = lin;
    }
    return ant[b.length];
  }
  function parecida(q) {
    var melhor = null, dm = Infinity, p = normaliza(q.normalize("NFC").trim());
    if (p.length < 5) return null;
    entradas.forEach(function (e) {
      [e.nTitulo].concat(e.nTitulo.split(/[^a-z0-9]+/)).forEach(function (w) {
        if (w.length < 4) return;
        var d = distancia(p, w);
        if (d < dm) { dm = d; melhor = e; }
      });
    });
    return dm <= (p.length > 6 ? 2 : 1) ? melhor.titulo : null;
  }

  // ---------------------------------------------------------------- mostrar
  // Junta a um elemento um texto com as palavras procuradas realçadas.
  function realca(pai, texto, ps) {
    var n = normaliza(texto), ms = [], i = 0;
    ps.forEach(function (fs) { ms = ms.concat(acha(n, fs)); });
    ms.sort(function (a, b) { return a.i - b.i || b.n - a.n; }).forEach(function (m) {
      if (m.i < i) return;
      pai.appendChild(document.createTextNode(texto.slice(i, m.i)));
      pai.appendChild(el("mark", "", texto.slice(m.i, m.i + m.n)));
      i = m.i + m.n;
    });
    pai.appendChild(document.createTextNode(texto.slice(i)));
    return pai;
  }
  // O pedaço do texto com mais palavras da procura; começa no início de uma palavra.
  function pedaco(e, ps) {
    var LARGO = 170, melhor = 0, mv = 0, todos = [];
    ps.forEach(function (fs, k) { acha(e.nTexto, fs).forEach(function (s) { todos.push({ i: s.i, k: k }); }); });
    todos.sort(function (a, b) { return a.i - b.i; }).forEach(function (s) {
      var v = {};
      todos.forEach(function (o) { if (o.i >= s.i && o.i < s.i + LARGO - 50) v[o.k] = 1; });
      if (Object.keys(v).length > mv) { mv = Object.keys(v).length; melhor = s.i; }
    });
    var de = melhor < 60 ? 0 : e.texto.indexOf(" ", melhor - 40) + 1, ate = e.texto.length;
    if (de > melhor) de = melhor;
    if (de + LARGO < ate) { ate = e.texto.lastIndexOf(" ", de + LARGO); if (ate <= melhor) ate = de + LARGO; }
    return (de ? "… " : "") + e.texto.slice(de, ate) + (ate < e.texto.length ? " …" : "");
  }

  var janela, campo, corpo, estado, ativo = -1, abertos = {}, ultima = null, aEspera = false;
  var aqui = (document.querySelector('.site-nav a[aria-current="page"]') || abrir).getAttribute("href");
  var dedo = window.matchMedia("(pointer: coarse)");
  function opcoes() { return corpo.querySelectorAll('[role="option"]'); }
  function escolhe(k, mostra) {
    var os = opcoes();
    ativo = os.length && k >= 0 ? k : -1;
    os.forEach(function (o, i) { o.setAttribute("aria-selected", i === ativo ? "true" : "false"); });
    if (ativo >= 0) { campo.setAttribute("aria-activedescendant", os[ativo].id); if (mostra) os[ativo].scrollIntoView({ block: "nearest" }); }
    else campo.removeAttribute("aria-activedescendant");
  }
  function opcao(tag, n) {
    var o = el(tag, "procura-op");
    o.id = "procura-op-" + n; o.setAttribute("role", "option"); o.tabIndex = -1;
    return o;
  }
  function vazio(texto, ideias) {
    var d = el("div", "procura-vazio"), l = el("div");
    d.appendChild(el("p", "", texto));
    ideias.forEach(function (x) {
      var b = el("button", "", x);
      b.type = "button";
      b.addEventListener("click", function () { campo.value = x; mostra(); if (!dedo.matches) campo.focus(); });
      l.appendChild(b);
    });
    if (ideias.length) d.appendChild(l);
    corpo.appendChild(d);
  }
  // Espera pelo índice. Se não veio (sem rede), diz-se, e volta-se a pedir quando se escreve ou se abre outra vez.
  function espera() {
    estado.textContent = T("Um momento…", "One moment…");
    if (aEspera) return;
    aEspera = true;
    carrega().then(function () { aEspera = false; mostra(); }, function () {
      aEspera = false; corpo.textContent = ""; estado.textContent = "";
      vazio(T("Não foi possível abrir a procura. Vê se tens rede e tenta outra vez.", "Couldn't open the search. Check your connection and try again."), []);
    });
  }
  function mostra() {
    var q = campo.value.trim();
    if (q !== ultima) { abertos = {}; ultima = q; corpo.scrollTop = 0; }
    corpo.textContent = "";
    corpo.removeAttribute("role");       // só é uma lista de escolhas quando há resultados
    estado.textContent = "";
    campo.setAttribute("aria-expanded", "false");
    escolhe(-1);
    if (!pronto) { espera(); return; }   // o índice ainda vem a caminho: o que se escreveu procura-se quando ele chegar
    if (q.length < 2) { vazio(T("Procura lendas, lugares, regras, classes… Por exemplo:", "Search legends, places, rules, classes… For example:"), IDEIAS); return; }
    var ps = palavrasDe(q), rs = procura(q), grupos = [], por = {}, n = 0;
    if (!rs.length) {
      var p = parecida(q);
      vazio(T("Nada com «" + q + "».", "Nothing for “" + q + "”.") + (p ? T(" Querias dizer:", " Did you mean:") : T(" Experimenta outra palavra.", " Try another word.")), p ? [p] : []);
      estado.textContent = T("Sem resultados", "No results");
      return;
    }
    if (rs.parcial) {
      var av = el("p", "procura-aviso", T("Nenhum sítio tem as palavras todas. Estes têm algumas:", "No place has all of those words. These have some of them:"));
      av.setAttribute("aria-hidden", "true");      // os leitores de ecrã ouvem-no no estado
      corpo.appendChild(av);
    }
    // um grupo por página, pela ordem do melhor resultado de cada uma
    rs.forEach(function (r) { if (!por[r.e.pag]) grupos.push(por[r.e.pag] = { pag: r.e.pag, rs: [] }); por[r.e.pag].rs.push(r.e); });
    grupos.forEach(function (g) {
      var s = el("div", "procura-grupo"), h = el("p", "", paginas[g.pag][1]), todos = abertos[g.pag] || g.rs.length <= POR_GRUPO + 1;
      h.id = "procura-grupo-" + g.pag;
      s.setAttribute("role", "group"); s.setAttribute("aria-labelledby", h.id);
      s.appendChild(h);
      (todos ? g.rs : g.rs.slice(0, POR_GRUPO)).forEach(function (e) {
        var a = opcao("a", n++), pag = paginas[e.pag][0];
        a.href = pag === aqui && e.ancora ? e.ancora : pag + e.ancora;
        a.appendChild(realca(el("b"), e.titulo, ps));
        a.appendChild(realca(el("small"), e.sub || e.onde, ps));
        if (e.texto) a.appendChild(realca(el("span"), pedaco(e, ps), ps));
        s.appendChild(a);
      });
      if (!todos) {
        var b = opcao("button", n++);
        b.type = "button";
        b.textContent = T("Mais " + (g.rs.length - POR_GRUPO) + " em " + paginas[g.pag][1], (g.rs.length - POR_GRUPO) + " more in " + paginas[g.pag][1]);
        b.setAttribute("data-grupo", g.pag);
        s.appendChild(b);
      }
      corpo.appendChild(s);
    });
    corpo.setAttribute("role", "listbox");
    campo.setAttribute("aria-expanded", "true");
    estado.textContent = (rs.length === 1 ? T("1 resultado", "1 result") : T(rs.length + " resultados", rs.length + " results")) + (rs.parcial ? T(", só com algumas das palavras", ", with only some of the words") : "");
    escolhe(dedo.matches ? -1 : 0);      // com teclado, o primeiro já está escolhido: Enter abre-o
  }

  function constroi() {
    janela = el("dialog", "procura");
    janela.setAttribute("aria-label", T("Procurar no site", "Search the site"));
    var linha = el("div", "procura-campo"), fechar = el("button", "cab-botao procura-fechar"), pe = el("div", "procura-pe"), teclas = el("div", "procura-teclas");
    campo = el("input");
    campo.type = "search"; campo.id = "procura-campo"; campo.autocomplete = "off"; campo.spellcheck = false; campo.maxLength = 80;
    campo.placeholder = T("Procurar no Ducado", "Search the Ducado");
    campo.setAttribute("enterkeyhint", "search"); campo.setAttribute("autocapitalize", "none");
    campo.setAttribute("aria-label", T("Procurar no site", "Search the site"));
    campo.setAttribute("role", "combobox"); campo.setAttribute("aria-autocomplete", "list");
    campo.setAttribute("aria-controls", "procura-resultados"); campo.setAttribute("aria-expanded", "false");
    fechar.type = "button"; fechar.setAttribute("aria-label", T("Fechar a procura", "Close search"));
    fechar.appendChild(icone("M6 6l12 12M18 6L6 18"));
    linha.appendChild(icone("M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15zM16 16l5 5"));
    linha.appendChild(campo); linha.appendChild(fechar);
    corpo = el("div", "procura-corpo");
    corpo.id = "procura-resultados"; corpo.setAttribute("aria-label", T("Resultados", "Results"));
    estado = el("div"); estado.setAttribute("role", "status");
    teclas.setAttribute("aria-hidden", "true");
    [["↑ ↓", T("escolher", "choose")], ["Enter", T("abrir", "open")], ["Esc", T("fechar", "close")]].forEach(function (x) {
      var s = el("span");
      s.appendChild(el("kbd", "", x[0])); s.appendChild(document.createTextNode(x[1]));
      teclas.appendChild(s);
    });
    pe.appendChild(estado); pe.appendChild(teclas);
    janela.appendChild(linha); janela.appendChild(corpo); janela.appendChild(pe);
    document.body.appendChild(janela);

    fechar.addEventListener("click", function () { janela.close(); });
    // um clique fora da janela fecha-a (o fundo escuro conta como sendo ela, mas fora dos seus limites)
    janela.addEventListener("mousedown", function (ev) {
      var r = janela.getBoundingClientRect();
      if (ev.target === janela && (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom)) janela.close();
    });
    campo.addEventListener("input", mostra);
    campo.addEventListener("keydown", function (ev) {
      if (ev.isComposing) return;
      var n = opcoes().length;
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        if (n) escolhe(ev.key === "ArrowDown" ? (ativo + 1) % n : (ativo <= 0 ? n : ativo) - 1, true);
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        if (ativo >= 0) opcoes()[ativo].click(); else campo.blur();       // no telemóvel, esconde o teclado para se verem os resultados
      } else if (ev.key === "Escape") { ev.preventDefault(); janela.close(); }   // sem isto, o primeiro Esc só limpava o campo
    });
    corpo.addEventListener("pointermove", function (ev) {
      var o = ev.pointerType === "mouse" && ev.target.closest('[role="option"]');
      if (o && o.getAttribute("aria-selected") !== "true") escolhe(Array.prototype.indexOf.call(opcoes(), o));
    });
    corpo.addEventListener("touchmove", function () { if (document.activeElement === campo) campo.blur(); }, { passive: true });
    corpo.addEventListener("click", function (ev) {
      var o = ev.target.closest('[role="option"]');
      if (!o) return;
      if (o.hasAttribute("data-grupo")) {
        var k = Array.prototype.indexOf.call(opcoes(), o);
        abertos[o.getAttribute("data-grupo")] = true; mostra();
        if (!dedo.matches) { escolhe(k, true); campo.focus(); }
        return;
      }
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;              // noutro separador: a procura fica aberta
      var h = o.getAttribute("href");
      janela.close();
      // já se está nesta âncora: o browser não avisa a página, e é ela que abre o separador ou o lugar certo
      if (h === location.hash) window.dispatchEvent(new Event("hashchange"));
    });
  }

  function abre() {
    if (!janela) constroi();
    if (janela.open) return;
    janela.showModal();
    campo.focus(); campo.select();
    mostra();
  }
  abrir.addEventListener("click", abre);
  // o índice vem já a caminho quando o rato ou o foco chegam à lupa
  ["pointerenter", "focus"].forEach(function (x) { abrir.addEventListener(x, function () { carrega().catch(function () {}); }); });
  document.addEventListener("keydown", function (ev) {
    var t = ev.target, escreve = t && t.closest && t.closest("input, textarea, select, [contenteditable]");
    var atalho = (ev.key === "/" && !escreve && !ev.ctrlKey && !ev.metaKey && !ev.altKey) || ((ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey && ev.key.toLowerCase() === "k");
    if (!atalho || document.querySelector("dialog[open]")) return;
    ev.preventDefault();
    abre();
  });
  window.addEventListener("pagehide", function () { if (janela && janela.open) janela.close(); });
})();
