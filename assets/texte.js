// Eingebettete Gesetze und Ordnungen (/texte/<id>/): zeigt das PDF im eigenen Betrachter.
// Sprungziel über die Adresse: /texte/satzung/#seite=9
// HoPoTexte.init(bereich) startet nachgeladene Betrachter (z. B. auf der Startseite).
(function () {
  var brand = document.querySelector("a.brand");
  var base = brand ? brand.getAttribute("href") : "/";
  if (!base.endsWith("/")) base += "/";
  function init(scope) {
    scope.querySelectorAll("[data-text-pdf]").forEach(function (box) {
      if (!window.HoPoPdf || box._hopo) return;
      var m = /seite=(\d+)/.exec(scope === document ? location.hash : "");
      window.HoPoPdf.zeige(box, base + box.dataset.textPdf.replace(/^\//, ""), { seite: m ? +m[1] : 1 });
    });
  }
  init(document);
  window.addEventListener("hashchange", function () {
    var m = /seite=(\d+)/.exec(location.hash), box = document.querySelector("[data-text-pdf]");
    if (m && box) window.HoPoPdf.zeige(box, base + box.dataset.textPdf.replace(/^\//, ""), { seite: +m[1] });
  });
  window.HoPoTexte = { init: init };
})();
