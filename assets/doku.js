// Seitenansicht für Dokumente (Seite in der Seite).
// Jeder Link mit data-doc="<id>" (und optional data-seite="<Seite>") öffnet das Dokument
// rechts neben dem Text. Die Liste der Dokumente steht in src/_data/dokumente.json.
(function () {
  var panel = document.querySelector("[data-doku]");
  if (!panel) return;
  var docs = JSON.parse(panel.querySelector(".doku-data").textContent).liste;
  var frame = panel.querySelector(".doku-frame");
  var pdfBox = panel.querySelector(".doku-pdf");
  var zurueckBtn = panel.querySelector(".doku-zurueck");
  var zurueckFn = null;
  function zurueck(label, fn) {
    zurueckFn = fn;
    zurueckBtn.querySelector("span").textContent = label;
    zurueckBtn.hidden = !fn;
  }
  zurueckBtn.addEventListener("click", function () {
    var fn = zurueckFn;
    zurueck("", null);
    if (fn) fn();
  });
  var wahl = panel.querySelector(".doku-wahl");
  var tab = panel.querySelector(".doku-tab");
  var stand = panel.querySelector(".doku-stand");
  var hinweis = panel.querySelector(".doku-hinweis");
  var body = document.body;
  var brand = document.querySelector("a.brand");
  var base = brand ? brand.getAttribute("href") : "/";
  if (!base.endsWith("/")) base += "/";
  var schmal = window.matchMedia("(max-width: 1000px)");

  function adresse(id, seite) {
    var d = docs[id];
    if (!d) return null;
    var u = d.datei ? base + d.datei.replace(/^\//, "") : d.url;
    return seite ? u + "#page=" + seite : u;
  }
  function original(id) {
    var d = docs[id];
    return d.url || adresse(id);
  }

  function oeffne(id, seite, quelle) {
    var d = docs[id];
    if (!d) return;
    var u = adresse(id, seite);
    var stelle = quelle && quelle.dataset.stelle, bis = quelle && quelle.dataset.bis;
    if (d.datei && window.HoPoPdf) {
      // Eigener Betrachter: springt zur Seite und markiert die zitierte Stelle.
      frame.hidden = true;
      pdfBox.hidden = false;
      body.classList.add("doku-offen");
      window.HoPoPdf.zeige(pdfBox, adresse(id), { seite: seite, stelle: stelle, bis: bis });
    } else {
      // Neues iframe, damit der PDF-Betrachter des Browsers sicher zur Seite springt.
      pdfBox.hidden = true;
      var neu = frame.cloneNode(false);
      neu.src = u;
      neu.hidden = false;
      frame.replaceWith(neu);
      frame = neu;
    }
    wahl.value = id;
    tab.href = d.datei ? adresse(id, seite) : d.url;
    stand.textContent = "Stand: " + d.stand + (seite ? " · Seite " + seite : "") + (stelle && d.datei ? " · Stelle gelb markiert" : "");
    hinweis.hidden = !!d.datei;
    hinweis.querySelector("a").href = d.url || u;
    body.classList.add("doku-offen");
    panel.setAttribute("aria-hidden", "false");
    document.querySelectorAll("a.zitiert").forEach(function (a) { a.classList.remove("zitiert"); });
    if (quelle) quelle.classList.add("zitiert");
  }
  function schliesse() {
    body.classList.remove("doku-offen");
    panel.setAttribute("aria-hidden", "true");
  }

  // Links im Text: href setzen (funktioniert auch ohne Seitenansicht) und Klick abfangen.
  function verlinke(scope) {
    scope.querySelectorAll("a[data-doc]").forEach(function (a) {
      var id = a.dataset.doc, d = docs[id];
      if (!d) { a.classList.add("doc-fehlt"); a.title = "Dokument fehlt noch in der Liste"; return; }
      if (!a.getAttribute("href")) a.href = adresse(id, a.dataset.seite);
      if (!a.title) a.title = d.titel + (a.dataset.seite ? ", Seite " + a.dataset.seite : "") + (a.dataset.stelle ? ", mit markierter Stelle" : "") + " (öffnet daneben)";
      a.classList.add("doc-link");
    });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-doc]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !docs[a.dataset.doc]) return;
    e.preventDefault();
    oeffne(a.dataset.doc, a.dataset.seite, a);
  });
  wahl.addEventListener("change", function () { oeffne(wahl.value); });
  panel.querySelector("[data-zu]").addEventListener("click", schliesse);
  document.querySelectorAll("[data-doku-auf]").forEach(function (b) {
    b.addEventListener("click", function () { oeffne(wahl.value || b.dataset.dokuAuf); });
  });
  panel.querySelector("[data-breite]").addEventListener("click", function () {
    body.classList.toggle("doku-breit");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && body.classList.contains("doku-offen") && schmal.matches) schliesse(); });

  // Breite mit dem Griff am linken Rand ziehen.
  var griff = panel.querySelector(".doku-griff");
  griff.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    griff.setPointerCapture(e.pointerId);
    body.classList.add("doku-zieht");
    function move(ev) {
      var w = Math.min(Math.max(window.innerWidth - ev.clientX, 320), window.innerWidth * 0.75);
      document.documentElement.style.setProperty("--doku-w", w + "px");
      body.classList.remove("doku-breit");
    }
    function up() {
      body.classList.remove("doku-zieht");
      griff.removeEventListener("pointermove", move);
      griff.removeEventListener("pointerup", up);
    }
    griff.addEventListener("pointermove", move);
    griff.addEventListener("pointerup", up);
  });

  verlinke(document);
  window.HoPoDoku = { oeffne: oeffne, verlinke: verlinke, zurueck: zurueck };

  // Startdokument: auf großen Bildschirmen gleich daneben zeigen.
  var start = panel.dataset.start;
  if (start && docs[start]) {
    wahl.value = start;
    if (!schmal.matches) oeffne(start);
  }
})();
