// Vernetzungsgrafik: zeichnet Knoten und Pfeile eines Verfahrens als SVG
// und hebt je Schritt die Beteiligten hervor. Daten kommen aus netz.njk.
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var W = 1400, LABEL = 104, COLS = 7, LANE = 104, NW = 168, NH = 50, TOP = 8;
  var COLW = (W - LABEL - 8) / COLS;
  var TYPNAME = { gremium: "Gremium", person: "Person / Amt", norm: "Gesetz / Ordnung", stelle: "Stelle" };

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function base() {
    var b = document.querySelector("a.brand");
    var h = b ? b.getAttribute("href") : "/";
    return h.endsWith("/") ? h : h + "/";
  }
  function zeilen(name) {
    // Bricht Namen in höchstens zwei Zeilen um (Leerzeichen und weiche Trennstellen).
    var max = 20, out = [], line = "";
    name.split(" ").forEach(function (w) {
      var test = line ? line + " " + w.replace(/­/g, "") : w.replace(/­/g, "");
      if (test.length <= max) { line = test; return; }
      if (w.indexOf("­") > 0 && !line) {
        var t = w.split("­"); out.push(t[0] + "-"); line = t.slice(1).join(""); return;
      }
      if (line) out.push(line);
      line = w.replace(/­/g, "");
    });
    if (line) out.push(line);
    return out;
  }

  function init(root) {
    var data = JSON.parse(root.querySelector(".netz-data").textContent);
    var svg = root.querySelector(".netz-svg");
    var lanes = {}, pos = {}, nodes = {};
    var H = TOP + data.ebenen.length * LANE + 4;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var defs = el("defs", {}, svg);
    ["pfeil", "pfeil-an"].forEach(function (id) {
      var m = el("marker", { id: id + "-" + data.titel.length, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
      el("path", { d: "M0,0 L10,5 L0,10 z", class: id }, m);
    });

    data.ebenen.forEach(function (e, i) {
      lanes[e.id] = i;
      var y = TOP + i * LANE;
      el("rect", { x: 0, y: y + 2, width: W, height: LANE - 4, rx: 6, class: "lane lane-" + e.id }, svg);
      var t = el("text", { x: 12, y: y + LANE / 2 + 5, class: "lane-label" }, svg);
      t.textContent = e.label;
    });

    var kantenG = el("g", { class: "kanten" }, svg);
    var knotenG = el("g", { class: "knoten" }, svg);

    data.knoten.forEach(function (k) {
      var cx = LABEL + k.spalte * COLW + COLW / 2;
      var cy = TOP + lanes[k.ebene] * LANE + LANE / 2;
      pos[k.id] = { x: cx, y: cy, k: k };
      var g = el("g", { class: "kn typ-" + k.typ + (k.ziel ? " ziel" : ""), tabindex: 0, role: "button", "data-id": k.id, style: "--c:var(--" + k.farbe + ")" }, knotenG);
      var x = cx - NW / 2, y = cy - NH / 2;
      if (k.typ === "norm") {
        el("path", { d: "M" + x + "," + y + " h" + (NW - 14) + " l14,14 v" + (NH - 14) + " h-" + NW + " z", class: "form" }, g);
        el("path", { d: "M" + (x + NW - 14) + "," + y + " v14 h14", class: "falz" }, g);
      } else {
        el("rect", { x: x, y: y, width: NW, height: NH, rx: k.typ === "person" ? NH / 2 : 6, class: "form" }, g);
      }
      var lines = zeilen(k.name);
      lines.forEach(function (l, i) {
        var t = el("text", { x: cx, y: cy + 5 + (i - (lines.length - 1) / 2) * 16, "text-anchor": "middle" }, g);
        t.textContent = l;
      });
      var title = el("title", {}, g); title.textContent = k.name + " (" + TYPNAME[k.typ] + ")";
      nodes[k.id] = g;
    });

    function rand(p, toward) {
      // Punkt auf dem Rand des Kastens in Richtung "toward".
      var dx = toward.x - p.x, dy = toward.y - p.y;
      if (Math.abs(dy) * NW > Math.abs(dx) * NH) return { x: p.x + (dy ? dx * (NH / 2) / Math.abs(dy) : 0), y: p.y + Math.sign(dy) * NH / 2, v: true };
      return { x: p.x + Math.sign(dx) * NW / 2, y: p.y + (dx ? dy * (NW / 2) / Math.abs(dx) : 0), v: false };
    }
    function pfad(a, b) {
      var A = pos[a], B = pos[b];
      if (!A || !B) return null;
      var s, e, c1, c2;
      if (A.y === B.y) {
        // gleiche Zeile
        var dir = B.x > A.x ? 1 : -1, weit = Math.abs(B.x - A.x) > COLW * 1.2;
        // Nachbarn: Bogen unten, weiter entfernt: Bogen oben (so überlagern sich die Beschriftungen nicht)
        var kante = weit ? -NH / 2 : NH / 2;
        s = { x: A.x + dir * NW / 4, y: A.y + kante };
        e = { x: B.x - dir * NW / 4, y: B.y + kante };
        var lift = weit ? 38 : -24;
        c1 = { x: s.x + dir * 20, y: s.y - lift }; c2 = { x: e.x - dir * 20, y: e.y - lift };
      } else {
        s = rand(A, B); e = rand(B, A);
        var my = (s.y + e.y) / 2;
        c1 = s.v ? { x: s.x, y: my } : { x: (s.x + e.x) / 2, y: s.y };
        c2 = e.v ? { x: e.x, y: my } : { x: (s.x + e.x) / 2, y: e.y };
      }
      var mid = {
        x: 0.125 * s.x + 0.375 * c1.x + 0.375 * c2.x + 0.125 * e.x,
        y: 0.125 * s.y + 0.375 * c1.y + 0.375 * c2.y + 0.125 * e.y,
      };
      return { d: "M" + s.x + "," + s.y + " C" + c1.x + "," + c1.y + " " + c2.x + "," + c2.y + " " + e.x + "," + e.y, mid: mid };
    }
    function zeichneKanten(liste, mitText, an) {
      kantenG.textContent = "";
      liste.forEach(function (k) {
        var p = pfad(k[0], k[1]);
        if (!p) return;
        var g = el("g", { class: "ka" + (an ? " an" : "") + (pos[k[0]].k.typ === "norm" ? " von-norm" : "") }, kantenG);
        el("path", { d: p.d, "marker-end": "url(#" + (an ? "pfeil-an-" : "pfeil-") + data.titel.length + ")" }, g);
        var label = mitText ? k[2] : k.nr;
        if (label) {
          var t = el("text", { x: p.mid.x, y: p.mid.y + 4, "text-anchor": "middle", class: mitText ? "" : "nr" }, g);
          t.textContent = label;
          var bb = t.getBBox();
          var r = el("rect", { x: bb.x - 5, y: bb.y - 2, width: bb.width + 10, height: bb.height + 4, rx: mitText ? 4 : 9 }, g);
          g.insertBefore(r, t);
        }
      });
    }

    var unten = root.dataset.inline ? document.querySelector(root.dataset.inline) : null;
    var cache = {};
    var steps = root.querySelectorAll("[data-step]");
    var texte = root.querySelectorAll(".netz-text");
    var info = root.querySelector(".netz-info");
    var aktuell = 0;

    // Listenansicht fürs Handy: dieselben Daten als farbige Felder, ohne waagerechtes Scrollen.
    var canvas = root.querySelector(".netz-canvas");
    var liste = document.createElement("div");
    liste.className = "netz-liste";
    canvas.parentNode.insertBefore(liste, canvas);
    var umschalter = document.createElement("button");
    umschalter.type = "button";
    umschalter.className = "netz-umschalter";
    umschalter.textContent = "Als Grafik ansehen";
    canvas.parentNode.insertBefore(umschalter, canvas);
    umschalter.addEventListener("click", function () {
      var g = root.classList.toggle("netz-grafik");
      umschalter.textContent = g ? "Als Liste ansehen" : "Als Grafik ansehen";
    });
    function chip(id) {
      var k = pos[id].k;
      return '<button type="button" class="kn-chip typ-' + k.typ + '" data-chip="' + id + '" style="--c:var(--' + k.farbe + ')">' + esc(nm(id)) + "</button>";
    }
    function nachEbene(ids) {
      return data.ebenen.map(function (e) {
        var drin = ids.filter(function (id) { return pos[id].k.ebene === e.id; });
        return drin.length ? '<div class="nl-ebene"><span>' + esc(e.label) + "</span><div>" + drin.map(chip).join("") + "</div></div>" : "";
      }).join("");
    }
    function liesteZeichnen(n) {
      if (n === 0) {
        liste.innerHTML = nachEbene(data.knoten.map(function (k) { return k.id; }));
        return;
      }
      var s = data.schritte[n - 1], ids = [];
      s.wer.concat(s.normen).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
      s.kanten.forEach(function (k) { [k[0], k[1]].forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
      liste.innerHTML = '<p class="nl-k">Beteiligt</p>' + nachEbene(ids) +
        (s.kanten.length ? '<p class="nl-k">Was passiert</p><ol class="nl-kanten">' + s.kanten.map(function (k) {
          return "<li>" + chip(k[0]) + ' <span class="nl-pfeil">→</span> ' + chip(k[1]) + ' <span class="nl-was">' + esc(k[2]) + "</span></li>";
        }).join("") + "</ol>" : "");
    }
    liste.addEventListener("click", function (e) {
      var c = e.target.closest("[data-chip]");
      if (!c) return;
      aktiviere(c.dataset.chip);
      liste.querySelectorAll(".kn-chip").forEach(function (x) { x.classList.toggle("sel", x.dataset.chip === c.dataset.chip); });
      if (window.matchMedia("(max-width: 700px)").matches) info.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    function zeige(n) {
      liesteZeichnen(n);
      aktuell = n;
      info.hidden = true;
      steps.forEach(function (b) { b.setAttribute("aria-selected", String(+b.dataset.step === n)); });
      texte.forEach(function (t) { t.hidden = +t.dataset.text !== n; });
      var wer = {}, normen = {};
      if (n === 0) {
        var alle = [];
        data.schritte.forEach(function (s, i) {
          if (s.gesamtbild === false) return;
          s.kanten.forEach(function (k) { alle.push(Object.assign(k.slice(), { nr: String(i + 1) })); });
        });
        (data.kanten || []).forEach(function (k) { alle.push(k.slice()); });
        zeichneKanten(alle, false, false);
      } else {
        var s = data.schritte[n - 1];
        s.wer.forEach(function (id) { wer[id] = 1; });
        s.normen.forEach(function (id) { normen[id] = 1; });
        s.kanten.forEach(function (k) { wer[k[0]] = wer[k[0]] || 2; wer[k[1]] = wer[k[1]] || 2; });
        zeichneKanten(s.kanten, true, true);
      }
      Object.keys(nodes).forEach(function (id) {
        var g = nodes[id], on = n === 0 || wer[id] || normen[id];
        g.classList.toggle("dim", !on);
        g.classList.toggle("on", n !== 0 && !!(wer[id] || normen[id]));
        g.classList.remove("sel");
      });
      var aktiv = root.querySelector('[data-step="' + n + '"]');
      if (aktiv && aktiv.scrollIntoView && root.dataset.ready) aktiv.scrollIntoView({ block: "nearest", inline: "nearest" });
    }

    function knotenInfo(id) {
      var k = pos[id].k;
      Object.keys(nodes).forEach(function (o) { nodes[o].classList.toggle("sel", o === id); });
      var inSchritten = [];
      data.schritte.forEach(function (s, i) {
        var dabei = s.wer.indexOf(id) >= 0 || s.normen.indexOf(id) >= 0 || s.kanten.some(function (x) { return x[0] === id || x[1] === id; });
        if (dabei) inSchritten.push(i + 1);
      });
      if (data.kanten && !data.schritte.length) {
        // Übersicht ohne Schritte: nur die Beziehungen dieses Feldes beschriftet zeigen.
        var eig = data.kanten.filter(function (x) { return x[0] === id || x[1] === id; }), nah = {};
        nah[id] = 1;
        eig.forEach(function (x) { nah[x[0]] = nah[x[1]] = 1; });
        zeichneKanten(eig, true, true);
        Object.keys(nodes).forEach(function (o) { nodes[o].classList.toggle("dim", !nah[o]); });
      }
      var html = '<p class="netz-k">' + TYPNAME[k.typ] + '</p><h3>' + k.name.replace(/­/g, "") + "</h3><p>" + k.info + "</p>";
      var links = [];
      if (k.url) links.push('<a href="' + base() + k.url.replace(/^\//, "") + '">Eigene Seite öffnen</a>');
      if (k.doc) links.push('<a data-doc="' + k.doc + '"' + (k.seite ? ' data-seite="' + k.seite + '"' : "") + (k.stelle ? ' data-stelle="' + esc(k.stelle) + '"' : "") + (k.bis ? ' data-bis="' + esc(k.bis) + '"' : "") + ">Im Dokument ansehen</a>");
      if (links.length) html += '<p class="netz-links">' + links.join(" · ") + "</p>";
      if (unten) html += k.url ? '<p><button type="button" class="netz-gross" data-unten>↓ Ganze Seite unter der Grafik</button></p>' : "";
      else html += '<p><button type="button" class="netz-gross" data-gross="' + id + '">⤢ Ganze Erklärung öffnen</button></p>';
      if (unten && eigeneKanten(id).length) html += '<ul class="netz-bez">' + eigeneKanten(id).map(function (x) {
        return "<li>" + (x[0] === id ? esc(x[2]) + ' → <button type="button" class="dlg-kn" data-kn="' + x[1] + '">' + esc(nm(x[1])) + "</button>" : '<button type="button" class="dlg-kn" data-kn="' + x[0] + '">' + esc(nm(x[0])) + "</button> " + esc(x[2])) + "</li>";
      }).join("") + "</ul>" + '<p><button type="button" class="netz-alle" data-goto="0">◎ Alle Linien zeigen</button></p>';
      if (inSchritten.length) html += '<p class="netz-in">Beteiligt in Schritt ' + inSchritten.map(function (i) { return '<button type="button" data-goto="' + i + '">' + i + "</button>"; }).join(" ") + "</p>";
      info.innerHTML = html;
      texte.forEach(function (t) { t.hidden = true; });
      info.hidden = false;
      verlinke(info);
    }

    // Dokument-Links: daneben öffnen, wenn die Seite eine Dokumentansicht hat, sonst in neuem Tab.
    var docs = JSON.parse((root.querySelector(".netz-docs") || {}).textContent || "{}");
    function verlinke(scope) {
      if (window.HoPoDoku) { window.HoPoDoku.verlinke(scope); return; }
      scope.querySelectorAll("a[data-doc]").forEach(function (a) {
        var d = docs[a.dataset.doc];
        if (!d) return;
        var u = d.datei ? base() + d.datei.replace(/^\//, "") : d.url;
        a.href = a.dataset.seite && d.datei ? u + "#page=" + a.dataset.seite : u;
        a.target = "_blank"; a.rel = "noopener";
      });
    }
    verlinke(root);

    steps.forEach(function (b) { b.addEventListener("click", function () { zeige(+b.dataset.step); }); });
    root.querySelectorAll("[data-nav]").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = aktuell + +b.dataset.nav;
        if (n < 0) n = data.schritte.length; if (n > data.schritte.length) n = 0;
        zeige(n);
      });
    });
    var stepBar = root.querySelector(".netz-steps");
    if (stepBar) stepBar.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var n = Math.max(0, Math.min(data.schritte.length, aktuell + (e.key === "ArrowRight" ? 1 : -1)));
      zeige(n); root.querySelector('[data-step="' + n + '"]').focus();
    });
    Object.keys(nodes).forEach(function (id) {
      nodes[id].addEventListener("click", function () { aktiviere(id); });
      nodes[id].addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); aktiviere(id); } });
    });
    info.addEventListener("click", function (e) {
      var b = e.target.closest("[data-goto]");
      if (b) zeige(+b.dataset.goto);
      var g = e.target.closest("[data-gross]");
      if (g) gross(g.dataset.gross);
      var kn = e.target.closest("[data-kn]");
      if (kn) aktiviere(kn.dataset.kn);
      if (e.target.closest("[data-unten]") && unten) unten.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    Object.keys(nodes).forEach(function (id) {
      nodes[id].addEventListener("dblclick", function () {
        if (unten) unten.scrollIntoView({ behavior: "smooth", block: "start" });
        else gross(id);
      });
    });

    // Startseite: Ein Klick auf ein Feld lädt dessen Seite unter die Grafik (data-inline="#ziel").
    function eigeneKanten(id) { return (data.kanten || []).filter(function (x) { return x[0] === id || x[1] === id; }); }
    function aktiviere(id) {
      knotenInfo(id);
      if (unten) seiteUnten(id);
    }
    function seiteUnten(id, still) {
      var k = pos[id].k;
      var u = k.url ? base() + k.url.replace(/^\//, "") : null;
      if (unten.dataset.id === id) return;
      unten.dataset.id = id;
      unten.hidden = false;
      if (history.replaceState) history.replaceState(null, "", "?zeige=" + id);
      var kopf = '<div class="unten-kopf" style="--c:var(--' + k.farbe + ')"><p class="netz-k">' + TYPNAME[k.typ] + " · in der Grafik ausgewählt</p>" +
        (u ? '<a href="' + u + '">Als eigene Seite öffnen ↗</a>' : "") + '<button type="button" class="unten-zu" aria-label="Schließen">✕</button></div>';
      var ziel = document.createElement("div");
      ziel.className = "unten-inhalt";
      unten.innerHTML = kopf;
      unten.appendChild(ziel);
      unten.querySelector(".unten-zu").addEventListener("click", function () {
        unten.hidden = true; unten.dataset.id = "";
        if (history.replaceState) history.replaceState(null, "", location.pathname);
        root.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      if (!u) {
        ziel.innerHTML = "<h1>" + esc(nm(id)) + '</h1><p class="lead">' + k.info + "</p>" + (k.lang || "") + (k.lang ? "" : '<p class="ass">Eine ausführliche Seite dazu folgt.</p>');
        fertig(ziel);
      } else {
        ziel.innerHTML = '<p class="ass">Lädt die Seite …</p>';
        var fuelle = function (html) {
          if (unten.dataset.id !== id) return;
          var doc = new DOMParser().parseFromString(html, "text/html");
          var teile = doc.querySelectorAll(".breit-kopf, .breit-text, main > article, main > section, .text-seite");
          ziel.innerHTML = "";
          [].forEach.call(teile, function (t) {
            if (t.closest(".text-seite") && t !== doc.querySelector(".text-seite")) return;
            ziel.appendChild(document.importNode(t, true));
          });
          if (!ziel.children.length) ziel.innerHTML = '<p class="ass">Seite konnte nicht geladen werden.</p>';
          fertig(ziel);
        };
        if (cache[u]) fuelle(cache[u]);
        else fetch(u).then(function (r) { if (!r.ok) throw r; return r.text(); }).then(function (t) { cache[u] = t; fuelle(t); })
          .catch(function () { ziel.innerHTML = '<p class="ass">Seite konnte nicht geladen werden.</p>'; });
      }
      // Den Anfang der Seite unten ins Bild holen, ohne die Grafik ganz wegzuschieben.
      if (!still) {
        var r = unten.getBoundingClientRect();
        if (r.top > window.innerHeight - 140) window.scrollBy({ top: r.top - window.innerHeight + 220, behavior: "smooth" });
      }
    }
    function fertig(ziel) {
      verlinke(ziel);
      if (window.HoPoTexte) window.HoPoTexte.init(ziel);
      if (window.HoPoRaster) window.HoPoRaster.init(ziel);
      if (window.HoPoVorschau) window.HoPoVorschau.verlinke(ziel);
    }

    // Großes Fenster: volle Erklärung + Zusammenhang im Verfahren.
    var dlg = document.createElement("dialog");
    dlg.className = "netz-dlg";
    document.body.appendChild(dlg);
    function nm(id) { return pos[id] ? pos[id].k.name.replace(/\u00ad/g, "") : id; }
    function kontext(id) {
      // Alle Schritte zum Durchscrollen; aufgeklappt nur die, in denen das Feld vorkommt.
      var html = "", treffer = 0;
      data.schritte.forEach(function (s, i) {
        var ka = s.kanten.filter(function (x) { return x[0] === id || x[1] === id; });
        var dabei = ka.length || s.wer.indexOf(id) >= 0 || s.normen.indexOf(id) >= 0;
        if (dabei) treffer++;
        html += '<li><details class="dlg-schritt-box' + (dabei ? " dabei" : "") + '"' + (dabei ? " open" : "") + "><summary><b>" + (i + 1) + "</b> " + esc(s.titel) + (dabei ? ' <span class="dlg-dabei">beteiligt</span>' : "") + "</summary>";
        if (ka.length) {
          html += "<ul>" + ka.map(function (x) {
            var anderer = x[0] === id ? x[1] : x[0];
            var pfeil = x[0] === id ? "→ an " : "← von ";
            return "<li>" + pfeil + '<button type="button" class="dlg-kn" data-kn="' + anderer + '">' + esc(nm(anderer)) + "</button>: " + esc(x[2]) + "</li>";
          }).join("") + "</ul>";
        } else if (s.normen.indexOf(id) >= 0) {
          html += "<ul><li>Gilt in diesem Schritt als Regel.</li></ul>";
        }
        html += '<div class="dlg-text">' + s.text + '</div><button type="button" class="dlg-schritt" data-goto="' + (i + 1) + '">In der Grafik zeigen</button></details></li>';
      });
      var hinweis = treffer ? '<p class="dlg-hinweis">Aufgeklappt: die ' + treffer + " Schritte, in denen " + esc(nm(id)) + " vorkommt. Die anderen lassen sich mit einem Klick öffnen.</p>" : "<p class=\"dlg-hinweis\">In diesem Verfahren nicht direkt beteiligt.</p>";
      return hinweis + '<ol class="dlg-schritte">' + html + "</ol>";
    }
    function gross(id) {
      var k = pos[id].k;
      dlg.dataset.id = id;
      var kopf = '<header class="dlg-kopf" style="--c:var(--' + k.farbe + ')"><div><p class="netz-k">' + TYPNAME[k.typ] + "</p><h2>" + esc(nm(id)) + '</h2></div><button type="button" class="dlg-zu" aria-label="Schließen">✕</button></header>';
      var links = [];
      if (k.url) links.push('<a href="' + base() + k.url.replace(/^\//, "") + '">Eigene Seite öffnen</a>');
      if (k.doc) links.push('<a data-doc="' + k.doc + '"' + (k.seite ? ' data-seite="' + k.seite + '"' : "") + (k.stelle ? ' data-stelle="' + esc(k.stelle) + '"' : "") + (k.bis ? ' data-bis="' + esc(k.bis) + '"' : "") + ">Im Dokument ansehen</a>");
      var links_html = links.length ? '<p class="netz-links">' + links.join(" · ") + "</p>" : "";
      var erkl = '<p class="dlg-kurz">' + k.info + "</p>" + (k.lang ? k.lang : "") + '<div class="dlg-seite"></div>';
      if (!k.lang && !k.url) erkl += '<p class="ass">Die ausführliche Erklärung zu diesem Feld folgt. Sie wird hier erscheinen, sobald es eine eigene Seite gibt.</p>';
      dlg.innerHTML = kopf + '<div class="dlg-body"><section class="dlg-erkl"><h3>Erklärung</h3>' + links_html + erkl + '</section><section class="dlg-ktx"><h3>Im Verfahren: ' + esc(data.titel) + "</h3>" + kontext(id) + "</section></div>";
      verlinke(dlg);
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      dlg.querySelectorAll(".dlg-body>section").forEach(function (x) { x.scrollTop = 0; });
      if (k.url) {
        var ziel = dlg.querySelector(".dlg-seite");
        var u = base() + k.url.replace(/^\//, "");
        var fuelle = function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          var art = doc.querySelector("article");
          if (!art) return;
          art.querySelectorAll(".kicker, h1").forEach(function (e) { e.remove(); });
          ziel.innerHTML = art.innerHTML;
          verlinke(ziel);
        };
        ziel.innerHTML = '<p class="ass">Lädt die ausführliche Seite …</p>';
        if (cache[u]) fuelle(cache[u]);
        else fetch(u).then(function (r) { return r.text(); }).then(function (t) { cache[u] = t; fuelle(t); }).catch(function () { ziel.innerHTML = '<p class="ass">Seite konnte nicht geladen werden.</p>'; });
      }
    }
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest(".dlg-zu")) { dlg.close(); return; }
      var kn = e.target.closest("[data-kn]");
      if (kn) { gross(kn.dataset.kn); knotenInfo(kn.dataset.kn); return; }
      var st = e.target.closest("[data-goto]");
      if (st) { dlg.close(); zeige(+st.dataset.goto); root.scrollIntoView({ block: "start" }); return; }
      var d = e.target.closest("a[data-doc]");
      var dd = d && docs[d.dataset.doc];
      if (d && window.HoPoPdf && dd && dd.datei && !(e.metaKey || e.ctrlKey || e.shiftKey)) {
        // Dokument im großen Fenster zeigen, mit Zurück-Knopf zur Lesestelle.
        e.preventDefault();
        var offen2 = dlg.dataset.id, b0 = dlg.querySelector(".dlg-body");
        var y0 = [].map.call(b0.querySelectorAll("section"), function (x) { return x.scrollTop; });
        var auf = [].map.call(b0.querySelectorAll("details"), function (x) { return x.open; });
        var yb = b0.scrollTop;
        var u = base() + dd.datei.replace(/^\//, "");
        var ansicht = document.createElement("div");
        ansicht.className = "dlg-doku";
        ansicht.innerHTML = '<div class="dlg-doku-kopf"><button type="button" class="doku-zurueck">← Zurück zu: ' + esc(nm(offen2)) + '</button><span><b>' + esc(dd.titel) + "</b> · Stand: " + esc(dd.stand) + (d.dataset.stelle ? " · Stelle gelb markiert" : "") + '</span><a href="' + u + (d.dataset.seite ? "#page=" + d.dataset.seite : "") + '" target="_blank" rel="noopener">↗ Neuer Tab</a></div><div class="doku-pdf"></div>';
        b0.replaceWith(ansicht);
        ansicht.querySelector(".doku-zurueck").addEventListener("click", function () {
          gross(offen2);
          var setze = function () {
            dlg.querySelectorAll(".dlg-body details").forEach(function (x, n) { x.open = auf[n]; });
            dlg.querySelectorAll(".dlg-body>section").forEach(function (x, n) { x.scrollTop = y0[n] || 0; });
            var nb = dlg.querySelector(".dlg-body"); if (nb) nb.scrollTop = yb;
          };
          setze();
          setTimeout(setze, 350);
        });
        window.HoPoPdf.zeige(ansicht.querySelector(".doku-pdf"), u, { seite: d.dataset.seite, stelle: d.dataset.stelle, bis: d.dataset.bis });
        return;
      }
      // Externes Dokument (z. B. PO auf der TU-Seite): in der Dokumentspalte, falls vorhanden.
      if (d && window.HoPoDoku) dlg.close();
    });
    zeige(0);
    root.dataset.ready = "1";
    var vorwahl = /[?&]zeige=([\w-]+)/.exec(location.search);
    if (unten && vorwahl && pos[vorwahl[1]]) { knotenInfo(vorwahl[1]); seiteUnten(vorwahl[1], true); }
  }

  document.querySelectorAll("[data-netz]").forEach(init);
})();
