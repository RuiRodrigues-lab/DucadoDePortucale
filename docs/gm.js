// Ecrã do GM: separadores (Sessão, Luta, Regras, Dados), barra de cima (Fear, resultado das action rolls,
// countdowns mais perto, desfazer), Fear, countdowns, luta (Battle Points, HP e Stress dos adversários),
// regras (procurar, abrir e fechar, abas da Difficulty), dados e nomes.
// Tudo fica neste aparelho (localStorage) e funciona sem rede.
// Os dados (fichas do SRD de tier 1 e tabelas de nomes) vêm do gm-dados.js. Nada entra como HTML.
(function () {
  "use strict";
  var CHAVE = "ducado.gm.v1";
  // Língua da página: o mesmo script serve o ecrã em português e em inglês (en/gm.html).
  var EN = document.documentElement.lang === "en";
  // T("português", "English", a, b…): o texto na língua da página, com {0}, {1}… trocados por a, b… (de uma só vez)
  function T(pt, en) {
    var a = arguments;
    return (EN ? en : pt).replace(/\{(\d)\}/g, function (m, k) { return String(a[2 + Number(k)]); });
  }
  function Q(nome) { return EN ? "“" + nome + "”" : "«" + nome + "»"; }   // um nome entre aspas
  var POVOS = { judeu: "Jewish", mouro: "Moorish", "moçárabe": "Mozarab", normando: "Norman" };
  var D = window.GM_DADOS || { adversarios: [], nomes: { d100: [], d12: [], d20: [] } };
  var ADV = Object.create(null);      // sem protótipo: um "ref" guardado como "__proto__" ou "constructor" não é um adversário
  D.adversarios.forEach(function (a) { ADV[a.nome] = a; });
  if (!document.getElementById("fear-pips")) return;

  var SEPARADORES = ["sessao", "luta", "regras-gm", "dados"];
  var TIPOS = ["Minion", "Horde", "Social", "Support", "Ranged", "Skulk", "Standard", "Leader", "Bruiser", "Solo"];
  var CUSTO = { Social: 1, Support: 1, Horde: 2, Ranged: 2, Skulk: 2, Standard: 2, Leader: 3, Bruiser: 4, Solo: 5 };
  var AVANCO = { ff: { progress: 0, consequence: 3 }, fh: { progress: 0, consequence: 2 }, sf: { progress: 1, consequence: 1 },
                 sh: { progress: 2, consequence: 0 }, cr: { progress: 3, consequence: 0 } };
  var RESULTADO = EN ? { ff: "Failure with Fear", fh: "Failure with Hope", sf: "Success with Fear", sh: "Success with Hope", cr: "Critical", descanso: "Rest" }
                     : { ff: "Falha com Fear", fh: "Falha com Hope", sf: "Sucesso com Fear", sh: "Sucesso com Hope", cr: "Crítico", descanso: "Descanso" };
  var NOME_TIPO = { standard: "Standard", consequence: "Consequence", progress: "Progress", long: "Long-term" };
  var NOME_LOOP = { igual: "Loop", mais: "Loop +1", menos: "Loop −1" };

  function $(id) { return document.getElementById(id); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }
  function botao(cls, texto, dados, rotulo) {
    var b = el("button", cls, texto);
    b.type = "button";
    Object.keys(dados || {}).forEach(function (k) { b.dataset[k] = dados[k]; });
    if (rotulo) b.setAttribute("aria-label", rotulo);
    return b;
  }
  function esvazia(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function lim(v, a, b, omissao) {
    if (v === "" || v === null || v === undefined || typeof v === "boolean") return omissao;
    v = Number(v);
    return isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : omissao;
  }
  function txt(v, max) { return typeof v === "string" ? v.slice(0, max || 200) : ""; }
  function rola(n) {
    var a = new Uint32Array(1);
    window.crypto.getRandomValues(a);
    return 1 + (a[0] % n);
  }
  function sinal(n) { return (n < 0 ? "−" : "+") + Math.abs(n); }
  function sinalSolto(n) { return (n < 0 ? "− " : "+ ") + Math.abs(n); }   // numa conta: "+ 3", "− 1"
  function porId(lista, id) { return lista.filter(function (x) { return String(x.id) === id; })[0]; }
  // Uma chave que é mesmo do dicionário (NOME_TIPO["constructor"] também existe: vem do protótipo de todos os objetos).
  function tem(o, k) { return typeof k === "string" && Object.prototype.hasOwnProperty.call(o, k); }

  // ---------------------------------------------------------------- estado guardado
  function base() {
    return { versao: 1, pcs: 4, fear: 0, fearLog: "", cds: [], cdLog: "", prox: 1, aba: "agility", sep: "sessao", paineis: {},
             luta: { facil: false, dificil: false, dano: false, advs: [] }, nomes: [] };
  }
  function carrega() {
    var e = null, b = base();
    try { e = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (x) { e = null; }
    if (!e || typeof e !== "object") return b;
    b.pcs = lim(e.pcs, 1, 8, 4);
    b.fear = lim(e.fear, 0, 12, 0);
    b.fearLog = txt(e.fearLog, 300);
    b.cdLog = txt(e.cdLog, 600);
    b.prox = lim(e.prox, 1, 1e9, 1);
    b.aba = /^(agility|strength|finesse|instinct|presence|knowledge)$/.test(e.aba) ? e.aba : "agility";
    b.sep = SEPARADORES.indexOf(e.sep) >= 0 ? e.sep : "sessao";
    if (e.paineis && typeof e.paineis === "object")
      Object.keys(e.paineis).forEach(function (k) { if (/^p-[a-z-]+$/.test(k)) b.paineis[k] = !!e.paineis[k]; });
    (Array.isArray(e.cds) ? e.cds : []).forEach(function (c) {
      if (!c || typeof c.nome !== "string" || !tem(NOME_TIPO, c.tipo)) return;
      var ini = lim(c.inicio, 1, 99, 4);
      b.cds.push({ id: lim(c.id, 1, 1e9, 0) || b.prox++, nome: txt(c.nome, 60), tipo: c.tipo, inicio: ini, inicio0: lim(c.inicio0, 1, 99, ini),
                   valor: lim(c.valor, 0, 99, ini), loop: tem(NOME_LOOP, c.loop) ? c.loop : "", voltas: lim(c.voltas, 0, 999, 0), disparou: !!c.disparou });
    });
    var l = e.luta && typeof e.luta === "object" ? e.luta : {};
    b.luta.facil = !!l.facil; b.luta.dificil = !!l.dificil; b.luta.dano = !!l.dano;
    (Array.isArray(l.advs) ? l.advs : []).forEach(function (a) {
      if (!a || typeof a.nome !== "string" || TIPOS.indexOf(a.tipo) < 0) return;
      var hp = lim(a.hp, 1, 30, 1), st = lim(a.stress, 0, 20, 0);
      b.luta.advs.push({ id: lim(a.id, 1, 1e9, 0) || b.prox++, ref: tem(ADV, a.ref) ? a.ref : "", nome: txt(a.nome, 70), tipo: a.tipo,
                         hp: hp, stress: st, hpM: lim(a.hpM, 0, hp, 0), stM: lim(a.stM, 0, st, 0), dif: lim(a.dif, 0, 40, 11),
                         lim: /^((\d+|None)\/(\d+|None)|None)$/.test(a.lim) ? a.lim : "7/12", atk: txt(a.atk, 4), ataque: txt(a.ataque, 100),
                         porHP: lim(a.porHP, 0, 99, 0), log: txt(a.log, 200) });
    });
    (Array.isArray(e.nomes) ? e.nomes : []).slice(0, 10).forEach(function (n) {
      if (n && typeof n.txt === "string") b.nomes.push({ txt: txt(n.txt, 80), livro: !!n.livro, povo: txt(n.povo, 20), dado: lim(n.dado, 1, 100, 1) });
    });
    b.prox = Math.max(b.prox, 1 + Math.max.apply(null, [0].concat(b.cds.map(function (c) { return c.id; }), b.luta.advs.map(function (a) { return a.id; }))));
    return b;
  }
  var E = carrega();
  var aviso = false;
  function guarda() {
    try { localStorage.setItem(CHAVE, JSON.stringify(E)); }
    catch (x) { if (!aviso) { aviso = true; window.alert(T("Não foi possível guardar neste browser (espaço cheio ou modo privado). O ecrã funciona, mas esquece tudo ao fechar.",
                                                       "This browser couldn't save (storage full or private mode). The screen works, but forgets everything when closed.")); } }
  }

  // ---------------------------------------------------------------- desfazer e avisos
  // Antes de cada mudança na Fear, nos countdowns ou na luta guarda-se uma cópia do estado (só nesta visita).
  var pilha = [];
  function marca(oQue, copia) {
    pilha.push({ e: copia || JSON.stringify(E), o: oQue });
    if (pilha.length > 40) pilha.shift();
    desenhaDesfazer();
  }
  function desenhaDesfazer() {
    var b = $("desfazer"), u = pilha[pilha.length - 1];
    b.disabled = !u;
    b.title = u ? T("Desfazer: {0}", "Undo: {0}", u.o) : T("Desfazer", "Undo");
    b.setAttribute("aria-label", u ? T("Desfazer: {0}", "Undo: {0}", u.o) : T("Desfazer a última mudança", "Undo the last change"));
  }
  var toast = $("gm-toast"), toastT = 0;
  function avisa(msg) {
    toast.textContent = msg;
    toast.classList.add("gm-visivel");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("gm-visivel"); }, 4500);
  }
  toast.addEventListener("click", function () { toast.classList.remove("gm-visivel"); });
  $("desfazer").addEventListener("click", function () {
    var u = pilha.pop();
    if (!u) return;
    // as preferências do ecrã (quadros, abas, separador) e os nomes não voltam atrás
    var fica = { paineis: E.paineis, aba: E.aba, sep: E.sep, nomes: E.nomes }, f0 = E.fear;
    E = JSON.parse(u.e);
    Object.keys(fica).forEach(function (k) { E[k] = fica[k]; });
    guarda(); desenhaFear(f0); flutua(E.fear - f0); desenhaCds(); desenhaLuta(); desenhaDesfazer();
    avisa(T("Desfeito: {0}.", "Undone: {0}.", u.o));
  });

  // Mantém o foco do teclado no mesmo botão depois de redesenhar uma lista.
  function chaveFoco() {
    var a = document.activeElement;
    if (!a || !a.dataset) return null;
    var s = Object.keys(a.dataset).map(function (k) {
      return "[data-" + k.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); }) + '="' + String(a.dataset[k]).replace(/"/g, "") + '"]';
    }).join("");
    return s ? a.tagName.toLowerCase() + s : null;
  }
  function repoeFoco(s) {
    if (!s) return;
    var x = document.querySelector(s);
    if (x && x !== document.activeElement) x.focus();
  }

  // Depois de tirar o item «i» de uma lista, o foco do teclado passa para o «×» do seguinte (ou para «vazio»).
  function focaSeguinte(lista, i, dado, vazio) {
    var prox = lista[Math.min(i, lista.length - 1)];
    var alvo = prox ? document.querySelector("button[data-" + dado + '="' + prox.id + '"][data-acao="tirar"]') : vazio;
    if (alvo) alvo.focus();
  }

  // ---------------------------------------------------------------- separadores
  var tabs = $$('#gm-tabs [role="tab"]'), posicao = {};
  function painelDe(no) {
    while (no && no !== document.body) {
      if (no.getAttribute && no.getAttribute("role") === "tabpanel") return no;
      no = no.parentNode;
    }
    return null;
  }
  // Leva o ecrã para y sem a animação do scroll-behavior (mudar de separador deve ser imediato).
  function rolaPara(y) {
    var h = document.documentElement;
    h.style.scrollBehavior = "auto";
    window.scrollTo(0, Math.max(0, y));
    h.style.scrollBehavior = "";
  }
  // A posição do ecrã em que o separador aberto começa logo abaixo da barra de cima (que, no telemóvel, está por baixo do cabeçalho do site).
  function inicioPaineis() { return $(E.sep).getBoundingClientRect().top + window.pageYOffset - (parseFloat(getComputedStyle(hud).top) || 0) - hud.offsetHeight - 12; }
  function mostraSep(id, foca) {
    if (SEPARADORES.indexOf(id) < 0) id = "sessao";
    var antes = E.sep;
    if (antes !== id) { posicao[antes] = window.pageYOffset; E.sep = id; guarda(); }
    tabs.forEach(function (t) {
      var on = t.getAttribute("aria-controls") === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && foca) t.focus();
    });
    SEPARADORES.forEach(function (s) { $(s).hidden = s !== id; });
    pedeVer();
    return antes !== id;
  }
  function trocaSep(id, foca) {
    if (!mostraSep(id, foca)) return;
    // volta ao sítio onde estava neste separador; da primeira vez, ao início dele
    var topo = inicioPaineis();
    if (posicao[id] != null) rolaPara(posicao[id]);
    else if (window.pageYOffset > topo) rolaPara(topo);
  }
  $("gm-tabs").addEventListener("click", function (ev) {
    var t = ev.target.closest('[role="tab"]');
    if (t) trocaSep(t.getAttribute("aria-controls"));
  });
  $("gm-tabs").addEventListener("keydown", function (ev) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var n = ev.key === "ArrowRight" ? i + 1 : ev.key === "ArrowLeft" ? i - 1 : ev.key === "Home" ? 0 : ev.key === "End" ? tabs.length - 1 : null;
    if (n === null) return;
    ev.preventDefault();
    trocaSep(tabs[(n + tabs.length) % tabs.length].getAttribute("aria-controls"), true);
  });
  // Uma ligação para #luta, #p-morte, #countdowns… abre o separador certo e mostra o sítio.
  function vaiPara(id) {
    var alvo = id && document.getElementById(id), p = alvo && painelDe(alvo);
    if (!p) return false;
    mostraSep(p.id);
    if (alvo.tagName === "DETAILS") alvo.open = true;
    if (alvo === quadro && larga.matches) abreMais();       // no computador o quadro da Fear não se vê: o que tem está no painel da faixa
    if (alvo === p || !alvo.offsetHeight) { if (window.pageYOffset > inicioPaineis()) rolaPara(inicioPaineis()); }
    else alvo.scrollIntoView({ block: "start" });
    return true;
  }
  window.addEventListener("hashchange", function () {
    try { vaiPara(decodeURIComponent(location.hash.slice(1))); } catch (x) { /* endereço mal escrito */ }
  });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ir]");
    if (b) vaiPara(b.dataset.ir);
  });
  // A altura da barra de cima, para os saltos e o foco do teclado pararem abaixo dela.
  var hud = $("gm-hud");
  function medeHud() { document.documentElement.style.setProperty("--gm-hud", hud.offsetHeight + "px"); }
  if (window.ResizeObserver) new ResizeObserver(medeHud).observe(hud);
  window.addEventListener("resize", medeHud);

  // ---------------------------------------------------------------- Fear
  // Um só controlo à vista: − e +, o número e uma barra de 12 segmentos onde se toca ou se arrasta o dedo.
  // No computador, é uma faixa de lado a lado na barra de cima (e o quadro fica escondido: ver o painel abaixo).
  // No telemóvel, está no quadro, e a barra de cima tem uma pílula que só aparece quando o quadro sai do ecrã.
  var barra = $("fear-pips"), faixa = $("hud-fear-barra"), barras = [barra, faixa], quadro = $("fear"), hudFear = $("hud-fear");
  var calmo = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  barras.forEach(function (b) { for (var i = 1; i <= 12; i++) b.appendChild(el("i")); });

  function vibra(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (x) { /* sem vibração */ } }
  function reanima(e, cls) { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); }
  // a classe sai no fim, para a animação não voltar quando a pílula ou o separador reaparecem
  document.addEventListener("animationend", function (ev) {
    if (ev.animationName === "gm-pulso" || ev.animationName === "gm-nao") ev.target.classList.remove(ev.animationName);
  });
  // Não se pode passar de 0 nem de 12: a barra abana e o aviso diz porquê (nada muda, nada para desfazer).
  function nao(msg) {
    if (!calmo) { reanima(barra, "gm-nao"); reanima(hudFear, "gm-nao"); }
    vibra([12, 40, 12]);
    avisa(msg);
  }
  // O «+3» ou «−1» que sobe e se apaga junto ao número que está à vista.
  function flutua(d) {
    if (calmo || !d) return;
    $$(".gm-fear-num, .gm-hud-num").forEach(function (alvo) {
      if (!alvo.offsetParent) return;
      var s = el("span", "gm-delta" + (d < 0 ? " gm-delta-menos" : ""), sinal(d));
      s.setAttribute("aria-hidden", "true");
      alvo.appendChild(s);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1000);
    });
  }
  // antes: o valor anterior, para animar a mudança (sem ele, só redesenha)
  function desenhaFear(antes) {
    var f = E.fear, muda = antes != null && antes !== f && !calmo;
    $$("[data-fear-valor]").forEach(function (o) {
      o.textContent = String(f);
      if (muda) reanima(o, "gm-pulso");
    });
    barras.forEach(function (b) {
      $$("i", b).forEach(function (s, k) {
        var on = k < f;
        // os segmentos que mudam acendem-se (ou apagam-se) em onda, a partir do valor anterior
        var atraso = muda && on !== (k < antes) ? (f > antes ? k - antes : antes - 1 - k) * 28 : 0;
        s.style.transitionDelay = s.style.animationDelay = atraso + "ms";
        s.classList.toggle("gm-on", on);
        s.classList.remove("gm-mira");
      });
      b.setAttribute("aria-valuenow", String(f));
      b.setAttribute("aria-valuetext", T("{0} de 12", "{0} of 12", f));
    });
    [quadro, hudFear].forEach(function (x) {
      x.style.setProperty("--f", String(f / 12));   // o brilho que aquece com a Fear
      x.classList.toggle("gm-zero", f === 0);
    });
    $("fear-log").textContent = E.fearLog;
    $$("[data-pcs]").forEach(function (x) { if (x !== document.activeElement) x.value = String(E.pcs); });
    $$("[data-pcs-txt]").forEach(function (x) { x.textContent = String(E.pcs); });
  }
  // Põe a Fear em «novo» (entre 0 e 12). Só fica para desfazer se o valor mudar.
  function mudaFear(novo, msg, oQue, depois) {
    var antes = E.fear, f = Math.max(0, Math.min(12, novo));
    if (f !== antes) { marca(oQue); vibra(8); }
    E.fear = f;
    E.fearLog = msg + " Fear: " + antes + " → " + f + (novo > 12 ? T(" (máximo 12).", " (maximum 12).") : ".") + (depois ? " " + depois : "");
    guarda(); desenhaFear(antes); flutua(f - antes);
    avisa(E.fearLog);
  }
  // Pede a Fear «n» com o − e o +, o teclado ou a barra: fora de 0 a 12, abana e diz porquê.
  function pedeFear(n, msg, oQue) {
    if (n > 12) return nao(T("Já tens 12 Fear, o máximo.", "You already have 12 Fear, the maximum."));
    if (n < 0) return nao(T("Não tens Fear para gastar.", "You have no Fear to spend."));
    if (n !== E.fear) mudaFear(n, msg, oQue);
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-fear]");
    if (!b) return;
    var d = Number(b.dataset.fear);
    pedeFear(E.fear + d, d < 0 ? T("Gastaste {0}.", "Spent {0}.", -d) : T("Ganhaste {0}.", "Gained {0}.", d),
      d < 0 ? T("gastar {0} Fear", "spend {0} Fear", -d) : T("ganhar {0} Fear", "gain {0} Fear", d));
  });

  // A barra: tocar num segmento põe a Fear nesse valor (tocar no último aceso apaga-o); arrastar segue o dedo.
  // No telemóvel, deslizar na vertical continua a mexer a página (touch-action: pan-y) e não muda a Fear.
  function valorEm(x, caixas) {
    if (x < caixas[0].left) return 0;
    for (var k = 0; k < caixas.length; k++) if (x <= caixas[k].right + 2) return k + 1;
    return 12;
  }
  function previa(n) {
    n = Math.max(0, Math.min(12, n));
    if (n === E.fear) return;
    var a = E.fear;
    E.fear = n; desenhaFear(a); vibra(6);
  }
  // Fim de um toque ou de um arrasto: uma só entrada para desfazer, com o estado de antes do gesto.
  function fecha(a, copia) {
    if (E.fear === a) return;
    marca(T("Fear marcada à mão", "Fear set by hand"), copia);
    E.fearLog = T("Marcado à mão.", "Set by hand.") + " Fear: " + a + " → " + E.fear + ".";
    $("fear-log").textContent = E.fearLog;
    guarda(); flutua(E.fear - a);
    avisa(E.fearLog);
  }
  // Com o rato por cima, os segmentos que um clique mudaria ficam marcados (.gm-mira) antes de se clicar.
  function mira(segs, n) {
    var alvo = n === E.fear ? n - 1 : n;
    segs.forEach(function (s, k) { s.classList.toggle("gm-mira", n != null && (k < E.fear) !== (k < alvo)); });
  }
  function caixasDe(segs) { return segs.map(function (s) { return s.getBoundingClientRect(); }); }
  function ligaBarra(b) {
    var segs = $$("i", b), gesto = null;
    b.addEventListener("pointerdown", function (ev) {
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      mira(segs, null);
      gesto = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, a: E.fear, copia: JSON.stringify(E), arrasta: false, caixas: caixasDe(segs) };
      if (ev.pointerType === "mouse") {
        ev.preventDefault();
        try { b.setPointerCapture(ev.pointerId); } catch (x) { /* sem captura */ }
      }
    });
    b.addEventListener("pointermove", function (ev) {
      if (!gesto) { if (ev.pointerType === "mouse") mira(segs, valorEm(ev.clientX, caixasDe(segs))); return; }
      if (ev.pointerId !== gesto.id) return;
      if (!gesto.arrasta) {
        var dx = Math.abs(ev.clientX - gesto.x0), dy = Math.abs(ev.clientY - gesto.y0);
        if (dx < 6 || dx < dy) return;
        gesto.arrasta = true; b.classList.add("gm-a-arrastar");
      }
      previa(valorEm(ev.clientX, gesto.caixas));
    });
    b.addEventListener("pointerleave", function () { mira(segs, null); });
    b.addEventListener("pointerup", function (ev) {
      if (!gesto || ev.pointerId !== gesto.id) return;
      var g = gesto; gesto = null; b.classList.remove("gm-a-arrastar");
      if (!g.arrasta) { var n = valorEm(ev.clientX, g.caixas); previa(n === g.a ? n - 1 : n); }
      fecha(g.a, g.copia);
    });
    b.addEventListener("pointercancel", function () {
      if (!gesto) return;
      var g = gesto; gesto = null; b.classList.remove("gm-a-arrastar");
      previa(g.a);   // o browser ficou com o gesto (para deslizar a página): volta ao valor de antes
    });
    b.addEventListener("keydown", function (ev) {
      var k = ev.key;
      var n = k === "ArrowRight" || k === "ArrowUp" ? E.fear + 1 : k === "ArrowLeft" || k === "ArrowDown" ? E.fear - 1 :
        k === "Home" ? 0 : k === "End" ? 12 : null;
      if (n === null) return;
      ev.preventDefault();
      pedeFear(n, T("Marcado à mão.", "Set by hand."), T("Fear marcada à mão", "Fear set by hand"));
    });
  }
  barras.forEach(ligaBarra);

  // No computador, o «Fear N ⌄» da faixa abre um painel por baixo dela com o que, no telemóvel, está no quadro
  // (último registo, descansos, PCs na mesa e início da campanha): as mesmas peças mudam de sítio com a largura.
  var mais = $("fear-mais"), numHud = hudFear.querySelector(".gm-hud-num");
  var larga = window.matchMedia ? window.matchMedia("(min-width: 48rem)") : { matches: true };
  var pecas = [$("fear-log"), quadro.querySelector(".gm-fear-rest"), quadro.querySelector(".gm-fear-pe")];
  function abreMais(foca) {
    mais.hidden = false; hudFear.classList.add("gm-aberto"); numHud.setAttribute("aria-expanded", "true");
    if (foca) $("fear-short").focus();
  }
  function fechaMais() {
    if (mais.hidden) return;
    var dentro = mais.contains(document.activeElement);
    mais.hidden = true; hudFear.classList.remove("gm-aberto");
    if (larga.matches) numHud.setAttribute("aria-expanded", "false");
    if (dentro) numHud.focus();   // quem usa o teclado não perde o sítio
  }
  // Os separadores também mudam: no telemóvel são uma barra presa em baixo, e têm de estar fora da barra de cima.
  var separadores = $("gm-tabs"), hudDentro = hud.querySelector(".gm-hud-in");
  function arruma() {
    fechaMais();
    if (larga.matches) hudDentro.insertBefore(separadores, hudDentro.firstChild); else hud.parentNode.insertBefore(separadores, hud);
    pecas.forEach(function (p) { (larga.matches ? mais : quadro).appendChild(p); });
    if (larga.matches) numHud.setAttribute("aria-expanded", "false"); else numHud.removeAttribute("aria-expanded");
  }
  arruma();
  if (larga.addEventListener) larga.addEventListener("change", arruma); else if (larga.addListener) larga.addListener(arruma);
  numHud.addEventListener("click", function (ev) {
    if (!larga.matches) return;   // no telemóvel, leva ao quadro (data-ir)
    ev.stopPropagation();
    if (mais.hidden) abreMais(ev.detail === 0); else fechaMais();
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !mais.hidden) fechaMais(); });
  document.addEventListener("pointerdown", function (ev) {
    if (!mais.hidden && !mais.contains(ev.target) && !numHud.contains(ev.target)) fechaMais();
  });

  // Os descansos e o início fecham o painel, para se ver a faixa mudar; os PCs mudam-se com ele aberto.
  $("fear-short").addEventListener("click", function () {
    var d = rola(4);
    mudaFear(E.fear + d, "Short rest: 1d4 = " + d + ".", T("Fear do short rest", "short rest Fear"));
    fechaMais();
  });
  $("fear-long").addEventListener("click", function () {
    var d = rola(4);
    mudaFear(E.fear + d + E.pcs, "Long rest: 1d4 = " + d + ", + " + E.pcs + " PCs = " + (d + E.pcs) + ".", T("Fear do long rest", "long rest Fear"),
      T("Podes avançar um countdown long-term.", "You can advance a long-term countdown."));
    fechaMais();
  });
  $("fear-inicio").addEventListener("click", function () {
    if (E.fear > 0 && E.fear !== E.pcs && !window.confirm(T("Começar a campanha com {0} Fear (1 por PC)? Agora tens {1}.", "Start the campaign with {0} Fear (1 per PC)? You have {1} now.", E.pcs, E.fear))) return;
    mudaFear(E.pcs, T("Início da campanha: 1 por PC.", "Campaign start: 1 per PC."), T("início da campanha", "campaign start"));
    fechaMais();
  });

  // No telemóvel, a pílula da Fear na barra de cima só aparece quando o número e os botões do quadro não estão
  // todos à vista. No computador, o quadro está escondido (altura 0), por isso a faixa fica sempre.
  var ctlFear = $("fear-ctl"), pedido = false;
  function verPilula() {
    pedido = false;
    var r = ctlFear.getBoundingClientRect(), t = $("gm-tabs").getBoundingClientRect();
    var fundo = t.top > window.innerHeight / 2 ? t.top : window.innerHeight;   // no telemóvel, os separadores estão em baixo
    var aVista = r.height > 0 && r.top >= hud.getBoundingClientRect().bottom - 2 && r.bottom <= fundo + 2;
    hud.classList.toggle("gm-fear-a-vista", aVista);
  }
  function pedeVer() { if (!pedido) { pedido = true; requestAnimationFrame(verPilula); } }
  window.addEventListener("scroll", pedeVer, { passive: true });
  window.addEventListener("resize", pedeVer);
  // Os PCs mudam a Fear do long rest e o orçamento da luta: a mudança fica para desfazer como as outras
  // (senão, desfazer uma mudança anterior repunha também os PCs dessa altura, sem o dizer).
  function mudaPcs(n) {
    var novo = lim(n, 1, 8, 4);
    if (novo !== E.pcs) {
      marca(T("PCs na mesa: {0} → {1}", "PCs at the table: {0} → {1}", E.pcs, novo));
      E.pcs = novo;
      guarda();
    }
    desenhaFear(); desenhaLuta();
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-pcs-passo]");
    if (b) mudaPcs(E.pcs + Number(b.dataset.pcsPasso));
  });
  $$("[data-pcs]").forEach(function (x) {
    x.addEventListener("change", function () { mudaPcs(x.value); x.value = String(E.pcs); });
  });

  // ---------------------------------------------------------------- countdowns
  function avanca(c, n) {
    if (n <= 0 || c.disparou) return null;
    var antes = c.valor;
    c.valor = Math.max(0, c.valor - n);
    if (c.valor > 0) return Q(c.nome) + " " + antes + " → " + c.valor;
    if (c.loop) {
      c.voltas += 1;
      if (c.loop === "mais") c.inicio += 1;
      else if (c.loop === "menos") c.inicio = Math.max(1, c.inicio - 1);
      c.valor = c.inicio;
      return T("{0} DISPAROU! Volta a {1} (volta {2})", "{0} TRIGGERED! Back to {1} (loop {2})", Q(c.nome), c.inicio, c.voltas);
    }
    c.disparou = true;
    return T("{0} DISPAROU!", "{0} TRIGGERED!", Q(c.nome));
  }
  // Um resultado de action roll: nas rolagens com Fear o GM ganha 1 Fear; os countdowns avançam pela tabela.
  // Só fica para desfazer se a Fear ou algum countdown mudar (um sucesso com Hope sem countdowns não muda nada).
  function avancaTodos(res) {
    var copia = JSON.stringify(E), antes = JSON.stringify([E.fear, E.cds]);
    var msgs = [], fear = "", f0 = E.fear;
    if (res === "ff" || res === "sf") {
      E.fear = Math.min(12, f0 + 1);
      fear = "Fear " + f0 + " → " + E.fear + (f0 === 12 ? T(" (já está no máximo)", " (already at the maximum)") : "");
      E.fearLog = RESULTADO[res] + ": +1. " + fear + ".";
    }
    E.cds.forEach(function (c) {
      var n = 0;
      if (res === "descanso") n = c.tipo === "long" ? 1 : 0;
      else if (c.tipo === "standard") n = 1;
      else if (c.tipo === "progress" || c.tipo === "consequence") n = AVANCO[res][c.tipo];
      var m = avanca(c, n);
      if (m) msgs.push(m);
    });
    var semCd = E.cds.length ? T("nenhum countdown avança", "no countdown advances") : T("não há countdowns", "there are no countdowns");
    E.cdLog = RESULTADO[res] + ": " + (msgs.length ? msgs.join("; ") : semCd) + ".";
    if (JSON.stringify([E.fear, E.cds]) !== antes) marca(RESULTADO[res], copia);
    guarda(); desenhaFear(f0); flutua(E.fear - f0); desenhaCds();
    if (E.fear !== f0) vibra(8);
    avisa(RESULTADO[res] + ": " + (fear ? fear + "; " : "") + (msgs.length ? msgs.join("; ") : semCd) + ".");
  }
  function desenhaCds() {
    var foco = chaveFoco(), lista = $("cd-lista");
    esvazia(lista);
    E.cds.forEach(function (c) {
      var li = el("li", "gm-cd" + (c.disparou ? " gm-disparou" : "") + (c.tipo === "progress" ? " gm-cd-bom" : c.tipo === "consequence" ? " gm-cd-mau" : ""));
      var topo = el("div", "gm-cd-topo");
      topo.appendChild(el("strong", null, c.nome));
      var chips = el("span", "gm-chips");
      chips.appendChild(el("span", "chip", NOME_TIPO[c.tipo]));
      if (c.loop) chips.appendChild(el("span", "chip", NOME_LOOP[c.loop] + (c.voltas ? " · " + c.voltas + "×" : "")));
      topo.appendChild(chips);
      li.appendChild(topo);
      var meio = el("div", "gm-cd-meio");
      meio.appendChild(botao("gm-btn gm-redondo", "−1", { cd: String(c.id), acao: "menos" }, T("Avançar {0} 1", "Advance {0} by 1", Q(c.nome))));
      var v = el("output", "gm-cd-valor", c.disparou ? "0" : String(c.valor));
      v.setAttribute("aria-label", T("{0} está em {1}", "{0} is at {1}", Q(c.nome), c.disparou ? 0 : c.valor));
      meio.appendChild(v);
      meio.appendChild(el("span", "gm-mini", T("de {0}", "of {0}", c.inicio)));
      meio.appendChild(botao("gm-btn gm-redondo", "+1", { cd: String(c.id), acao: "mais" }, T("Recuar {0} 1", "Move {0} back by 1", Q(c.nome))));
      var pes = el("span", "gm-cd-pes");
      var repor = botao("gm-btn gm-redondo gm-pequeno", "↺", { cd: String(c.id), acao: "repor" }, T("Repor {0} no início", "Reset {0} to the start", Q(c.nome)));
      repor.title = T("Repor no início", "Reset to the start");
      var tirar = botao("gm-btn gm-redondo gm-pequeno gm-x", "×", { cd: String(c.id), acao: "tirar" }, T("Tirar {0}", "Remove {0}", Q(c.nome)));
      tirar.title = T("Tirar", "Remove");
      pes.appendChild(repor); pes.appendChild(tirar);
      meio.appendChild(pes);
      li.appendChild(meio);
      // trilho: um traço por passo que falta (até 20 passos)
      var passos = Math.max(c.inicio, c.valor);
      if (passos <= 20) {
        var tr = el("div", "gm-cd-trilho");
        tr.setAttribute("aria-hidden", "true");
        for (var k = 0; k < passos; k++) tr.appendChild(el("i", !c.disparou && k < c.valor ? "gm-on" : null));
        li.appendChild(tr);
      }
      if (c.disparou) li.appendChild(el("p", "gm-aviso", T("Disparou: acontece o efeito.", "Triggered: the effect happens.")));
      lista.appendChild(li);
    });
    $("cd-vazio").hidden = E.cds.length > 0;
    $("cd-log").textContent = E.cdLog;
    desenhaBarra();
    repoeFoco(foco);
  }
  $("cd-novo").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var nome = $("cd-nome").value.trim();
    if (!nome) return;
    var ini = lim($("cd-inicio").value, 1, 99, 4);
    marca(T("criar {0}", "create {0}", Q(nome.slice(0, 60))));
    E.cds.push({ id: E.prox++, nome: nome.slice(0, 60), tipo: $("cd-tipo").value, inicio: ini, inicio0: ini, valor: ini,
                 loop: $("cd-loop").value, voltas: 0, disparou: false });
    E.cdLog = T("Criado {0}, começa em {1}.", "Created {0}, starts at {1}.", Q(nome.slice(0, 60)), ini);
    $("cd-nome").value = "";
    guarda(); desenhaCds();
    avisa(E.cdLog);
    $("cd-nome").focus();
  });
  $("cd-aleatorio").addEventListener("click", function () {
    var d = rola(6);
    $("cd-inicio").value = String(d);
    avisa(T("Início aleatório", "Random start") + ": d6 = " + d + ".");
  });
  document.addEventListener("click", function (ev) {
    var r = ev.target.closest("[data-res]");
    if (r) { avancaTodos(r.dataset.res); return; }
    var b = ev.target.closest("[data-cd]");
    if (!b) return;
    var c = porId(E.cds, b.dataset.cd);
    if (!c) return;
    var a = b.dataset.acao;
    if (a === "menos") {
      if (c.disparou) { E.cdLog = T("{0} já disparou: usa Repor.", "{0} has already triggered: use Reset.", Q(c.nome)); avisa(E.cdLog); desenhaCds(); return; }
      marca(T("avançar {0}", "advance {0}", Q(c.nome)));
      E.cdLog = avanca(c, 1);
    } else if (a === "mais") {
      marca(T("recuar {0}", "move back {0}", Q(c.nome)));
      if (c.disparou) { c.disparou = false; c.valor = 1; } else c.valor = Math.min(99, c.valor + 1);
      E.cdLog = T("{0} volta para {1}.", "{0} goes back to {1}.", Q(c.nome), c.valor);
    } else if (a === "repor") {
      marca(T("repor {0}", "reset {0}", Q(c.nome)));
      c.inicio = c.inicio0; c.valor = c.inicio0; c.voltas = 0; c.disparou = false;
      E.cdLog = T("{0} reposto em {1}.", "{0} reset to {1}.", Q(c.nome), c.valor);
    } else if (a === "tirar") {
      marca(T("tirar {0}", "remove {0}", Q(c.nome)));
      var i = E.cds.indexOf(c);
      E.cds = E.cds.filter(function (x) { return x !== c; });
      E.cdLog = T("Tirado {0}.", "Removed {0}.", Q(c.nome));
      guarda(); desenhaCds();
      avisa(E.cdLog);
      focaSeguinte(E.cds, i, "cd", $("cd-novo-caixa").querySelector("summary"));
      return;
    } else return;
    guarda(); desenhaCds();
    avisa(E.cdLog);
  });

  // Barra de cima: os countdowns mais perto de disparar.
  function desenhaBarra() {
    var ativos = E.cds.filter(function (c) { return !c.disparou; }).sort(function (a, b) { return a.valor - b.valor; });
    var s = ativos.slice(0, 2).map(function (c) { return c.nome + " " + c.valor; }).join(" · ");
    var disp = E.cds.length - ativos.length;
    var t = s + (disp ? (s ? " · " : "") + disp + (EN ? " triggered" : " disparado" + (disp > 1 ? "s" : "")) : "");
    $$("[data-barra-cd]").forEach(function (x) { x.textContent = t; });
    $("hud-cd").hidden = !t;
  }

  // ---------------------------------------------------------------- luta
  var abertas = {};          // fichas abertas nas cartas dos adversários (só nesta visita)
  var sel = $("adv-escolha");
  TIPOS.forEach(function (t) {
    var g = el("optgroup"); g.label = t + (t === "Minion" ? T(" (1 BP por grupo)", " (1 BP per group)") : " (" + CUSTO[t] + " BP)");
    D.adversarios.filter(function (a) { return a.tipo === t; }).forEach(function (a) {
      var o = el("option", null, a.nome + " · Dif " + a.dificuldade + " · HP " + a.hp);
      o.value = a.nome; g.appendChild(o);
    });
    if (g.children.length) sel.appendChild(g);
  });

  function minionX(a) {
    var s = ADV[a.ref];
    if (!s) return 0;
    var f = s.features.filter(function (x) { return /^Minion \(\d+\)$/.test(x.nome); })[0];
    return f ? Number(/\d+/.exec(f.nome)[0]) : 0;
  }
  function hordaDano(a) {
    var s = ADV[a.ref];
    if (!s) return "";
    var f = s.features.filter(function (x) { return /^Horde \(.+\)$/.test(x.nome); })[0];
    return f ? /^Horde \((.+)\)$/.exec(f.nome)[1] : "";
  }
  function aplicaDano(a, dano) {
    if (!(dano > 0)) return T("0 de dano: não marca nada.", "0 damage: nothing is marked.");
    if (a.tipo === "Minion" || a.lim === "None") {
      a.hpM = a.hp;
      var x = minionX(a), extra = x ? Math.floor(dano / x) : 0;
      return T("{0} de dano: Minion derrotado.", "{0} damage: Minion defeated.", dano) +
        (extra ? T(" Derrota mais {0} Minion{1} ao alcance do ataque (Minion ({2})).", " Defeats {0} more Minion{1} within the attack's range (Minion ({2})).", extra, extra > 1 ? "s" : "", x) : "");
    }
    // "None" num threshold (por exemplo o Octopus, 3/None) quer dizer que essa gravidade não existe
    var t = a.lim.split("/"), maj = Number(t[0]), sev = Number(t[1]);
    var m = isFinite(sev) && dano >= sev ? 3 : isFinite(maj) && dano >= maj ? 2 : 1;
    a.hpM = Math.min(a.hp, a.hpM + m);
    return T("{0} de dano: {1}, marca {2} HP.", "{0} damage: {1}, marks {2} HP.", dano, m === 3 ? "Severe" : m === 2 ? "Major" : "Minor", m) +
      (a.hpM >= a.hp ? T(" Derrotado!", " Defeated!") : "");
  }
  function bp() {
    var advs = E.luta.advs, conta = {};
    TIPOS.forEach(function (t) { conta[t] = 0; });
    advs.forEach(function (a) { conta[a.tipo] += 1; });
    var gasto = Math.ceil(conta.Minion / E.pcs);
    Object.keys(CUSTO).forEach(function (t) { gasto += CUSTO[t] * conta[t]; });
    var solos = conta.Solo >= 2, sem = advs.length > 0 && !(conta.Bruiser || conta.Horde || conta.Leader || conta.Solo);
    var orc = 3 * E.pcs + 2 - (E.luta.facil ? 1 : 0) + (E.luta.dificil ? 2 : 0) - (E.luta.dano ? 2 : 0) - (solos ? 2 : 0) + (sem ? 1 : 0);
    return { gasto: gasto, orc: orc, solos: solos, sem: sem };
  }
  function pipsLinha(a, campo, max, marcados, rotulo) {
    var linha = el("div", "gm-linha");
    linha.appendChild(el("span", "gm-rotulo", rotulo));
    var g = el("div", "gm-marcas " + (campo === "hp" ? "gm-marcas-hp" : "gm-marcas-st"));
    for (var k = 1; k <= max; k++) {
      var b = el("button", "gm-marca");
      b.type = "button"; b.dataset.adv = String(a.id); b.dataset[campo] = String(k);
      b.setAttribute("aria-pressed", k <= marcados ? "true" : "false");
      b.setAttribute("aria-label", a.nome + ": " + rotulo + " " + T("{0} de {1}", "{0} of {1}", k, max));
      g.appendChild(b);
    }
    linha.appendChild(g);
    linha.appendChild(el("span", "gm-conta", marcados + "/" + max));
    return linha;
  }
  function rotulado(rotulo, texto, cls) {
    var p = el("p", cls);
    p.appendChild(el("b", null, rotulo));
    p.appendChild(document.createTextNode(texto));
    return p;
  }
  function quadradinho(rotulo, valor) {
    var q = el("span", "gm-tile");
    q.appendChild(el("small", null, rotulo));
    q.appendChild(el("b", null, valor));
    return q;
  }
  function cartaAdv(a) {
    var s = ADV[a.ref], morto = a.hpM >= a.hp;
    var art = el("article", "card gm-adv" + (morto ? " gm-derrotado" : ""));
    var topo = el("div", "gm-adv-topo");
    topo.appendChild(el("strong", null, a.nome));
    topo.appendChild(el("span", "chip", a.tipo + (a.porHP ? " · " + a.porHP + "/HP" : "")));
    if (morto) topo.appendChild(el("span", "chip gm-chip-morto", T("Derrotado", "Defeated")));
    topo.appendChild(botao("gm-btn gm-redondo gm-pequeno gm-x", "×", { adv: String(a.id), acao: "tirar" }, T("Tirar {0} da luta", "Remove {0} from the fight", a.nome)));
    art.appendChild(topo);
    var t = a.lim === "None" ? ["—", "—"] : a.lim.split("/").map(function (x) { return x === "None" ? "—" : x; });
    var st = el("div", "gm-tiles");
    st.appendChild(quadradinho("Difficulty", String(a.dif)));
    st.appendChild(quadradinho("Major", t[0]));
    st.appendChild(quadradinho("Severe", t[1]));
    st.appendChild(quadradinho("ATK", a.atk || "—"));
    art.appendChild(st);
    art.appendChild(el("p", "gm-ataque", s ? s.ataque + " · " + s.alcance + " · " + s.dano : a.ataque));
    art.appendChild(pipsLinha(a, "hp", a.hp, a.hpM, "HP"));
    if (a.stress) art.appendChild(pipsLinha(a, "st", a.stress, a.stM, "Stress"));
    // SRD: o HP e o Stress dos adversários «function the same way they do for PCs» (último Stress e Stress que já não cabe).
    if (a.stress && a.stM >= a.stress && !morto)
      art.appendChild(el("p", "gm-mini gm-aviso", T("Stress todo marcado: fica Vulnerable até limpar 1 Stress. Se tiver de marcar mais Stress, marca 1 HP em vez disso.",
        "All Stress marked: Vulnerable until it clears 1 Stress. If it has to mark more Stress, it marks 1 HP instead.")));
    if (a.tipo === "Horde" && a.porHP) {
      var meia = a.hpM * 2 >= a.hp, hd = hordaDano(a);
      art.appendChild(el("p", "gm-mini" + (meia ? " gm-aviso" : ""), T("Criaturas: {0}.", "Creatures: {0}.", a.porHP * (a.hp - a.hpM)) +
        (meia ? T(" Metade ou mais dos HP marcados: o ataque faz {0}.", " Half or more of the HP marked: the attack deals {0}.", hd || T("o dano do Horde", "the Horde damage")) : "")));
    }
    var f = el("form", "gm-dano");
    f.dataset.adv = String(a.id);
    var inp = el("input"); inp.type = "number"; inp.min = "0"; inp.max = "200"; inp.inputMode = "numeric"; inp.name = "dano";
    inp.placeholder = T("Dano final", "Final damage");
    inp.setAttribute("aria-label", T("Dano final em {0}", "Final damage to {0}", a.nome));
    var ok = el("button", "gm-btn", T("Aplicar", "Apply")); ok.type = "submit";
    f.appendChild(inp); f.appendChild(ok);
    art.appendChild(f);
    if (a.log) art.appendChild(el("p", "note gm-log", a.log));
    if (s) {
      var d = el("details", "gm-ficha");
      d.dataset.ficha = String(a.id);
      if (abertas[a.id]) d.open = true;
      d.appendChild(el("summary", null, T("Ficha do SRD: ", "SRD stat block: ") + s.nome));
      d.appendChild(el("p", "gm-desc", s.descricao));
      d.appendChild(rotulado("Motives & Tactics: ", s.motivos));
      if (s.experiencia) d.appendChild(rotulado("Experience: ", s.experiencia));
      s.features.forEach(function (ft) {
        var pf = rotulado(ft.nome + " - " + ft.tipo + ": ", ft.texto, "gm-feat");
        if (/\bspend (a|\d+) Fear\b/i.test(ft.texto)) pf.appendChild(el("span", "chip gm-chip-fear", "Fear"));
        d.appendChild(pf);
      });
      art.appendChild(d);
    }
    return art;
  }
  function desenhaLuta() {
    var foco = chaveFoco(), r = bp(), lista = $("luta-lista");
    $("bp-gasto").textContent = String(r.gasto);
    $("bp-orcamento").textContent = String(r.orc);
    var resto = r.orc - r.gasto;
    $("bp-resto").textContent = resto > 0 ? T("(sobram {0})", "({0} left)", resto) :
    resto < 0 ? T("(passaste {0}: luta mais difícil)", "({0} over: a harder fight)", -resto) : T("(certinho)", "(spot on)");
    $("bp-resto").className = "gm-mini" + (resto < 0 ? " gm-mau" : "");
    $("bp-barra").style.width = (r.orc > 0 ? Math.min(100, 100 * r.gasto / r.orc) : 100) + "%";
    $("bp-medidor").classList.toggle("gm-passou", resto < 0);
    $("bp-solos").classList.toggle("gm-ativo", r.solos);
    $("bp-sem").classList.toggle("gm-ativo", r.sem);
    // resumo à vista, com o quadro dos ajustes fechado
    var aj = [E.pcs + " PCs"];
    if (E.luta.facil) aj.push(T("−1 mais fácil", "−1 easier"));
    if (E.luta.dificil) aj.push(T("+2 mais difícil", "+2 harder"));
    if (E.luta.dano) aj.push(T("−2 dano extra", "−2 extra damage"));
    if (r.solos) aj.push(T("−2 dois ou mais Solos", "−2 two or more Solos"));
    if (r.sem) aj.push(T("+1 sem Bruisers, Hordes, Leaders nem Solos", "+1 no Bruisers, Hordes, Leaders or Solos"));
    $("bp-resumo").textContent = aj.join(" · ");
    $("bp-facil").checked = E.luta.facil; $("bp-dificil").checked = E.luta.dificil; $("bp-dano").checked = E.luta.dano;
    esvazia(lista);
    E.luta.advs.forEach(function (a) { lista.appendChild(cartaAdv(a)); });
    $("luta-vazia").hidden = E.luta.advs.length > 0;
    $("luta-acoes").hidden = E.luta.advs.length === 0;
    repoeFoco(foco);
  }
  ["facil", "dificil", "dano"].forEach(function (k) {
    $("bp-" + k).addEventListener("change", function () { marca(T("ajuste dos Battle Points", "Battle Points adjustment")); E.luta[k] = this.checked; guarda(); desenhaLuta(); });
  });
  // O número de um adversário com o nome base: "Dire Wolf" é o 1, "Dire Wolf 3" é o 3; outro nome dá 0.
  function numero(nome, base) {
    if (nome === base) return 1;
    var m = /^(.*) (\d+)$/.exec(nome);
    return m && m[1] === base ? Number(m[2]) : 0;
  }
  function junta(dados, qtd) {
    marca(T("juntar ", "add ") + (qtd > 1 ? qtd + " × " : "") + dados.nomeBase);
    var iguais = E.luta.advs.filter(function (x) { return x.ref === dados.ref && numero(x.nome, dados.nomeBase) > 0; });
    var k = Math.max.apply(null, [0].concat(iguais.map(function (x) { return numero(x.nome, dados.nomeBase); })));   // continua depois do maior
    if (iguais.length === 1 && iguais[0].nome === dados.nomeBase) iguais[0].nome = dados.nomeBase + " 1";
    for (var n = 0; n < qtd; n++) {
      k += 1;
      var a = {};
      Object.keys(dados).forEach(function (c) { if (c !== "nomeBase") a[c] = dados[c]; });
      a.id = E.prox++; a.nome = (k === 1 && qtd === 1) ? dados.nomeBase : dados.nomeBase + " " + k; a.hpM = 0; a.stM = 0; a.log = "";
      E.luta.advs.push(a);
    }
    guarda(); desenhaLuta();
    var r = bp();
    avisa(T("Juntaste ", "Added ") + (qtd > 1 ? qtd + " × " : "") + dados.nomeBase + ". Battle Points: " + T("{0} de {1}.", "{0} of {1}.", r.gasto, r.orc));
  }
  $("adv-srd").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var s = ADV[sel.value];
    if (!s) return;
    junta({ ref: s.nome, nomeBase: s.nome, tipo: s.tipo, hp: s.hp, stress: s.stress, dif: s.dificuldade, lim: s.limiares,
            atk: s.atk, ataque: "", porHP: s.porHP || 0 }, lim($("adv-qtd").value, 1, 20, 1));
  });
  $("adv-mao").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var nome = $("mao-nome").value.trim();
    if (!nome) return;
    var maj = lim($("mao-major").value, 1, 60, 7), sev = Math.max(maj + 1, lim($("mao-severe").value, 1, 99, 12));
    var atk = $("mao-atk").value.trim().replace("−", "-");
    if (!/^[+-]?\d+$/.test(atk)) atk = "+1";
    if (atk[0] !== "-" && atk[0] !== "+") atk = "+" + atk;
    var tipo = $("mao-tipo").value;
    junta({ ref: "", nomeBase: nome.slice(0, 60), tipo: tipo, hp: tipo === "Minion" ? 1 : lim($("mao-hp").value, 1, 30, 5),
            stress: lim($("mao-stress").value, 0, 20, 3), dif: lim($("mao-dif").value, 1, 40, 11), lim: tipo === "Minion" ? "None" : maj + "/" + sev,
            atk: atk, ataque: $("mao-ataque").value.trim().slice(0, 100), porHP: 0 }, 1);
    $("mao-nome").value = "";
  });
  $("luta-curar").addEventListener("click", function () {
    marca(T("limpar HP e Stress", "clear HP and Stress"));
    E.luta.advs.forEach(function (a) { a.hpM = 0; a.stM = 0; a.log = ""; });
    guarda(); desenhaLuta();
    avisa(T("HP e Stress limpos em todos os adversários.", "HP and Stress cleared on every adversary."));
  });
  $("luta-limpar").addEventListener("click", function () {
    if (!E.luta.advs.length) return;
    marca(T("acabar a luta", "end the fight"));
    var n = E.luta.advs.length;
    E.luta.advs = []; abertas = {};
    guarda(); desenhaLuta();
    avisa(EN ? "Fight over: " + n + " adversar" + (n > 1 ? "ies" : "y") + " removed. You can undo."
             : "Luta acabada: " + n + " adversário" + (n > 1 ? "s tirados" : " tirado") + ". Podes desfazer.");
    sel.focus();
  });
  $("luta-lista").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-adv]");
    if (!b) return;
    var a = porId(E.luta.advs, b.dataset.adv);
    if (!a) return;
    if (b.dataset.acao === "tirar") {
      marca(T("tirar {0}", "remove {0}", a.nome));
      var i = E.luta.advs.indexOf(a);
      E.luta.advs = E.luta.advs.filter(function (x) { return x !== a; });
      delete abertas[a.id];
      guarda(); desenhaLuta();
      avisa(T("Tirado {0}.", "Removed {0}.", a.nome));
      focaSeguinte(E.luta.advs, i, "adv", sel);   // luta vazia: volta à escolha de fichas
      return;
    } else if (b.dataset.hp) {
      marca(T("HP de {0}", "{0}'s HP", a.nome));
      var n = Number(b.dataset.hp); a.hpM = a.hpM === n ? n - 1 : n;      // como a barra da Fear: tocar no último marcado tira-o
    } else if (b.dataset.st) {
      marca(T("Stress de {0}", "{0}'s Stress", a.nome));
      var m = Number(b.dataset.st); a.stM = a.stM === m ? m - 1 : m;
    } else return;
    guarda(); desenhaLuta();
  });
  $("luta-lista").addEventListener("submit", function (ev) {
    var f = ev.target.closest("form[data-adv]");
    if (!f) return;
    ev.preventDefault();
    var a = porId(E.luta.advs, f.dataset.adv);
    if (!a) return;
    marca(T("dano em {0}", "damage to {0}", a.nome));
    a.log = aplicaDano(a, lim(f.elements.dano.value, 0, 200, 0));
    guarda(); desenhaLuta();
    avisa(a.nome + ": " + a.log);
    var i2 = document.querySelector('form[data-adv="' + a.id + '"] input');
    if (i2) i2.focus();
  });
  $("luta-lista").addEventListener("toggle", function (ev) {
    var d = ev.target;
    if (d.dataset && d.dataset.ficha) abertas[d.dataset.ficha] = d.open;
  }, true);

  // ---------------------------------------------------------------- quadros, procura nas regras e abas
  var quadros = $$("details.painel"), padrao = {};
  var regras = $$("#regras-paineis details.painel"), procura = $("regras-procura");
  function abertoGuardado(d) { return Object.prototype.hasOwnProperty.call(E.paineis, d.id) ? E.paineis[d.id] : padrao[d.id]; }
  quadros.forEach(function (d) {
    padrao[d.id] = d.open;
    d.open = abertoGuardado(d);
    // durante uma procura os quadros abrem sozinhos: isso não fica guardado
    d.addEventListener("toggle", function () { if (!procura.value.trim() || regras.indexOf(d) < 0) { E.paineis[d.id] = d.open; guarda(); } });
  });
  // Procura sem ligar a acentos nem a maiúsculas: "agua" encontra "água". Cada letra dá uma letra,
  // para as posições do texto normalizado servirem no texto original.
  function letra(ch) {
    var n = (ch.normalize ? ch.normalize("NFD").replace(/[̀-ͯ]/g, "") : ch).toLowerCase();
    return n.length === 1 ? n : ch;
  }
  function normaliza(s) { var o = ""; for (var k = 0; k < s.length; k++) o += letra(s[k]); return o; }
  function tiraMarcas() {
    $$("mark.gm-achado").forEach(function (m) {
      var pai = m.parentNode;
      pai.replaceChild(document.createTextNode(m.textContent), m);
      pai.normalize();
    });
  }
  function marcaTexto(raiz, q) {
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), nos = [], n;
    while ((n = w.nextNode())) nos.push(n);
    nos.forEach(function (no) {
      var t = no.nodeValue, nt = normaliza(t), k = nt.indexOf(q);
      if (k < 0) return;
      var frag = document.createDocumentFragment(), ult = 0;
      while (k >= 0) {
        frag.appendChild(document.createTextNode(t.slice(ult, k)));
        frag.appendChild(el("mark", "gm-achado", t.slice(k, k + q.length)));
        ult = k + q.length; k = nt.indexOf(q, ult);
      }
      frag.appendChild(document.createTextNode(t.slice(ult)));
      no.parentNode.replaceChild(frag, no);
    });
  }
  function procurar() {
    var q = normaliza(procura.value.trim()), achados = 0;
    tiraMarcas();
    regras.forEach(function (d) {
      if (!q) { d.hidden = false; d.open = abertoGuardado(d); return; }
      var ok = normaliza(d.textContent).indexOf(q) >= 0;
      d.hidden = !ok;
      if (!ok) return;
      achados += 1; d.open = true;
      if (q.length >= 2) marcaTexto(d, q);
    });
    $("regras-nada").hidden = !q || achados > 0;
  }
  procura.addEventListener("input", procurar);
  procura.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && procura.value) { procura.value = ""; procurar(); } });
  function abreTodos(abrir) { regras.forEach(function (d) { if (!d.hidden) d.open = abrir; }); }
  $("regras-abrir").addEventListener("click", function () { abreTodos(true); });
  $("regras-fechar").addEventListener("click", function () { abreTodos(false); });
  function mostraAba(t) {
    $$("[data-aba]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.aba === t ? "true" : "false"); });
    $$(".gm-aba").forEach(function (x) { x.hidden = x.dataset.trait !== t; });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-aba]");
    if (!b) return;
    E.aba = b.dataset.aba; guarda(); mostraAba(E.aba);
  });

  // ---------------------------------------------------------------- dados
  function saida(id, partes) {
    var o = $(id);
    esvazia(o);
    partes.forEach(function (p) { if (p) o.appendChild(typeof p === "string" ? el("p", "gm-mini", p) : p); });
  }
  function dado(valor, cls, rotulo) {
    var s = el("span", "gm-dado" + (cls ? " " + cls : ""));
    s.appendChild(el("b", null, String(valor)));
    s.appendChild(el("small", null, rotulo));
    return s;
  }
  function linhaDados(dados, total) {
    var l = el("div", "gm-dados-linha");
    dados.forEach(function (d) { l.appendChild(d); });
    l.appendChild(el("span", "gm-dados-total", "= " + total));
    return l;
  }
  $("rolar-dualidade").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var h = rola(12), f = rola(12), mod = lim($("dd-mod").value, -10, 20, 0), van = Number($("dd-van").value), d6 = van ? rola(6) : 0;
    var total = h + f + mod + van * d6, dif = lim($("dd-dif").value, 1, 40, 0);
    var conta = "Hope " + h + " + Fear " + f + (van ? (van > 0 ? " + " : " − ") + d6 + " (" + (van > 0 ? T("vantagem", "advantage") : T("desvantagem", "disadvantage")) + ")" : "") +
                (mod ? " " + sinalSolto(mod) : "") + " = " + total + ".";
    var ds = [dado(h, "gm-dado-hope", "Hope"), dado(f, "gm-dado-fear", "Fear")];
    if (van) ds.push(dado((van > 0 ? "+" : "−") + d6, null, van > 0 ? T("vantagem", "advantage") : T("desvant.", "disadv.")));
    if (mod) ds.push(dado(sinal(mod), "gm-dado-mod", "mod."));
    var res;
    if (h === f) res = el("strong", "gm-crit-txt", T("Crítico! Sucesso automático (conta com Hope).", "Critical! Automatic success (counts as with Hope)."));
    else {
      var com = h > f ? "Hope" : "Fear";
      res = el("strong", h > f ? "gm-hope-txt" : "gm-fear-txt", dif ? (total >= dif ? T("Sucesso", "Success") : T("Falha", "Failure")) + T(" com ", " with ") + com + "." : total + T(" com ", " with ") + com + ".");
    }
    saida("dd-saida", [linhaDados(ds, total), res, conta]);
  });
  $("rolar-d20").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var a = rola(20), van = Number($("gm-van").value), b = van ? rola(20) : 0;
    var fica = van > 0 ? Math.max(a, b) : van < 0 ? Math.min(a, b) : a;
    var atk = lim($("gm-atk").value, -10, 20, 0), total = fica + atk, eva = lim($("gm-eva").value, 1, 30, 0);
    var conta = "d20: " + a + (van ? T(" e {0} (fica o {1})", " and {0} (keep the {1})", b, van > 0 ? T("maior", "highest") : T("menor", "lowest")) : "") + " " + sinalSolto(atk) + " = " + total + ".";
    var ds = [dado(a, "gm-dado-d20" + (van && a !== fica ? " gm-dado-fora" : ""), "d20")];
    if (van) ds.push(dado(b, "gm-dado-d20" + (b !== fica || a === b ? " gm-dado-fora" : ""), "d20"));
    ds.push(dado(sinal(atk), "gm-dado-mod", "ATK"));
    var res;
    if (fica === 20) res = el("strong", "gm-crit-txt", T("20 natural: acerta e é crítico (soma o máximo dos dados de dano).", "Natural 20: a hit and a critical (add the maximum of the damage dice)."));
    else if (eva) res = el("strong", total >= eva ? "gm-fear-txt" : "gm-hope-txt", (total >= eva ? T("Acerta", "Hit") : T("Falha", "Miss")) + " (Evasion " + eva + ").");
    else res = null;
    saida("gm-saida", [linhaDados(ds, total), res, conta]);
  });
  function rolaExpr(expr) {
    var m = /^\s*(\d{0,2})\s*d\s*(\d{1,4})\s*(?:([+\-−])\s*(\d{1,4}))?\s*$/i.exec(expr);
    if (!m) return null;
    var n = m[1] ? Number(m[1]) : 1, lados = Number(m[2]), mod = m[3] ? (m[3] === "+" ? 1 : -1) * Number(m[4]) : 0;
    if (n < 1 || n > 50 || lados < 2 || lados > 1000) return null;
    var ds = [], nome = n + "d" + lados + (mod ? sinal(mod) : "");
    for (var k = 0; k < n; k++) ds.push(rola(lados));
    return { lados: lados, ds: ds, mod: mod, conta: nome + ": " + ds.join(" + ") + (mod ? " " + sinalSolto(mod) : "") + " = ",
             total: ds.reduce(function (x, y) { return x + y; }, 0) + mod };
  }
  function mostraExpr(expr) {
    var r = rolaExpr(expr);
    if (r === null) { saida("dados-saida", [T("Escreve algo como 2d8+3, 1d20 ou d100.", "Type something like 2d8+3, 1d20 or d100.")]); return; }
    var ds = r.ds.length <= 12 ? r.ds.map(function (v) { return dado(v, null, "d" + r.lados); }) : [];
    if (r.mod && ds.length) ds.push(dado(sinal(r.mod), "gm-dado-mod", "mod."));
    saida("dados-saida", [ds.length ? linhaDados(ds, r.total) : el("p", "gm-dados-total", String(r.total)), r.conta + r.total + "."]);
  }
  $("rolar-dados").addEventListener("submit", function (ev) { ev.preventDefault(); mostraExpr($("dados-expr").value); });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-dado]");
    if (!b) return;
    $("dados-expr").value = "1d" + b.dataset.dado;
    mostraExpr("1d" + b.dataset.dado);
  });

  // ---------------------------------------------------------------- nomes
  function concorda(alc, g) {
    var m = /^(o|a) (\S+)$/.exec(alc);
    if (!m) return alc;
    if (g === "f" && m[1] === "o") return "a " + m[2].replace(/o$/, "a");
    if (g === "m" && m[1] === "a") return "o " + m[2].replace(/a$/, "o");
    return alc;
  }
  function nomeNovo(gen) {
    var t = D.nomes;
    if (!t.d100.length) return null;
    var i = gen === "m" ? rola(40) - 1 : gen === "f" ? 39 + rola(40) : rola(100) - 1;
    var n = t.d100[i], s = n.nome;
    if (!n.povo) s += " " + t.d12[rola(12) - 1];
    else {
      var pais = t.d100.filter(function (x) { return x.povo === n.povo && x.genero === "m" && x.nome !== n.nome; });
      var pai = pais.length ? pais[rola(pais.length) - 1].nome : "";
      if (pai && n.povo === "normando") s = n.genero === "m" ? s + " " + pai + "son" : s + T(", filha de ", ", daughter of ") + pai;
      else if (pai) s += (n.genero === "m" ? " ibn " : " bint ") + pai;
    }
    if ($("nome-alcunha").checked) s += ", " + concorda(t.d20[rola(20) - 1], n.genero);
    return { txt: s, livro: n.livro, povo: n.povo, dado: i + 1 };
  }
  function linhaNome(n) {
    var li = el("li");
    li.appendChild(el("strong", null, n.txt));
    if (n.livro) { var c = el("span", "gm-livro", " †"); c.title = T("Já é uma personagem do livro do GM", "Already a character in the GM's book"); li.appendChild(c); }
    li.appendChild(el("span", "gm-mini", " d100: " + (n.dado === 100 ? "00" : (n.dado < 10 ? "0" : "") + n.dado) + (n.povo ? " · " + (EN && tem(POVOS, n.povo) ? POVOS[n.povo] : n.povo) : "")));
    return li;
  }
  function desenhaNomes() {
    var ol = $("nomes-lista");
    esvazia(ol);
    E.nomes.forEach(function (n, k) { var li = linhaNome(n); if (k === 0) li.className = "gm-novo-nome"; ol.appendChild(li); });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-nome]");
    if (!b) return;
    var n = nomeNovo(b.dataset.nome);
    if (!n) return;
    E.nomes.unshift(n); E.nomes = E.nomes.slice(0, 10);
    guarda();
    // só se junta a linha nova (a lista é aria-live: um leitor de ecrã lê só o nome novo, não os dez)
    var ol = $("nomes-lista"), li = linhaNome(n);
    $$("li", ol).forEach(function (x) { x.className = ""; });
    li.className = "gm-novo-nome";
    ol.insertBefore(li, ol.firstChild);
    while (ol.children.length > 10) ol.removeChild(ol.lastChild);
  });

  // ---------------------------------------------------------------- arranque e outros separadores
  function desenhaTudo() { desenhaFear(); desenhaCds(); desenhaLuta(); desenhaNomes(); mostraAba(E.aba); }
  window.addEventListener("storage", function (ev) {
    if (ev.key !== CHAVE) return;
    var sep = E.sep;
    E = carrega(); E.sep = sep;       // o separador aberto é de cada janela
    pilha = []; desenhaDesfazer();    // o estado mudou noutra janela: o que havia para desfazer já não serve
    desenhaTudo();
  });
  desenhaTudo();
  desenhaDesfazer();
  if (!E.cds.length) $("cd-novo-caixa").open = true;
  document.documentElement.classList.add("gm-js");
  var h0 = "";
  try { h0 = decodeURIComponent(location.hash.slice(1)); } catch (x) { h0 = ""; }
  medeHud();                          // antes do salto: é a altura da barra que diz onde ele pára
  if (!vaiPara(h0)) mostraSep(E.sep);
  // depois de usada, a âncora sai do endereço: ao recarregar, o ecrã abre no separador onde se estava
  else if (window.history && history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  medeHud();
})();
