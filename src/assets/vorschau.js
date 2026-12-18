// Vorschau: Namen von Gremien, Gesetzen und Ordnungen im Text werden zu Links.
// Ein Klick öffnet seitlich eine kleine Vorschau (Kurzerklärung), ohne die Seite zu verlassen.
// "Ganze Seite öffnen" führt zur vollen Seite. Strg/Cmd-Klick öffnet wie gewohnt direkt.
// Die Namen kommen aus /namen.json (src/namen.11ty.js).
(function () {
  var brand = document.querySelector("a.brand");
  var base = brand ? brand.getAttribute("href") : "/";
  if (!base.endsWith("/")) base += "/";
  var BEREICH = ".breit-text, .page > article, .breit-kopf .lead";
  var NICHT = "a, button, h1, h2, h3, h4, summary, label, select, script, style, svg, .kicker, .chip, .raster, .netz-steps, .route b, .vorschau";
  var muster = null, ziele = {};
  var hier = location.pathname.replace(/\/?$/, "/");

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function voll(u) { return base + u.replace(/^\//, ""); }

  // ---- Namen im Text verlinken (je Name nur das erste Vorkommen in einem Bereich) ----
  function verlinkeBereich(el) {
    if (!muster || el.dataset.vsFertig) return;
    el.dataset.vsFertig = "1";
    var schon = {};
    el.querySelectorAll("a[href]").forEach(function (a) { schon[a.pathname.replace(/\/?$/, "/")] = 1; });
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        return p && !p.closest(NICHT) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    var knoten = [];
    while (walker.nextNode()) knoten.push(walker.currentNode);
    knoten.forEach(function (n) {
      var text = n.nodeValue, teile = [], letzte = 0, m;
      muster.lastIndex = 0;
      while ((m = muster.exec(text))) {
        var name = m[2], url = ziele[name], pfad = voll(url);
        if (pfad === hier || schon[pfad]) continue;
        schon[pfad] = 1;
        var start = m.index + m[1].length;
        teile.push(document.createTextNode(text.slice(letzte, start)));
        var a = document.createElement("a");
        a.href = pfad;
        a.className = "vs-auto";
        a.textContent = name;
        teile.push(a);
        letzte = start + name.length;
      }
      if (!teile.length) return;
      teile.push(document.createTextNode(text.slice(letzte)));
      var frag = document.createDocumentFragment();
      teile.forEach(function (t) { frag.appendChild(t); });
      n.parentNode.replaceChild(frag, n);
    });
  }
  function verlinke(scope) {
    if (!muster) return;
    if (scope.matches && scope.matches(BEREICH)) verlinkeBereich(scope);
    scope.querySelectorAll(BEREICH).forEach(verlinkeBereich);
  }

  fetch(base + "namen.json").then(function (r) { return r.json(); }).then(function (n) {
    ziele = n;
    var liste = Object.keys(n).sort(function (a, b) { return b.length - a.length; })
      .map(function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    if (!liste.length) return;
    muster = new RegExp("(^|[^\\p{L}\\p{N}-])(" + liste.join("|") + ")(?![\\p{L}\\p{N}])", "gu");
    verlinke(document);
  }).catch(function () {});

  // ---- Vorschau-Fenster ----
  var box = document.createElement("aside");
  box.className = "vorschau";
  box.hidden = true;
  box.setAttribute("aria-label", "Vorschau");
  box.innerHTML = '<div class="vs-kopf"><span class="vs-k">Vorschau</span><a class="vs-gross" href="#" data-merken>⤢ Ganze Seite öffnen</a><button type="button" class="vs-zu" aria-label="Vorschau schließen">✕</button></div><div class="vs-inhalt"></div>';
  document.body.appendChild(box);
  var inhalt = box.querySelector(".vs-inhalt"), gross = box.querySelector(".vs-gross");
  var cache = {}, offenUrl = null, quelle = null;

  function schliesse() {
    box.hidden = true; offenUrl = null;
    if (quelle) { quelle.classList.remove("vs-an"); quelle = null; }
  }
  box.querySelector(".vs-zu").addEventListener("click", schliesse);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) schliesse(); });

  function abschnitt(doc, titel) {
    // Text unter einer h2, deren Titel mit "titel" endet, bis zur nächsten h2.
    var h = [].find.call(doc.querySelectorAll("h2"), function (x) { return x.textContent.trim().replace(/^\d+\.\s*/, "").indexOf(titel) === 0; });
    if (!h) return "";
    var out = "", n = h.nextElementSibling, z = 0;
    while (n && n.tagName !== "H2" && z < 3) {
      if (/^(P|UL|OL)$/.test(n.tagName)) { out += n.outerHTML; z++; }
      n = n.nextElementSibling;
    }
    return out;
  }
  function zeigeHtml(url, html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var k = doc.querySelector(".kicker"), h1 = doc.querySelector("h1"), lead = doc.querySelector(".lead");
    var farbe = (doc.querySelector("[style*='--c:var(--']") || {}).getAttribute ? doc.querySelector("[style*='--c:var(--']").getAttribute("style") : "";
    var teile = "";
    teile += k ? '<p class="kicker">' + esc(k.textContent) + "</p>" : "";
    teile += "<h3>" + esc(h1 ? h1.textContent : "") + "</h3>";
    if (lead) teile += '<p class="vs-lead">' + lead.innerHTML + "</p>";
    var blick = [].find.call(doc.querySelectorAll(".eckdaten h4, .page aside h4"), function (x) { return /Auf einen Blick/i.test(x.textContent); });
    if (blick && blick.nextElementSibling) teile += '<p class="vs-h">Auf einen Blick</p>' + blick.nextElementSibling.outerHTML;
    var text = doc.querySelector(".text-seite");
    if (text) {
      var meta = text.querySelector(".text-meta span");
      if (meta) teile += '<p class="vs-h">' + esc(meta.textContent) + "</p>";
      var id = text.dataset.textId;
      if (window.HoPoDoku && id) teile += '<p><button type="button" class="vs-doku" data-vs-doc="' + esc(id) + '">Text daneben lesen</button></p>';
    } else {
      var kompakt = abschnitt(doc, "Kompakt") || abschnitt(doc, "Worum geht es") || abschnitt(doc, "Kurz gesagt") || abschnitt(doc, "Die Situation");
      if (kompakt) teile += '<p class="vs-h">Kurz</p><div class="vs-text">' + kompakt + "</div>";
    }
    inhalt.innerHTML = teile;
    box.setAttribute("style", farbe || "");
    // Links in der Vorschau: Fußnoten-Belege entfernen (sie öffnen sonst Dokumente ohne Zusammenhang)
    inhalt.querySelectorAll("a[data-doc]").forEach(function (a) { a.replaceWith(document.createTextNode(a.textContent)); });
    inhalt.querySelectorAll("a[href^='/']").forEach(function (a) { a.setAttribute("href", voll(a.getAttribute("href"))); });
  }
  function oeffne(url, a) {
    if (quelle) quelle.classList.remove("vs-an");
    quelle = a || null;
    if (quelle) quelle.classList.add("vs-an");
    offenUrl = url;
    gross.href = url + (a && a.hash ? a.hash : "");
    box.hidden = false;
    inhalt.scrollTop = 0;
    if (cache[url]) { zeigeHtml(url, cache[url]); return; }
    inhalt.innerHTML = '<p class="vs-lade">Lädt …</p>';
    fetch(url).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) {
      cache[url] = t;
      if (offenUrl === url) zeigeHtml(url, t);
    }).catch(function () { inhalt.innerHTML = '<p>Vorschau nicht verfügbar. <a href="' + url + '">Seite öffnen</a></p>'; });
  }
  inhalt.addEventListener("click", function (e) {
    var b = e.target.closest("[data-vs-doc]");
    if (b && window.HoPoDoku) { window.HoPoDoku.oeffne(b.dataset.vsDoc); schliesse(); }
  });

  // Welche Links bekommen eine Vorschau? Alle Inhaltsseiten (Gremien, Ordnungen, Texte, Glossar, Handbuch, FAQ, Playbooks), aber nur im Lesetext.
  var ZIEL = new RegExp("^" + base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(gremien|ordnungen|texte|glossar|handbuch|faq|playbooks)/[^/]+/$");
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("data-doc") || a.closest(".vorschau, nav, .card, .raster, .unten-kopf")) return;
    if (!a.closest(BEREICH + ", .eckdaten, .page > aside, .vs-inhalt, .seite-unten")) return;
    if (a.origin !== location.origin || !ZIEL.test(a.pathname) || a.pathname === location.pathname) return;
    e.preventDefault();
    oeffne(a.pathname, a);
  });

  // ---- Zurück an die vorige Stelle nach "Ganze Seite öffnen" ----
  // Vor dem Sprung merken wir Adresse und Scrollstelle; auf der neuen Seite erscheint ein Zurück-Knopf.
  var SPEICHER = "hopoZurueck", WIEDER = "hopoWieder";
  function lies(k) { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function schreib(k, v) { try { if (v) sessionStorage.setItem(k, JSON.stringify(v)); else sessionStorage.removeItem(k); } catch (e) {} }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (a && !a.hasAttribute("data-merken")) {
      // Auch normale Links im Lesetext auf andere Seiten merken die Stelle.
      if (a.hasAttribute("data-doc") || a.origin !== location.origin || a.pathname === location.pathname || !a.closest(BEREICH + ", .eckdaten, .page > aside, .vs-inhalt, .seite-unten, .start, .handbuch, main")) a = null;
    }
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    var titel = (document.querySelector("h1") || {}).textContent || document.title;
    var unten = document.querySelector("#seite-unten:not([hidden]) h1");
    if (unten) titel = unten.textContent;
    var y = window.scrollY, offen = document.querySelector(".vorschau:not([hidden])");
    schreib(SPEICHER, { von: location.href, titel: titel.trim().slice(0, 60), y: y, ziel: a.pathname, vs: offen ? offenUrl : null });
  }, true);
  var z = lies(SPEICHER);
  if (z && z.ziel === location.pathname && z.von !== location.href) {
    var knopf = document.createElement("button");
    knopf.type = "button";
    knopf.className = "zurueck-knopf";
    knopf.textContent = "← Zurück zu: " + z.titel;
    document.body.appendChild(knopf);
    knopf.addEventListener("click", function () {
      schreib(WIEDER, { url: z.von, y: z.y, vs: z.vs });
      schreib(SPEICHER, null);
      if (document.referrer === z.von && history.length > 1) history.back();
      else location.href = z.von;
    });
  }
  // Zurück angekommen: Scrollstelle wiederherstellen, auch wenn Inhalte erst nachladen.
  function wiederher() {
    var w = lies(WIEDER);
    if (!w || w.url !== location.href) return;
    schreib(WIEDER, null);
    [50, 600, 1400].forEach(function (t) { setTimeout(function () { window.scrollTo(0, w.y); }, t); });
    if (w.vs) oeffne(w.vs);
  }
  window.addEventListener("pageshow", wiederher);

  window.HoPoVorschau = { verlinke: verlinke, oeffne: oeffne };
})();
