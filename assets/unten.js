// Seite unter der Grafik (Startseite, Reiter Gremien, Ordnungen, Playbooks).
// HoPoUnten.zeige({ key, url, kicker, farbe, html, still }) lädt eine Seite dieser Website
// in das Element #seite-unten. Klicks auf Felder im Raster tun dasselbe.
(function () {
  var unten = document.getElementById("seite-unten");
  if (!unten) return;
  var brand = document.querySelector("a.brand");
  var base = brand ? brand.getAttribute("href") : "/";
  if (!base.endsWith("/")) base += "/";
  var cache = {};

  function fertig(ziel) {
    if (window.HoPoDoku) window.HoPoDoku.verlinke(ziel);
    if (window.HoPoTexte) window.HoPoTexte.init(ziel);
    if (window.HoPoRaster) window.HoPoRaster.init(ziel);
    if (window.HoPoVorschau) window.HoPoVorschau.verlinke(ziel);
  }

  function zeige(o) {
    if (unten.dataset.key === o.key && !unten.hidden) return;
    unten.dataset.key = o.key;
    unten.hidden = false;
    if (history.replaceState) history.replaceState(null, "", "?zeige=" + encodeURIComponent(o.key) + location.hash);
    unten.innerHTML = '<div class="unten-kopf" style="--c:var(--' + (o.farbe || "a") + ')"><p class="netz-k">' + (o.kicker || "Ausgewählt") + "</p>" +
      (o.url ? '<a href="' + o.url + '" data-merken>Ganze Seite öffnen ↗</a>' : "") + '<button type="button" class="unten-zu" aria-label="Schließen">✕</button></div>';
    var ziel = document.createElement("div");
    ziel.className = "unten-inhalt";
    unten.appendChild(ziel);
    unten.querySelector(".unten-zu").addEventListener("click", function () {
      unten.hidden = true; unten.dataset.key = "";
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.hash);
      if (o.zu) o.zu();
    });
    if (!o.url) {
      ziel.innerHTML = o.html || "";
      fertig(ziel);
    } else {
      ziel.innerHTML = '<p class="ass">Lädt die Seite …</p>';
      var fuelle = function (html) {
        if (unten.dataset.key !== o.key) return;
        var doc = new DOMParser().parseFromString(html, "text/html");
        var teile = doc.querySelectorAll(".breit-kopf, .breit-text, main > section.page, .text-seite");
        if (!teile.length) teile = doc.querySelectorAll("main > section.wrap"); // Übersichtsseiten wie /faq/
        ziel.innerHTML = "";
        var breit = doc.querySelector(".breit[style]");
        if (breit) ziel.setAttribute("style", breit.getAttribute("style"));
        [].forEach.call(teile, function (t) { ziel.appendChild(document.importNode(t, true)); });
        if (!ziel.children.length) ziel.innerHTML = '<p class="ass">Seite konnte nicht geladen werden.</p>';
        fertig(ziel);
        // Hat die Seite ein Startdokument (Ordnungen, Texte), öffnet es sich daneben.
        var panel = doc.querySelector("[data-doku]");
        var start = panel && panel.dataset.start;
        if (start && window.HoPoDoku && !window.matchMedia("(max-width: 1000px)").matches) window.HoPoDoku.oeffne(start);
      };
      if (cache[o.url]) fuelle(cache[o.url]);
      else fetch(o.url).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) { cache[o.url] = t; fuelle(t); })
        .catch(function () { ziel.innerHTML = '<p class="ass">Seite konnte nicht geladen werden.</p>'; });
    }
    // Nicht scrollen (Wunsch Torge 10.12.): Die Seite bleibt stehen, der Inhalt erscheint darunter.
  }

  // Felder im Raster: Seite darunter zeigen statt wegzuspringen (Strg/Cmd-Klick öffnet normal).
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest(".start-raster a.chip[href]");
    if (!a) return;
    e.preventDefault();
    var farbe = /--c:var\(--(\w)\)/.exec(a.getAttribute("style") || "");
    zeige({ key: "r:" + a.pathname, url: a.pathname, kicker: "Im Raster ausgewählt", farbe: farbe ? farbe[1] : "a" });
    document.querySelectorAll(".start-raster a.chip.sel").forEach(function (x) { x.classList.remove("sel"); });
    a.classList.add("sel");
  });

  // Einstiege nach Rolle (Startseite): Seite ebenfalls darunter zeigen.
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a.einstieg[href]");
    if (!a) return;
    e.preventDefault();
    var war = a.classList.contains("sel");
    document.querySelectorAll("a.einstieg.sel").forEach(function (x) { x.classList.remove("sel"); });
    if (war && !unten.hidden) { unten.querySelector(".unten-zu").click(); return; }
    a.classList.add("sel");
    zeige({ key: "e:" + a.pathname, url: a.pathname, kicker: a.querySelector("b").textContent, farbe: "s", zu: function () { a.classList.remove("sel"); } });
  });

  // Aufruf mit ?zeige=r:/pfad/ (aus dem Raster) direkt wiederherstellen; Grafik-Felder macht netz.js.
  var m = /[?&]zeige=([^&#]+)/.exec(location.search);
  if (m) {
    var key = decodeURIComponent(m[1]);
    if (key.indexOf("r:") === 0) {
      window.addEventListener("DOMContentLoaded", function () {
        var a = [].find.call(document.querySelectorAll(".start-raster a.chip[href]"), function (x) { return "r:" + x.pathname === key; });
        if (a) { a.classList.add("sel"); zeige({ key: key, url: a.pathname, kicker: "Im Raster ausgewählt", still: true }); }
      });
    }
    if (key.indexOf("e:") === 0) {
      window.addEventListener("DOMContentLoaded", function () {
        var a = [].find.call(document.querySelectorAll("a.einstieg[href]"), function (x) { return "e:" + x.pathname === key; });
        if (a) { a.classList.add("sel"); zeige({ key: key, url: a.pathname, kicker: a.querySelector("b").textContent, farbe: "s", still: true, zu: function () { a.classList.remove("sel"); } }); }
      });
    }
  }

  window.HoPoUnten = { zeige: zeige, element: unten };
})();
