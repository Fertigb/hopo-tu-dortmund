// Hebt im Gremien-Raster die Stationen eines Weges hervor (nummeriert), der Rest wird blass.
(function () {
  function zeige(r, an) {
    var weg = JSON.parse(r.dataset.weg || "{}");
    r.querySelectorAll(".chip[data-name]").forEach(function (c) {
      var n = weg[c.dataset.name];
      var badge = c.querySelector(".n");
      if (badge) badge.remove();
      c.classList.remove("path", "dim");
      if (!an) return;
      if (n) {
        c.classList.add("path");
        var s = document.createElement("span");
        s.className = "n"; s.textContent = n;
        c.prepend(s);
      } else c.classList.add("dim");
    });
  }
  function init(scope) {
    scope.querySelectorAll("[data-raster]").forEach(function (r) {
      zeige(r, r.dataset.on === "true");
      var box = r.dataset.toggle && scope.querySelector("#" + r.dataset.toggle);
      if (box) box.addEventListener("change", function () { zeige(r, box.checked); });
    });
  }
  init(document);
  window.HoPoRaster = { init: init };
})();
