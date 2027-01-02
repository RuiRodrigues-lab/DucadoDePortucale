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
