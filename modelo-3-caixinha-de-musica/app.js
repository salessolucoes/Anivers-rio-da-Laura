document.addEventListener("DOMContentLoaded", function () {
  var NS = Convite.svgNS;

  /* ---- poeira dourada ---- */
  ["poeira", "poeira2"].forEach(function (id) {
    var p = document.getElementById(id); if (!p) return;
    for (var i = 0; i < 26; i++) {
      var d = document.createElement("i");
      d.style.left = Math.random() * 100 + "%";
      d.style.animationDuration = (7 + Math.random() * 9) + "s";
      d.style.animationDelay = (-Math.random() * 14) + "s";
      d.style.transform = "scale(" + (.5 + Math.random()) + ")";
      p.appendChild(d);
    }
  });

  /* ---- desafio: dar corda ---- */
  Convite.desafio({
    titulo: "Dê corda na caixinha",
    texto: "A caixinha de música da Laura parou. Gire a chave dourada com o dedo, dando duas voltas completas.",
    sucesso: "Corda completa · a melodia vai começar",
    pularApos: 11000,
    montar: function (area, ok, st) {
      area.className += " corda";
      var sv = NS("svg", { viewBox: "0 0 230 230" });
      var R = 100, C = 2 * Math.PI * R;
      sv.appendChild(NS("circle", { cx: 115, cy: 115, r: R, fill: "none", stroke: "rgba(216,182,114,.18)", "stroke-width": 2 }));
      var arco = NS("circle", { cx: 115, cy: 115, r: R, fill: "none", stroke: "#d8b672", "stroke-width": 3, "stroke-linecap": "round", "stroke-dasharray": C, "stroke-dashoffset": C, transform: "rotate(-90 115 115)" });
      sv.appendChild(arco);
      for (var t = 0; t < 12; t++) { var a = t * Math.PI / 6; sv.appendChild(NS("circle", { cx: 115 + Math.cos(a) * 86, cy: 115 + Math.sin(a) * 86, r: 1.4, fill: "#d8b672", opacity: .5 })); }
      var g = NS("g", { class: "chave" });
      var grad = NS("linearGradient", { id: "gk", x1: 0, y1: 0, x2: 1, y2: 1 });
      [["0", "#8a6a2c"], [".4", "#f6e2a8"], [".7", "#b98f48"], ["1", "#f2dca0"]].forEach(function (s) { grad.appendChild(NS("stop", { offset: s[0], "stop-color": s[1] })); });
      var defs = NS("defs", {}); defs.appendChild(grad); sv.appendChild(defs);
      // chave de corda (borboleta)
      g.appendChild(NS("path", { d: "M115 115 C 90 80, 60 85, 62 115 C 60 145, 90 150, 115 115 Z", fill: "url(#gk)", stroke: "#6b4e1c", "stroke-width": 1 }));
      g.appendChild(NS("path", { d: "M115 115 C 140 80, 170 85, 168 115 C 170 145, 140 150, 115 115 Z", fill: "url(#gk)", stroke: "#6b4e1c", "stroke-width": 1 }));
      g.appendChild(NS("circle", { cx: 80, cy: 115, r: 9, fill: "#2a1220", stroke: "#6b4e1c" }));
      g.appendChild(NS("circle", { cx: 150, cy: 115, r: 9, fill: "#2a1220", stroke: "#6b4e1c" }));
      g.appendChild(NS("circle", { cx: 115, cy: 115, r: 12, fill: "url(#gk)", stroke: "#6b4e1c" }));
      sv.appendChild(g); area.appendChild(sv);
      var dica = NS("svg", { viewBox: "0 0 230 230", class: "corda-dica" });
      dica.appendChild(NS("path", { d: "M115 8 l8 6 -8 6", fill: "none", stroke: "#eaa9bb", "stroke-width": 2, "stroke-linecap": "round" }));
      area.appendChild(dica);
      var ang = null, total = 0, fim = false, ultimoQ = 0;
      st("Gire no sentido horário ↻");
      function angulo(e) { var b = area.getBoundingClientRect(); return Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)); }
      area.addEventListener("pointerdown", function (e) { ang = angulo(e); area.setPointerCapture(e.pointerId); dica.style.display = "none"; });
      area.addEventListener("pointermove", function (e) {
        if (ang === null || fim) return;
        var a = angulo(e), d = a - ang;
        if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
        ang = a; total = Math.max(0, total + d);
        var prog = Math.min(1, total / (4 * Math.PI));
        g.style.transform = "rotate(" + (total * 180 / Math.PI) + "deg)";
        arco.setAttribute("stroke-dashoffset", C * (1 - prog));
        var q = Math.floor(total / (Math.PI / 2));
        if (q > ultimoQ) { ultimoQ = q; if (navigator.vibrate) navigator.vibrate(8); }
        st(Math.round(prog * 100) + "% da corda");
        if (prog >= 1) { fim = true; ok(); }
      });
      area.addEventListener("pointerup", function () { ang = null; });
      area.addEventListener("pointercancel", function () { ang = null; });
    }
  });

  /* ---- caixinha ---- */
  var cena = document.getElementById("cena"), palco = document.getElementById("palco"), aberta = false;
  function abrir() {
    if (aberta) return; aberta = true;
    Convite.tocar();
    cena.classList.add("aberta");
    setTimeout(function () { Convite.petalas(40, ["#f3d98f", "#eaa9bb", "#fbe1e6", "#d8b672"]); }, 1600);
  }
  palco.addEventListener("click", abrir);
  palco.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") abrir(); });
  document.getElementById("ler").addEventListener("click", function () {
    cena.classList.add("saiu");
    document.body.classList.remove("travado");
    window.scrollTo(0, 0);
  });
});
