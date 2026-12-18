// Eigener PDF-Betrachter für die Seitenansicht (auf Basis von pdf.js).
// Zeigt ein PDF als Seitenfolge, springt zu einer Seite und markiert eine zitierte Stelle gelb.
// Aufruf aus doku.js: HoPoPdf.zeige(container, url, { seite, stelle, bis })
(function () {
  var brand = document.querySelector("a.brand");
  var base = brand ? brand.getAttribute("href") : "/";
  if (!base.endsWith("/")) base += "/";
  var libP = null;
  function lib() {
    if (!libP) libP = import(base + "assets/pdfjs/pdf.min.mjs").then(function (m) {
      m.GlobalWorkerOptions.workerSrc = base + "assets/pdfjs/pdf.worker.min.mjs";
      return m;
    });
    return libP;
  }
  var docs = {}; // url -> Promise<PDFDocumentProxy>
  // Jeder Betrachter (Kasten) hat seine eigene Instanz: box._hopo = { url, box, seiten: [], pdf }.
  // So können mehrere PDFs gleichzeitig auf einer Seite stehen.

  // Normalisieren für die Suche: ohne Leerraum und Bindestriche, Kleinbuchstaben.
  function norm(t) { return t.replace(/[\s­\-‐‑]+/g, "").toLowerCase(); }

  // Seiten weit weg vom sichtbaren Bereich wieder freigeben. Sonst läuft bei langen Dokumenten
  // der Speicher für Zeichenflächen voll (v. a. Safari/iPhone), und spätere Seiten bleiben leer.
  function freigeben(seite) {
    if (!seite.fertig || seite.el.querySelector("mark.stelle")) return;
    seite.fertig = null; seite.layer = null; seite.gen = (seite.gen || 0) + 1;
    seite.el.querySelectorAll("canvas").forEach(function (c) { c.width = 0; c.height = 0; });
    seite.el.textContent = "";
  }

  function render(seite) {
    if (seite.fertig) return seite.fertig;
    var gen = seite.gen || 0;
    var box = seite.inst.box;
    seite.fertig = Promise.all([lib(), seite.inst.pdf]).then(function (r) {
      var pdfjs = r[0], pdf = r[1];
      return pdf.getPage(seite.nr).then(function (page) {
        if ((seite.gen || 0) !== gen) return seite;
        var breite = Math.min(box.clientWidth - 24, 1000);
        var vp0 = page.getViewport({ scale: 1 });
        var scale = breite / vp0.width;
        var vp = page.getViewport({ scale: scale });
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var canvas = document.createElement("canvas");
        canvas.width = Math.floor(vp.width * dpr);
        canvas.height = Math.floor(vp.height * dpr);
        canvas.style.width = vp.width + "px";
        canvas.style.height = vp.height + "px";
        seite.el.style.width = vp.width + "px";
        seite.el.style.height = vp.height + "px";
        seite.el.style.setProperty("--scale-factor", scale);
        seite.el.style.setProperty("--total-scale-factor", scale);
        seite.el.textContent = "";
        seite.el.appendChild(canvas);
        var tl = document.createElement("div");
        tl.className = "textLayer";
        seite.el.appendChild(tl);
        return page.render({ canvasContext: canvas.getContext("2d"), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise
          .then(function () { return page.getTextContent(); })
          .then(function (tc) {
            var layer = new pdfjs.TextLayer({ textContentSource: tc, container: tl, viewport: vp });
            return layer.render().then(function () { seite.layer = layer; return seite; });
          });
      });
    });
    return seite.fertig;
  }

  function markiere(seite, stelle, bis) {
    var divs = seite.layer.textDivs, strs = seite.layer.textContentItemsStr;
    // Zeichenfolge aller Textstücke ohne Leerraum, mit Zuordnung Zeichen -> Textstück
    var hay = "", map = [];
    strs.forEach(function (s, i) {
      for (var j = 0; j < s.length; j++) {
        var c = s[j];
        if (/[\s­\-‐‑]/.test(c)) continue;
        hay += c.toLowerCase(); map.push([i, j]);
      }
    });
    var a = norm(stelle), start = hay.indexOf(a);
    if (start < 0) return null;
    var ende = start + a.length;
    if (bis) { var b = norm(bis), e2 = hay.indexOf(b, start); if (e2 >= 0) ende = e2 + b.length; }
    // Je Textstück den markierten Bereich bestimmen
    var bereiche = {};
    for (var k = start; k < ende; k++) {
      var m = map[k], r = bereiche[m[0]] || (bereiche[m[0]] = [m[1], m[1]]);
      r[1] = m[1];
    }
    var erste = null;
    Object.keys(bereiche).forEach(function (i) {
      var div = divs[i], s = strs[i], r = bereiche[i];
      if (!div) return;
      div.textContent = "";
      div.appendChild(document.createTextNode(s.slice(0, r[0])));
      var mk = document.createElement("mark");
      mk.className = "stelle";
      mk.textContent = s.slice(r[0], r[1] + 1);
      div.appendChild(mk);
      div.appendChild(document.createTextNode(s.slice(r[1] + 1)));
      if (!erste) erste = mk;
    });
    return erste;
  }

  function entmarke(inst) {
    inst.box.querySelectorAll("mark.stelle").forEach(function (mk) {
      var div = mk.parentNode;
      div.textContent = div.textContent;
    });
  }

  function rolle(inst, el, mitte) {
    var box = inst.box;
    var y = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    box.scrollTop = mitte ? y - box.clientHeight / 3 : y - 8;
  }

  function springe(inst, seiteNr, stelle, bis) {
    var s = inst.seiten[(seiteNr || 1) - 1] || inst.seiten[0];
    if (!s) return;
    entmarke(inst);
    rolle(inst, s.el);
    render(s).then(function () {
      if (!stelle) { rolle(inst, s.el); return; }
      var mk = markiere(s, stelle, bis);
      // Stelle nicht gefunden: auf der nächsten Seite weitersuchen (Absatz über den Seitenumbruch)
      if (!mk && inst.seiten[s.nr]) {
        return render(inst.seiten[s.nr]).then(function (n) {
          var mk2 = markiere(n, stelle, bis);
          rolle(inst, mk2 || s.el, !!mk2);
        });
      }
      rolle(inst, mk || s.el, !!mk);
    });
  }

  function zeige(box, url, opt) {
    opt = opt || {};
    if (box._hopo && box._hopo.url === url && box.isConnected) {
      // Dokument lädt noch: Sprung merken und nach dem Laden ausführen (sonst geht der Klick verloren).
      if (!box._hopo.seiten.length) { box._hopo.ziel = opt; return; }
      springe(box._hopo, opt.seite, opt.stelle, opt.bis);
      return;
    }
    if (box._hopo) box._hopo.weg.forEach(function (o) { o.disconnect(); });
    box.textContent = "";
    var lade = document.createElement("p");
    lade.className = "doku-lade";
    lade.textContent = "Dokument wird geladen …";
    box.appendChild(lade);
    if (!docs[url]) docs[url] = lib().then(function (pdfjs) { return pdfjs.getDocument(url).promise; });
    var dies = box._hopo = { url: url, box: box, seiten: [], pdf: docs[url], weg: [], ziel: opt };
    docs[url].then(function (pdf) {
      return pdf.getPage(1).then(function (p1) {
        if (box._hopo !== dies) return;
        var vp = p1.getViewport({ scale: 1 }), ratio = vp.height / vp.width;
        var breite = Math.min(box.clientWidth - 24, 1000);
        box.textContent = "";
        var beob = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) render(e.target._seite); });
        }, { root: box, rootMargin: "600px 0px" });
        var weg = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (!e.isIntersecting) freigeben(e.target._seite); });
        }, { root: box, rootMargin: "2500px 0px" });
        dies.weg.push(beob, weg);
        for (var i = 1; i <= pdf.numPages; i++) {
          var el = document.createElement("div");
          el.className = "pdf-seite";
          el.style.width = breite + "px";
          el.style.height = breite * ratio + "px";
          el.setAttribute("aria-label", "Seite " + i);
          var s = { nr: i, el: el, inst: dies };
          el._seite = s;
          dies.seiten.push(s);
          box.appendChild(el);
          beob.observe(el);
          weg.observe(el);
        }
        var z = dies.ziel || {};
        springe(dies, z.seite, z.stelle, z.bis);
      });
    }).catch(function () {
      lade.textContent = "Das Dokument konnte nicht geladen werden.";
    });
  }

  window.HoPoPdf = { zeige: zeige };
})();
