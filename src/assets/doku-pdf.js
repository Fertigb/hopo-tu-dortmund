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
  var aktuell = null; // { url, box, seiten: [], pdf }

  // Normalisieren für die Suche: ohne Leerraum und Bindestriche, Kleinbuchstaben.
  function norm(t) { return t.replace(/[\s­\-‐‑]+/g, "").toLowerCase(); }

  function render(seite) {
    if (seite.fertig) return seite.fertig;
    var box = aktuell.box;
    seite.fertig = Promise.all([lib(), aktuell.pdf]).then(function (r) {
      var pdfjs = r[0], pdf = r[1];
      return pdf.getPage(seite.nr).then(function (page) {
        var breite = box.clientWidth - 24;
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

  function entmarke() {
    if (!aktuell) return;
    aktuell.box.querySelectorAll("mark.stelle").forEach(function (mk) {
      var div = mk.parentNode;
      div.textContent = div.textContent;
    });
  }

  function rolle(el, mitte) {
    var box = aktuell.box;
    var y = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    box.scrollTop = mitte ? y - box.clientHeight / 3 : y - 8;
  }

  function springe(seiteNr, stelle, bis) {
    var s = aktuell.seiten[(seiteNr || 1) - 1] || aktuell.seiten[0];
    if (!s) return;
    entmarke();
    rolle(s.el);
    render(s).then(function () {
      if (!stelle) { rolle(s.el); return; }
      var mk = markiere(s, stelle, bis);
      // Stelle nicht gefunden: auf der nächsten Seite weitersuchen (Absatz über den Seitenumbruch)
      if (!mk && aktuell.seiten[s.nr]) {
        return render(aktuell.seiten[s.nr]).then(function (n) {
          var mk2 = markiere(n, stelle, bis);
          rolle(mk2 || s.el, !!mk2);
        });
      }
      rolle(mk || s.el, !!mk);
    });
  }

  function zeige(box, url, opt) {
    opt = opt || {};
    if (aktuell && aktuell.url === url && aktuell.box === box && box.isConnected) {
      springe(opt.seite, opt.stelle, opt.bis);
      return;
    }
    box.textContent = "";
    var lade = document.createElement("p");
    lade.className = "doku-lade";
    lade.textContent = "Dokument wird geladen …";
    box.appendChild(lade);
    if (!docs[url]) docs[url] = lib().then(function (pdfjs) { return pdfjs.getDocument(url).promise; });
    aktuell = { url: url, box: box, seiten: [], pdf: docs[url] };
    var dies = aktuell;
    docs[url].then(function (pdf) {
      return pdf.getPage(1).then(function (p1) {
        if (aktuell !== dies) return;
        var vp = p1.getViewport({ scale: 1 }), ratio = vp.height / vp.width;
        var breite = box.clientWidth - 24;
        box.textContent = "";
        var beob = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) render(e.target._seite); });
        }, { root: box, rootMargin: "600px 0px" });
        for (var i = 1; i <= pdf.numPages; i++) {
          var el = document.createElement("div");
          el.className = "pdf-seite";
          el.style.width = breite + "px";
          el.style.height = breite * ratio + "px";
          el.setAttribute("aria-label", "Seite " + i);
          var s = { nr: i, el: el };
          el._seite = s;
          dies.seiten.push(s);
          box.appendChild(el);
          beob.observe(el);
        }
        springe(opt.seite, opt.stelle, opt.bis);
      });
    }).catch(function () {
      lade.textContent = "Das Dokument konnte nicht geladen werden.";
    });
  }

  window.HoPoPdf = { zeige: zeige };
})();
