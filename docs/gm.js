// Ecrã do GM: Fear, countdowns, luta (Battle Points, HP e Stress dos adversários), abas da Difficulty,
// quadros que abrem e fecham, dados e nomes. Tudo fica neste aparelho (localStorage) e funciona sem rede.
// Os dados (fichas do SRD de tier 1 e tabelas de nomes) vêm do gm-dados.js. Nada entra como HTML.
(function () {
  "use strict";
  var CHAVE = "ducado.gm.v1";
  var D = window.GM_DADOS || { adversarios: [], nomes: { d100: [], d12: [], d20: [] } };
  var ADV = {};
  D.adversarios.forEach(function (a) { ADV[a.nome] = a; });
  if (!document.getElementById("fear-pips")) return;

  var TIPOS = ["Minion", "Horde", "Social", "Support", "Ranged", "Skulk", "Standard", "Leader", "Bruiser", "Solo"];
  var CUSTO = { Social: 1, Support: 1, Horde: 2, Ranged: 2, Skulk: 2, Standard: 2, Leader: 3, Bruiser: 4, Solo: 5 };
  var AVANCO = { ff: { progress: 0, consequence: 3 }, fh: { progress: 0, consequence: 2 }, sf: { progress: 1, consequence: 1 },
                 sh: { progress: 2, consequence: 0 }, cr: { progress: 3, consequence: 0 } };
  var RESULTADO = { ff: "Falha com Fear", fh: "Falha com Hope", sf: "Sucesso com Fear", sh: "Sucesso com Hope", cr: "Crítico", descanso: "Descanso" };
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
  function esvazia(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function lim(v, a, b, omissao) {
    if (v === "" || v === null || v === undefined || typeof v === "boolean") return omissao;
    v = Number(v);
    return isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : omissao;
  }
  function txt(v, max) { return typeof v === "string" ? v.slice(0, max || 200) : ""; }
  function rola(n) {
    var a = new Uint32Array(1);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return 1 + (a[0] % n);
  }
  function sinal(n) { return (n < 0 ? "−" : "+") + Math.abs(n); }

  // ---------------------------------------------------------------- estado guardado
  function base() {
    return { versao: 1, pcs: 4, fear: 0, fearLog: "", cds: [], cdLog: "", prox: 1, aba: "agility", paineis: {},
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
    if (e.paineis && typeof e.paineis === "object")
      Object.keys(e.paineis).forEach(function (k) { if (/^p-[a-z-]+$/.test(k)) b.paineis[k] = !!e.paineis[k]; });
    (Array.isArray(e.cds) ? e.cds : []).forEach(function (c) {
      if (!c || typeof c.nome !== "string" || !NOME_TIPO[c.tipo]) return;
      var ini = lim(c.inicio, 1, 99, 4);
      b.cds.push({ id: lim(c.id, 1, 1e9, b.prox++), nome: txt(c.nome, 60), tipo: c.tipo, inicio: ini, inicio0: lim(c.inicio0, 1, 99, ini),
                   valor: lim(c.valor, 0, 99, ini), loop: NOME_LOOP[c.loop] ? c.loop : "", voltas: lim(c.voltas, 0, 999, 0), disparou: !!c.disparou });
    });
    var l = e.luta && typeof e.luta === "object" ? e.luta : {};
    b.luta.facil = !!l.facil; b.luta.dificil = !!l.dificil; b.luta.dano = !!l.dano;
    (Array.isArray(l.advs) ? l.advs : []).forEach(function (a) {
      if (!a || typeof a.nome !== "string" || TIPOS.indexOf(a.tipo) < 0) return;
      var hp = lim(a.hp, 1, 30, 1), st = lim(a.stress, 0, 20, 0);
      b.luta.advs.push({ id: lim(a.id, 1, 1e9, b.prox++), ref: ADV[a.ref] ? a.ref : "", nome: txt(a.nome, 70), tipo: a.tipo,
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
    catch (x) { if (!aviso) { aviso = true; window.alert("Não foi possível guardar neste browser (espaço cheio ou modo privado). O ecrã funciona, mas esquece tudo ao fechar."); } }
  }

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

  // ---------------------------------------------------------------- Fear
  var pips = $("fear-pips");
  for (var i = 1; i <= 12; i++) {
    var p = el("button", "gm-pip");
    p.type = "button"; p.dataset.pip = String(i); p.setAttribute("aria-label", "Fear " + i);
    pips.appendChild(p);
  }
  function mudaFear(novo, msg) {
    var antes = E.fear;
    E.fear = Math.max(0, Math.min(12, novo));
    if (msg) E.fearLog = msg + " Fear: " + antes + " → " + E.fear + (novo > 12 ? " (máximo 12)." : ".");
    guarda(); desenhaFear();
  }
  function desenhaFear() {
    $$("[data-fear-valor]").forEach(function (o) { o.textContent = String(E.fear); });
    $$(".gm-pip", pips).forEach(function (b, k) { b.setAttribute("aria-pressed", k < E.fear ? "true" : "false"); });
    $("fear-log").textContent = E.fearLog;
    $("pcs").value = String(E.pcs);
  }
  pips.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-pip]");
    if (!b) return;
    var n = Number(b.dataset.pip);
    mudaFear(E.fear === n ? n - 1 : n, "Marcado à mão.");
  });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-fear]");
    if (!b) return;
    var d = Number(b.dataset.fear);
    mudaFear(E.fear + d, d < 0 ? "Gastaste " + Math.abs(d) + "." : "Ganhaste " + d + ".");
  });
  $("fear-short").addEventListener("click", function () {
    var d = rola(4);
    mudaFear(E.fear + d, "Short rest: 1d4 = " + d + ".");
  });
  $("fear-long").addEventListener("click", function () {
    var d = rola(4);
    mudaFear(E.fear + d + E.pcs, "Long rest: 1d4 = " + d + ", + " + E.pcs + " PCs = " + (d + E.pcs) + ". Podes avançar um countdown long-term.");
  });
  $("fear-inicio").addEventListener("click", function () {
    if (E.fear > 0 && !window.confirm("Começar a campanha com " + E.pcs + " Fear (1 por PC)? Agora tens " + E.fear + ".")) return;
    mudaFear(E.pcs, "Início da campanha: 1 por PC.");
  });
  $("pcs").addEventListener("change", function () {
    E.pcs = lim(this.value, 1, 8, 4);
    guarda(); desenhaFear(); desenhaLuta();
  });

  // ---------------------------------------------------------------- countdowns
  function avanca(c, n) {
    if (n <= 0 || c.disparou) return null;
    var antes = c.valor;
    c.valor = Math.max(0, c.valor - n);
    if (c.valor > 0) return "«" + c.nome + "» " + antes + " → " + c.valor;
    if (c.loop) {
      c.voltas += 1;
      if (c.loop === "mais") c.inicio += 1;
      else if (c.loop === "menos") c.inicio = Math.max(1, c.inicio - 1);
      c.valor = c.inicio;
      return "«" + c.nome + "» DISPAROU! Volta a " + c.inicio + " (volta " + (c.voltas + 1) + ")";
    }
    c.disparou = true;
    return "«" + c.nome + "» DISPAROU!";
  }
  function avancaTodos(res) {
    var msgs = [];
    E.cds.forEach(function (c) {
      var n = 0;
      if (res === "descanso") n = c.tipo === "long" ? 1 : 0;
      else if (c.tipo === "standard") n = 1;
      else if (c.tipo === "progress" || c.tipo === "consequence") n = AVANCO[res][c.tipo];
      var m = avanca(c, n);
      if (m) msgs.push(m);
    });
    E.cdLog = RESULTADO[res] + ": " + (msgs.length ? msgs.join("; ") + "." : (E.cds.length ? "nenhum countdown avança." : "não há countdowns."));
    guarda(); desenhaCds();
  }
  function desenhaCds() {
    var foco = chaveFoco(), lista = $("cd-lista");
    esvazia(lista);
    E.cds.forEach(function (c) {
      var li = el("li", "gm-cd" + (c.disparou ? " gm-disparou" : "") + (c.tipo === "progress" ? " gm-cd-bom" : c.tipo === "consequence" ? " gm-cd-mau" : ""));
      var topo = el("div", "gm-cd-topo");
      topo.appendChild(el("strong", null, c.nome));
      topo.appendChild(el("span", "chip", NOME_TIPO[c.tipo]));
      if (c.loop) topo.appendChild(el("span", "chip", NOME_LOOP[c.loop] + (c.voltas ? " · " + c.voltas + "×" : "")));
      li.appendChild(topo);
      var meio = el("div", "gm-cd-meio");
      var menos = el("button", "gm-btn gm-redondo", "−1");
      menos.type = "button"; menos.dataset.cd = String(c.id); menos.dataset.acao = "menos"; menos.setAttribute("aria-label", "Avançar «" + c.nome + "» 1");
      var mais = el("button", "gm-btn gm-redondo", "+1");
      mais.type = "button"; mais.dataset.cd = String(c.id); mais.dataset.acao = "mais"; mais.setAttribute("aria-label", "Recuar «" + c.nome + "» 1");
      var v = el("output", "gm-cd-valor", c.disparou ? "0" : String(c.valor));
      v.setAttribute("aria-label", "«" + c.nome + "» está em " + c.valor);
      meio.appendChild(menos); meio.appendChild(v); meio.appendChild(el("span", "gm-mini", "de " + c.inicio)); meio.appendChild(mais);
      li.appendChild(meio);
      if (c.disparou) li.appendChild(el("p", "gm-aviso", "Disparou: acontece o efeito."));
      var pes = el("div", "gm-acoes");
      var repor = el("button", "gm-btn", "Repor");
      repor.type = "button"; repor.dataset.cd = String(c.id); repor.dataset.acao = "repor";
      var tirar = el("button", "gm-btn", "Tirar");
      tirar.type = "button"; tirar.dataset.cd = String(c.id); tirar.dataset.acao = "tirar";
      pes.appendChild(repor); pes.appendChild(tirar);
      li.appendChild(pes);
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
    E.cds.push({ id: E.prox++, nome: nome.slice(0, 60), tipo: $("cd-tipo").value, inicio: ini, inicio0: ini, valor: ini,
                 loop: $("cd-loop").value, voltas: 0, disparou: false });
    E.cdLog = "Criado «" + nome.slice(0, 60) + "», começa em " + ini + ".";
    $("cd-nome").value = "";
    guarda(); desenhaCds();
  });
  $("cd-aleatorio").addEventListener("click", function () {
    var d = rola(6);
    $("cd-inicio").value = String(d);
    $("cd-log").textContent = "Início aleatório: d6 = " + d + ".";
  });
  document.addEventListener("click", function (ev) {
    var r = ev.target.closest("[data-res]");
    if (r) { avancaTodos(r.dataset.res); return; }
    var b = ev.target.closest("[data-cd]");
    if (!b) return;
    var c = E.cds.filter(function (x) { return String(x.id) === b.dataset.cd; })[0];
    if (!c) return;
    var a = b.dataset.acao;
    if (a === "menos") E.cdLog = avanca(c, 1) || "«" + c.nome + "» já disparou: usa Repor.";
    else if (a === "mais") {
      if (c.disparou) { c.disparou = false; c.valor = 1; } else c.valor = Math.min(99, c.valor + 1);
      E.cdLog = "«" + c.nome + "» volta para " + c.valor + ".";
    } else if (a === "repor") {
      c.inicio = c.inicio0; c.valor = c.inicio0; c.voltas = 0; c.disparou = false;
      E.cdLog = "«" + c.nome + "» reposto em " + c.valor + ".";
    } else if (a === "tirar") {
      var i = E.cds.indexOf(c);
      E.cds = E.cds.filter(function (x) { return x !== c; });
      E.cdLog = "Tirado «" + c.nome + "».";
      guarda(); desenhaCds();
      var prox = E.cds[Math.min(i, E.cds.length - 1)];
      var alvo = prox ? document.querySelector('button[data-cd="' + prox.id + '"][data-acao="tirar"]') : $("cd-nome");
      if (alvo) alvo.focus();
      return;
    }
    guarda(); desenhaCds();
  });

  // Barra de cima: a Fear e os countdowns mais perto de disparar.
  function desenhaBarra() {
    var ativos = E.cds.filter(function (c) { return !c.disparou; }).sort(function (a, b) { return a.valor - b.valor; });
    var s = ativos.slice(0, 2).map(function (c) { return c.nome + " " + c.valor; }).join(" · ");
    var disp = E.cds.length - ativos.length;
    $$("[data-barra-cd]").forEach(function (x) { x.textContent = s + (disp ? (s ? " · " : "") + disp + " disparado" + (disp > 1 ? "s" : "") : ""); });
  }

  // ---------------------------------------------------------------- luta
  var abertas = {};          // fichas abertas nas cartas dos adversários (só nesta visita)
  var sel = $("adv-escolha");
  TIPOS.forEach(function (t) {
    var g = el("optgroup"); g.label = t + (t === "Minion" ? " (1 BP por grupo)" : " (" + CUSTO[t] + " BP)");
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
    if (!(dano > 0)) return "0 de dano: não marca nada.";
    if (a.tipo === "Minion" || a.lim === "None") {
      a.hpM = a.hp;
      var x = minionX(a), extra = x ? Math.floor(dano / x) : 0;
      return dano + " de dano: Minion derrotado." + (extra ? " Derrota mais " + extra + " Minion" + (extra > 1 ? "s" : "") + " ao alcance do ataque (Minion (" + x + "))." : "");
    }
    // "None" num threshold (por exemplo o Octopus, 3/None) quer dizer que essa gravidade não existe
    var t = a.lim.split("/"), maj = Number(t[0]), sev = Number(t[1]);
    var m = isFinite(sev) && dano >= sev ? 3 : isFinite(maj) && dano >= maj ? 2 : 1;
    a.hpM = Math.min(a.hp, a.hpM + m);
    return dano + " de dano: " + (m === 3 ? "Severe" : m === 2 ? "Major" : "Minor") + ", marca " + m + " HP." + (a.hpM >= a.hp ? " Derrotado!" : "");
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
      b.setAttribute("aria-label", a.nome + ": " + rotulo + " " + k + " de " + max);
      g.appendChild(b);
    }
    linha.appendChild(g);
    linha.appendChild(el("span", "gm-mini", marcados + "/" + max));
    return linha;
  }
  function cartaAdv(a) {
    var s = ADV[a.ref], morto = a.hpM >= a.hp;
    var art = el("article", "card gm-adv" + (morto ? " gm-derrotado" : ""));
    var topo = el("div", "card-top");
    topo.appendChild(el("strong", null, a.nome));
    var chips = el("span", "gm-chips");
    chips.appendChild(el("span", "chip", a.tipo + (a.porHP ? " · " + a.porHP + "/HP" : "")));
    if (morto) chips.appendChild(el("span", "chip gm-chip-morto", "Derrotado"));
    var x = el("button", "gm-btn gm-redondo", "×");
    x.type = "button"; x.dataset.adv = String(a.id); x.dataset.acao = "tirar"; x.setAttribute("aria-label", "Tirar " + a.nome + " da luta");
    chips.appendChild(x);
    topo.appendChild(chips);
    art.appendChild(topo);
    var st = el("p", "gm-stats");
    [["Difficulty", String(a.dif)], ["Thresholds", a.lim === "None" ? "—" : a.lim.replace(/None/g, "—")], ["ATK", a.atk]].forEach(function (par) {
      var sp = el("span"); sp.appendChild(el("b", null, par[0] + " ")); sp.appendChild(document.createTextNode(par[1])); st.appendChild(sp);
    });
    art.appendChild(st);
    art.appendChild(el("p", "gm-ataque", s ? s.ataque + ": " + s.alcance + " · " + s.dano : a.ataque));
    art.appendChild(pipsLinha(a, "hp", a.hp, a.hpM, "HP"));
    if (a.stress) art.appendChild(pipsLinha(a, "st", a.stress, a.stM, "Stress"));
    if (a.tipo === "Horde" && a.porHP) {
      var meia = a.hpM * 2 >= a.hp, hd = hordaDano(a);
      art.appendChild(el("p", "gm-mini" + (meia ? " gm-aviso" : ""), "Criaturas: " + a.porHP * (a.hp - a.hpM) + "." +
        (meia ? " Metade ou mais dos HP marcados: o ataque faz " + (hd || "o dano do Horde") + "." : "")));
    }
    var f = el("form", "gm-dano");
    f.dataset.adv = String(a.id);
    var lab = el("label", "gm-campo", "Dano ");
    var inp = el("input"); inp.type = "number"; inp.min = "0"; inp.max = "200"; inp.inputMode = "numeric"; inp.name = "dano";
    inp.setAttribute("aria-label", "Dano final em " + a.nome);
    lab.appendChild(inp);
    var ok = el("button", "gm-btn", "Aplicar"); ok.type = "submit";
    f.appendChild(lab); f.appendChild(ok);
    art.appendChild(f);
    if (a.log) art.appendChild(el("p", "note gm-log", a.log));
    if (s) {
      var d = el("details", "gm-ficha");
      d.dataset.ficha = String(a.id);
      if (abertas[a.id]) d.open = true;
      d.appendChild(el("summary", null, "Ficha do SRD: " + s.nome));
      d.appendChild(el("p", "gm-desc", s.descricao));
      var mo = el("p"); mo.appendChild(el("b", null, "Motives & Tactics: ")); mo.appendChild(document.createTextNode(s.motivos)); d.appendChild(mo);
      if (s.experiencia) { var ex = el("p"); ex.appendChild(el("b", null, "Experience: ")); ex.appendChild(document.createTextNode(s.experiencia)); d.appendChild(ex); }
      s.features.forEach(function (ft) {
        var pf = el("p", "gm-feat");
        pf.appendChild(el("b", null, ft.nome + " - " + ft.tipo + ": "));
        pf.appendChild(document.createTextNode(ft.texto));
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
    $("bp-resto").textContent = resto > 0 ? "(sobram " + resto + ")" : resto < 0 ? "(passaste " + -resto + ": luta mais difícil)" : "(certinho)";
    $("bp-resto").className = "gm-mini" + (resto < 0 ? " gm-mau" : "");
    $("bp-solos").classList.toggle("gm-ativo", r.solos);
    $("bp-sem").classList.toggle("gm-ativo", r.sem);
    $("bp-facil").checked = E.luta.facil; $("bp-dificil").checked = E.luta.dificil; $("bp-dano").checked = E.luta.dano;
    esvazia(lista);
    E.luta.advs.forEach(function (a) { lista.appendChild(cartaAdv(a)); });
    $("luta-vazia").hidden = E.luta.advs.length > 0;
    repoeFoco(foco);
  }
  ["facil", "dificil", "dano"].forEach(function (k) {
    $("bp-" + k).addEventListener("change", function () { E.luta[k] = this.checked; guarda(); desenhaLuta(); });
  });
  // O número de um adversário com o nome base: "Dire Wolf" é o 1, "Dire Wolf 3" é o 3; outro nome dá 0.
  function numero(nome, base) {
    if (nome === base) return 1;
    var m = /^(.*) (\d+)$/.exec(nome);
    return m && m[1] === base ? Number(m[2]) : 0;
  }
  function junta(dados, qtd) {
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
    E.luta.advs.forEach(function (a) { a.hpM = 0; a.stM = 0; a.log = ""; });
    guarda(); desenhaLuta();
  });
  $("luta-limpar").addEventListener("click", function () {
    if (E.luta.advs.length && !window.confirm("Tirar os " + E.luta.advs.length + " adversários da luta?")) return;
    E.luta.advs = []; abertas = {};
    guarda(); desenhaLuta();
  });
  $("luta-lista").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-adv]");
    if (!b) return;
    var a = E.luta.advs.filter(function (x) { return String(x.id) === b.dataset.adv; })[0];
    if (!a) return;
    if (b.dataset.acao === "tirar") {
      var i = E.luta.advs.indexOf(a);
      E.luta.advs = E.luta.advs.filter(function (x) { return x !== a; });
      delete abertas[a.id];
      guarda(); desenhaLuta();
      // o foco do teclado passa para o adversário seguinte (ou para a escolha de fichas, se a luta ficou vazia)
      var prox = E.luta.advs[Math.min(i, E.luta.advs.length - 1)];
      var alvo = prox ? document.querySelector('button[data-adv="' + prox.id + '"][data-acao="tirar"]') : sel;
      if (alvo) alvo.focus();
      return;
    } else if (b.dataset.hp) {
      var n = Number(b.dataset.hp); a.hpM = a.hpM >= n ? n - 1 : n;
    } else if (b.dataset.st) {
      var m = Number(b.dataset.st); a.stM = a.stM >= m ? m - 1 : m;
    } else return;
    guarda(); desenhaLuta();
  });
  $("luta-lista").addEventListener("submit", function (ev) {
    var f = ev.target.closest("form[data-adv]");
    if (!f) return;
    ev.preventDefault();
    var a = E.luta.advs.filter(function (x) { return String(x.id) === f.dataset.adv; })[0];
    if (!a) return;
    a.log = aplicaDano(a, lim(f.elements.dano.value, 0, 200, 0));
    guarda(); desenhaLuta();
    var i2 = document.querySelector('form[data-adv="' + a.id + '"] input');
    if (i2) i2.focus();
  });
  $("luta-lista").addEventListener("toggle", function (ev) {
    var d = ev.target;
    if (d.dataset && d.dataset.ficha) abertas[d.dataset.ficha] = d.open;
  }, true);

  // ---------------------------------------------------------------- quadros e abas
  $$("details.painel").forEach(function (d) {
    if (Object.prototype.hasOwnProperty.call(E.paineis, d.id)) d.open = E.paineis[d.id];
    d.addEventListener("toggle", function () { E.paineis[d.id] = d.open; guarda(); });
  });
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
    partes.forEach(function (p) { o.appendChild(typeof p === "string" ? document.createTextNode(p) : p); });
  }
  $("rolar-dualidade").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var h = rola(12), f = rola(12), mod = lim($("dd-mod").value, -10, 20, 0), van = Number($("dd-van").value), d6 = van ? rola(6) : 0;
    var total = h + f + mod + van * d6, dif = lim($("dd-dif").value, 1, 40, 0);
    var conta = "Hope " + h + " + Fear " + f + (van ? (van > 0 ? " + " : " − ") + d6 + " (" + (van > 0 ? "vantagem" : "desvantagem") + ")" : "") +
                (mod ? " " + sinal(mod).replace(/^([+−])/, "$1 ") : "") + " = " + total + ". ";
    var res;
    if (h === f) res = el("strong", "gm-crit-txt", "Crítico! Sucesso automático (conta com Hope).");
    else {
      var com = h > f ? "Hope" : "Fear";
      res = el("strong", h > f ? "gm-hope-txt" : "gm-fear-txt", dif ? (total >= dif ? "Sucesso" : "Falha") + " com " + com + "." : total + " com " + com + ".");
    }
    saida("dd-saida", [conta, res]);
  });
  $("rolar-d20").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var a = rola(20), van = Number($("gm-van").value), b = van ? rola(20) : 0;
    var fica = van > 0 ? Math.max(a, b) : van < 0 ? Math.min(a, b) : a;
    var atk = lim($("gm-atk").value, -10, 20, 0), total = fica + atk, eva = lim($("gm-eva").value, 1, 30, 0);
    var conta = "d20: " + a + (van ? " e " + b + " (fica o " + (van > 0 ? "maior" : "menor") + ")" : "") + " " + sinal(atk).replace(/^([+−])/, "$1 ") + " = " + total + ". ";
    var res;
    if (fica === 20) res = el("strong", "gm-crit-txt", "20 natural: acerta e é crítico (soma o máximo dos dados de dano).");
    else if (eva) res = el("strong", total >= eva ? "gm-fear-txt" : "gm-hope-txt", total >= eva ? "Acerta (Evasion " + eva + ")." : "Falha (Evasion " + eva + ").");
    else res = el("strong", null, total + ".");
    saida("gm-saida", [conta, res]);
  });
  function rolaExpr(expr) {
    var m = /^\s*(\d{0,2})\s*d\s*(\d{1,4})\s*(?:([+\-−])\s*(\d{1,4}))?\s*$/i.exec(expr);
    if (!m) return null;
    var n = m[1] ? Number(m[1]) : 1, lados = Number(m[2]), mod = m[3] ? (m[3] === "+" ? 1 : -1) * Number(m[4]) : 0;
    if (n < 1 || n > 50 || lados < 2 || lados > 1000) return null;
    var ds = [];
    for (var k = 0; k < n; k++) ds.push(rola(lados));
    return { conta: n + "d" + lados + (mod ? sinal(mod) : "") + ": " + ds.join(" + ") + (mod ? " " + sinal(mod).replace(/^([+−])/, "$1 ") : "") + " = ",
             total: ds.reduce(function (x, y) { return x + y; }, 0) + mod };
  }
  function mostraExpr(expr) {
    var r = rolaExpr(expr);
    if (r === null) { saida("dados-saida", ["Escreve algo como 2d8+3, 1d20 ou d100."]); return; }
    saida("dados-saida", [r.conta, el("strong", null, String(r.total))]);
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
      if (pai && n.povo === "normando") s = n.genero === "m" ? s + " " + pai + "son" : s + ", filha de " + pai;
      else if (pai) s += (n.genero === "m" ? " ibn " : " bint ") + pai;
    }
    if ($("nome-alcunha").checked) s += ", " + concorda(t.d20[rola(20) - 1], n.genero);
    return { txt: s, livro: n.livro, povo: n.povo, dado: i + 1 };
  }
  function linhaNome(n) {
    var li = el("li");
    li.appendChild(el("strong", null, n.txt));
    if (n.livro) { var c = el("span", "gm-livro", " †"); c.title = "Já é uma personagem do livro do GM"; li.appendChild(c); }
    li.appendChild(el("span", "gm-mini", " d100: " + (n.dado === 100 ? "00" : (n.dado < 10 ? "0" : "") + n.dado) + (n.povo ? " · " + n.povo : "")));
    return li;
  }
  function desenhaNomes() {
    var ol = $("nomes-lista");
    esvazia(ol);
    E.nomes.forEach(function (n, k) { var li = linhaNome(n); if (k === 0) li.className = "gm-novo"; ol.appendChild(li); });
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
    li.className = "gm-novo";
    ol.insertBefore(li, ol.firstChild);
    while (ol.children.length > 10) ol.removeChild(ol.lastChild);
  });

  // ---------------------------------------------------------------- arranque e outros separadores
  function desenhaTudo() { desenhaFear(); desenhaCds(); desenhaLuta(); desenhaNomes(); mostraAba(E.aba); }
  window.addEventListener("storage", function (ev) {
    if (ev.key !== CHAVE) return;
    E = carrega(); desenhaTudo();
  });
  desenhaTudo();
})();
