// Fichas de personagem: guardar no browser, lista, exportar e importar, marcar durante o jogo e imprimir.
// Tudo fica neste aparelho (localStorage). O texto que vem de ficheiros importados nunca entra como HTML.
(function () {
  "use strict";
  var CHAVE = "ducado.fichas.v1";
  var FORMATO = "ducado-ficha";
  // Língua da página: o mesmo script serve as fichas em português e em inglês (en/fichas.html, com en/fichas-dados.js).
  var EN = document.documentElement.lang === "en";
  // T("português", "English", a, b…): o texto na língua da página, com {0}, {1}… trocados por a, b… (de uma só vez)
  function T(pt, en) {
    var a = arguments;
    return (EN ? en : pt).replace(/\{(\d)\}/g, function (m, k) { return String(a[2 + Number(k)]); });
  }
  function Q(t) { return EN ? "\u201c" + t + "\u201d" : "\u00ab" + t + "\u00bb"; }   // um texto entre aspas
  var D = window.DADOS || { classes: [], tracos: [] };
  var TRACOS = D.tracos.map(function (t) { return t.nome.toLowerCase(); });
  var lista = document.getElementById("lista-fichas");
  var ficha = document.getElementById("ficha");
  if (!lista || !ficha) return;

  function $(s) { return document.querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function lim(v, a, b) { v = Number(v); return isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : a; }
  // Uma chave que é mesmo do dicionário: um texto importado como "constructor" ou "toString" também "existe"
  // em qualquer objeto (vem do protótipo), e usado como elemento ou comunidade rebentava a ficha.
  function tem(o, k) { return typeof k === "string" && Object.prototype.hasOwnProperty.call(o, k); }
  function get(o, p) { return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function set(o, p, v) {
    var ks = p.split("."), ult = ks.pop();
    var alvo = ks.reduce(function (a, k) { return a == null ? a : a[k]; }, o);
    if (alvo != null) alvo[ult] = v;
  }
  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }
  function classe(nome) { return D.classes.filter(function (c) { return c.nome === nome; })[0] || null; }
  function agora() { return new Date().toISOString(); }
  function slug(s) {
    return String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  }

  // ---------- o modelo de uma personagem ----------
  function novoId() { return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8); }
  function arma() { return { nome: "", traco: "", dano: "", feature: "" }; }
  function pares() { return [0, 1, 2].map(function () { return { pergunta: "", resposta: "" }; }); }
  function nova() {
    var t = {}, m = {}, h = agora();
    TRACOS.forEach(function (k) { t[k] = ""; m[k] = false; });
    return {
      id: novoId(), criada: h, mudada: h,
      classe: "", nome: "", pronomes: "", heritage: "", subclasse: "", nivel: "1",
      tracos: t, tracosMarcados: m,
      evasion: "", armor: "", armorMarcados: 0,
      limiares: { major: "", severe: "" },
      hp: { max: 6, marcados: 0 }, stress: { max: 6, marcados: 0 }, hope: 2,
      hopeFeature: "",
      experiences: [0, 1, 2, 3, 4].map(function () { return { texto: "", bonus: "" }; }),
      ouro: { handfuls: 1, bags: 0, chest: 0 },
      classFeature: "", proficiency: 1,
      armas: { primaria: arma(), secundaria: arma() },
      armadura: { nome: "", limiares: "", score: "", feature: "" },
      inventario: "",
      armasInv: [0, 1].map(function () { var a = arma(); a.primaria = false; a.secundaria = false; return a; }),
      background: pares(), ligacoes: pares(), descricao: "", notas: "",
      // Dedicated (Orderborne): "Record three sayings or values your upbringing instilled in you."
      ditos: ["", "", ""],
      // As cartas da personagem e o estado delas na mesa (viradas de lado, tokens em cima).
      cartas: { ancestralidade: "", mistaA: "", mistaB: "", comunidade: "", subclasse: "", dominio: ["", "", ""] },
      mesa: { viradas: {}, tokens: {} },
      // O que se escolheu no assistente, para o equipamento (a ficha guarda o resultado; isto serve para refazer as contas).
      criacao: { primaria: "", secundaria: "", armadura: "", pocao: "", item: "", magias: "", golpe: "",
                 // os últimos valores calculados: só se trocam os campos que ainda os têm (o que se escreveu à mão fica)
                 auto: { evasion: "", armor: "", major: "", severe: "", primaria: "", secundaria: "", armadura: "" } },
      // Os campos de classe das fichas oficiais: Warlock (patrono, esfera, Favor), Seraph (Prayer Dice),
      // Guardian (Unstoppable Die) e Wizard (Strange Patterns).
      classeExtra: { patrono: "", esfera: "", favor: 3, oracao: ["", "", "", "", "", ""], unstoppable: "", padrao: "", combo: "d4" },
      // Os estados em jogo que mudam números da ficha enquanto duram (quadro "Em jogo").
      // Blood Hunter: a arma do Crimson Rite e o tipo de dano; os Mutagens do Mutant (o benefício, o trait com +1 e o com −1).
      efeitos: { dodge: false, noMercy: false, mantle: false, fury: false, unstoppable: false, tava: false, elemento: "",
                 rito: "", ritoTipo: "", mutagenio: "", mutaMais: "", mutaMenos: "" },
      // Folhas extra: o companheiro do Ranger Beastbound (começa com 3 Stress slots, como na folha do companheiro),
      // as Martial Stances do Brawler Martial Artist e a Beastform ativa do Druid (ou a Wolf Form do Lycan, do Blood Hunter).
      extra: {
        comp: { nome: "", animal: "", evasion: "10", exp: [{ texto: "", bonus: "" }, { texto: "", bonus: "" }], ataque: "", dado: "d6", alcance: "Melee", tipo: "phy", stress: 0, stressMax: 3 },
        stances: { conhecidas: ["", ""], ativa: "", focus: 0, favored: "" },
        beastform: "",
        // o trait que subiu +1 com Evolution (Druid), enquanto se está nessa Beastform
        evolucao: ""
      }
    };
  }
  // Copia de um objeto qualquer (guardado ou importado) só os campos conhecidos, com o tipo certo.
  function tipo(modelo, v) {
    if (typeof modelo === "number") return lim(v, 0, 99);
    if (typeof modelo === "boolean") return v === true;
    if (typeof v === "string") return v.slice(0, 4000);
    if (typeof v === "number" && isFinite(v)) return String(v);
    return modelo;
  }
  function copia(alvo, fonte) {
    if (!fonte || typeof fonte !== "object") return;
    Object.keys(alvo).forEach(function (k) {
      if (!Object.prototype.hasOwnProperty.call(fonte, k)) return;
      var a = alvo[k], f = fonte[k];
      if (Array.isArray(a)) {
        if (!Array.isArray(f)) return;
        a.forEach(function (x, i) {
          if (i >= f.length) return;
          if (x && typeof x === "object") copia(x, f[i]); else a[i] = tipo(x, f[i]);
        });
      } else if (a && typeof a === "object") copia(a, f);
      else alvo[k] = tipo(a, f);
    });
  }
  // O máximo de cada marcador da ficha.
  var LIMITES = { "hp.max": 12, "hp.marcados": 12, "stress.max": 12, "stress.marcados": 12, hope: 6, armorMarcados: 12,
    proficiency: 6, "ouro.handfuls": 9, "ouro.bags": 9, "ouro.chest": 1, "extra.comp.stress": 6, "extra.comp.stressMax": 6, "extra.stances.focus": 6, "classeExtra.favor": 6 };
  function normaliza(o) {
    var p = nova(), id = p.id;
    copia(p, o);
    p.id = /^[a-z0-9-]{4,40}$/.test(p.id) ? p.id : id;
    Object.keys(LIMITES).forEach(function (k) { set(p, k, lim(get(p, k), 0, LIMITES[k])); });
    // A mesa tem chaves que dependem das cartas: só ficam as que têm a forma de uma carta.
    var m = o && o.mesa && typeof o.mesa === "object" ? o.mesa : {};
    var vs = m.viradas && typeof m.viradas === "object" ? m.viradas : {}, ts = m.tokens && typeof m.tokens === "object" ? m.tokens : {};
    Object.keys(vs).slice(0, 60).forEach(function (k) { if (CHAVE_CARTA.test(k) && vs[k] === true) p.mesa.viradas[k] = true; });
    Object.keys(ts).slice(0, 60).forEach(function (k) { if (CHAVE_CARTA.test(k)) p.mesa.tokens[k] = lim(ts[k], 0, 20); });
    return p;
  }
  var CHAVE_CARTA = /^(dom|anc|com|sub):[\w’' &\/-]{1,60}$/;

  // ---------- guardar no browser ----------
  var estado = { personagens: [], atual: null };
  var podeGuardar = true, pendente = null;
  function testaArmazenamento() {
    try { localStorage.setItem(CHAVE + ".teste", "1"); localStorage.removeItem(CHAVE + ".teste"); return true; }
    catch (e) { return false; }
  }
  function carrega() {
    var bruto = null;
    try { bruto = localStorage.getItem(CHAVE); } catch (e) { podeGuardar = false; }
    if (!bruto) return;
    try {
      var o = JSON.parse(bruto);
      estado.personagens = Array.isArray(o.personagens) ? o.personagens.map(normaliza) : [];
      estado.atual = typeof o.atual === "string" ? o.atual : null;
    } catch (e) {
      // Dados estragados: guarda-se uma cópia à parte antes de escrever por cima.
      try { localStorage.setItem(CHAVE + ".estragado." + Date.now(), bruto); } catch (e2) {}
      estado.personagens = []; estado.atual = null;
    }
  }
  function guarda() {
    clearTimeout(pendente); pendente = null;
    if (!podeGuardar) return false;
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ versao: 1, personagens: estado.personagens, atual: estado.atual }));
      return true;
    } catch (e) {
      mostraEstado(T("Não foi possível guardar: exporta a ficha para não a perderes.", "Couldn't save: export the sheet so you don't lose it."));
      return false;
    }
  }
  function agenda() {
    clearTimeout(pendente);
    mostraEstado(T("A guardar…", "Saving…"));
    pendente = setTimeout(function () { if (guarda() && $("#estado").textContent === T("A guardar…", "Saving…")) mostraEstado(T("Guardado", "Saved")); }, 400);
  }
  function guardaJa() { if (pendente) guarda(); }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") guardaJa(); });
  window.addEventListener("pagehide", guardaJa);
  // Noutro separador mudaram as fichas: mostra-se o que está guardado, mas este separador continua com a
  // sua ficha aberta, e o que ainda não tinha guardado fica por cima.
  window.addEventListener("storage", function (e) {
    if (e.key !== CHAVE) return;
    var meuAtual = estado.atual, meu = pendente ? atual() : null;
    carrega();
    estado.atual = meuAtual;
    if (meu) {
      var i = -1;
      estado.personagens.forEach(function (x, j) { if (x.id === meu.id) i = j; });
      if (i >= 0) estado.personagens[i] = meu; else estado.personagens.push(meu);
      agenda();
    }
    desenhaLista();
    if (!atual()) ficha.hidden = true;
    else if (!ficha.hidden) { preenche(); if (!assist.hidden) desenhaAssistente(); }
  });

  function mostraEstado(t) { $("#estado").textContent = t; }
  function mensagem(t) { $("#mensagem").textContent = t; }
  function atual() {
    for (var i = 0; i < estado.personagens.length; i++) if (estado.personagens[i].id === estado.atual) return estado.personagens[i];
    return null;
  }
  function data(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleString(EN ? "en-US" : "pt-PT", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  // ---------- lista de personagens ----------
  function botao(texto, rotulo, fn, cls) {
    var b = el("button", "botao pequeno" + (cls ? " " + cls : ""), texto);
    b.type = "button";
    b.setAttribute("aria-label", rotulo);
    b.addEventListener("click", fn);
    return b;
  }
  function desenhaLista() {
    lista.textContent = "";
    $("#lista-vazia").hidden = estado.personagens.length > 0;
    $("#exportar-todas").disabled = !estado.personagens.length;
    estado.personagens.slice().sort(function (a, b) { return b.mudada.localeCompare(a.mudada); }).forEach(function (p) {
      var nome = p.nome || T("Sem nome", "No name");
      var c = el("article", "card ficha-item" + (p.id === estado.atual && !ficha.hidden ? " atual" : ""));
      var topo = el("div", "card-top");
      topo.appendChild(el("strong", "", nome));
      topo.appendChild(el("span", "chip", p.classe || T("Sem classe", "No class")));
      c.appendChild(topo);
      var sub = [p.heritage, p.subclasse].filter(Boolean).join(" · ");
      if (sub) c.appendChild(el("p", "who", sub));
      c.appendChild(el("p", "note", T("Mudada a {0}", "Changed on {0}", data(p.mudada))));
      var acoes = el("div", "acoes-item");
      acoes.appendChild(botao(T("Abrir", "Open"), T("Abrir a ficha de {0}", "Open {0}'s sheet", nome), function () { abre(p.id, true); }));
      acoes.appendChild(botao(T("Duplicar", "Duplicate"), T("Duplicar a ficha de {0}", "Duplicate {0}'s sheet", nome), function () { duplica(p.id); }));
      acoes.appendChild(botao(T("Exportar", "Export"), T("Exportar a ficha de {0}", "Export {0}'s sheet", nome), function () { exporta([p]); }));
      acoes.appendChild(botao(T("Apagar", "Delete"), T("Apagar a ficha de {0}", "Delete {0}'s sheet", nome), function () { apaga(p.id); }, "perigo"));
      c.appendChild(acoes);
      lista.appendChild(c);
    });
  }
  function abre(id, rolar) {
    $("#equipar-msg").textContent = "";
    if (estado.atual !== id) assist.hidden = true;
    estado.atual = id;
    guarda();
    ficha.hidden = false;
    preenche();
    desenhaLista();
    // Abrir ou duplicar a partir da lista: o botão desaparece ao redesenhar a lista, por isso o foco vai para o nome na ficha.
    if (rolar) { ficha.scrollIntoView({ block: "start" }); $("[data-campo='nome']", ficha).focus({ preventScroll: true }); }
  }
  function novaPersonagem() {
    var p = nova();
    estado.personagens.push(p);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    abre(p.id, false);
    mensagem("");
    abreAssistente(0);
  }
  function duplica(id) {
    var o = estado.personagens.filter(function (p) { return p.id === id; })[0];
    if (!o) return;
    var p = normaliza(JSON.parse(JSON.stringify(o)));
    p.id = novoId(); p.criada = p.mudada = agora();
    p.nome = (o.nome || T("Sem nome", "No name")) + T(" (cópia)", " (copy)");
    estado.personagens.push(p);
    abre(p.id, true);
    mensagem(T("Ficha duplicada: {0}.", "Sheet duplicated: {0}.", p.nome));
  }
  function apaga(id) {
    var p = estado.personagens.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    if (!window.confirm(T("Apagar a ficha \"{0}\"? Não dá para desfazer. Se quiseres guardar uma cópia, exporta-a primeiro.",
                          "Delete the sheet \"{0}\"? This can't be undone. If you want to keep a copy, export it first.", p.nome || T("Sem nome", "No name")))) return;
    estado.personagens = estado.personagens.filter(function (x) { return x.id !== id; });
    if (estado.atual === id) { estado.atual = null; ficha.hidden = true; }
    guarda();
    desenhaLista();
    mensagem(T("Ficha apagada: {0}.", "Sheet deleted: {0}.", p.nome || T("Sem nome", "No name")));
    // O botão carregado desapareceu com a ficha: o foco passa para a primeira ficha da lista (ou para "Nova personagem").
    ($("#lista-fichas button") || $("#nova")).focus({ preventScroll: true });
  }

  // ---------- exportar e importar ----------
  function exporta(pers) {
    if (!pers.length) return;
    guardaJa();
    var dados = { formato: FORMATO, versao: 1, exportado: agora(), personagens: pers };
    var blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
    var nome = pers.length === 1 ? (slug(pers[0].nome) || T("personagem", "character")) + "-ducado" : "fichas-ducado-" + agora().slice(0, 10);
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nome + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    mensagem(pers.length === 1 ? T("Exportada: {0}.", "Exported: {0}.", a.download) : T("Exportadas {0} fichas: {1}.", "Exported {0} sheets: {1}.", pers.length, a.download));
  }
  function le(f) {
    return new Promise(function (ok, falha) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result)); };
      r.onerror = function () { falha(new Error(T("não foi possível ler o ficheiro", "the file couldn't be read"))); };
      r.readAsText(f);
    });
  }
  // Um ficheiro pequeno com milhares de fichas vazias encravava a página e ficava guardado: há um máximo,
  // para o ficheiro e para o browser (as fichas que lá já estão mais as novas).
  var MAX_FICHAS = 100;
  // Junta às fichas deste browser as de um ficheiro exportado (já lido); devolve os ids com que ficaram.
  function junta(texto) {
    var o, ids = [];
    try { o = JSON.parse(texto); } catch (e) { throw new Error(T("não é um ficheiro de fichas do Ducado", "it isn't a Ducado sheets file")); }
    if (!o || o.formato !== FORMATO || !Array.isArray(o.personagens)) throw new Error(T("não é um ficheiro de fichas do Ducado", "it isn't a Ducado sheets file"));
    if (o.personagens.length > MAX_FICHAS) throw new Error(T("tem {0} fichas, e o máximo é {1}", "it has {0} sheets, and the maximum is {1}", o.personagens.length, MAX_FICHAS));
    var ps = o.personagens.map(normaliza);
    var novas = ps.filter(function (p) { return !estado.personagens.some(function (x) { return x.id === p.id; }); }).length;
    if (estado.personagens.length + novas > MAX_FICHAS)
      throw new Error(T("ficavam {0} fichas neste browser, e o máximo é {1}; apaga algumas primeiro", "this browser would have {0} sheets, and the maximum is {1}; delete some first", estado.personagens.length + novas, MAX_FICHAS));
    ps.forEach(function (p) {
      var i = -1;
      estado.personagens.forEach(function (x, j) { if (x.id === p.id) i = j; });
      if (i >= 0) {
        var ja = estado.personagens[i].nome || T("Sem nome", "No name");
        if (window.confirm(T("Já tens a ficha \"{0}\". Substituir pela do ficheiro?\n(Cancelar fica com as duas.)", "You already have the sheet \"{0}\". Replace it with the one from the file?\n(Cancel keeps both.)", ja))) estado.personagens[i] = p;
        else if (estado.personagens.length < MAX_FICHAS) { p.id = novoId(); estado.personagens.push(p); }
        else return;               // ficar com as duas passava do máximo: fica a que já cá estava
      } else estado.personagens.push(p);
      ids.push(p.id);
    });
    return ids;
  }
  function importa(ficheiros) {
    var n = 0, erros = [];
    return ficheiros.reduce(function (cadeia, f) {
      return cadeia.then(function () {
        if (f.size > 2000000) throw new Error(T("é grande demais para ser uma ficha", "it's too big to be a sheet"));
        return le(f);
      }).then(function (texto) {
        n += junta(texto).length;
      }).catch(function (e) { erros.push(f.name + ": " + e.message); });
    }, Promise.resolve()).then(function () {
      guarda();
      desenhaLista();
      if (atual()) preenche();
      var feito = n === 0 ? T("Nenhuma ficha importada.", "No sheets imported.") : n === 1 ? T("Importada 1 ficha.", "Imported 1 sheet.") : T("Importadas {0} fichas.", "Imported {0} sheets.", n);
      mensagem(feito + (erros.length ? T(" Não importado: ", " Not imported: ") + erros.join("; ") + "." : ""));
    });
  }

  // ---------- a ficha ----------
  var TRILHAS = {
    hp: { total: 12, valor: "hp.marcados", nome: "HP", max: function (p) { return lim(p.hp.max, 0, 12); } },
    stress: { total: 12, valor: "stress.marcados", nome: "Stress", max: function (p) { return lim(p.stress.max, 0, 12); } },
    hope: { total: 6, valor: "hope", nome: "Hope" },
    armor: { total: 12, valor: "armorMarcados", nome: "Armor Slot", max: function (p) { return lim((parseInt(p.armor, 10) || 0) + armorEmJogo(p), 0, 12); } },
    proficiency: { total: 6, valor: "proficiency", nome: "Proficiency" },
    handfuls: { total: 9, valor: "ouro.handfuls", nome: "Handful" },
    bags: { total: 9, valor: "ouro.bags", nome: "Bag" },
    chest: { total: 1, valor: "ouro.chest", nome: "Chest" },
    compStress: { total: 6, valor: "extra.comp.stress", nome: T("Stress do companheiro", "Companion Stress"), max: function (p) { return lim(p.extra.comp.stressMax, 0, 6); } },
    focus: { total: 6, valor: "extra.stances.focus", nome: "Focus" },
    favor: { total: 6, valor: "classeExtra.favor", nome: "Favor" }
  };
  function maxDe(t, p) { return t.max ? t.max(p) : t.total; }

  function desenhaTracos() {
    var caixa = $("#tracos");
    D.tracos.forEach(function (t) {
      var k = t.nome.toLowerCase();
      var d = el("div", "f-traco");
      var topo = el("div", "f-traco-topo");
      topo.appendChild(el("span", "", t.nome));
      var m = el("button", "marca");
      m.type = "button";
      m.setAttribute("data-marca", k);
      m.setAttribute("aria-label", T("Trait marcado: ", "Marked trait: ") + t.nome);
      topo.appendChild(m);
      d.appendChild(topo);
      var i = el("input", "");
      i.type = "text";
      i.setAttribute("data-campo", "tracos." + k);
      i.setAttribute("aria-label", t.nome);
      i.setAttribute("autocomplete", "off");
      d.appendChild(i);
      var v = el("small", "");
      t.verbos.forEach(function (x, j) { if (j) v.appendChild(document.createElement("br")); v.appendChild(document.createTextNode(x)); });
      d.appendChild(v);
      caixa.appendChild(d);
    });
  }
  function desenhaClasses() {
    var s = $("#classe");
    D.classes.forEach(function (c) { var o = el("option", "", c.nome); o.value = c.nome; s.appendChild(o); });
  }
  function desenhaTrilhas() {
    var p = atual();
    if (!p) return;
    $$("[data-trilha]").forEach(function (caixa) {
      var t = TRILHAS[caixa.getAttribute("data-trilha")];
      var max = maxDe(t, p), v = lim(get(p, t.valor), 0, max);
      if (caixa.children.length !== t.total) {
        caixa.textContent = "";
        for (var n = 1; n <= t.total; n++) {
          var b = el("button", "");
          b.type = "button";
          b.setAttribute("data-n", n);
          caixa.appendChild(b);
        }
      }
      Array.prototype.forEach.call(caixa.children, function (b, i) {
        var n = i + 1, livre = n <= max, marcado = livre && n <= v;
        b.disabled = !livre;
        b.classList.toggle("marcado", marcado);
        b.classList.toggle("indisponivel", !livre);
        b.setAttribute("aria-pressed", marcado ? "true" : "false");
        b.setAttribute("aria-label", t.nome + " " + n + (livre ? "" : T(" (não disponível)", " (not available)")));
      });
    });
    $$(".marca").forEach(function (b) {
      var on = !!p.tracosMarcados[b.getAttribute("data-marca")];
      b.classList.toggle("marcado", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  // As caixas de texto crescem com o texto; na impressão usa-se uma cópia em texto (os browsers cortam as caixas).
  function cresce(t) {
    t.style.height = "auto";
    t.style.height = t.scrollHeight + 2 + "px";
    var e = t.nextElementSibling;
    if (e && e.classList.contains("espelho")) e.textContent = t.value;
  }
  function icone(dominio) {
    var d = (D.dominios || []).filter(function (x) { return x.nome === dominio; })[0];
    var s = el("span", "dom-icone");
    if (d) s.style.setProperty("--icone", "url(" + d.icone + ")");
    s.title = dominio;
    return s;
  }
  function cabecalho(p) {
    $$(".f-cx").forEach(function (x) { x.hidden = x.getAttribute("data-para") !== p.classe; });
    var c = classe(p.classe), ic = $("#icones");
    $("#dominios").textContent = c ? c.dominios.join(" & ") : "";
    $(".f-classe").classList.toggle("f-classe-longa", (p.classe || "").length > 9);   // o Blood Hunter não cabe com a letra normal
    ic.textContent = "";
    if (c) c.dominios.forEach(function (d) { ic.appendChild(icone(d)); });
    $("#evasion-inicial").textContent = c ? "Start at " + c.evasion : "";
    $("#verso-classe").textContent = p.classe || "Class";
    $("#verso-nome").textContent = p.nome;
    document.title = (p.nome ? p.nome + " · " : "") + T("Fichas", "Sheets") + " · Ducado de Portucale";
  }
  function preenche() {
    var p = atual();
    if (!p) return;
    limpaExtras(p);
    desenhaEscolhas(p);
    $$("[data-campo]", ficha).forEach(function (e) {
      var v = get(p, e.getAttribute("data-campo"));
      if (e.type === "checkbox") { e.checked = !!v; return; }
      v = v == null ? "" : String(v);
      if (e.tagName === "SELECT" && v && !$$("option", e).some(function (o) { return o.value === v; })) {
        var o = el("option", "", v); o.value = v; e.appendChild(o);
      }
      if (e.value !== v) e.value = v;
      if (e.tagName === "TEXTAREA") cresce(e);
    });
    cabecalho(p);
    desenhaTrilhas();
    desenhaCartas(p);
    desenhaExtras(p);
    // Texto de class features muito comprido (Warlock, Guardian…): na impressão usa letra mais pequena, para caber na página.
    var cf = $("[data-campo='classFeature']", ficha);
    if (cf) cf.closest("section").classList.toggle("texto-longo", (p.classFeature || "").length > 900);
    var sp0 = spellTrait(p), od = $("#oracao-n");
    if (od) od.textContent = sp0 ? "(" + Math.max(0, tracoEfetivo(p, sp0.toLowerCase())) + T("d4 no início de cada sessão: o teu ", "d4 at the start of each session: your ") + sp0 + ")" : "";
    mostraEfeitos(p, imprimindo);
  }
  function textoFeature(f) { return f ? f.nome + ": " + f.texto : ""; }
  function textoFeatures(fs) { return (fs || []).map(textoFeature).join("\n\n"); }
  // Muda um campo para o valor novo só se ainda estiver vazio ou como a escolha anterior o deixou (o que se escreveu à mão fica).
  function troca(atual, velho, novo) { return (!atual || (velho && atual === velho)) ? (novo || "") : atual; }
  // Sem classe (a opção vazia): sai o que a classe anterior pôs na ficha.
  // Ao mudar de comunidade, saem as perguntas de background da anterior que ainda não têm resposta (como as da classe
  // anterior ao mudar de classe); as que já têm resposta ficam, e o assistente mostra-as para se poderem tirar.
  function temResposta(par) { return !!String(par.resposta || "").trim(); }
  function tiraPerguntasComunidade(p, antes) {
    var a = procura(D.comunidades, antes);
    if (!a || antes === p.cartas.comunidade) return;
    p.background.forEach(function (par) { if (a.perguntas.indexOf(par.pergunta) >= 0 && !temResposta(par)) par.pergunta = ""; });
  }
  var SEM_CLASSE = { hope: null, features: [], perguntas: [], ligacoes: [], subclasses: [], dominios: [], hp: 6 };
  function aplicaClasse(p, antes, depois) {
    var a = classe(antes), d = classe(depois) || SEM_CLASSE;
    var bAntes = bonusSlots(p);
    p.hopeFeature = troca(p.hopeFeature, a && textoFeature(a.hope), textoFeature(d.hope));
    p.classFeature = troca(p.classFeature, a && textoFeatures(a.features), textoFeatures(d.features));
    // Como no verso da ficha oficial: as perguntas de background e as ligações da classe.
    // As da classe anterior sem resposta saem (estejam onde estiverem); as que já têm resposta ficam, para a resposta
    // não ficar debaixo de outra pergunta. Os lugares vazios (sem pergunta nem resposta) ficam com as da classe nova.
    [["background", "perguntas"], ["ligacoes", "ligacoes"]].forEach(function (x) {
      var velhas = a ? a[x[1]] || [] : [], novas = (d[x[1]] || []).slice(), pares = p[x[0]];
      pares.forEach(function (par) { if (velhas.indexOf(par.pergunta) >= 0 && !temResposta(par)) par.pergunta = ""; });
      pares.forEach(function (par) { var i = novas.indexOf(par.pergunta); if (i >= 0) novas.splice(i, 1); });
      pares.forEach(function (par) { if (!par.pergunta && !temResposta(par) && novas.length) par.pergunta = novas.shift(); });
    });
    // A subclasse e as cartas de domínio da classe anterior deixam de servir.
    if (!d.subclasses.some(function (s) { return s.nome === p.cartas.subclasse; })) {
      if (p.subclasse === p.cartas.subclasse) p.subclasse = "";
      p.cartas.subclasse = "";
    }
    p.cartas.dominio = p.cartas.dominio.map(function (n) {
      var c = cartaDominio(n);
      return c && d.dominios.indexOf(c.dominio) >= 0 ? n : "";
    });
    var bDepois = bonusSlots(p);
    if (a ? p.hp.max === a.hp + bAntes.hp : p.hp.max === 6 + bAntes.hp) p.hp.max = d.hp + bDepois.hp;
    if (p.stress.max === 6 + bAntes.stress) p.stress.max = 6 + bDepois.stress;
  }
  function muda(p) { limpaMesa(p); limpaExtras(p); p.mudada = agora(); agenda(); }
  // A Beastform ativa só serve ao Druid (e a Wolf Form ao Lycan) e a stance ativa só ao Martial Artist: noutra classe ou
  // subclasse, saem (senão, ao voltar, a personagem aparecia já transformada ou já numa stance).
  function limpaExtras(p) {
    var durAntes = p.efeitos.mutagenio === "Durable";
    if (!procura(formasDe(p), p.extra.beastform)) p.extra.beastform = "";
    if (!p.extra.beastform || p.classe !== "Druid" || TRACOS.indexOf(p.extra.evolucao) < 0) p.extra.evolucao = "";
    var st = p.extra.stances;
    if (p.cartas.subclasse !== "Martial Artist" || st.conhecidas.indexOf(st.ativa) < 0) st.ativa = "";
    if (TRACOS.indexOf(st.favored) < 0) st.favored = "";
    // Os estados que esta personagem já não tem (outra classe, subclasse ou cartas) saem.
    EFEITOS.forEach(function (x) { if (!x.para(p)) p.efeitos[x.id] = typeof p.efeitos[x.id] === "string" ? "" : false; });
    if (!tem(ELEMENTOS, p.efeitos.elemento)) p.efeitos.elemento = "";
    // Crimson Rite: numa das armas ativas, com dano phy ou mag; Mutagens: um benefício, +1 a um trait e −1 a outro.
    var ef = p.efeitos;
    if (["primaria", "secundaria"].indexOf(ef.rito) < 0) ef.rito = "";
    if (!ef.rito || ["phy", "mag"].indexOf(ef.ritoTipo) < 0) ef.ritoTipo = "";
    if (!tem(MUTAGENIOS, ef.mutagenio)) ef.mutagenio = "";
    if (!ef.mutagenio || TRACOS.indexOf(ef.mutaMais) < 0) ef.mutaMais = "";
    if (!ef.mutagenio || TRACOS.indexOf(ef.mutaMenos) < 0 || ef.mutaMenos === ef.mutaMais) ef.mutaMenos = "";
    if (durAntes && ef.mutagenio !== "Durable") semDurable(p);
    if (["d4", "d6", "d8", "d10"].indexOf(p.classeExtra.combo) < 0) p.classeExtra.combo = "d4";
    if (p.efeitos.unstoppable && (valor(p.classeExtra.unstoppable) || 0) > maxUnstoppable(p)) acaba(p, "unstoppable");
    p.armasInv.forEach(function (x) { if (x.primaria && x.secundaria) x.secundaria = false; });
    // Cartas de domínio a mais (por exemplo, ao deixar a School of Knowledge): ficam as primeiras.
    var max = maxDominio(p), n = 0;
    p.cartas.dominio = p.cartas.dominio.map(function (x) { if (!x) return ""; n++; return n <= max ? x : ""; });
  }
  function limpaMesa(p) {
    var cs = cartasDe(p), ks = cs.map(function (k) { return k.chave; });
    cs.forEach(function (k) { ks = ks.concat(chavesUsos(k)); });
    // tokens acima do máximo da carta (por exemplo, depois de baixar o nível ou o trait) descem até lá
    cs.forEach(function (k) { if (p.mesa.tokens[k.chave] > maxTokens(p, k)) p.mesa.tokens[k.chave] = maxTokens(p, k); });
    ["viradas", "tokens"].forEach(function (x) {
      Object.keys(p.mesa[x]).forEach(function (k) { if (ks.indexOf(k) < 0) delete p.mesa[x][k]; });
    });
  }

  function campoMudou(e) {
    var alvo = e.target, campo = alvo.getAttribute && alvo.getAttribute("data-campo");
    var p = atual();
    if (!campo || !p) return;
    if (alvo.classList && alvo.classList.contains("em-forma")) return;   // mostra o valor «em jogo», não o guardado: nunca se grava
    var v = alvo.type === "checkbox" ? alvo.checked
      : alvo.getAttribute("data-tipo") === "numero" ? lim(parseInt(alvo.value, 10) || 0, 0, LIMITES[campo] || 12)
      : alvo.value;
    var antes = get(p, campo);
    if (antes === v) return;
    var hAntes = heritageDe(p.cartas), sAntes = p.cartas.subclasse, bAntes = bonusSlots(p), iAntes = inventarioDe(p), noQuadro = !!(alvo.closest && alvo.closest("#efeitos"));
    set(p, campo, v);
    if (campo === "efeitos.mutagenio" && antes === "Durable") semDurable(p);   // trocou o Durable por outro benefício
    // Inventory Weapon: Primary e Secondary dizem o tipo da arma, por isso marcar uma desmarca a outra.
    var mi = /^armasInv\.(\d)\.(primaria|secundaria)$/.exec(campo);
    if (mi && v) {
      var oposta = mi[2] === "primaria" ? "secundaria" : "primaria", cx = $("[data-campo='armasInv." + mi[1] + "." + oposta + "']", ficha);
      p.armasInv[mi[1]][oposta] = false;
      if (cx) cx.checked = false;
    }
    if (campo === "classe") { aplicaClasse(p, antes, v); aplicaEquipamento(p); preenche(); }
    var aviso = "";
    if (campo === "classeExtra.unstoppable" && p.efeitos.unstoppable && (valor(v) || 0) > maxUnstoppable(p)) {
      acaba(p, "unstoppable"); preenche();
      aviso = T("O Unstoppable Die passou de {0}: o dado sai e acabou o Unstoppable.", "The Unstoppable Die went past {0}: the die is removed and Unstoppable ends.", maxUnstoppable(p));
    }
    if (campo.indexOf("cartas.") === 0) {
      // Os campos Heritage e Subclass da frente acompanham as cartas, se ainda não foram escritos à mão.
      p.heritage = troca(p.heritage, hAntes, heritageDe(p.cartas));
      p.subclasse = troca(p.subclasse, sAntes, p.cartas.subclasse);
      if (campo === "cartas.comunidade") { p.inventario = troca(p.inventario, iAntes, inventarioDe(p)); tiraPerguntasComunidade(p, antes); }
      aplicaSlots(p, bAntes);
      aplicaEquipamento(p);
      preenche();
    }
    // O nível, a Agility (Untouchable), a Strength (Bare Bones) e o spellcast trait (Mage Robes) mexem nas contas.
    if (campo === "nivel" || campo.indexOf("tracos.") === 0) { aplicaEquipamento(p); preenche(); }
    if (!assist.hidden && (campo === "classe" || campo.indexOf("cartas.") === 0 || campo.indexOf("tracos.") === 0)) desenhaAssistente();
    if (alvo.tagName === "TEXTAREA") cresce(alvo);
    if (campo === "classe" || campo === "nome") { cabecalho(p); desenhaLista(); }
    if (campo === "armor" || campo === "hp.max" || campo === "stress.max" || campo === "extra.comp.stressMax") desenhaTrilhas();
    if (campo === "extra.comp.nome") desenhaExtras(p);
    if (campo.indexOf("ditos.") === 0) desenhaCartas(p);
    if (campo === "extra.beastform") p.extra.evolucao = "";
    if (["extra.beastform", "extra.evolucao", "extra.stances.ativa", "extra.stances.favored", "efeitos.elemento",
         "efeitos.rito", "efeitos.ritoTipo", "efeitos.mutagenio", "efeitos.mutaMais", "efeitos.mutaMenos"].indexOf(campo) >= 0) { limpaExtras(p); preenche(); }
    // O que está em jogo pode depender do que mudou (um trait no Favored, o Unstoppable Die…).
    else mostraEfeitos(p, imprimindo);
    if (noQuadro && !document.contains(alvo)) { var nx = $("#efeitos [data-campo='" + campo + "']"); if (nx) nx.focus({ preventScroll: true }); }
    muda(p);
    if (aviso) mostraEstado(aviso);   // depois do muda(), que escreve «A guardar…»
  }
  ficha.addEventListener("input", campoMudou);
  ficha.addEventListener("change", campoMudou);
  // Ao sair de um campo de número, mostra-se o valor que ficou (por exemplo, "15" passa a "12").
  ficha.addEventListener("focusout", function (e) {
    if (e.target.getAttribute && e.target.getAttribute("data-tipo") === "numero") preenche();
    else if (e.target.getAttribute && e.target.getAttribute("data-campo") && atual()) mostraEfeitos(atual(), imprimindo);
  });
  ficha.addEventListener("click", function (e) {
    var p = atual();
    if (!p) return;
    var b = e.target.closest(".trilha button");
    if (b && !b.disabled) {
      var t = TRILHAS[b.parentNode.getAttribute("data-trilha")];
      var n = Number(b.getAttribute("data-n")), v = lim(get(p, t.valor), 0, maxDe(t, p));
      set(p, t.valor, v >= n ? n - 1 : n);
      desenhaTrilhas();
      if (t.valor === "proficiency") { aplicaEquipamento(p); preenche(); }
      // SRD: ao marcar o último HP sai-se da Beastform ("If you mark your last Hit Point, you automatically drop out of this form")
      // e da stance ativa ("You also drop out of your active stance when you take Severe damage or mark your last Hit Point").
      var sai = t.valor === "hp.marcados" && v < maxDe(t, p) && get(p, t.valor) >= maxDe(t, p) ? saiNoUltimoHP(p) : [];
      if (sai.length) preenche();
      else if (t.valor === "hp.marcados") mostraEfeitos(p, imprimindo);   // Power Through Pain e Chasing Death contam os HP marcados
      muda(p);
      if (sai.length) mostraEstado(EN ? "Last HP marked: you left " + sai.join(" and ") + "." : "Último HP marcado: saíste da " + sai.join(" e da ") + ".");
      return;
    }
    var m = e.target.closest(".marca");
    if (m) {
      var k = m.getAttribute("data-marca");
      p.tracosMarcados[k] = !p.tracosMarcados[k];
      desenhaTrilhas();
      muda(p);
    }
  });

  // ---------- cartas ----------
  // As cartas refazem-se a partir do texto do SRD (fichas-dados.js), com desenho próprio.
  function procura(lista, nome) { return (lista || []).filter(function (x) { return x.nome === nome; })[0] || null; }
  function cartaDominio(nome) { return nome ? procura(D.cartas, nome) : null; }
  function heritageDe(c) {
    // Mista com a mesma ancestralidade dos dois lados é só essa ancestralidade.
    var a = c.ancestralidade === "Mista" ? (c.mistaA && c.mistaB ? (c.mistaA === c.mistaB ? c.mistaA : c.mistaA + "/" + c.mistaB) : "") : c.ancestralidade;
    return [a, c.comunidade].filter(Boolean).join(" ");
  }
  function primeiro(fs, k) { for (var i = 0; i < fs.length; i++) if (fs[i] && fs[i][k]) return fs[i][k]; return null; }
  // Numa carta com várias features, o «once per…» é só da feature que o diz (o Sparing Touch, e não o Spirit Weapon):
  // é essa a parte que fica gasta quando a carta se vira.
  // Com «once each per…» (as canções do Gifted Performer), a parte vem nos dados e cada opção tem a sua marca (usos).
  function parteDe(fs) {
    var f = fs.filter(function (x) { return x && (x.limite || x.recarga); })[0];
    return f ? f.parte || (fs.length > 1 ? f.nome : null) : null;
  }
  // As chaves das marcas de cada opção de uma carta com usos: "sub:Troubadour/Relaxing Song".
  function chavesUsos(k) { return (k.usos || []).map(function (u) { return k.chave + "/" + u; }); }
  // As cartas da personagem: [{chave, tipo, nome, sub, features | texto, dominio, nivel, recall, limite, parte, tokens}]
  // parte: o nome da parte da carta a que o limite se aplica, quando não é a carta toda.
  function cartasDe(p) {
    var c = p.cartas, out = [];
    function porFeatures(chave, tipo, nome, sub, fs) {
      out.push({ chave: chave, tipo: tipo, nome: nome, sub: sub, features: fs, limite: primeiro(fs, "limite"), parte: parteDe(fs), usos: primeiro(fs, "usos"),
                 recarga: primeiro(fs, "recarga"), tokens: primeiro(fs, "tokens") });
    }
    if (c.ancestralidade === "Mista") {
      var A = procura(D.ancestralidades, c.mistaA), B = procura(D.ancestralidades, c.mistaB);
      if (A && B) porFeatures("anc:mista", "Ancestry", A.nome + " / " + B.nome, T("Ancestralidade mista", "Mixed ancestry"), [A.features[0], B.features[1]]);
    } else {
      var a = procura(D.ancestralidades, c.ancestralidade);
      if (a) porFeatures("anc:" + a.nome, "Ancestry", a.nome, a.ducado, a.features);
    }
    var co = procura(D.comunidades, c.comunidade);
    if (co) porFeatures("com:" + co.nome, "Community", co.nome, co.ducado, [co.feature]);
    if (co && co.nome === "Orderborne" && p.ditos.some(Boolean)) out[out.length - 1].ditos = p.ditos.filter(Boolean);
    var cl = classe(p.classe), sc = cl && procura(cl.subclasses, c.subclasse);
    if (sc) { porFeatures("sub:" + sc.nome, "Subclass · Foundation", sc.nome, cl.nome + (sc.trait ? " · Spellcast: " + sc.trait : ""), sc.foundation); out[out.length - 1].origem = cl.origem || null; }
    c.dominio.forEach(function (n) {
      var d = cartaDominio(n);
      if (d) out.push(deDominio(d));
    });
    return out;
  }
  function deDominio(d) {
    return { chave: "dom:" + d.nome, tipo: d.tipo, nome: d.nome, dominio: d.dominio, nivel: d.nivel, recall: d.recall, texto: d.texto,
             limite: d.limite, parte: d.parte || null, recarga: d.recarga || null, tokens: d.tokens, origem: d.origem || null };
  }
  // Um parágrafo; "Nome: texto" fica com o nome a negrito (as features e os feitiços dos grimórios).
  function paragrafo(t) {
    var p = el("p", ""), m = /^([A-Z][^:]{1,40}): (.*)$/.exec(t);
    if (m && !/^[•◦]/.test(t)) { p.appendChild(el("b", "", m[1] + ":")); p.appendChild(document.createTextNode(" " + m[2])); }
    else p.textContent = t;
    if (/^[•◦]/.test(t)) p.className = "c-item";
    return p;
  }
  var USO = { descanso: "once per rest", longo: "once per long rest", sessao: "once per session" };
  // Cartas que se gastam sem «once per…» e voltam num descanso (o Ward do Rune Ward, quando o Ward Die dá 8) ou quando a
  // cena acaba (o First Strike do Executioners Guild: "The first time in a scene you succeed on an attack").
  var RECARGA = { descanso: "recharges on your next rest", longo: "recharges on your next long rest", cena: "once per scene" };
  // nivel: o título da carta (h4 por defeito; na secção «Cartas», logo abaixo do h2, é h3, para os títulos não saltarem um nível)
  function cartaEl(k, nivel) {
    var art = el("article", "carta" + (k.dominio ? " c-dominio" : ""));
    art.setAttribute("data-dominio", k.dominio ? k.dominio.toLowerCase() : k.chave.split(":")[0]);
    var topo = el("div", "c-topo");
    var faixa = el("div", "c-faixa");
    if (k.dominio) { faixa.appendChild(el("b", "", String(k.nivel))); faixa.appendChild(icone(k.dominio)); }
    else faixa.appendChild(el("b", "", k.tipo.charAt(0)));
    topo.appendChild(faixa);
    if (k.dominio) {
      var rc = el("div", "c-recall", String(k.recall));
      rc.title = "Recall cost"; rc.setAttribute("aria-label", "Recall cost " + k.recall);
      topo.appendChild(rc);
    }
    art.appendChild(topo);
    art.appendChild(el("div", "c-tipo", k.tipo));
    art.appendChild(el(nivel || "h4", "c-nome", k.nome));
    if (k.sub) art.appendChild(el("p", "c-sub", k.sub));
    var corpo = el("div", "c-texto");
    if (k.features) k.features.forEach(function (f) {
      f.texto.split("\n").forEach(function (t, i) { corpo.appendChild(paragrafo(i ? t : f.nome + ": " + t)); });
    });
    else k.texto.split("\n").forEach(function (t) { corpo.appendChild(paragrafo(t)); });
    if (k.ditos) corpo.appendChild(el("p", "c-ditos", T("Os meus ditos: ", "My sayings: ") + k.ditos.map(Q).join(" · ")));
    art.appendChild(corpo);
    art.appendChild(el("p", "c-rodape", (k.dominio ? k.dominio + " · Level " + k.nivel + (k.origem ? " · " + k.origem : "") : k.origem || "SRD 2.0") + (k.limite ? " · " + (k.parte ? k.parte + ": " : "") + USO[k.limite]
      : k.recarga ? " · " + (k.parte ? k.parte + ": " : "") + RECARGA[k.recarga] : "")));
    return art;
  }

  function opcoes(sel, lista, vazio) {
    var v = sel.value;
    sel.textContent = "";
    var o0 = el("option", "", vazio); o0.value = ""; sel.appendChild(o0);
    lista.forEach(function (x) { var o = el("option", "", x[1]); o.value = x[0]; sel.appendChild(o); });
    sel.value = v;
  }
  function desenhaEscolhas(p) {
    var ancs = D.ancestralidades || [];
    opcoes($("#escolha-ancestralidade"), ancs.map(function (a) { return [a.nome, a.nome + " · " + a.ducado]; }).concat([["Mista", T("Mixed · Mista (duas ancestralidades)", "Mixed (two ancestries)")]]), T("Escolhe", "Choose"));
    opcoes($("#escolha-mista-a"), ancs.map(function (a) { return [a.nome, a.nome + ": " + a.features[0].nome]; }), T("Escolhe", "Choose"));
    opcoes($("#escolha-mista-b"), ancs.map(function (a) { return [a.nome, a.nome + ": " + a.features[1].nome]; }), T("Escolhe", "Choose"));
    opcoes($("#escolha-comunidade"), (D.comunidades || []).map(function (c) { return [c.nome, c.nome + " · " + c.ducado]; }), T("Escolhe", "Choose"));
    var cl = classe(p.classe);
    opcoes($("#escolha-subclasse"), cl ? cl.subclasses.map(function (s) { return [s.nome, s.nome]; }) : [], cl ? T("Escolhe", "Choose") : T("Escolhe a classe primeiro", "Choose the class first"));
    $$(".mista-parte").forEach(function (x) { x.hidden = p.cartas.ancestralidade !== "Mista"; });
    $$(".ditos-parte").forEach(function (x) { x.hidden = p.cartas.comunidade !== "Orderborne"; });
  }

  function desenhaCartas(p) {
    // As 6 cartas possíveis (nível 1 dos dois domínios da classe), para escolher 2.
    escolhaDominio(p, $("#cartas-possiveis"), "h3");
    $("#contagem-dominio").textContent = "(" + T("{0} de {1}", "{0} of {1}", p.cartas.dominio.filter(Boolean).length, maxDominio(p)) + ")";
    desenhaMesa(p);
  }
  // nivel: o do título das cartas (ver cartaEl): h3 na secção «Cartas», h4 no assistente, abaixo do h3 do passo
  function escolhaDominio(p, poss, nivel) {
    var cl = classe(p.classe), escolhidas = p.cartas.dominio.filter(Boolean);
    poss.textContent = "";
    if (!cl) poss.appendChild(el("p", "note", T("Escolhe primeiro a classe.", "Choose the class first.")));
    else (D.cartas || []).filter(function (c) { return cl.dominios.indexOf(c.dominio) >= 0; }).forEach(function (c) {
      var slot = el("div", "c-slot"), sim = escolhidas.indexOf(c.nome) >= 0, face = el("div", "c-face");
      face.appendChild(cartaEl(deDominio(c), nivel));
      slot.appendChild(face);
      var lab = el("label", "c-escolher" + (sim ? " escolhida" : "")), cb = el("input", "");
      cb.type = "checkbox"; cb.checked = sim; cb.setAttribute("data-escolhe", c.nome);
      cb.disabled = !sim && escolhidas.length >= maxDominio(p);
      lab.appendChild(cb); lab.appendChild(document.createTextNode(sim ? T(" Escolhida", " Chosen") : T(" Escolher", " Choose")));
      slot.appendChild(lab);
      poss.appendChild(slot);
    });
  }
  function desenhaMesa(p) {
    // A mesa: as cartas da personagem.
    var mesa = $("#mesa"), ks = cartasDe(p);
    mesa.textContent = "";
    $("#mesa-vazia").hidden = ks.length > 0;
    ks.forEach(function (k) {
      // Uma carta com usos (uma marca por opção) não se vira toda: fica de lado só quando as opções estão todas gastas.
      var cu = chavesUsos(k), virada = cu.length ? cu.every(function (c) { return p.mesa.viradas[c]; }) : !!p.mesa.viradas[k.chave];
      var slot = el("div", "c-slot" + (virada ? " virada" : "")), face = el("div", "c-face");
      face.appendChild(cartaEl(k, "h3"));
      if (cu.length) {
        if (virada) face.appendChild(el("span", "c-usada", T("Usadas", "Used")));
        slot.appendChild(face);
        var us = el("div", "c-controlos c-usos");
        k.usos.forEach(function (u, i) {
          var gasto = !!p.mesa.viradas[cu[i]], bu = el("button", "botao pequeno c-uso", u);
          bu.type = "button"; bu.setAttribute("data-uso", cu[i]); bu.setAttribute("aria-pressed", gasto ? "true" : "false");
          bu.setAttribute("aria-label", u + (gasto ? T(": usada (toca para desfazer)", ": used (tap to undo)") : T(": marcar como usada", ": mark as used")));
          us.appendChild(bu);
        });
        slot.appendChild(us);
      }
      var b = el("button", "c-virar");
      b.type = "button"; b.setAttribute("data-chave", k.chave); b.setAttribute("aria-pressed", virada ? "true" : "false");
      b.setAttribute("aria-label", k.parte ? (virada ? T("Endireitar {0} ({1} volta a estar disponível)", "Turn {0} upright ({1} available again)", k.nome, k.parte) : T("Virar de lado {0} ({1} usado)", "Turn {0} sideways ({1} used)", k.nome, k.parte))
                                          : (virada ? T("Endireitar ", "Turn upright: ") : T("Virar de lado (usada) ", "Turn sideways (used): ")) + k.nome);
      if (!cu.length) face.appendChild(b);
      if (virada && !cu.length) face.appendChild(el("span", "c-usada", k.parte ? T("Usado: ", "Used: ") + k.parte : T("Usada", "Used")));
      if (!cu.length) slot.appendChild(face);
      var ctl = el("div", "c-controlos");
      if (k.tokens) {
        var n = p.mesa.tokens[k.chave] || 0;
        var menos = el("button", "c-token", "−"), mais = el("button", "c-token", "+");
        menos.type = mais.type = "button";
        menos.setAttribute("data-chave", k.chave); menos.setAttribute("data-mais", "-1"); menos.setAttribute("aria-label", T("Tirar um token de ", "Remove a token from ") + k.nome);
        mais.setAttribute("data-chave", k.chave); mais.setAttribute("data-mais", "1"); mais.setAttribute("aria-label", T("Pôr um token em ", "Add a token to ") + k.nome);
        var mx = maxTokens(p, k);
        mais.disabled = n >= mx; menos.disabled = n <= 0;
        var tk = el("span", "c-tokens", n + (n === 1 ? " token" : " tokens") + (mx < 20 ? T(" (máx. {0})", " (max. {0})", mx) : ""));
        ctl.appendChild(menos); ctl.appendChild(tk); ctl.appendChild(mais);
      }
      var ler = el("button", "botao pequeno c-ler", T("Ampliar", "Enlarge"));
      ler.type = "button"; ler.setAttribute("data-chave", k.chave); ler.setAttribute("aria-label", T("Ampliar ", "Enlarge ") + k.nome);
      ctl.appendChild(ler);
      slot.appendChild(ctl);
      mesa.appendChild(slot);
    });
    // No verso impresso: o texto das cartas.
    var imp = $("#cartas-impressas");
    imp.textContent = "";
    ks.forEach(function (k) { imp.appendChild(cartaEl(k)); });
    imp.parentNode.hidden = !ks.length;
  }

  // Um descanso ou o fim da sessão também acabam a cena (os tokens "até ao fim da cena", como os do Umbral Veil).
  var REGRAS = { curto: ["descanso", "cena"], longo: ["descanso", "longo", "cena"], sessao: ["sessao", "cena"] };
  // O equipamento equipado que muda um trait (Cumbersome: −1 to Finesse; Very Heavy: −1 to Agility): cb(arma ou armadura, ±N, trait).
  function equipTracos(p, cb) {
    var c = p.criacao;
    [procura(D.armaduras, c.armadura), procura(D.armasPrimarias, c.primaria), procura(D.armasSecundarias, c.secundaria)].forEach(function (a) {
      if (!a || !a.feature) return;
      var t = a.feature.texto.replace(/−/g, "-"), re = /([+-]\d+) to (Agility|Strength|Finesse|Instinct|Presence|Knowledge)/g, x;
      while ((x = re.exec(t))) cb(a, Number(x[1]), x[2]);
    });
  }
  // O trait com que a personagem joga: o da ficha mais o do equipamento. É o que as cartas usam ("half your Agility",
  // "equal to your Spellcast trait", "equal to your Presence", "3 + your Strength").
  function tracoEfetivo(p, k) {
    var n = valor(p.tracos[k]) || 0;
    equipTracos(p, function (a, d, nome) { if (nome.toLowerCase() === k) n += d; });
    return n;
  }
  // Quantos tokens (ou dados) cabem em cada carta, pelo texto do SRD; sem limite escrito, 20.
  function maxTokens(p, k) {
    var sp = spellTrait(p), vsp = sp ? Math.max(0, tracoEfetivo(p, sp.toLowerCase())) : 0;
    switch (k.nome) {
      case "Seaborne": return valor(p.nivel) || 1;                            // Know the Tide: "a number of tokens equal to your level"
      case "Call of the Slayer": return proficiencia(p);                      // "a number of Slayer Dice equal to your Proficiency"
      case "Unleash Chaos": case "Uncanny Disguise": return vsp;             // "equal to your Spellcast trait"
      case "Inspirational Words": return Math.max(0, tracoEfetivo(p, "presence"));   // "equal to your Presence"
      case "Umbral Veil": return 12;                                          // "equal to the number of Fear in the GM’s pool"
      case "Hedge": return 6;                                                 // "Spend any number of Hope" (no máximo 6)
    }
    return 20;
  }
  var NOME_DESCANSO = { curto: "Short rest", longo: "Long rest", sessao: T("Fim de sessão", "End of session"), todas: T("Endireitar todas", "All upright") };
  function descanso(tipo) {
    var p = atual();
    if (!p) return;
    var n = 0, t = 0, disponiveis = [], sl = cartasDe(p).filter(function (k) { return k.nome === "Call of the Slayer"; })[0], nsl = sl ? p.mesa.tokens[sl.chave] || 0 : 0;
    cartasDe(p).forEach(function (k) {
      if (p.mesa.viradas[k.chave] && (tipo === "todas" || REGRAS[tipo].indexOf(k.limite || k.recarga) >= 0)) { delete p.mesa.viradas[k.chave]; n++; }
      if (tipo !== "todas" && k.tokens && REGRAS[tipo].indexOf(k.tokens) >= 0 && p.mesa.tokens[k.chave]) { p.mesa.tokens[k.chave] = 0; t++; }
      chavesUsos(k).forEach(function (c, i) {
        if (p.mesa.viradas[c] && (tipo === "todas" || REGRAS[tipo].indexOf(k.limite) >= 0)) { p.mesa.viradas[c] = false; disponiveis.push(k.usos[i]); }
      });
    });
    var fim = tipo === "todas" ? [] : acabaEfeitos(p, tipo), mais = [];
    // Mutagens: "When you finish a rest, you can drink one such toxin" (o da última vez acabou agora).
    if ((tipo === "curto" || tipo === "longo") && efeitoDisponivel(p, "mutagenio")) mais.push(T("Mutagens: podes beber uma toxina nova (no quadro «Em jogo»)", "Mutagens: you can drink a new toxin (in the \u201cIn play\u201d box)"));
    if (disponiveis.length) mais.push(T("de novo disponíveis: ", "available again: ") + disponiveis.join(", "));
    // As features que fazem algo sozinhas num descanso ou no fim da sessão (SRD):
    var ks = cartasDe(p), tem = function (n) { return ks.filter(function (k) { return k.nome === n; })[0]; };
    if ((tipo === "curto" || tipo === "longo") && p.cartas.comunidade === "Frostborne" && p.hp.marcados > 0) {
      p.hp.marcados = lim(p.hp.marcados, 0, 12) - 1; mais.push(T("Hardy: limpaste 1 HP", "Hardy: you cleared 1 HP"));      // "When you take a rest, you clear a Hit Point."
    }
    var iw = tem("Inspirational Words");
    if (tipo === "longo" && iw) { p.mesa.tokens[iw.chave] = maxTokens(p, iw); mais.push("Inspirational Words: " + p.mesa.tokens[iw.chave] + T(" tokens (a tua Presence)", " tokens (your Presence)")); }
    if (tipo === "sessao" && nsl) { var h0 = p.hope; p.hope = lim(p.hope + nsl, 0, 6); mais.push("Slayer: " + nsl + " Slayer Dice → +" + (p.hope - h0) + " Hope"); }
    // Seraph: "At the end of each session, clear all unspent Prayer Dice."
    var od = p.classeExtra.oracao || [], npd = od.filter(function (x) { return String(x).trim(); }).length;
    if (tipo === "sessao" && p.classe === "Seraph" && npd) {
      p.classeExtra.oracao = od.map(function () { return ""; });
      mais.push("Prayer Dice: " + (npd === 1 ? T("1 dado por gastar limpo", "1 unspent die cleared") : T("{0} dados por gastar limpos", "{0} unspent dice cleared", npd)));
    }
    // Companheiro (Beastbound): ao marcar o último Stress sai de cena e "remain[s] unavailable until the start of your next
    // long rest, where they return with 1 Stress cleared."
    var cp = p.extra.comp, cpm = lim(cp.stressMax, 0, 6);
    if (tipo === "longo" && p.cartas.subclasse === "Beastbound" && cpm && lim(cp.stress, 0, 6) >= cpm) {
      cp.stress = cpm - 1; mais.push((cp.nome || T("O companheiro", "Your companion")) + T(" volta com 1 Stress limpo", " comes back with 1 Stress cleared"));
    }
    muda(p);
    preenche();
    mostraEstado(NOME_DESCANSO[tipo] + ": " + (n === 1 ? T("1 carta endireitada", "1 card turned upright") : T("{0} cartas endireitadas", "{0} cards turned upright", n)) + (t ? T(", tokens limpos em ", ", tokens cleared on ") + t : "") +
      (fim.length ? T("; acabou: ", "; ended: ") + fim.join(", ") : "") + (mais.length ? "; " + mais.join("; ") : "") + ".");
  }
  var dialogo = $("#carta-grande");
  function amplia(chave) {
    var p = atual(), k = p && cartasDe(p).filter(function (x) { return x.chave === chave; })[0];
    if (!k || !dialogo) return;
    var corpo = $("#carta-grande-corpo");
    corpo.textContent = "";
    corpo.appendChild(cartaEl(k));
    if (dialogo.showModal) dialogo.showModal(); else dialogo.setAttribute("open", "");
  }
  if (dialogo) dialogo.addEventListener("click", function (e) { if (e.target === dialogo) dialogo.close(); });
  $("#cartas").addEventListener("click", function (e) {
    var p = atual();
    if (!p) return;
    var v = e.target.closest(".c-virar"), tk = e.target.closest(".c-token"), ler = e.target.closest(".c-ler"), ds = e.target.closest("[data-descanso]"), uso = e.target.closest(".c-uso");
    if (uso) {
      var cu = uso.getAttribute("data-uso");
      p.mesa.viradas[cu] = !p.mesa.viradas[cu];
      desenhaCartas(p); muda(p);
      var nu = $$(".c-uso", $("#mesa")).filter(function (x) { return x.getAttribute("data-uso") === cu; })[0];
      if (nu) nu.focus({ preventScroll: true });
    } else if (v) {
      var c = v.getAttribute("data-chave");
      if (p.mesa.viradas[c]) delete p.mesa.viradas[c]; else p.mesa.viradas[c] = true;
      desenhaCartas(p); muda(p);
      var nb = $$(".c-virar", $("#mesa")).filter(function (x) { return x.getAttribute("data-chave") === c; })[0];
      if (nb) nb.focus({ preventScroll: true });
    } else if (tk) {
      var ch = tk.getAttribute("data-chave");
      var kt = cartasDe(p).filter(function (x) { return x.chave === ch; })[0];
      p.mesa.tokens[ch] = lim((p.mesa.tokens[ch] || 0) + Number(tk.getAttribute("data-mais")), 0, kt ? maxTokens(p, kt) : 20);
      desenhaCartas(p); muda(p);
      var nt = $$(".c-token", $("#mesa")).filter(function (x) { return x.getAttribute("data-chave") === ch && x.getAttribute("data-mais") === tk.getAttribute("data-mais"); })[0];
      if (nt) nt.focus({ preventScroll: true });
    } else if (ler) amplia(ler.getAttribute("data-chave"));
    else if (ds) descanso(ds.getAttribute("data-descanso"));
  });
  ficha.addEventListener("change", function (e) {
    var p = atual(), n = e.target.getAttribute && e.target.getAttribute("data-escolhe");
    if (!p || !n) return;
    var d = p.cartas.dominio, caixa = e.target.closest(".mesa");
    var i = e.target.checked ? d.indexOf("") : d.indexOf(n);
    if (i >= 0) d[i] = e.target.checked ? n : "";
    aplicaEquipamento(p); preenche(); muda(p);
    if (!assist.hidden) desenhaAssistente();
    var cb = caixa && $$("[data-escolhe]", $("#" + caixa.id)).filter(function (x) { return x.getAttribute("data-escolhe") === n; })[0];
    if (cb) cb.focus({ preventScroll: true });
  });

  // ---------- folhas extra: companheiro, Martial Stances, Beastform ----------
  function conheceStance(p, nome, sim) {
    var k = p.extra.stances.conhecidas, i = sim ? k.indexOf("") : k.indexOf(nome);
    if (i >= 0) k[i] = sim ? nome : "";
    if (!sim && p.extra.stances.ativa === nome) p.extra.stances.ativa = "";
  }
  function regrasEm(caixa, regras) {
    caixa.textContent = "";
    regras.forEach(function (r) { caixa.appendChild(blocoTexto(r.nome, r.texto)); });
  }
  // ---------- em jogo: os estados que mudam números da ficha ----------
  // Enquanto duram, a frente mostra os valores com eles, a verde e só de leitura; os valores guardados não mudam e a impressão
  // sai com os normais. Os efeitos de uma só rolagem (Sneak Attack, Marked for Death, Ruthless Predator…) ficam no texto.
  // Beastform (Druid): Evasion + bónus, trait + bónus (e +1 de Evolution), o ataque da forma no lugar das armas; Armor e
  // thresholds iguais (a armadura passa a fazer parte do corpo).
  // Tava's Armor (Book of Ava) só fica marcada como ativa: o escudo vai para quem o Wizard toca (ele ou outra personagem),
  // por isso a Armor da ficha não muda.
  // As formas que a personagem pode tomar: o Druid, as Beastforms de tier 1; o Lycan (Blood Hunter), só a da subclasse,
  // a Pack Predator, que é a Wolf Form dele (decisão do GM: em vez da carta Werewolf).
  function formasDe(p) {
    if (p.classe === "Druid") return D.beastforms || [];
    var cl = classe(p.classe), sc = cl && procura(cl.subclasses, p.cartas.subclasse), b = sc && sc.beastform ? procura(D.beastforms, sc.beastform) : null;
    return b ? [b] : [];
  }
  function formaAtiva(p) { return procura(formasDe(p), p.extra.beastform); }
  function nomeForma(p) { return p.classe === "Druid" ? "Beastform" : "Wolf Form"; }
  function nomeTraco(k) { var t = D.tracos.filter(function (x) { return x.nome.toLowerCase() === k; })[0]; return t ? t.nome : k; }
  function tier(p) { var n = valor(p.nivel) || 1; return n <= 1 ? 1 : n <= 4 ? 2 : n <= 7 ? 3 : 4; }
  function maxDominio(p) {
    // Prepared (School of Knowledge): "Take an additional domain card of your level or lower from a domain you have access to."
    return 2 + featuresSub(p).filter(function (f) { return /Take an additional domain card/.test(f.texto); }).length;
  }
  var EFEITOS = [
    { id: "dodge", nome: "Rogue’s Dodge", custo: "3 Hope", fim: "descanso", para: function (p) { return p.classe === "Rogue"; } },
    { id: "noMercy", nome: "No Mercy", custo: "3 Hope", fim: "descanso", para: function (p) { return p.classe === "Warrior"; } },
    { id: "mantle", nome: "Patron’s Mantle", custo: "1 Favor", fim: "cena", para: function (p) { return p.classe === "Warlock" && p.cartas.subclasse === "Pact of the Endless"; } },
    { id: "fury", nome: "Patron’s Fury", custo: "1 Favor", fim: "cena", para: function (p) { return p.classe === "Warlock" && p.cartas.subclasse === "Pact of the Wrathful"; } },
    { id: "unstoppable", nome: "Unstoppable", custo: T("1 vez por long rest", "once per long rest"), fim: "cena", para: function (p) { return p.classe === "Guardian"; } },
    { id: "tava", nome: "Tava’s Armor", custo: "1 Hope", fim: "descanso", para: function (p) { return temCarta(p, "Book of Ava"); } },
    { id: "elemento", nome: "Elemental Incarnation", custo: "1 Stress", fim: "descanso", para: function (p) { return p.classe === "Druid" && p.cartas.subclasse === "Warden of the Elements"; } },
    // Blood Hunter (The Void): o Crimson Rite e os Mutagens duram até ao próximo descanso.
    { id: "rito", nome: "Crimson Rite", custo: "1 HP", fim: "descanso", para: function (p) { return p.classe === "Blood Hunter"; } },
    { id: "mutagenio", nome: "Mutagens", custo: T("ao acabar um descanso", "when you finish a rest"), fim: "descanso", para: function (p) { return p.classe === "Blood Hunter" && p.cartas.subclasse === "Order of the Mutant"; } }
  ];
  // Mutagens (Order of the Mutant): os três benefícios de nível 1.
  var MUTAGENIOS = EN ? {
    Celerity: "while you're Restrained or Vulnerable, you can end that condition on yourself by marking a Stress.",
    Durable: "+2 to your Armor Score.",
    "Hunter's Senses": "you see in complete darkness and have advantage on action rolls to track a creature."
  } : {
    Celerity: "enquanto estiveres Restrained ou Vulnerable, podes marcar 1 Stress para acabar essa condição em ti.",
    Durable: "+2 ao Armor Score.",
    "Hunter's Senses": "vês na escuridão total e tens advantage nas action rolls para seguir o rasto de uma criatura."
  };
  // Durable (Mutagens): +2 Armor Score, e por isso +2 Armor Slots, enquanto dura (a impressão sai com os valores normais).
  function armorEmJogo(p) { return !imprimindo && efeitoDisponivel(p, "mutagenio") && p.efeitos.mutagenio === "Durable" ? 2 : 0; }
  // Quando o Durable acaba, os 2 Armor Slots a mais vão com ele: os marcados ficam no máximo da armadura
  // (senão, ao beber outra vez o Durable, voltavam a aparecer marcados slots que já não existiam).
  function semDurable(p) { p.armorMarcados = Math.min(p.armorMarcados, lim(parseInt(p.armor, 10) || 0, 0, 12)); }
  // Chasing Death (Ghost Slayer): com 1 a 3 HP por marcar, o Crimson Rite não custa HP; com só 1, os dados são d8.
  function hpLivres(p) { return lim(p.hp.max, 0, 12) - lim(p.hp.marcados, 0, lim(p.hp.max, 0, 12)); }
  function chasingDeath(p) { var l = hpLivres(p); return p.classe === "Blood Hunter" && p.cartas.subclasse === "Order of the Ghost Slayer" && l >= 1 && l <= 3; }
  function custoRito(p) { return chasingDeath(p) ? T("0 HP com o Chasing Death", "0 HP with Chasing Death") : "1 HP"; }
  // O tipo de dano da arma passa a ser o do Crimson Rite: "1d8+1 phy" → "1d8+1+1d6 mag".
  function trocaTipo(d, t) { var m = /^(.*?)(\s+(?:phy|mag)(?:\/(?:phy|mag))?)?\s*$/.exec(d || ""); return m[1] + " " + t; }
  var ELEMENTOS = EN ? {
    Fire: "an adversary within {M} that deals damage to you takes 1d10 magic damage.",
    Earth: "+{P} to your damage thresholds (your Proficiency).",
    Water: "when you deal damage to an adversary within {M}, the other adversaries within Very Close mark 1 Stress.",
    Air: "you hover and have advantage on Agility Rolls."
  } : {
    Fire: "um adversário em {M} que te cause dano leva 1d10 magic damage.",
    Earth: "+{P} aos damage thresholds (a tua Proficiency).",
    Water: "quando causas dano a um adversário em {M}, os outros adversários em Very Close marcam 1 Stress.",
    Air: "pairas e tens advantage nas Agility Rolls."
  };
  function efeitoDisponivel(p, id) { var x = EFEITOS.filter(function (e) { return e.id === id; })[0]; return !!x && x.para(p); }
  // Os bónus entram antes do tipo de dano, também no "phy/mag" da Shadowblade (Otherworldly): "1d8+1d6 phy/mag".
  function somaDano(d, extras) { var m = /^(.*?)(\s+(?:phy|mag)(?:\/(?:phy|mag))?)?\s*$/.exec(d || ""); return m[1] + extras.join("") + (m[2] || ""); }
  // O que está em jogo agora: os bónus a somar e a lista para o quadro.
  function efeitosDe(p) {
    var r = { lista: [], ev: 0, armor: 0, limiares: 0, ataque: 0, dano: [], tracos: {}, forma: formaAtiva(p), rito: null };
    var e = p.efeitos, b = r.forma, prof = valor(p.proficiency) || 1, TIER = tier(p), st = p.extra.stances, c = p.criacao;
    function nota(chave, nome, texto) { r.lista.push({ chave: chave, nome: nome, texto: texto }); }
    function traco(k, n) { r.tracos[k] = (r.tracos[k] || 0) + n; }
    // O equipamento escolhido: os ±N a um trait (Cumbersome, Very Heavy). Em Beastform contam na mesma, como as outras features
    // das armas (Evasion, Armor): a feature vale "while the weapon is equipped", e a forma só impede usar as armas.
    equipTracos(p, function (a, n, nome) { traco(nome.toLowerCase(), n); nota("", a.nome, textoValor(n) + " " + nome + " (" + a.feature.nome + ")" + T(", enquanto estiver equipado.", ", while it's equipped.")); });
    if (b) {
      var evo = TRACOS.indexOf(p.extra.evolucao) >= 0 ? p.extra.evolucao : "";
      r.ev += b.evasion; traco(b.traco.toLowerCase(), b.bonus); if (evo) traco(evo, 1);
      nota("forma", nomeForma(p) + ": " + b.nome, "Evasion +" + b.evasion + ", " + b.traco + " +" + b.bonus + (evo ? ", " + nomeTraco(evo) + " +1 (Evolution)" : "") +
        T(" e o ataque da forma no lugar das armas ({0}). Armor e thresholds não mudam.", " and the form's attack instead of your weapons ({0}). Armor and thresholds don't change.", b.tracoAtaque + " " + alcance(p, b.alcance) + ", " + prof + b.dano));
    }
    if (efeitoDisponivel(p, "dodge") && e.dodge) { r.ev += 2; nota("dodge", "Rogue’s Dodge", T("+2 Evasion até um ataque te acertar (ou até descansares).", "+2 Evasion until an attack hits you (or until you rest).")); }
    if (efeitoDisponivel(p, "noMercy") && e.noMercy) { r.ataque += 1; nota("noMercy", "No Mercy", T("+1 às attack rolls até descansares.", "+1 to attack rolls until you rest.")); }
    if (efeitoDisponivel(p, "mantle") && e.mantle) { r.limiares += TIER; nota("mantle", "Patron’s Mantle", "+" + TIER + T(" aos damage thresholds e advantage para intimidar, até levares Severe damage ou a cena acabar.", " to your damage thresholds and advantage to intimidate, until you take Severe damage or the scene ends.")); }
    if (efeitoDisponivel(p, "fury") && e.fury) {
      var pd = TIER + ((valor(p.nivel) || 1) >= 5 ? "d8" : "d6");
      r.dano.push("+" + pd); nota("fury", "Patron’s Fury", "+" + pd + T(" (Patron Dice) a cada dano, até causares Severe damage ou a cena acabar.", " (Patron Dice) to each damage roll, until you deal Severe damage or the scene ends."));
    }
    if (efeitoDisponivel(p, "unstoppable") && e.unstoppable) {
      var u = valor(p.classeExtra.unstoppable) || 1, mu = maxUnstoppable(p);
      r.dano.push("+" + u); nota("unstoppable", "Unstoppable", "+" + u + T(" ao dano (o valor do Unstoppable Die, um d{0}); o dano físico desce um threshold; não podes ficar Restrained nem Vulnerable. O dado sobe 1 cada vez que o teu dano marca HP; se passar de {0}, sai e acaba o Unstoppable.",
        " to damage (the value of the Unstoppable Die, a d{0}); physical damage drops by one threshold; you can't be Restrained or Vulnerable. The die goes up by 1 each time your damage marks HP; if it goes past {0}, it's removed and Unstoppable ends.", mu));
    }
    // "Spend a Hope to give a target you can touch a +1 bonus to their Armor Score until their next rest or you cast Tava’s Armor again."
    if (efeitoDisponivel(p, "tava") && e.tava) nota("tava", "Tava’s Armor", T("+1 Armor Score em quem tocaste (tu ou outra personagem), até ao próximo descanso dessa pessoa ou até a lançares outra vez. A Armor da tua ficha não muda: se o escudo for teu, conta tu o +1.",
      "+1 Armor Score for whoever you touched (you or another character), until that person's next rest or until you cast it again. The Armor on your sheet doesn't change: if the shield is yours, count the +1 yourself."));
    if (efeitoDisponivel(p, "elemento") && tem(ELEMENTOS, e.elemento)) {
      if (e.elemento === "Earth") r.limiares += prof;
      nota("elemento", "Elemental Incarnation: " + e.elemento, ELEMENTOS[e.elemento].replace("{P}", prof).replace("{M}", alcance(p, "Melee")) + T(" Até levares Severe damage ou descansares.", " Until you take Severe damage or rest."));
    }
    // Crimson Rite: +1d6 ao dano (2d6 no nível 5, 3d6 no 8) e o tipo de dano escolhido, só na arma encantada; com o
    // Chasing Death (Ghost Slayer) e só 1 HP por marcar, d8 em vez de d6. Em Wolf Form não se usam armas.
    if (efeitoDisponivel(p, "rito") && e.rito) {
      var nv0 = valor(p.nivel) || 1, nd = nv0 >= 8 ? 3 : nv0 >= 5 ? 2 : 1, d8 = chasingDeath(p) && hpLivres(p) === 1, qual = e.rito === "primaria" ? "Primary" : "Secondary";
      r.rito = { arma: e.rito, dano: "+" + nd + (d8 ? "d8" : "d6"), tipo: e.ritoTipo };
      nota("rito", "Crimson Rite", T("+{0} ao dano da arma {1}", "+{0} to the damage of your {1} weapon", nd + (d8 ? "d8" : "d6"), qual) + (d8 ? " (Chasing Death)" : "") +
        (e.ritoTipo ? T(", que faz dano {0}", ", which deals {0} damage", e.ritoTipo) : T("; escolhe se o dano é phy ou mag", "; choose whether the damage is phy or mag")) +
        T(", até ao próximo descanso.", ", until your next rest."));
    }
    if (efeitoDisponivel(p, "mutagenio") && tem(MUTAGENIOS, e.mutagenio)) {
      if (e.mutaMais) traco(e.mutaMais, 1);
      if (e.mutaMenos) traco(e.mutaMenos, -1);
      if (e.mutagenio === "Durable") r.armor += 2;
      nota("mutagenio", "Mutagens: " + e.mutagenio, (e.mutaMais ? nomeTraco(e.mutaMais) + " +1" : T("+1 a um trait", "+1 to a trait")) + ", " +
        (e.mutaMenos ? nomeTraco(e.mutaMenos) + " −1" : T("−1 a outro", "−1 to another")) + "; " + MUTAGENIOS[e.mutagenio] + T(" Até ao próximo descanso.", " Until your next rest."));
    }
    // Power Through Pain: "+2 × os HP marcados" ao dano, sempre que haja pelo menos 1 HP marcado (está sempre ligado).
    var hm = lim(p.hp.max, 0, 12) - hpLivres(p);
    if (temCarta(p, "Power Through Pain") && hm >= 1) { r.dano.push("+" + 2 * hm); nota("", "Power Through Pain", T("+{0} ao dano (2 × {1} HP marcados).", "+{0} to damage (2 × {1} marked HP).", 2 * hm, hm)); }
    if (p.cartas.subclasse === "Martial Artist" && st.ativa) {
      var s0 = procura((D.stances || {}).tier1, st.ativa), quando = T(" Até levares Severe damage, marcares o último HP, mudares de stance ou a cena acabar.", " Until you take Severe damage, mark your last HP, change stance or the scene ends.");
      if (st.ativa === "Favored") {
        var k = st.favored, v = k ? (valor(p.tracos[k]) || 0) + (r.tracos[k] || 0) : null;
        if (v) r.dano.push((v > 0 ? "+" : "−") + Math.abs(v));
        nota("stance", "Stance: Favored", (k ? textoValor(v) + T(" ao dano ({0}).", " to damage ({0}).", nomeTraco(k)) : T("escolhe o trait que soma ao dano.", "choose the trait you add to damage.")) + quando);
      } else if (st.ativa === "Reliable") { r.ataque += 1; nota("stance", "Stance: Reliable", T("+1 às attack rolls.", "+1 to attack rolls.") + quando); }
      else if (s0) nota("stance", "Stance: " + s0.nome, s0.texto + quando);
    }
    return r;
  }
  function acaba(p, chave) {
    if (chave === "forma") { p.extra.beastform = ""; p.extra.evolucao = ""; }
    else if (chave === "stance") p.extra.stances.ativa = "";
    else if (chave === "elemento") p.efeitos.elemento = "";
    else if (chave === "rito") { p.efeitos.rito = ""; p.efeitos.ritoTipo = ""; }
    else if (chave === "mutagenio") { var dur = p.efeitos.mutagenio === "Durable"; p.efeitos.mutagenio = ""; p.efeitos.mutaMais = ""; p.efeitos.mutaMenos = ""; if (dur) semDurable(p); }
    else if (chave in p.efeitos) p.efeitos[chave] = false;
    // Unstoppable: "When the die’s value would exceed its maximum value or when the scene ends, remove the die and drop out of Unstoppable."
    if (chave === "unstoppable") p.classeExtra.unstoppable = "";
  }
  // Unstoppable Die: "At level 1, your Unstoppable Die is a d4. … At level 5, your Unstoppable Die increases to a d6."
  function maxUnstoppable(p) { return (valor(p.nivel) || 1) >= 5 ? 6 : 4; }
  // Ao marcar o último HP acabam a Beastform e a stance ativa; devolve o que acabou, para a mensagem.
  function saiNoUltimoHP(p) {
    var sai = [];
    if (formaAtiva(p)) { sai.push(nomeForma(p) + " (" + p.extra.beastform + ")"); acaba(p, "forma"); }
    if (p.cartas.subclasse === "Martial Artist" && p.extra.stances.ativa) { sai.push("stance " + p.extra.stances.ativa); acaba(p, "stance"); }
    return sai;
  }
  // Ao descansar acabam os estados "até ao próximo descanso" e os da cena; no fim da sessão, os da cena (a Beastform fica).
  function acabaEfeitos(p, tipo) {
    var fim = [], e = p.efeitos;
    EFEITOS.forEach(function (x) {
      if (!e[x.id] || (tipo === "sessao" && x.fim !== "cena")) return;
      fim.push(x.id === "elemento" || x.id === "mutagenio" ? x.nome + " (" + e[x.id] + ")" : x.nome);
      acaba(p, x.id);
    });
    if (p.extra.stances.ativa) { fim.push("stance " + p.extra.stances.ativa); p.extra.stances.ativa = ""; }
    return fim;
  }
  function desenhaQuadro(p, r) {
    var bt = $("#efeitos-botoes"), li = $("#efeitos-ativos");
    bt.textContent = ""; li.textContent = "";
    EFEITOS.forEach(function (x) {
      if (typeof p.efeitos[x.id] === "string" || !x.para(p)) return;     // os que se escolhem numa lista vêm a seguir
      var on = !!p.efeitos[x.id], b = el("button", "botao pequeno", x.nome + " · " + x.custo);
      b.type = "button"; b.setAttribute("data-efeito", x.id); b.setAttribute("aria-pressed", on ? "true" : "false");
      bt.appendChild(b);
    });
    function escolha(rotulo, campo, v, itens) {
      var lab = el("label", "f-efeito-escolha"), s = el("select", "");
      lab.appendChild(el("span", "", rotulo));
      s.setAttribute("data-campo", campo);
      var o0 = el("option", "", "—"); o0.value = ""; s.appendChild(o0);
      itens.forEach(function (x) { var o = el("option", "", x[1]); o.value = x[0]; s.appendChild(o); });
      s.value = v || "";
      lab.appendChild(s); bt.appendChild(lab);
    }
    var tracos = D.tracos.map(function (t) { return [t.nome.toLowerCase(), t.nome]; });
    if (efeitoDisponivel(p, "elemento")) escolha("Elemental Incarnation (1 Stress)", "efeitos.elemento", p.efeitos.elemento, Object.keys(ELEMENTOS).map(function (k) { return [k, k]; }));
    if (p.classe === "Druid") {
      escolha(T("Beastform (1 Stress, ou 3 Hope com Evolution)", "Beastform (1 Stress, or 3 Hope with Evolution)"), "extra.beastform", p.extra.beastform, (D.beastforms || []).map(function (x) { return [x.nome, x.nome]; }));
      if (r.forma) escolha(T("Evolution: +1 a", "Evolution: +1 to"), "extra.evolucao", p.extra.evolucao, tracos);
    }
    else if (formasDe(p).length) escolha("Wolf Form (1 Stress)", "extra.beastform", p.extra.beastform, formasDe(p).map(function (x) { return [x.nome, x.nome]; }));
    if (efeitoDisponivel(p, "rito")) {
      var armas = [["primaria", "Primary"], ["secundaria", "Secondary"]].filter(function (x) { return temArma(p.armas[x[0]]) || p.efeitos.rito === x[0]; });
      escolha(T("Crimson Rite ({0}): a arma", "Crimson Rite ({0}): the weapon", custoRito(p)), "efeitos.rito", p.efeitos.rito,
        (armas.length ? armas : [["primaria", "Primary"], ["secundaria", "Secondary"]]).map(function (x) { var n = p.armas[x[0]].nome; return [x[0], x[1] + (n ? " · " + n : "")]; }));
      if (p.efeitos.rito) escolha(T("Crimson Rite: o dano", "Crimson Rite: the damage"), "efeitos.ritoTipo", p.efeitos.ritoTipo, [["phy", "phy (physical)"], ["mag", "mag (magic)"]]);
    }
    if (efeitoDisponivel(p, "mutagenio")) {
      escolha(T("Mutagens (ao acabar um descanso)", "Mutagens (when you finish a rest)"), "efeitos.mutagenio", p.efeitos.mutagenio, Object.keys(MUTAGENIOS).map(function (k) { return [k, k]; }));
      if (p.efeitos.mutagenio) {
        escolha(T("Mutagens: +1 a", "Mutagens: +1 to"), "efeitos.mutaMais", p.efeitos.mutaMais, tracos);
        escolha(T("Mutagens: −1 a", "Mutagens: −1 to"), "efeitos.mutaMenos", p.efeitos.mutaMenos, tracos.filter(function (t) { return t[0] !== p.efeitos.mutaMais; }));
      }
    }
    if (p.cartas.subclasse === "Martial Artist") {
      escolha("Stance (1 Focus)", "extra.stances.ativa", p.extra.stances.ativa, p.extra.stances.conhecidas.filter(Boolean).map(function (n) { return [n, n]; }));
      if (p.extra.stances.ativa === "Favored") escolha(T("Favored: o trait que soma ao dano", "Favored: the trait added to damage"), "extra.stances.favored", p.extra.stances.favored, tracos);
    }
    r.lista.forEach(function (x) {
      var item = el("li", x.chave ? "" : "f-efeito-equip");
      item.appendChild(el("b", "", x.nome + ": "));
      item.appendChild(document.createTextNode(x.texto));
      if (x.chave) {
        var a = el("button", "botao pequeno", T("Acabar", "End"));
        a.type = "button"; a.setAttribute("data-acabar", x.chave); a.setAttribute("aria-label", T("Acabar ", "End ") + x.nome);
        item.appendChild(a);
      }
      li.appendChild(item);
    });
    $("#efeitos").hidden = !bt.children.length && !r.lista.length;
  }
  // Põe na frente da ficha os valores com o que está em jogo (ou tira-os, na impressão).
  function mostraEfeitos(p, semEfeitos) {
    $$(".em-forma", ficha).forEach(function (x) {
      var v = get(p, x.getAttribute("data-campo"));
      x.value = v == null ? "" : String(v); x.classList.remove("em-forma"); x.readOnly = false; x.removeAttribute("title");
      x.setAttribute("data-estava", "");
    });
    var r = efeitosDe(p), foco = document.activeElement, b = r.forma, prof = valor(p.proficiency) || 1;
    desenhaQuadro(p, r);
    if (!semEfeitos) poeEfeitos(p, r, foco, b, prof);
    $$("[data-estava]", ficha).forEach(function (x) { x.removeAttribute("data-estava"); });
  }
  function poeEfeitos(p, r, foco, b, prof) {
    function mostra(campo, v) {
      var x = $("[data-campo='" + campo + "']", ficha);
      // não se mexe no campo onde se está a escrever (a não ser que já mostrasse um efeito, e então é só de leitura)
      if (!x || (x === foco && !x.hasAttribute("data-estava"))) return;
      x.value = v; x.readOnly = true; x.classList.add("em-forma");
      x.title = T("Valor com o que está em jogo (quadro «Em jogo», no topo da ficha). O valor guardado não muda.", "Value with what's in play (the \u201cIn play\u201d box, at the top of the sheet). The saved value doesn't change.");
    }
    var ev = valor(p.evasion);
    if (r.ev && ev !== null) mostra("evasion", String(ev + r.ev));
    var ar0 = valor(p.armor);
    if (r.armor && ar0 !== null) mostra("armor", String(Math.min(12, ar0 + r.armor)));     // "A PC’s Armor Score can’t exceed 12."
    if (r.limiares) ["major", "severe"].forEach(function (k) { var v = valor(p.limiares[k]); if (v !== null) mostra("limiares." + k, String(v + r.limiares)); });
    Object.keys(r.tracos).forEach(function (k) { if (r.tracos[k]) mostra("tracos." + k, textoValor((valor(p.tracos[k]) || 0) + r.tracos[k])); });
    var linhas = b ? { primaria: { nome: b.nome + " (Beastform)", traco: b.tracoAtaque + " " + alcance(p, b.alcance), dano: prof + b.dano,
                                   feature: "Advantage on: " + b.vantagem + " · " + b.features.map(function (f) { return f.nome; }).join(", ") },
                       secundaria: arma() } : p.armas;
    ["primaria", "secundaria"].forEach(function (q) {
      var a = linhas[q], g = p.armas[q], tem = !!(a.nome || a.dano), rito = !b && !!r.rito && r.rito.arma === q && tem;
      var extras = r.dano.concat(rito ? [r.rito.dano] : []), dano = tem && extras.length ? somaDano(a.dano, extras) : a.dano;
      if (rito && r.rito.tipo) dano = trocaTipo(dano, r.rito.tipo);
      var novo = { nome: a.nome, feature: a.feature, traco: tem && r.ataque ? a.traco + " (+" + r.ataque + T(" ataque)", " attack)") : a.traco, dano: dano };
      ["nome", "traco", "dano", "feature"].forEach(function (k) { if (b || novo[k] !== g[k]) mostra("armas." + q + "." + k, novo[k]); });
    });
  }
  function desenhaExtras(p) {
    var cl = classe(p.classe), sub = p.cartas.subclasse;
    var temComp = sub === "Beastbound", temStances = sub === "Martial Artist", temBeast = formasDe(p).length > 0;
    $("#folha-companheiro").hidden = !temComp;
    $("#folha-stances").hidden = !temStances;
    $("#folha-beastform").hidden = !temBeast;
    $("#salto-extras").hidden = !(temComp || temStances || temBeast);
    var dono = p.nome || "";
    $("#comp-titulo").textContent = p.extra.comp.nome || dono;
    $("#stances-titulo").textContent = dono;
    $("#beastform-titulo").textContent = dono;
    var C0 = D.companheiro || { regras: [] }, du = D.ducado || {};
    if (temComp) {
      regrasEm($("#comp-regras-ataque"), C0.regras.filter(function (r) { return r.nome.indexOf("Taking") < 0; }));
      regrasEm($("#comp-regras-stress"), C0.regras.filter(function (r) { return r.nome.indexOf("Taking") === 0; }));
      $("#comp-sugestao").textContent = T("Ideias: ", "Ideas: ") + (C0.exemplos || []).slice(0, 8).join(", ") + "… " + (du.companheiro ? T("No Ducado: ", "In the Ducado: ") + du.companheiro.replace(/^\([^)]*\): */, "") : "");
    }
    if (temStances) {
      var st = p.extra.stances, conh = st.conhecidas.filter(Boolean), lista = $("#stances-lista");
      lista.textContent = "";
      ((D.stances || {}).tier1 || []).forEach(function (s0) {
        var sim = conh.indexOf(s0.nome) >= 0, ativa = st.ativa === s0.nome;
        var linha = el("div", "f-stance" + (sim ? " conhecida" : "") + (ativa ? " ativa" : ""));
        var lab = el("label", "f-check"), cb = el("input", "");
        cb.type = "checkbox"; cb.checked = sim; cb.disabled = !sim && conh.length >= 2; cb.setAttribute("data-conhece", s0.nome);
        cb.setAttribute("aria-label", T("Conheço a stance ", "I know the stance ") + s0.nome);
        lab.appendChild(cb); lab.appendChild(document.createTextNode(" Known"));
        linha.appendChild(lab);
        var t = el("p", ""); t.appendChild(el("b", "", s0.nome + ": ")); t.appendChild(document.createTextNode(s0.texto));
        linha.appendChild(t);
        if (s0.nome === "Favored" && sim) {
          // Favored: "a bonus to damage rolls equal to a trait of your choice"
          var fl = el("label", "f-favored no-print"), fs = el("select", "");
          fl.appendChild(el("span", "", "Trait"));
          fs.setAttribute("data-campo", "extra.stances.favored"); fs.setAttribute("aria-label", T("Trait do Favored", "Favored trait"));
          var f0 = el("option", "", "—"); f0.value = ""; fs.appendChild(f0);
          D.tracos.forEach(function (t0) { var o = el("option", "", t0.nome); o.value = t0.nome.toLowerCase(); fs.appendChild(o); });
          fs.value = st.favored || "";
          fl.appendChild(fs); t.appendChild(fl);
        }
        var b = el("button", "botao pequeno no-print", ativa ? T("Ativa", "Active") : T("Entrar", "Enter"));
        b.type = "button"; b.disabled = !sim; b.setAttribute("data-ativa", s0.nome); b.setAttribute("aria-pressed", ativa ? "true" : "false");
        b.setAttribute("aria-label", (ativa ? T("Sair da stance ", "Leave the stance ") : T("Entrar na stance ", "Enter the stance ")) + s0.nome);
        linha.appendChild(b);
        lista.appendChild(linha);
      });
      regrasEm($("#stances-regras"), (D.stances || {}).regras || []);
    }
    if (temBeast) {
      var bl = $("#beastform-lista"), atual_ = formaAtiva(p), druid = p.classe === "Druid";
      $("#folha-beastform .f-verso-classe").textContent = druid ? "Beastform · Tier 1" : "Wolf Form · Pack Predator Beastform";
      bl.textContent = "";
      var ev = valor(p.evasion), evo = TRACOS.indexOf(p.extra.evolucao) >= 0 ? nomeTraco(p.extra.evolucao) : "";
      // Reach (Giant): o ataque Melee da forma conta como Very Close, como na frente da ficha.
      var alcR = function (r) { return alcance(p, r) + (alcance(p, r) !== r ? " (Reach)" : ""); };
      $("#beastform-evolucao").hidden = !atual_ || !druid;
      $("#beastform-ativa").textContent = atual_
        ? T("Em {0}: ", "In {0}: ", nomeForma(p)) + atual_.nome + ". Evasion " + (ev !== null ? ev + atual_.evasion : "+" + atual_.evasion) + ", " + atual_.traco + " +" + atual_.bonus + (evo ? ", " + evo + " +1 (Evolution)" : "") + T(", ataque ", ", attack ") + alcR(atual_.alcance) + " " + atual_.tracoAtaque + " " + atual_.dano +
          T(" (com a tua Proficiency). A frente da ficha mostra estes valores até saíres da forma.", " (with your Proficiency). The front of the sheet shows these values until you leave the form.")
        : druid ? T("Para te transformares, marca 1 Stress (ou gasta 3 Hope, com Evolution) e escolhe a forma. Ao marcares o último HP, sais da forma.", "To transform, mark 1 Stress (or spend 3 Hope, with Evolution) and choose the form. When you mark your last HP, you leave the form.")
        : T("Para tomares a Wolf Form (a Beastform Pack Predator, com as regras de Beastform do Druid), marca 1 Stress. Não usas armas nem lanças feitiços das cartas de domínio enquanto estás nela. Ao marcares o último HP, sais da forma.",
            "To take your Wolf Form (the Pack Predator Beastform, with the Druid's Beastform rules), mark 1 Stress. You can't use weapons or cast spells from domain cards while in it. When you mark your last HP, you leave the form.");
      formasDe(p).forEach(function (b0) {
        var ativa = atual_ && atual_.nome === b0.nome, c = el("div", "f-bloco f-beast" + (ativa ? " ativa" : ""));
        c.appendChild(el("h4", "f-sub", b0.nome));
        c.appendChild(el("p", "f-ajuda", b0.exemplos));
        c.appendChild(el("p", "f-beast-numeros", b0.traco + " +" + b0.bonus + " · Evasion +" + b0.evasion + " · " + alcR(b0.alcance) + " " + b0.tracoAtaque + " " + b0.dano));
        c.appendChild(el("p", "", "Advantage on: " + b0.vantagem));
        b0.features.forEach(function (f) { c.appendChild(paragrafo(f.nome + ": " + f.texto)); });
        var b = el("button", "botao pequeno no-print", ativa ? T("Sair da forma", "Leave the form") : T("Transformar-me", "Transform"));
        b.type = "button"; b.setAttribute("data-forma", b0.nome); b.setAttribute("aria-pressed", ativa ? "true" : "false");
        c.appendChild(b);
        bl.appendChild(c);
      });
    }
  }
  $("#extras").addEventListener("change", function (e) {
    var p = atual(), n = e.target.getAttribute && e.target.getAttribute("data-conhece");
    if (!p || !n) return;
    conheceStance(p, n, e.target.checked);
    muda(p); desenhaExtras(p);
    var cb = $$("[data-conhece]", $("#extras")).filter(function (x) { return x.getAttribute("data-conhece") === n; })[0];
    if (cb) cb.focus({ preventScroll: true });
  });
  $("#extras").addEventListener("click", function (e) {
    var p = atual();
    if (!p) return;
    var a = e.target.closest("[data-ativa]"), f = e.target.closest("[data-forma]"), chave = null;
    if (a) { var n = a.getAttribute("data-ativa"); p.extra.stances.ativa = p.extra.stances.ativa === n ? "" : n; chave = "[data-ativa=\"" + n + "\"]"; }
    else if (f) { var b = f.getAttribute("data-forma"); p.extra.beastform = p.extra.beastform === b ? "" : b; p.extra.evolucao = ""; chave = "[data-forma=\"" + b + "\"]"; }
    else return;
    muda(p); preenche();
    var x = $("#extras").querySelector(chave);
    if (x) x.focus({ preventScroll: true });
  });

  // ---------- armas do inventário: equipar ----------
  // SRD p.55: "You can swap an Inventory Weapon with an Active Weapon at no cost during a rest or moment of calm; otherwise,
  // you must mark a Stress to do so." A arma ativa do mesmo tipo vai para o lugar que ficou livre no inventário. Se a arma for do
  // SRD, a ficha passa a usá-la nas contas (Evasion, Armor, thresholds, traits); se foi escrita à mão, fica como está.
  function temArma(x) { return !!(x.nome || x.traco || x.dano || x.feature); }
  function semMagia(p) {
    var cl = classe(p.classe), sc = cl && procura(cl.subclasses, p.cartas.subclasse);
    return !!cl && (sc ? !sc.trait : cl.subclasses.every(function (s0) { return !s0.trait; }));
  }
  function poeNoInventario(x, arma0, cat) {
    ["nome", "traco", "dano", "feature"].forEach(function (k) { x[k] = arma0 ? arma0[k] : ""; });
    x.primaria = !!arma0 && cat === "primaria"; x.secundaria = !!arma0 && cat === "secundaria";
  }
  function equipa(p, i) {
    var inv = p.armasInv[i], cat = inv.primaria ? "primaria" : inv.secundaria ? "secundaria" : "";
    // Beastform: "While transformed, you can't use weapons" (e a frente mostra o ataque da forma)
    if (formaAtiva(p)) return T("Em Beastform não usas armas: sai primeiro da forma (no quadro «Em jogo») para trocar de arma.", "In Beastform you don't use weapons: leave the form first (in the \u201cIn play\u201d box) to change weapons.");
    if (!temArma(inv)) return T("Escreve primeiro a arma nesse lugar do inventário.", "First write the weapon in that inventory slot.");
    if (!cat) return T("Marca primeiro se esta arma é Primary ou Secondary.", "First mark whether this weapon is Primary or Secondary.");
    var c = p.criacao, a = c.auto, nova0 = { nome: inv.nome, traco: inv.traco, dano: inv.dano, feature: inv.feature };
    var srd = procura(cat === "primaria" ? D.armasPrimarias : D.armasSecundarias, nova0.nome);
    var golpe = c.primaria === GOLPE || p.armas.primaria.nome === GOLPE, prAtiva = procura(D.armasPrimarias, c.primaria), extra = "";
    if (srd && srd.magica && semMagia(p)) return srd.nome + T(" é uma arma mágica: só a usa quem tem spellcast trait, e a tua subclasse não tem.", " is a magic weapon: only someone with a Spellcast trait can use it, and your subclass doesn't have one.");
    if (cat === "secundaria" && !golpe && prAtiva && prAtiva.burden === "Two-Handed" && !ignoraBurden(p))
      return T("A tua arma principal ({0}) é de duas mãos: não dá para equipar uma secundária.", "Your primary weapon ({0}) is two-handed: you can't equip a secondary.", prAtiva.nome);
    if (cat === "primaria" && srd && srd.burden === "Two-Handed" && !ignoraBurden(p) && temArma(p.armas.secundaria)) {
      // a secundária tem de sair das mãos: vai para o outro lugar do inventário, se estiver livre
      var outro = p.armasInv[1 - i];
      if (temArma(outro)) return srd.nome + T(" é de duas mãos: precisas de um lugar livre no inventário para guardar a secundária ({0}).", " is two-handed: you need a free inventory slot to store the secondary ({0}).", p.armas.secundaria.nome || T("sem nome", "no name"));
      poeNoInventario(outro, p.armas.secundaria, "secundaria");
      extra += " " + (p.armas.secundaria.nome || T("A secundária", "The secondary")) + T(" foi para o outro lugar do inventário ({0} é de duas mãos).", " went to the other inventory slot ({0} is two-handed).", srd.nome);
      p.armas.secundaria = arma(); c.secundaria = ""; a.secundaria = JSON.stringify(arma());
    }
    var antiga = (golpe && cat === "primaria") || !temArma(p.armas[cat]) ? null : p.armas[cat];
    if (golpe) {
      // I Am the Weapon: o Brawler's Strike só existe sem outras armas ativas (são os punhos: não vão para o inventário)
      p.armas.primaria = arma(); c.primaria = ""; a.primaria = JSON.stringify(arma());
      extra += T(" O Brawler’s Strike acabou: só existe enquanto não tens outras armas ativas.", " Brawler’s Strike ended: it only exists while you have no other active weapons.");
    }
    poeNoInventario(inv, antiga, cat);
    p.armas[cat] = nova0;
    c[cat] = srd ? srd.nome : "";
    if (!srd) a[cat] = "";       // escrita à mão: as contas não lhe mexem
    aplicaEquipamento(p, srd ? cat : false);
    return T("Equipaste ", "You equipped ") + (nova0.nome || T("a arma", "the weapon")) + (antiga ? "; " + (antiga.nome || T("a anterior", "the previous one")) + T(" foi para o inventário", " went to the inventory") : "") + "." + extra +
      T(" É grátis num descanso ou num momento de calma; a meio da luta, marca 1 Stress.", " It's free during a rest or a calm moment; in the middle of a fight, mark 1 Stress.");
  }
  ficha.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-equipar]"), p = atual();
    if (!b || !p) return;
    var i = Number(b.getAttribute("data-equipar")), msg = equipa(p, i);
    muda(p); preenche();
    $("#equipar-msg").textContent = msg;
    var nb = $("[data-equipar='" + i + "']", ficha);
    if (nb) nb.focus({ preventScroll: true });
  });

  // ---------- regras da criação (SRD 2.0, passos 3 a 5) ----------
  function featuresAnc(c) {
    if (c.ancestralidade === "Mista") {
      var A = procura(D.ancestralidades, c.mistaA), B = procura(D.ancestralidades, c.mistaB);
      return [A && A.features[0], B && B.features[1]].filter(Boolean);
    }
    var a = procura(D.ancestralidades, c.ancestralidade);
    return a ? a.features : [];
  }
  // Giant (Endurance): +1 Hit Point slot. Human (High Stamina): +1 Stress slot.
  function bonusAnc(c) {
    var fs = featuresAnc(c);
    return { hp: fs.some(function (f) { return f.nome === "Endurance"; }) ? 1 : 0,
             stress: fs.some(function (f) { return f.nome === "High Stamina"; }) ? 1 : 0 };
  }
  function featuresSub(p) {
    var cl = classe(p.classe), sc = cl && procura(cl.subclasses, p.cartas.subclasse);
    return sc ? sc.foundation : [];
  }
  // Slots extra de HP e Stress das features escolhidas: Endurance (Giant), High Stamina (Human),
  // Battlemage (School of War), At Ease (Vengeance)…: "Gain an additional Hit Point / Stress slot".
  function bonusSlots(p) {
    var fs = featuresAnc(p.cartas).concat(featuresSub(p)), b = { hp: 0, stress: 0 };
    fs.forEach(function (f) {
      if (/additional Hit Point slot/.test(f.texto)) b.hp++;
      if (/additional Stress slot/.test(f.texto)) b.stress++;
    });
    return b;
  }
  function aplicaSlots(p, antes) {
    var b = bonusSlots(p);
    p.hp.max = lim(p.hp.max + b.hp - antes.hp, 0, 12);
    p.stress.max = lim(p.stress.max + b.stress - antes.stress, 0, 12);
  }
  function spellTrait(p) {
    var cl = classe(p.classe), sc = cl && procura(cl.subclasses, p.cartas.subclasse);
    return sc ? sc.trait : null;
  }
  function valor(t) { var n = parseInt(String(t).replace("−", "-"), 10); return isNaN(n) ? null : n; }
  function textoValor(n) { return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "+0"; }
  // Modificadores das features das armas e da armadura ("+1 to Evasion", "+1 to Armor Score", "+2 to damage thresholds").
  function modificadores(p, fs) {
    var m = { ev: 0, armor: 0, limiares: 0, avisos: [] };
    fs.forEach(function (f) {
      if (!f) return;
      var t = f.texto.replace(/−/g, "-"), r = /([+-]\d+) to (Evasion|Armor Score|damage thresholds|Agility|Strength|Finesse|Instinct|Presence|Knowledge)/g, x;
      while ((x = r.exec(t))) {
        var n = parseInt(x[1], 10);
        if (x[2] === "Evasion") m.ev += n;
        else if (x[2] === "Armor Score") m.armor += n;
        else if (x[2] === "damage thresholds") m.limiares += n;
        else m.avisos.push(f.nome + ": " + x[1].replace("-", "−") + " to " + x[2]);
      }
      if (/bonus to your damage thresholds equal to your Spellcast trait/.test(t)) {
        var tr = spellTrait(p), v = tr ? tracoEfetivo(p, tr.toLowerCase()) : null;
        m.limiares += Math.max(0, v || 0);
      }
    });
    return m;
  }
  // Reach (Giant): "Treat any weapon, ability, spell, or other feature that has a Melee range as though it has a Very Close range instead."
  function temReach(p) { return featuresAnc(p.cartas).some(function (f) { return f.nome === "Reach"; }); }
  function alcance(p, r) { return r === "Melee" && temReach(p) ? "Very Close" : r; }
  var NOTA_REACH = T("Reach (Giant): Melee conta como Very Close", "Reach (Giant): Melee counts as Very Close");
  function proficiencia(p) { return lim(valor(p.proficiency) || 1, 1, 6); }
  function armaNaFicha(a, trait, p) {
    // o dano usa a Proficiency (SRD, passo 5): tantos dados quantos a Proficiency
    var dano = (p ? proficiencia(p) : 1) + a.dano, feature = a.feature ? a.feature.nome + ": " + a.feature.texto : "";
    // Versatile com Melee (Scepter, Casting Dagger): o Reach também vale para as estatísticas alternativas.
    var versMelee = !!a.feature && a.feature.nome === "Versatile" && /\bMelee\b/.test(a.feature.texto);
    if (p && (alcance(p, a.range) !== a.range || (versMelee && temReach(p)))) feature += (feature ? " · " : "") + NOTA_REACH;
    // Warrior (Combat Training): "When you deal physical damage, you gain a bonus to your damage roll equal to your level."
    if (p && p.classe === "Warrior" && / phy$/.test(a.dano)) {
      var nv = valor(p.nivel) || 1, m = /^(.*?)(?:\+(\d+))?( phy)$/.exec(dano);
      if (m) dano = m[1] + "+" + (Number(m[2] || 0) + nv) + m[3];
      feature += (feature ? " · " : "") + "Combat Training: +" + nv + T(" ao dano (já somado)", " to damage (already added)");
    }
    return { nome: a.nome, traco: (a.trait === "Spellcast" ? (trait || "Spellcast") : a.trait) + " " + (p ? alcance(p, a.range) : a.range), dano: dano, feature: feature };
  }
  function inventarioDe(p) {
    var c = p.criacao, ls = [T("Uma tocha, 15 m de corda, mantimentos", "A torch, 50 feet of rope, supplies")], po = procura(D.pocoes, c.pocao);
    if (po) ls.push(po.ducado + " (" + po.nome + ": " + po.efeito + ")");
    if (c.item) ls.push(c.item);
    // Nomadic Pack (Wanderborne): "Add a Nomadic Pack to your inventory."
    if (p.cartas.comunidade === "Wanderborne") ls.push(T("Nomadic Pack (Wanderborne: uma vez por sessão, gasta 1 Hope e tira um objeto mundano útil)", "Nomadic Pack (Wanderborne: once per session, spend 1 Hope to pull out a useful mundane item)"));
    if (c.magias) ls.push(c.magias + T(" (onde guardo as magias)", " (where I keep my spells)"));
    return ls.join("\n");
  }
  var GOLPE = "Brawler’s Strike", SEM_ARMADURA = "sem";
  // Warrior (Combat Training): "You ignore burden when equipping weapons" — pode juntar uma secundária a uma arma de duas mãos.
  function ignoraBurden(p) { return p.classe === "Warrior"; }
  function temCarta(p, n) { return p.cartas.dominio.indexOf(n) >= 0; }
  // Bónus permanentes das features escolhidas ("Gain a permanent +1 bonus to your damage thresholds", Unwavering).
  function permanente(p, alvo) {
    var fs = featuresAnc(p.cartas).concat(featuresSub(p)), co = procura(D.comunidades, p.cartas.comunidade), n = 0;
    if (co) fs.push(co.feature);
    fs.forEach(function (f) {
      var m = new RegExp("permanent \\+(\\d+) bonus to your " + alvo).exec(f.texto);
      if (m) n += Number(m[1]);
    });
    return n;
  }
  // Os valores que a ficha calcula: Evasion, Armor Score e thresholds (SRD, passos 4 e 5, e as features).
  function derivados(p) {
    var c = p.criacao, cl = classe(p.classe), nv = valor(p.nivel) || 1;
    var pr = procura(D.armasPrimarias, c.primaria), se = procura(D.armasSecundarias, c.secundaria), ar = procura(D.armaduras, c.armadura);
    var m = modificadores(p, [pr && pr.feature, se && se.feature, ar && ar.feature]);
    var out = { evasion: "", armor: "", major: "", severe: "" };
    if (cl) {
      var ev = cl.evasion + m.ev + permanente(p, "Evasion");
      // Untouchable: "Gain a bonus to your Evasion equal to half your Agility" (arredonda-se para cima, como manda o SRD).
      // A Agility é a de jogo: com o −1 to Agility da Full Plate (Very Heavy), o bónus desce.
      if (temCarta(p, "Untouchable")) ev += Math.max(0, Math.ceil(tracoEfetivo(p, "agility") / 2));
      if (c.primaria === GOLPE) ev += 1;          // I Am the Weapon: +1 Evasion com o Brawler's Strike
      out.evasion = String(ev);
    }
    if (ar || c.armadura === SEM_ARMADURA) {
      var base, score;
      if (ar) { base = ar.limiares.split("/").map(Number); score = ar.score; }
      else if (temCarta(p, "Bare Bones")) { base = [[9, 19], [11, 24], [13, 31], [15, 38]][tier(p) - 1]; score = 3 + tracoEfetivo(p, "strength"); }
      else { base = [0, nv]; score = 0; }         // sem armadura: Major = nível, Severe = 2 × nível
      var ex = m.limiares + permanente(p, "damage thresholds");
      // "A PC’s Armor Score can’t exceed 12."
      out.armor = String(Math.min(12, Math.max(0, score + m.armor + permanente(p, "Armor Score"))));
      out.major = String(base[0] + nv + ex);
      out.severe = String(base[1] + nv + ex + permanente(p, "Severe damage threshold"));   // Rugged (Juggernaut): +3 ao Severe
    }
    return out;
  }
  // Escreve os valores calculados, mas só nos campos que estão vazios ou ainda têm o último valor calculado.
  // Sem classe ou sem armadura escolhida, o valor calculado fica vazio (e sai da ficha, se lá estava o calculado).
  function aplicaDerivados(p) {
    var novo = derivados(p), a = p.criacao.auto, campos = { evasion: "evasion", armor: "armor", major: "limiares.major", severe: "limiares.severe" };
    Object.keys(campos).forEach(function (k) {
      var atual = String(get(p, campos[k]));
      if (atual === a[k] || (atual === "" && novo[k] !== "")) set(p, campos[k], novo[k]);
      a[k] = novo[k];
    });
  }
  function armaduraVazia() { return { nome: "", limiares: "", score: "", feature: "" }; }
  // Escreve uma arma ou a armadura na ficha se ainda estiver vazia ou como o assistente a deixou (o que se mudou à mão fica),
  // ou sempre, quando "forcar" é true ou o nome deste campo (uma escolha nova no assistente, ou uma arma que deixou de ser válida).
  function escreve(p, campo, novo, forcar) {
    var a = p.criacao.auto, chave = campo.replace("armas.", ""), atual = JSON.stringify(get(p, campo));
    var vazio = JSON.stringify(campo === "armadura" ? armaduraVazia() : arma());
    // Comparado com o que o assistente lá pôs da última vez (ou vazio, se nunca pôs nada): uma arma apagada à mão não volta.
    if (forcar === true || forcar === chave || atual === (a[chave] || vazio)) set(p, campo, novo);
    a[chave] = JSON.stringify(novo);
  }
  // Escreve na ficha o equipamento escolhido no assistente e refaz Evasion, Armor Score e thresholds (SRD, passo 5).
  // "forcar": o campo cuja escolha acabou de mudar no assistente ("primaria", "secundaria" ou "armadura"); os outros só mudam se ninguém lhes mexeu.
  function aplicaEquipamento(p, forcar) {
    var c = p.criacao, cl = classe(p.classe), sc = cl && procura(cl.subclasses, p.cartas.subclasse), trait = sc ? sc.trait : null;
    // Uma arma que a classe deixou de poder usar sai: o Brawler's Strike fora do Brawler, e as armas mágicas sem spellcast trait.
    var semMagia = !!cl && (sc ? !sc.trait : cl.subclasses.every(function (s) { return !s.trait; }));
    var invalida = (c.primaria === GOLPE && !!cl && cl.nome !== "Brawler") || (!!procura(D.armasPrimarias, c.primaria) && procura(D.armasPrimarias, c.primaria).magica && semMagia);
    if (invalida) { c.primaria = ""; c.golpe = ""; escreve(p, "armas.primaria", arma(), true); }
    var pr = procura(D.armasPrimarias, c.primaria), ar = procura(D.armaduras, c.armadura);
    var semSec = c.primaria === GOLPE || (pr && pr.burden === "Two-Handed" && !ignoraBurden(p));
    if (semSec && c.secundaria) { c.secundaria = ""; escreve(p, "armas.secundaria", arma(), true); }
    var se = procura(D.armasSecundarias, c.secundaria);
    if (c.primaria === GOLPE) {
      var pf = proficiencia(p);
      escreve(p, "armas.primaria", { nome: GOLPE, traco: (c.golpe || "Strength") + " " + alcance(p, "Melee"), dano: pf + "d8+" + pf + "d6 phy",
        feature: T("I Am the Weapon: +1 Evasion enquanto não tens outras armas ativas", "I Am the Weapon: +1 Evasion while you have no other active weapons") + (temReach(p) ? " · " + NOTA_REACH : "") }, forcar);
      escreve(p, "armas.secundaria", arma(), forcar);
    } else {
      // Sem arma escolhida (ou a escolha voltou a "Escolhe"), sai a que o assistente lá tinha posto.
      escreve(p, "armas.primaria", pr ? armaNaFicha(pr, trait, p) : arma(), forcar);
      escreve(p, "armas.secundaria", se ? armaNaFicha(se, trait, p) : arma(), forcar);
    }
    escreve(p, "armadura", ar ? { nome: ar.nome, limiares: ar.limiares.replace("/", " / "), score: String(ar.score), feature: ar.feature ? ar.feature.nome + ": " + ar.feature.texto : "" }
      : c.armadura !== SEM_ARMADURA ? armaduraVazia()
      : temCarta(p, "Bare Bones") ? { nome: T("Sem armadura (Bare Bones)", "No armor (Bare Bones)"), limiares: ["9 / 19", "11 / 24", "13 / 31", "15 / 38"][tier(p) - 1], score: "3 + Strength", feature: "" }
      : { nome: T("Sem armadura", "No armor"), limiares: "", score: "0", feature: T("Major = nível, Severe = 2 × nível", "Major = level, Severe = 2 × level") }, forcar);
    aplicaDerivados(p);
  }

  // ---------- assistente de criação ----------
  var assist = $("#assistente"), aCorpo = $("#a-corpo");
  var PASSOS = EN ? ["Class", "Subclass", "Ancestry and community", "Traits", "Equipment", "Domain cards", "Experiences", "Who you are"]
                  : ["Classe", "Subclasse", "Ancestralidade e comunidade", "Traits", "Equipamento", "Cartas de domínio", "Experiences", "Quem és"];
  var VALORES = [2, 1, 1, 0, 0, -1];
  var passo = 0;
  // Sem secundária: com o Brawler's Strike, ou com uma arma de duas mãos (menos o Warrior, que ignora o burden).
  function semSecundaria(p) {
    var a = procura(D.armasPrimarias, p.criacao.primaria);
    return p.criacao.primaria === GOLPE || (!!a && a.burden === "Two-Handed" && !ignoraBurden(p));
  }
  function precisaSecundaria(p) { var a = procura(D.armasPrimarias, p.criacao.primaria); return !!a && a.burden !== "Two-Handed"; }
  function tracosOk(p) {
    var vs = TRACOS.map(function (k) { return valor(p.tracos[k]); });
    return vs.every(function (v) { return v !== null; }) && vs.slice().sort().join() === VALORES.slice().sort().join();
  }
  function falta(p, i) {
    var c = p.cartas, cr = p.criacao;
    switch (i) {
      case 0: return classe(p.classe) ? "" : T("Escolhe uma classe.", "Choose a class.");
      case 1: return !c.subclasse ? T("Escolhe uma subclasse.", "Choose a subclass.") :
                     (c.subclasse === "Beastbound" && !(p.extra.comp.nome && p.extra.comp.exp[0].texto && p.extra.comp.exp[1].texto)) ? T("Dá um nome e duas Experiences ao companheiro.", "Give your companion a name and two Experiences.") :
                     (c.subclasse === "Martial Artist" && p.extra.stances.conhecidas.filter(Boolean).length < 2) ? T("Escolhe duas stances.", "Choose two stances.") : "";
      case 2: return (c.ancestralidade === "Mista" ? (c.mistaA && c.mistaB) : c.ancestralidade) ? (c.comunidade ? "" : T("Falta a comunidade.", "The community is missing.")) : T("Falta a ancestralidade.", "The ancestry is missing.");
      case 3: return tracosOk(p) ? "" : T("Dá um valor a cada trait: +2, +1, +1, +0, +0 e −1.", "Give each trait a value: +2, +1, +1, +0, +0 and −1.");
      case 4: return !cr.primaria ? T("Falta a arma principal.", "The primary weapon is missing.") : (precisaSecundaria(p) && !cr.secundaria) ? T("Com uma arma de uma mão, escolhe também uma secundária.", "With a one-handed weapon, also choose a secondary.") :
                     !cr.armadura ? T("Falta a armadura.", "The armor is missing.") : !cr.pocao ? T("Falta a poção.", "The potion is missing.") : !cr.item ? T("Falta o objeto da classe.", "The class item is missing.") : "";
      case 5: return c.dominio.filter(Boolean).length === maxDominio(p) ? "" : T("Escolhe {0} cartas.", "Choose {0} cards.", maxDominio(p));
      case 6: return (p.experiences[0].texto && p.experiences[1].texto) ? "" : T("Escreve duas Experiences.", "Write two Experiences.");
      case 7: return p.nome ? "" : T("Falta o nome.", "The name is missing.");
    }
    return "";
  }
  function abreAssistente(i) {
    var p = atual();
    if (!p) return;
    if (i == null) { i = 0; while (i < PASSOS.length - 1 && !falta(p, i)) i++; }
    passo = i;
    assist.hidden = false;
    desenhaAssistente();
    assist.scrollIntoView({ block: "start" });
  }
  function fechaAssistente() {
    assist.hidden = true;
    $("#folha-frente").scrollIntoView({ block: "start" });
  }
  // Depois de uma escolha: guarda, atualiza a ficha e o assistente (e devolve o foco ao botão escolhido).
  function depois(p, foco) {
    muda(p); preenche(); desenhaLista(); desenhaAssistente();
    if (foco) {
      var b = $$("[data-foco]", aCorpo).filter(function (x) { return x.getAttribute("data-foco") === foco; })[0];
      if (b) b.focus({ preventScroll: true });
    }
  }
  function opcao(titulo, linhas, escolhida, foco, fn) {
    var b = el("button", "a-opcao" + (escolhida ? " escolhida" : ""));
    b.type = "button"; b.setAttribute("aria-pressed", escolhida ? "true" : "false"); b.setAttribute("data-foco", foco);
    b.appendChild(el("strong", "", titulo));
    linhas.forEach(function (l) { if (l) b.appendChild(typeof l === "string" ? el("span", "", l) : l); });
    b.addEventListener("click", fn);
    return b;
  }
  function blocoTexto(titulo, texto) {
    var d = el("div", "a-texto");
    if (titulo) d.appendChild(el("h4", "", titulo));
    String(texto || "").split("\n").forEach(function (t) { if (t) d.appendChild(paragrafo(t)); });
    return d;
  }
  function campoTexto(rotulo, valorAtual, fn, opcoes) {
    var lab = el("label", "a-campo"), i = el(opcoes && opcoes.area ? "textarea" : "input", "");
    lab.appendChild(el("span", "", rotulo));
    if (!(opcoes && opcoes.area)) i.type = "text";
    i.value = valorAtual || "";
    if (opcoes && opcoes.placeholder) i.placeholder = opcoes.placeholder;
    if (opcoes && opcoes.area) i.rows = 3;
    i.setAttribute("autocomplete", "off");
    i.addEventListener("input", function () { fn(i.value); });
    lab.appendChild(i);
    return lab;
  }
  function seletor(rotulo, grupos, valorAtual, fn) {
    var lab = el("label", "a-campo"), s = el("select", "");
    lab.appendChild(el("span", "", rotulo));
    var o0 = el("option", "", T("Escolhe", "Choose")); o0.value = ""; s.appendChild(o0);
    grupos.forEach(function (g) {
      var pai = g.titulo ? el("optgroup", "") : s;
      if (g.titulo) { pai.label = g.titulo; s.appendChild(pai); }
      g.itens.forEach(function (x) { var o = el("option", "", x[1]); o.value = x[0]; o.disabled = !!x[2]; pai.appendChild(o); });
    });
    s.value = valorAtual || "";
    s.addEventListener("change", function () { fn(s.value); });
    lab.appendChild(s);
    return lab;
  }

  function desenhaAssistente() {
    var p = atual();
    if (!p || assist.hidden) return;
    var ol = $("#a-passos");
    ol.textContent = "";
    PASSOS.forEach(function (nome, i) {
      var li = el("li", ""), b = el("button", "a-passo" + (i === passo ? " atual" : "") + (falta(p, i) ? "" : " feito"));
      b.type = "button"; b.setAttribute("data-passo", i);
      if (i === passo) b.setAttribute("aria-current", "step");
      b.appendChild(el("b", "", falta(p, i) ? String(i + 1) : "✓"));
      b.appendChild(el("span", "", nome));
      li.appendChild(b); ol.appendChild(li);
    });
    aCorpo.textContent = "";
    aCorpo.appendChild(el("h3", "a-titulo", (passo + 1) + ". " + PASSOS[passo]));
    [passoClasse, passoSubclasse, passoHeranca, passoTracos, passoEquipamento, passoCartas, passoExperiences, passoQuemEs][passo](p);
    $("#a-anterior").disabled = passo === 0;
    $("#a-seguinte").textContent = passo === PASSOS.length - 1 ? T("Concluir", "Finish") : T("Seguinte", "Next");
    $("#a-falta").textContent = falta(p, passo);
  }
  function atualizaFalta(p) {
    $("#a-falta").textContent = falta(p, passo);
    $$(".a-passo", assist).forEach(function (b, i) {
      b.classList.toggle("feito", !falta(p, i));
      b.querySelector("b").textContent = falta(p, i) ? String(i + 1) : "✓";
    });
  }

  function passoClasse(p) {
    aCorpo.appendChild(el("p", "note", T("A classe dá os dois domínios, a Evasion e os HP iniciais, a hope feature e as class features.", "The class gives you its two domains, your starting Evasion and HP, the Hope feature and the class features.")));
    var g = el("div", "a-grelha");
    D.classes.forEach(function (c) {
      var ic = el("span", "a-icones");
      c.dominios.forEach(function (d) { ic.appendChild(icone(d)); });
      g.appendChild(opcao(c.nome, [ic, c.dominios.join(" & ") + " · Evasion " + c.evasion + " · HP " + c.hp, c.ducado,
                               c.origem ? T("Do playtest {0} (não é do SRD)", "From {0} playtest (not from the SRD)", c.origem) : ""], p.classe === c.nome, "classe:" + c.nome, function () {
        var antes = p.classe;
        if (antes === c.nome) return;
        p.classe = c.nome;
        aplicaClasse(p, antes, c.nome);
        aplicaEquipamento(p);
        depois(p, "classe:" + c.nome);
      }));
    });
    aCorpo.appendChild(g);
    var c = classe(p.classe);
    if (c) {
      var r = el("div", "a-resumo");
      r.appendChild(blocoTexto("Hope feature", textoFeature(c.hope)));
      r.appendChild(blocoTexto("Class features", textoFeatures(c.features)));
      aCorpo.appendChild(r);
    }
  }
  function escolheCarta(p, campo, v, foco) {
    var hAntes = heritageDe(p.cartas), sAntes = p.cartas.subclasse, bAntes = bonusSlots(p), iAntes = inventarioDe(p), cAntes = p.cartas.comunidade;
    p.cartas[campo] = v;
    if (campo === "comunidade") tiraPerguntasComunidade(p, cAntes);
    p.inventario = troca(p.inventario, iAntes, inventarioDe(p));
    p.heritage = troca(p.heritage, hAntes, heritageDe(p.cartas));
    p.subclasse = troca(p.subclasse, sAntes, p.cartas.subclasse);
    aplicaSlots(p, bAntes);
    aplicaEquipamento(p);
    depois(p, foco);
  }
  function passoSubclasse(p) {
    var c = classe(p.classe);
    if (!c) { aCorpo.appendChild(el("p", "note", T("Escolhe primeiro a classe.", "Choose the class first."))); return; }
    var g = el("div", "a-grelha a-largas");
    c.subclasses.forEach(function (s) {
      var linhas = [s.descricao, s.trait ? "Spellcast trait: " + s.trait : T("Sem spellcast trait (não pode usar armas mágicas)", "No Spellcast trait (can't use magic weapons)")];
      var b = opcao(s.nome, linhas, p.cartas.subclasse === s.nome, "sub:" + s.nome, function () { escolheCarta(p, "subclasse", s.nome, "sub:" + s.nome); });
      b.appendChild(blocoTexto("Foundation", textoFeatures(s.foundation)));
      g.appendChild(b);
    });
    aCorpo.appendChild(g);
    var sc = procura(c.subclasses, p.cartas.subclasse);
    if (c.nome === "Druid") aCorpo.appendChild(el("p", "note a-ok", T("As Beastforms de tier 1 estão na folha extra, depois das cartas: lá escolhes a forma quando te transformas.", "The tier 1 Beastforms are on the extra sheet, after the cards: that's where you choose the form when you transform.")));
    if (sc && sc.beastform) aCorpo.appendChild(el("p", "note a-ok", T("A Wolf Form (a Beastform {0}) está na folha extra, depois das cartas: é lá que te transformas.", "Your Wolf Form (the {0} Beastform) is on the extra sheet, after the cards: that's where you transform.", sc.beastform)));
    if (sc && sc.nome === "Beastbound") passoCompanheiro(p);
    if (sc && sc.nome === "Martial Artist") passoStances(p);
  }
  function passoCompanheiro(p) {
    var cp = p.extra.comp, du = D.ducado || {};
    aCorpo.appendChild(el("h4", "a-sub", T("O teu companheiro", "Your companion")));
    if (du.companheiro) aCorpo.appendChild(el("p", "note", T("No Ducado: ", "In the Ducado: ") + du.companheiro.replace(/^\([^)]*\): */, "")));
    var l = el("div", "a-linha");
    l.appendChild(campoTexto("Companion name", cp.nome, function (v) { cp.nome = v; muda(p); preenche(); atualizaFalta(p); }));
    l.appendChild(campoTexto("Animal", cp.animal, function (v) { cp.animal = v; muda(p); preenche(); }, { placeholder: T("um cão de gado, um falcão…", "a sheepdog, a falcon…") }));
    [0, 1].forEach(function (i) {
      l.appendChild(campoTexto("Experience " + (i + 1) + " (+2)", cp.exp[i].texto, function (v) { cp.exp[i].texto = v; cp.exp[i].bonus = v ? "+2" : ""; muda(p); preenche(); atualizaFalta(p); }));
    });
    l.appendChild(campoTexto("Standard attack", cp.ataque, function (v) { cp.ataque = v; muda(p); preenche(); }, { placeholder: T("morde, investe, ataca do alto…", "bites, charges, strikes from above…") }));
    // SRD, passo 4 do companheiro: "Choose whether they deal physical or magic damage."
    var tl = el("label", "a-campo"), ts = el("select", "");
    tl.appendChild(el("span", "", "Damage type"));
    [["phy", "phy (physical)"], ["mag", "mag (magic)"]].forEach(function (x) { var o = el("option", "", x[1]); o.value = x[0]; ts.appendChild(o); });
    ts.value = cp.tipo === "mag" ? "mag" : "phy";
    ts.addEventListener("change", function () { cp.tipo = ts.value; muda(p); preenche(); });
    tl.appendChild(ts); l.appendChild(tl);
    aCorpo.appendChild(l);
    aCorpo.appendChild(el("p", "note", "Evasion " + ((D.companheiro || {}).evasion || 10) + T(", dano ", ", damage ") + ((D.companheiro || {}).dano || "d6") + T(" em ", " at ") + ((D.companheiro || {}).alcance || "Melee") + T(". Ideias do SRD: ", ". Ideas from the SRD: ") + ((D.companheiro || {}).exemplos || []).join(", ") + "."));
  }
  function passoStances(p) {
    var st = p.extra.stances, conh = st.conhecidas.filter(Boolean);
    aCorpo.appendChild(el("h4", "a-sub", T("Martial Stances: escolhe duas de tier 1", "Martial Stances: choose two from tier 1")));
    var g = el("div", "a-perguntas");
    ((D.stances || {}).tier1 || []).forEach(function (s0) {
      var sim = conh.indexOf(s0.nome) >= 0, lab = el("label", "a-pergunta" + (sim ? " escolhida" : "")), cb = el("input", "");
      cb.type = "checkbox"; cb.checked = sim; cb.disabled = !sim && conh.length >= 2; cb.setAttribute("data-foco", "stance:" + s0.nome);
      cb.addEventListener("change", function () { conheceStance(p, s0.nome, cb.checked); depois(p, "stance:" + s0.nome); });
      lab.appendChild(cb);
      var t = el("span", ""); t.appendChild(el("b", "", s0.nome + ": ")); t.appendChild(document.createTextNode(s0.texto));
      lab.appendChild(t);
      g.appendChild(lab);
    });
    aCorpo.appendChild(g);
  }
  function passoHeranca(p) {
    var c = p.cartas;
    aCorpo.appendChild(el("h4", "a-sub", T("Ancestralidade: pessoas de vários tamanhos", "Ancestry: people of different sizes")));
    var g = el("div", "a-grelha");
    (D.ancestralidades || []).forEach(function (a) {
      g.appendChild(opcao(a.nome, [a.ducado, a.features.map(function (f) { return f.nome; }).join(" · ")], c.ancestralidade === a.nome, "anc:" + a.nome, function () { escolheCarta(p, "ancestralidade", a.nome, "anc:" + a.nome); }));
    });
    g.appendChild(opcao(T("Mista", "Mixed"), [T("Filho de pais de tamanhos diferentes", "Child of parents of different sizes"), T("A 1.ª feature de uma e a 2.ª de outra", "The 1st feature of one and the 2nd of another")], c.ancestralidade === "Mista", "anc:Mista", function () { escolheCarta(p, "ancestralidade", "Mista", "anc:Mista"); }));
    aCorpo.appendChild(g);
    if (c.ancestralidade === "Mista") {
      var m = el("div", "a-linha");
      m.appendChild(seletor(T("1.ª feature de", "1st feature from"), [{ itens: D.ancestralidades.map(function (a) { return [a.nome, a.nome + ": " + a.features[0].nome]; }) }], c.mistaA, function (v) { escolheCarta(p, "mistaA", v); }));
      m.appendChild(seletor(T("2.ª feature de", "2nd feature from"), [{ itens: D.ancestralidades.map(function (a) { return [a.nome, a.nome + ": " + a.features[1].nome]; }) }], c.mistaB, function (v) { escolheCarta(p, "mistaB", v); }));
      aCorpo.appendChild(m);
    }
    var fs = featuresAnc(c);
    if (fs.length) aCorpo.appendChild(blocoTexto("", textoFeatures(fs)));
    var b = bonusAnc(c);
    if (b.hp || b.stress) aCorpo.appendChild(el("p", "note a-ok", (b.hp ? "Endurance: +1 HP slot" : "") + (b.hp && b.stress ? " · " : "") + (b.stress ? "High Stamina: +1 Stress slot" : "") + T(" (já na ficha).", " (already on the sheet).")));
    aCorpo.appendChild(el("h4", "a-sub", T("Comunidade: a tua origem no Ducado", "Community: where you come from in the Ducado")));
    var g2 = el("div", "a-grelha");
    (D.comunidades || []).forEach(function (co) {
      g2.appendChild(opcao(co.ducado, [co.nome + " · " + co.feature.nome, co.quem], c.comunidade === co.nome, "com:" + co.nome, function () { escolheCarta(p, "comunidade", co.nome, "com:" + co.nome); }));
    });
    aCorpo.appendChild(g2);
    var co = procura(D.comunidades, c.comunidade);
    if (co) aCorpo.appendChild(blocoTexto("", textoFeature(co.feature)));
    if (co && co.nome === "Orderborne") {
      aCorpo.appendChild(el("p", "note", T("Dedicated: escreve os três ditos ou valores que a tua criação te deu. Aparecem na carta da comunidade.", "Dedicated: write the three sayings or values your upbringing gave you. They appear on the community card.")));
      var ld = el("div", "a-linha");
      [0, 1, 2].forEach(function (i) {
        ld.appendChild(campoTexto((i + 1) + ".º dito", p.ditos[i], function (v) { p.ditos[i] = v; muda(p); preenche(); }));
      });
      aCorpo.appendChild(ld);
    }
  }
  function passoTracos(p) {
    var tr = spellTrait(p);
    aCorpo.appendChild(el("p", "note", T("Distribui +2, +1, +1, +0, +0 e −1 pelos seis traits, como quiseres.", "Assign +2, +1, +1, +0, +0 and −1 to the six traits, however you like.") + (tr ? T(" O teu spellcast trait é {0}: as magias usam-no.", " Your Spellcast trait is {0}: your spells use it.", tr) : "")));
    var usados = TRACOS.map(function (k) { return valor(p.tracos[k]); });
    var t = el("div", "a-tracos");
    D.tracos.forEach(function (x, i) {
      var k = TRACOS[i], meu = usados[i];
      var restam = VALORES.slice();
      usados.forEach(function (v, j) { if (j !== i && v !== null) { var q = restam.indexOf(v); if (q >= 0) restam.splice(q, 1); } });
      var opts = []; restam.forEach(function (v) { if (opts.indexOf(v) < 0) opts.push(v); });
      // Um valor escrito à mão na ficha fora dos da criação (um +3, ou um segundo +2) também aparece, para não ficar em branco.
      if (meu !== null && opts.indexOf(meu) < 0) opts.push(meu);
      opts.sort(function (a, b) { return b - a; });
      var s = seletor(x.nome + (tr === x.nome ? " (spellcast)" : ""), [{ itens: opts.map(function (v) { return [textoValor(v), textoValor(v)]; }) }], meu === null ? "" : textoValor(meu), function (v) {
        p.tracos[k] = v; aplicaEquipamento(p); depois(p, "traco:" + k);
      });
      s.querySelector("select").setAttribute("data-foco", "traco:" + k);
      s.appendChild(el("small", "", x.verbos.join(", ")));
      t.appendChild(s);
    });
    aCorpo.appendChild(t);
    var limpa = el("button", "botao pequeno", T("Limpar os traits", "Clear the traits"));
    limpa.type = "button";
    limpa.addEventListener("click", function () { TRACOS.forEach(function (k) { p.tracos[k] = ""; }); depois(p); });
    aCorpo.appendChild(limpa);
  }
  function passoEquipamento(p) {
    var cr = p.criacao, tr = spellTrait(p);
    function muda1(campo, v, foco) {
      var antes = inventarioDe(p);
      cr[campo] = v;
      p.inventario = troca(p.inventario, antes, inventarioDe(p));
      aplicaEquipamento(p, ["primaria", "secundaria", "armadura"].indexOf(campo) >= 0 ? campo : false);
      depois(p, foco);
    }
    function desc(a) { return a.nome + " — " + (a.trait === "Spellcast" ? (tr || "Spellcast") : a.trait) + " " + alcance(p, a.range) + (alcance(p, a.range) !== a.range ? " (Reach)" : "") + ", " + a.dano + ", " + a.burden; }
    aCorpo.appendChild(el("p", "note", T("Uma arma principal de duas mãos, ou uma de uma mão e uma secundária de uma mão. Com Proficiency 1, o dano é 1 dado da arma mais o modificador.", "A two-handed primary weapon, or a one-handed one and a one-handed secondary. With Proficiency 1, damage is 1 weapon die plus the modifier.")));
    if (ignoraBurden(p)) aCorpo.appendChild(el("p", "note a-ok", T("Warrior (Combat Training): ignoras o burden, por isso podes juntar uma secundária a uma arma de duas mãos.", "Warrior (Combat Training): you ignore burden, so you can add a secondary to a two-handed weapon.")));
    var prim = D.armasPrimarias || [], sem = !tr;
    var grupos = p.classe === "Brawler" ? [{ titulo: T("Sem armas (I Am the Weapon)", "No weapons (I Am the Weapon)"), itens: [[GOLPE, GOLPE + T(" — trait à escolha, ", " — trait of your choice, ") + alcance(p, "Melee") + (temReach(p) ? " (Reach)" : "") + ", d8+d6 phy, +1 Evasion"]] }] : [];
    grupos = grupos.concat([
      { titulo: T("Armas físicas", "Physical weapons"), itens: prim.filter(function (a) { return !a.magica && !a.cadeira; }).map(function (a) { return [a.nome, desc(a)]; }) },
      { titulo: T("Armas mágicas", "Magic weapons") + (sem ? T(" (precisam de spellcast trait)", " (need a Spellcast trait)") : ""), itens: prim.filter(function (a) { return a.magica && !a.cadeira; }).map(function (a) { return [a.nome, desc(a), sem]; }) },
      { titulo: T("Cadeira de rodas de combate", "Combat wheelchair"), itens: prim.filter(function (a) { return a.cadeira; }).map(function (a) { return [a.nome, desc(a), a.magica && sem]; }) }
    ]);
    var linha = el("div", "a-linha");
    linha.appendChild(seletor("Primary", grupos, cr.primaria, function (v) { muda1("primaria", v, "eq:primaria"); }));
    var secs = [{ itens: (D.armasSecundarias || []).map(function (a) { return [a.nome, desc(a)]; }) }];
    var s2 = seletor("Secondary", secs, cr.secundaria, function (v) { muda1("secundaria", v, "eq:secundaria"); });
    if (semSecundaria(p)) { s2.querySelector("select").disabled = true; s2.appendChild(el("small", "", cr.primaria === GOLPE ? T("O Brawler's Strike só conta sem outras armas ativas.", "Brawler's Strike only counts with no other active weapons.") : T("A principal é de duas mãos: sem secundária.", "The primary is two-handed: no secondary."))); }
    linha.appendChild(s2);
    var semTxt = T("Sem armadura — ", "No armor — ") + (temCarta(p, "Bare Bones") ? "Bare Bones: Armor 3 + Strength, thresholds 9 / 19" : T("Armor 0, thresholds = nível / 2 × nível", "Armor 0, thresholds = level / 2 × level"));
    linha.appendChild(seletor("Armor", [{ itens: [[SEM_ARMADURA, semTxt]].concat((D.armaduras || []).map(function (a) { return [a.nome, a.nome + " — " + a.limiares.replace("/", " / ") + ", score " + a.score + (a.feature ? ", " + a.feature.nome : "")]; })) }], cr.armadura, function (v) { muda1("armadura", v, "eq:armadura"); }));
    aCorpo.appendChild(linha);
    $$("select", linha).forEach(function (s, i) { s.setAttribute("data-foco", ["eq:primaria", "eq:secundaria", "eq:armadura"][i]); });
    if (cr.primaria === GOLPE) {
      var sg = seletor(T("Trait do Brawler’s Strike", "Brawler’s Strike trait"), [{ itens: D.tracos.map(function (t) { return [t.nome, t.nome]; }) }], cr.golpe || "Strength", function (v) { cr.golpe = v; aplicaEquipamento(p, "primaria"); depois(p, "eq:golpe"); });
      sg.querySelector("select").setAttribute("data-foco", "eq:golpe");
      aCorpo.appendChild(sg);
    }
    // features das escolhas e o que fica na ficha
    var pr = procura(D.armasPrimarias, cr.primaria), se = procura(D.armasSecundarias, cr.secundaria), ar = procura(D.armaduras, cr.armadura);
    var fs = [pr && pr.feature, se && se.feature, ar && ar.feature].filter(Boolean);
    if (fs.length) aCorpo.appendChild(blocoTexto("Features", textoFeatures(fs)));
    if (pr || ar || cr.primaria === GOLPE || cr.armadura === SEM_ARMADURA) {
      var m = modificadores(p, fs);
      var r = el("p", "note a-ok", T("Na ficha: Evasion ", "On the sheet: Evasion ") + p.evasion + (ar || cr.armadura === SEM_ARMADURA ? " · Armor " + p.armor + " · thresholds " + p.limiares.major + " / " + p.limiares.severe : "") + (cr.primaria ? T(" · dano ", " · damage ") + p.armas.primaria.dano : "") + ".");
      aCorpo.appendChild(r);
      if (m.avisos.length) aCorpo.appendChild(el("p", "note a-aviso", T("Enquanto usares este equipamento: ", "While you use this equipment: ") + m.avisos.join("; ") + T(". Lembra-te disto quando rolares esse trait.", ". Remember this when you roll that trait.")));
    }
    // poção e objeto da classe
    aCorpo.appendChild(el("h4", "a-sub", T("Inventário", "Inventory")));
    aCorpo.appendChild(el("p", "note", T("Toda a gente leva uma tocha, 15 m de corda, mantimentos e 1 handful de gold. Escolhe ainda:", "Everyone carries a torch, 50 feet of rope, supplies and 1 handful of gold. Also choose:")));
    var gp = el("div", "a-grelha a-largas");
    (D.pocoes || []).forEach(function (po) {
      gp.appendChild(opcao(po.ducado, [po.nome + ": " + po.efeito], cr.pocao === po.nome, "pocao:" + po.nome, function () { muda1("pocao", po.nome, "pocao:" + po.nome); }));
    });
    aCorpo.appendChild(gp);
    var cl = classe(p.classe);
    if (cl) {
      var itens = cl.itens.split(" or ").map(function (x) { x = x.trim(); return x.charAt(0).toUpperCase() + x.slice(1); });
      var gi = el("div", "a-grelha a-largas");
      itens.forEach(function (it) {
        gi.appendChild(opcao(it, [T("Objeto da classe ({0})", "Class item ({0})", cl.nome)], cr.item === it, "item:" + it, function () { muda1("item", it, "item:" + it); }));
      });
      aCorpo.appendChild(gi);
    }
    if (tr) aCorpo.appendChild(campoTexto(T("Onde guardas as magias (opcional)", "Where you keep your spells (optional)"), cr.magias, function (v) {
      var antes = inventarioDe(p); cr.magias = v; p.inventario = troca(p.inventario, antes, inventarioDe(p)); muda(p); preenche(); atualizaFalta(p);
    }, { placeholder: T("um livro de horas, um saquinho de ossos, um caderno…", "a book of hours, a little bag of bones, a notebook…") }));
  }
  function passoCartas(p) {
    aCorpo.appendChild(el("p", "note", maxDominio(p) > 2
      ? T("Escolhe três cartas de nível 1 dos dois domínios da tua classe: as duas de todos, mais a de Prepared (School of Knowledge).", "Choose three level 1 cards from your class's two domains: the two everyone gets, plus the one from Prepared (School of Knowledge).")
      : T("Escolhe duas cartas de nível 1 dos dois domínios da tua classe (uma de cada, ou as duas do mesmo).", "Choose two level 1 cards from your class's two domains (one from each, or both from the same one).")));
    var cont = el("div", "mesa mesa-escolha");
    cont.id = "a-dominio";
    escolhaDominio(p, cont);
    aCorpo.appendChild(cont);
  }
  function passoExperiences(p) {
    aCorpo.appendChild(el("p", "note", T("Duas Experiences a +2. Uma palavra ou frase específica, que vai servir várias vezes e que diz quem és: nem tão larga que sirva para tudo, nem um poder que a personagem não tem.", "Two Experiences at +2. A specific word or phrase that will come up more than once and says who you are: not so broad that it covers everything, and not a power the character doesn't have.")));
    var l = el("div", "a-linha");
    [0, 1].forEach(function (i) {
      var c = campoTexto("Experience " + (i + 1) + " (+2)", p.experiences[i].texto, function (v) {
        p.experiences[i].texto = v; p.experiences[i].bonus = v ? "+2" : ""; muda(p); preenche(); atualizaFalta(p);
      });
      c.querySelector("input").setAttribute("data-exp", i);
      l.appendChild(c);
    });
    aCorpo.appendChild(l);
    function chip(nome, ajuda) {
      var b = el("button", "a-chip", nome);
      b.type = "button";
      if (ajuda) b.title = T("Ajuda a ", "Helps with ") + ajuda;
      b.addEventListener("click", function () {
        var i = !p.experiences[0].texto ? 0 : !p.experiences[1].texto ? 1 : -1;
        if (i < 0) { $("#a-falta").textContent = T("Já tens duas: apaga uma para trocar.", "You already have two: delete one to swap."); return; }
        p.experiences[i].texto = nome; p.experiences[i].bonus = "+2";
        muda(p); preenche(); desenhaAssistente();
      });
      return b;
    }
    var du = D.ducado || { grupos: [], sugestoes: {} };
    var sug = (tem(du.sugestoes, p.cartas.comunidade) ? du.sugestoes[p.cartas.comunidade] : []).concat(tem(du.sugestoes, p.classe) ? du.sugestoes[p.classe] : []);
    if (sug.length) {
      aCorpo.appendChild(el("h4", "a-sub", T("Sugestões para a tua comunidade e classe", "Suggestions for your community and class")));
      var cs = el("div", "a-chips"); sug.forEach(function (n) { cs.appendChild(chip(n)); }); aCorpo.appendChild(cs);
    }
    du.grupos.forEach(function (g) {
      aCorpo.appendChild(el("h4", "a-sub", g.grupo));
      var cs2 = el("div", "a-chips"); g.itens.forEach(function (x) { cs2.appendChild(chip(x.nome, x.ajuda)); }); aCorpo.appendChild(cs2);
    });
  }
  function passoQuemEs(p) {
    var l = el("div", "a-linha");
    l.appendChild(campoTexto("Name", p.nome, function (v) { p.nome = v; muda(p); preenche(); desenhaLista(); atualizaFalta(p); }));
    l.appendChild(campoTexto("Pronouns", p.pronomes, function (v) { p.pronomes = v; muda(p); preenche(); }));
    aCorpo.appendChild(l);
    aCorpo.appendChild(campoTexto("Character description", p.descricao, function (v) { p.descricao = v; muda(p); preenche(); }, { area: true, placeholder: T("Roupa, olhos, corpo, pele, atitude…", "Clothes, eyes, body, skin, attitude…") }));
    var cx = p.classeExtra;
    if (p.classe === "Warlock") {
      aCorpo.appendChild(el("h4", "a-sub", T("O teu patrono", "Your patron")));
      aCorpo.appendChild(el("p", "note", T("No Ducado, pode ser um santo, uma moura encantada, um ser feérico… Combina a esfera de influência com o GM.", "In the Ducado, it can be a saint, an enchanted moura, a fairy being… Agree on the sphere of influence with the GM.")));
      // Os exemplos da caixa lateral do Warlock no SRD ("Sphere of Influence Examples"), que não são uma feature.
      var esf = (classe(p.classe) || {}).esferas || [];
      if (esf.length) aCorpo.appendChild(el("p", "note", T("Exemplos de sphere of influence do SRD: ", "Examples of spheres of influence from the SRD: ") + esf.join(", ") + "."));
      var lw = el("div", "a-linha");
      lw.appendChild(campoTexto("Patron’s name", cx.patrono, function (v) { cx.patrono = v; muda(p); preenche(); }));
      lw.appendChild(campoTexto("Sphere of influence", cx.esfera, function (v) { cx.esfera = v; muda(p); preenche(); }, { placeholder: "Nature, Chaos, Wisdom, Love, War, Justice, Death…" }));
      aCorpo.appendChild(lw);
    }
    if (p.classe === "Wizard") {
      var sp = seletor(T("Strange Patterns (um número de 1 a 12)", "Strange Patterns (a number from 1 to 12)"), [{ itens: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return [String(n), String(n)]; }) }], cx.padrao, function (v) { cx.padrao = v; muda(p); preenche(); });
      aCorpo.appendChild(sp);
    }
    function escolheAte3(titulo, nota, lista, chave) {
      aCorpo.appendChild(el("h4", "a-sub", titulo));
      aCorpo.appendChild(el("p", "note", nota));
      var atuais = p[chave].map(function (x) { return x.pergunta; }).filter(Boolean);
      // As que já estão na ficha e não são destas listas (de outra comunidade, ou escritas à mão) contam para as 3:
      // aparecem também, para se verem e se poderem tirar.
      var deFora = atuais.filter(function (q) { return lista.indexOf(q) < 0; });
      var g = el("div", "a-perguntas");
      lista.concat(deFora).forEach(function (q) {
        var sim = atuais.indexOf(q) >= 0, lab = el("label", "a-pergunta" + (sim ? " escolhida" : "")), cb = el("input", "");
        cb.type = "checkbox"; cb.checked = sim; cb.disabled = !sim && atuais.length >= 3; cb.setAttribute("data-foco", chave + ":" + q);
        cb.addEventListener("change", function () {
          var qs = p[chave].map(function (x) { return x.pergunta; });
          // Marcar: vai para um lugar vazio (de preferência sem resposta solta). Desmarcar: sai a pergunta com a resposta dela.
          var livres = qs.map(function (x, k) { return x ? -1 : k; }).filter(function (k) { return k >= 0; });
          var i = livres.filter(function (k) { return !temResposta(p[chave][k]); }).concat(livres)[0];
          if (cb.checked) { if (i !== undefined) p[chave][i].pergunta = q; }
          else { var j = qs.indexOf(q); if (j >= 0) { p[chave][j].pergunta = ""; p[chave][j].resposta = ""; } }
          depois(p, chave + ":" + q);
        });
        lab.appendChild(cb); lab.appendChild(document.createTextNode(" " + q));
        if (deFora.indexOf(q) >= 0) lab.appendChild(el("small", "", T(" (já estava na ficha)", " (already on the sheet)")));
        g.appendChild(lab);
      });
      aCorpo.appendChild(g);
    }
    var cl = classe(p.classe), co = procura(D.comunidades, p.cartas.comunidade), du = D.ducado || {};
    escolheAte3(T("Background questions (até 3)", "Background questions (up to 3)"), T("As da tua classe e as da tua comunidade. As respostas escrevem-se no verso da ficha.", "Those of your class and of your community. The answers go on the back of the sheet."),
      (cl ? cl.perguntas : []).concat(co ? co.perguntas : []), "background");
    escolheAte3(T("Connections (até 3)", "Connections (up to 3)"), T("Para perguntar aos outros jogadores: as da tua classe e as do Ducado. À mesa, propõe pelo menos uma ligação a cada personagem; cada um aceita as que quiser e recusa as outras.", "To ask the other players: those of your class and those of the Ducado. At the table, offer at least one connection to each character; each player accepts the ones they like and turns down the rest."),
      (cl ? cl.ligacoes : []).concat(du.ligacoesDucado || []), "ligacoes");
  }

  $("#a-passos").addEventListener("click", function (e) {
    var b = e.target.closest("[data-passo]");
    if (b) { passo = Number(b.getAttribute("data-passo")); desenhaAssistente(); }
  });
  $("#a-anterior").addEventListener("click", function () { if (passo > 0) { passo--; desenhaAssistente(); assist.scrollIntoView({ block: "start" }); } });
  $("#a-seguinte").addEventListener("click", function () {
    if (passo < PASSOS.length - 1) { passo++; desenhaAssistente(); assist.scrollIntoView({ block: "start" }); }
    else fechaAssistente();
  });
  $("#fechar-assistente").addEventListener("click", fechaAssistente);
  $("#abrir-assistente").addEventListener("click", function () { abreAssistente(); });

  // ---------- botões ----------
  $("#nova").addEventListener("click", novaPersonagem);
  $("#importar").addEventListener("click", function () { $("#ficheiro").click(); });
  $("#ficheiro").addEventListener("change", function (e) {
    var fs = Array.prototype.slice.call(e.target.files || []);
    e.target.value = "";
    if (fs.length) importa(fs);
  });
  $("#exportar-todas").addEventListener("click", function () { exporta(estado.personagens); });
  $("#exportar").addEventListener("click", function () { var p = atual(); if (p) exporta([p]); });
  $("#imprimir").addEventListener("click", function () { guardaJa(); window.print(); });
  // Na impressão, a ficha sai com os valores normais, mesmo em Beastform (a forma é só durante o jogo).
  var imprimindo = false;
  window.addEventListener("beforeprint", function () { if (atual()) { imprimindo = true; preenche(); } $$("textarea", ficha).forEach(cresce); });
  window.addEventListener("afterprint", function () { if (imprimindo) { imprimindo = false; preenche(); } });
  $("#efeitos").addEventListener("click", function (e) {
    var p = atual();
    if (!p) return;
    var t = e.target.closest("[data-efeito]"), a = e.target.closest("[data-acabar]"), id;
    if (t) {
      id = t.getAttribute("data-efeito");
      if (p.efeitos[id]) acaba(p, id);
      else { p.efeitos[id] = true; if (id === "unstoppable") p.classeExtra.unstoppable = "1"; }   // Unstoppable Die: "starting with the 1 value facing up"
    }
    else if (a) { id = a.getAttribute("data-acabar"); acaba(p, id); }
    else return;
    muda(p); preenche();
    // O botão carregado pode ter desaparecido: o foco fica no controlo do mesmo efeito no quadro (nunca num campo da ficha,
    // que deixaria de mostrar o efeito enquanto tivesse o foco).
    var sel = { elemento: "efeitos.elemento", forma: "extra.beastform", stance: "extra.stances.ativa", rito: "efeitos.rito", mutagenio: "efeitos.mutagenio" }[id];
    var x = $("#efeitos [data-efeito='" + id + "']") || (sel && $("#efeitos [data-campo='" + sel + "']")) || $("#efeitos-botoes button, #efeitos-botoes select");
    if (x) x.focus({ preventScroll: true });
  });

  // ---------- arranque ----------
  desenhaTracos();
  desenhaClasses();
  $$("textarea", ficha).forEach(function (t) {
    var e = el("div", "espelho");
    e.setAttribute("aria-hidden", "true");
    t.parentNode.insertBefore(e, t.nextSibling);
  });
  podeGuardar = testaArmazenamento();
  $("#sem-armazenamento").hidden = podeGuardar;
  carrega();
  // Uma ficha que a página não consegue mostrar (um erro, ou dados estragados) não pode esconder a lista das outras.
  try { if (atual()) { ficha.hidden = false; preenche(); } }
  catch (e) { ficha.hidden = true; mensagem(T("Não foi possível abrir a última ficha ({0}). As outras estão na lista.", "The last sheet couldn't be opened ({0}). The others are in the list.", e.message)); }
  desenhaLista();
  // Vindo da página das pré-geradas (fichas.html?pregerada=<ficheiro>): importa essa ficha do próprio site e abre-a.
  // O endereço volta logo a fichas.html, para recarregar a página não a importar outra vez.
  var pg = /^\?pregerada=([a-z0-9-]{1,40})$/.exec(location.search);
  if (pg) {
    history.replaceState(null, "", location.pathname + location.hash);
    fetch("pregeradas/" + pg[1] + ".json").then(function (r) {
      if (!r.ok) throw new Error(T("não está no site", "it isn't on the site"));
      return r.text();
    }).then(function (texto) {
      var ids = junta(texto);
      guarda();
      if (!ids.length) { desenhaLista(); mensagem(T("Ficou a ficha que já tinhas: com mais uma, passavas das {0} fichas neste browser.", "Kept the sheet you already had: one more would take you past {0} sheets in this browser.", MAX_FICHAS)); return; }
      abre(ids[0], true);
      var p = atual();
      mensagem(T("Personagem pré-gerada aberta: {0}. Fica guardada neste browser.", "Pre-generated character opened: {0}. It's saved in this browser.", p && p.nome || T("Sem nome", "No name")));
    }).catch(function (e) { mensagem(T("Não foi possível abrir a personagem pré-gerada: {0}.", "The pre-generated character couldn't be opened: {0}.", e.message)); });
  }
})();
