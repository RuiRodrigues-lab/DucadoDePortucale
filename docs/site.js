(function () {
  var sw = document.currentScript ? new URL("sw.js", document.currentScript.src).href : "sw.js";
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(sw).catch(function () {});
    });
  }
})();

var EN = document.documentElement.lang === "en";
function T(pt, en) { return EN ? en : pt; }

document.querySelectorAll(".lingua a:not([aria-current])").forEach(function (a) {
  a.addEventListener("click", function () { if (location.hash) a.hash = location.hash; });
});

(function () {
  var cab = document.querySelector(".site-header"), botao = document.getElementById("menu-botao"), menu = document.getElementById("menu");
  if (!cab || !botao || !menu) return;
  function poe(aberto) {
    cab.classList.toggle("menu-aberto", aberto);
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  }
  function aberto() { return cab.classList.contains("menu-aberto"); }
  botao.addEventListener("click", function () { poe(!aberto()); });
  cab.addEventListener("click", function (e) { if (aberto() && !menu.contains(e.target) && !botao.contains(e.target)) poe(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && aberto()) { poe(false); botao.focus(); } });
  document.addEventListener("focusin", function (e) { if (aberto() && !menu.contains(e.target) && !botao.contains(e.target)) poe(false); });
  window.addEventListener("pagehide", function () { poe(false); });
  ["(orientation: landscape)", "(max-width: 47.99rem), (max-width: 64rem) and (max-height: 28rem)"].forEach(function (q) {
    var m = window.matchMedia(q);
    if (m.addEventListener) m.addEventListener("change", function () { poe(false); });
  });
})();

(function () {
  var abrir = document.getElementById("partilha-abrir"), pagina = document.querySelector('link[rel="canonical"], base'), script = document.currentScript;
  if (!abrir) return;
  if (!pagina || !script || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) { abrir.style.display = "none"; return; }
  var COPIAR = "M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM16 9V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3", CERTO = "M5 12.5l4.5 4.5L19 7.5";
  var url = new URL(EN ? "/en/" : "/", pagina.href).href, codigo = new URL(EN ? "img/qr-en.svg" : "img/qr.svg", script.src).href, endereco = url.replace(/^https:\/\/|\/$/g, "");
  var janela, copia, morada, estado, origem, relogio = 0;

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function botao(cls, desenho, txt) {
    var b = el("button", cls), s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    b.type = "button";
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", desenho); s.appendChild(p); b.appendChild(s);
    if (txt) b.appendChild(el("span", "", txt));
    return b;
  }
  function cartao(id, titulo, cls, partes) {
    var j = el("dialog", cls), t = el("h2", "", titulo), fechar = botao("cab-botao partilha-fechar", "M6 6l12 12M18 6L6 18");
    t.id = id;
    j.setAttribute("aria-labelledby", id);
    fechar.setAttribute("aria-label", T("Fechar", "Close"));
    [t].concat(partes, fechar).forEach(function (x) { j.appendChild(x); });
    document.body.appendChild(j);
    fechar.addEventListener("click", function () { j.close(); });
    j.addEventListener("mousedown", function (ev) {
      var r = j.getBoundingClientRect();
      if (ev.target === j && (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom)) j.close();
    });
    j.addEventListener("close", function () {
      var menu = document.getElementById("menu-botao");
      if (!origem.offsetParent && menu) menu.focus();
    });
    window.addEventListener("pagehide", function () { if (j.open) j.close(); });
    return j;
  }
  function mostraCopia(desenho, txt) {
    copia.querySelector("path").setAttribute("d", desenho);
    copia.querySelector("span").textContent = txt;
  }
  function repoe() {
    clearTimeout(relogio);
    mostraCopia(COPIAR, T("Copiar ligação", "Copy link"));
    estado.textContent = "";
  }
  function copiou() {
    clearTimeout(relogio);
    mostraCopia(CERTO, T("Copiada", "Copied"));
    estado.textContent = T("Ligação copiada", "Link copied");
    relogio = setTimeout(repoe, 2500);
  }
  function naoCopiou() {
    var s = window.getSelection(), r = document.createRange();
    r.selectNodeContents(morada); s.removeAllRanges(); s.addRange(r);
    mostraCopia(COPIAR, T("Copia o endereço", "Copy the address"));
    estado.textContent = T("Não deu para copiar. O endereço ficou selecionado.", "Couldn't copy. The address is selected.");
  }
  function copiar() {
    if (!navigator.clipboard) { naoCopiou(); return; }
    navigator.clipboard.writeText(url).then(copiou, naoCopiou);
  }

  function constroi() {
    var qr = el("div", "partilha-qr"), img = el("img"), acoes = el("div", "partilha-acoes");
    img.width = img.height = 492;
    img.alt = T("QR code para ", "QR code to ") + endereco;
    img.src = codigo;
    qr.appendChild(img);
    morada = el("p", "partilha-endereco", endereco);
    copia = botao("", COPIAR, T("Copiar ligação", "Copy link"));
    estado = el("p", "partilha-estado");
    estado.setAttribute("role", "status");
    acoes.appendChild(copia);
    copia.addEventListener("click", copiar);
    if (navigator.share) {
      var envia = botao("", "M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8", T("Enviar", "Send"));
      envia.addEventListener("click", function () {
        navigator.share({ title: "Ducado de Portucale", url: url }).catch(function (e) { if (e.name !== "AbortError") copiar(); });
      });
      acoes.appendChild(envia);
    }
    janela = cartao("partilha-titulo", T("Partilhar o Ducado", "Share the Ducado"), "partilha", [el("p", "partilha-dica", T("Aponta a câmara do telemóvel ao código.", "Point your phone's camera at the code.")), qr, morada, acoes, estado]);
    janela.addEventListener("close", repoe);
  }

  abrir.addEventListener("click", function () {
    if (!janela) constroi();
    if (janela.open) return;
    origem = abrir;
    janela.showModal();
    copia.focus();
  });

  var instala = ["instalar-abrir", "instalar-fichas"].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var iphone = (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) && /Safari\//.test(navigator.userAgent);
  var pedido, guia, nota, exporta;

  function podeInstalar(sim) { instala.forEach(function (b) { b.hidden = !sim; }); }
  function temFichas() {
    try { return Object.keys(JSON.parse(localStorage.getItem("ducado.fichas.v1")).personagens).length > 0; } catch (e) { return false; }
  }
  function passo(n, verbo, nome, desenho, ajuda) {
    var li = el("li"), txt = el("span", "", verbo + " ");
    txt.appendChild(el("strong", "", nome));
    if (ajuda) txt.appendChild(el("small", "", ajuda));
    li.appendChild(el("b", "", n)); li.appendChild(txt); li.appendChild(botao("", desenho).firstChild);
    return li;
  }
  function constroiGuia() {
    var img = el("img", "instalar-icone"), passos = el("ol", "instalar-passos"), ir = el("a", "", T("Exportar as fichas", "Export the sheets"));
    img.width = img.height = 180;
    img.alt = "";
    img.src = new URL("img/icone-180.png", script.src).href;
    passos.appendChild(passo("1", T("Toca em", "Tap"), T("Partilhar", "Share"), "M12 15V3M7.5 7.5L12 3l4.5 4.5M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2", T("Se não o vires, toca antes em •••", "If you don't see it, tap ••• first")));
    passos.appendChild(passo("2", T("Escolhe", "Choose"), T("Adicionar ao ecrã principal", "Add to Home Screen"), "M6 3.5h12A2.5 2.5 0 0 1 20.5 6v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5zM12 8v8M8 12h8"));
    nota = el("p", "instalar-nota");
    exporta = el("div", "partilha-acoes");
    ir.href = (document.getElementById("instalar-fichas") ? "" : "fichas.html") + "#personagens";
    ir.addEventListener("click", function () { guia.close(); });
    exporta.appendChild(ir);
    guia = cartao("instalar-titulo", T("Instalar o Ducado", "Install the Ducado"), "partilha instalar", [img, passos, nota, exporta]);
  }
  function instalar(ev) {
    origem = ev.currentTarget;
    if (pedido) {
      var p = pedido;
      pedido = null;
      p.prompt();
      p.userChoice.then(function () { if (!pedido) podeInstalar(false); });
    } else if (iphone) {
      if (!guia) constroiGuia();
      if (guia.open) return;
      var tem = temFichas();
      nota.textContent = tem ? T("A app começa sem as fichas que tens neste browser. Exporta tudo antes, e importa depois na app.", "The app starts without the sheets you have in this browser. Export them first, then import them in the app.")
        : T("Abre a app uma vez com rede: depois funciona sem ela, e as fichas que lá fizeres não se apagam ao fim de 7 dias.", "Open the app once while online: after that it works offline, and the sheets you make in it aren't deleted after 7 days.");
      exporta.hidden = !tem;
      guia.showModal();
    }
  }
  instala.forEach(function (b) { b.addEventListener("click", instalar); });
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); pedido = e; podeInstalar(true); });
  window.addEventListener("appinstalled", function () { pedido = null; podeInstalar(false); });
  if (iphone && !navigator.standalone && !window.matchMedia("(display-mode: standalone)").matches) podeInstalar(true);
})();

(function () {
  var map = document.querySelector(".map");
  var panel = document.getElementById("painel");
  if (!map || !panel) return;
  var PERTO = 32;

  function centro(p) { var b = p.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }
  function visiveis() {
    return Array.prototype.filter.call(map.querySelectorAll(".pin"), function (p) { return !p.hidden; });
  }
  function nome(id) {
    var s = document.querySelector("#" + id + " .card-top strong");
    return s ? s.textContent : "";
  }

  function show(id, scroll) {
    var card = document.getElementById(id);
    if (!card) return;
    document.querySelectorAll(".pin.active, .place.active").forEach(function (el) { el.classList.remove("active"); });
    var pin = map.querySelector('.pin[data-lugar="' + id + '"]');
    if (pin) pin.classList.add("active");
    card.classList.add("active");
    var copy = card.cloneNode(true);
    var link = copy.querySelector(".ver-no-mapa");
    if (link) link.parentNode.removeChild(link);
    var title = copy.querySelector(".card-top strong");
    var h = document.createElement("h3");
    h.textContent = title ? title.textContent : "";
    panel.textContent = "";
    panel.appendChild(h);
    Array.prototype.slice.call(copy.children, 1).forEach(function (el) { panel.appendChild(el); });
    if (pin && !pin.hidden) {
      var c = centro(pin);
      var perto = visiveis().filter(function (o) {
        var d = centro(o);
        return o !== pin && Math.hypot(d[0] - c[0], d[1] - c[1]) < PERTO;
      });
      if (perto.length) {
        var linha = document.createElement("p");
        linha.className = "perto";
        var rotulo = document.createElement("span");
        rotulo.textContent = T("Aqui perto", "Nearby");
        linha.appendChild(rotulo);
        perto.forEach(function (o) {
          var b = document.createElement("button");
          b.type = "button";
          b.setAttribute("data-lugar", o.getAttribute("data-lugar"));
          b.textContent = nome(o.getAttribute("data-lugar"));
          linha.appendChild(b);
        });
        panel.appendChild(linha);
      }
    }
    var more = document.createElement("p");
    more.className = "note";
    var ver = document.createElement("a");
    ver.href = "#" + id;
    ver.textContent = T("Ver na lista de lugares", "See it in the list of places");
    more.appendChild(ver);
    panel.appendChild(more);
    panel.hidden = false;
    try { history.replaceState(null, "", "#" + id); } catch (e) {}
    if (scroll) map.scrollIntoView({ block: "start" });
  }

  map.addEventListener("click", function (e) {
    var pin = e.target.closest(".pin");
    if (!pin) return;
    if (e.detail) {
      var dm = Infinity;
      visiveis().forEach(function (o) {
        var c = centro(o), d = Math.hypot(c[0] - e.clientX, c[1] - e.clientY);
        if (d < dm) { dm = d; pin = o; }
      });
    }
    show(pin.getAttribute("data-lugar"), false);
    if (panel.getBoundingClientRect().top > window.innerHeight - 80) panel.scrollIntoView({ block: "nearest" });
  });
  panel.addEventListener("click", function (e) {
    var b = e.target.closest(".perto button");
    if (!b) return;
    var id = b.getAttribute("data-lugar");
    show(id, false);
    var p = map.querySelector('.pin[data-lugar="' + id + '"]');
    if (p) p.focus({ preventScroll: true });
  });
  document.querySelectorAll(".ver-no-mapa").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      show(a.getAttribute("data-lugar"), true);
    });
  });
  document.addEventListener("ducado:filtro", function () {
    var ativo = map.querySelector(".pin.active");
    if (!ativo) return;
    if (!ativo.hidden) { show(ativo.getAttribute("data-lugar"), false); return; }
    document.querySelectorAll(".pin.active, .place.active").forEach(function (el) { el.classList.remove("active"); });
    panel.hidden = true;
    panel.textContent = "";
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  });
  if (location.hash.indexOf("#lugar-") === 0) show(location.hash.slice(1), false);
  window.addEventListener("hashchange", function () {
    var alvo = document.getElementById(location.hash.slice(1));
    if (!alvo) return;
    if (alvo.closest("[hidden]")) document.querySelector('.filter[data-filtro="todos"]').click();
    if (alvo.classList.contains("place")) show(alvo.id, false);
    alvo.scrollIntoView({ block: "start" });
  });
})();

(function () {
  var buttons = document.querySelectorAll(".filter");
  if (!buttons.length) return;
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filtro");
      var x = window.scrollX, y = window.scrollY;
      buttons.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      document.querySelectorAll(".pin[data-cat], .place[data-cat]").forEach(function (el) {
        el.hidden = !(f === "todos" || el.getAttribute("data-cat") === f);
      });
      var alvo = null;
      document.querySelectorAll(".place-list").forEach(function (list) {
        var head = list.previousElementSibling;
        var visivel = list.querySelector(".place:not([hidden])") !== null;
        list.hidden = !visivel;
        if (head && head.tagName === "H3") {
          head.hidden = !visivel;
          if (visivel && !alvo) alvo = head;
        }
      });
      document.dispatchEvent(new Event("ducado:filtro"));
      if (f !== "todos" && alvo) alvo.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo(x, y);
    });
  });
})();
