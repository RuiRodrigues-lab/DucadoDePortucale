// Guarda o site para funcionar sem rede e poder ser instalado como app (sw.js, gerado pelo site.py).
// Só funciona em https ou em localhost; aberto como ficheiro, o site trabalha como antes.
// O sw.js está ao lado deste script, na raiz do site: as páginas inglesas (em en/) registam o mesmo.
(function () {
  var sw = document.currentScript ? new URL("sw.js", document.currentScript.src).href : "sw.js";
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(sw).catch(function () {});
    });
  }
})();

// Os textos que este script escreve, em português ou em inglês (a língua da página).
var EN = document.documentElement.lang === "en";
function T(pt, en) { return EN ? en : pt; }

// O seletor PT · EN leva para a mesma página na outra língua, no mesmo sítio da página (o #… do endereço).
document.querySelectorAll(".lingua a:not([aria-current])").forEach(function (a) {
  a.addEventListener("click", function () { if (location.hash) a.hash = location.hash; });
});

// No telemóvel, as três barras abrem e fecham o menu (ver .menu no estilo.css).
(function () {
  var cab = document.querySelector(".site-header"), botao = document.getElementById("menu-botao"), menu = document.getElementById("menu");
  if (!cab || !botao || !menu) return;
  function poe(aberto) {
    cab.classList.toggle("menu-aberto", aberto);
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  }
  function aberto() { return cab.classList.contains("menu-aberto"); }
  botao.addEventListener("click", function () { poe(!aberto()); });
  // fecha com um toque fora dele, com Esc, quando o foco do teclado sai e quando se vai para outra página (ao voltar atrás, está fechado)
  // (o fundo escuro cobre a página e é do cabeçalho; o clique ouve-se nele e não no document, que no iPhone não recebe os toques no vazio)
  cab.addEventListener("click", function (e) { if (aberto() && !menu.contains(e.target) && !botao.contains(e.target)) poe(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && aberto()) { poe(false); botao.focus(); } });
  document.addEventListener("focusin", function (e) { if (aberto() && !menu.contains(e.target) && !botao.contains(e.target)) poe(false); });
  window.addEventListener("pagehide", function () { poe(false); });
  // o telemóvel rodou, ou o ecrã deixou de ser de telemóvel e o menu passa a estar sempre à vista (a mesma condição do estilo.css)
  ["(orientation: landscape)", "(max-width: 47.99rem), (max-width: 64rem) and (max-height: 28rem)"].forEach(function (q) {
    var m = window.matchMedia(q);
    if (m.addEventListener) m.addEventListener("change", function () { poe(false); });
  });
})();

// Mapa clicável: tocar num lugar mostra a descrição por baixo do mapa.
(function () {
  var map = document.querySelector(".map");
  var panel = document.getElementById("painel");
  if (!map || !panel) return;
  var PERTO = 32; // px: pinos mais próximos do que isto tapam-se uns aos outros ao toque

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
    // Lugares tão perto deste que os pinos se tapam: um botão para cada um.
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
    // Ao toque (não pelo teclado), o pino de cima pode tapar outro: fica o lugar mais perto do dedo.
    if (e.detail) {
      var dm = Infinity;
      visiveis().forEach(function (o) {
        var c = centro(o), d = Math.hypot(c[0] - e.clientX, c[1] - e.clientY);
        if (d < dm) { dm = d; pin = o; }
      });
    }
    show(pin.getAttribute("data-lugar"), false);
    // No telemóvel o painel pode ficar abaixo do ecrã: traz-se para a vista.
    if (panel.getBoundingClientRect().top > window.innerHeight - 80) panel.scrollIntoView({ block: "nearest" });
  });
  panel.addEventListener("click", function (e) {
    var b = e.target.closest(".perto button");
    if (!b) return;
    var id = b.getAttribute("data-lugar");
    show(id, false);
    // O botão desaparece com o painel: o foco passa para o pino do lugar novo.
    var p = map.querySelector('.pin[data-lugar="' + id + '"]');
    if (p) p.focus({ preventScroll: true });
  });
  document.querySelectorAll(".ver-no-mapa").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      show(a.getAttribute("data-lugar"), true);
    });
  });
  // Quando muda o filtro: se o lugar aberto ficou escondido, fecha-se o painel; se não, atualiza-se o "Aqui perto".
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
  // A procura do site leva a um lugar (ou a um grupo de lugares) desta mesma página: se um filtro o esconde, volta-se a "Todos".
  window.addEventListener("hashchange", function () {
    var alvo = document.getElementById(location.hash.slice(1));
    if (!alvo) return;
    if (alvo.closest("[hidden]")) document.querySelector('.filter[data-filtro="todos"]').click();
    if (alvo.classList.contains("place")) show(alvo.id, false);
    alvo.scrollIntoView({ block: "start" });   // o painel que abriu por cima empurrou a lista
  });
})();

// Filtros por tipo de lugar (mapa e lista).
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
      // Cada grupo da lista (título + cartões) só aparece se tiver lugares visíveis.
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
      // Um tipo escolhido leva à sua secção em Lugares; "Todos" deixa a página onde está.
      if (f !== "todos" && alvo) alvo.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo(x, y);
    });
  });
})();
