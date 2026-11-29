document.addEventListener("DOMContentLoaded", function () {
  /* ---- desafio: colher as pétalas ---- */
  Convite.desafio({
    titulo: "Colha as pétalas",
    texto: "Seis pétalas escaparam do jardim da Laura. Toque em todas para liberar o envelope.",
    sucesso: "Envelope liberado",
    montar: function (area, ok, st) {
      var campo = document.createElement("div"); campo.className = "campo-petalas"; area.appendChild(campo);
      var cesto = document.createElement("div"); cesto.className = "cesto"; area.appendChild(cesto);
      var total = 6, pegas = 0, bolinhas = [];
      for (var k = 0; k < total; k++) { var i = document.createElement("i"); cesto.appendChild(i); bolinhas.push(i); }
      st("Toque nas pétalas");
      for (var n = 0; n < total; n++) {
        var b = document.createElement("button"); b.type = "button"; b.className = "pet"; b.setAttribute("aria-label", "Pétala " + (n + 1));
        b.style.left = (6 + (n % 3) * 31 + Math.random() * 8) + "%";
        b.style.top = (8 + Math.floor(n / 3) * 46 + Math.random() * 12) + "%";
        b.style.animationDelay = (-Math.random() * 4) + "s";
        b.style.setProperty("--g", (Math.random() * 360) + "deg");
        var sv = Convite.svgNS("svg", { viewBox: "-12 -16 24 32" });
        var gid = "pg" + n, gr = Convite.svgNS("radialGradient", { id: gid, cx: "40%", cy: "35%", r: "80%" });
        gr.appendChild(Convite.svgNS("stop", { offset: "0", "stop-color": "#fde8ed" }));
        gr.appendChild(Convite.svgNS("stop", { offset: "1", "stop-color": "#e59aae" }));
        var defs = Convite.svgNS("defs", {}); defs.appendChild(gr); sv.appendChild(defs);
        sv.appendChild(Convite.svgNS("path", { d: "M0-15C10-12 11 6 0 15-11 6-10-12 0-15Z", fill: "url(#" + gid + ")" }));
        sv.appendChild(Convite.svgNS("path", { d: "M0-11C2-3 2 6 0 12", fill: "none", stroke: "#c86f88", "stroke-width": ".5", opacity: ".5" }));
        b.appendChild(sv);
        b.onclick = function () {
          if (this.classList.contains("pega")) return;
          this.classList.add("pega"); bolinhas[pegas].classList.add("on"); pegas++;
          st(pegas + " de " + total + " pétalas");
          if (pegas === total) ok();
        };
        campo.appendChild(b);
      }
    }
  });

  /* ---- envelope ---- */
  var cena = document.getElementById("cena"), env = document.getElementById("env"), foi = false;
  function abrir() {
    if (foi) return; foi = true;
    Convite.tocar();
    env.classList.add("aberto"); document.querySelector(".dica").classList.add("fora");
    setTimeout(function () { Convite.petalas(60); }, 900);
    setTimeout(function () {
      cena.classList.add("saiu");
      document.body.classList.remove("travado");
      window.scrollTo(0, 0);
    }, 3000);
  }
  env.addEventListener("click", abrir);

  /* ---- livro ---- */
  var folhas = [].slice.call(document.querySelectorAll(".folha")), atual = 0, btn = document.getElementById("virar");
  function empilhar() {
    folhas.forEach(function (f, i) {
      f.style.zIndex = i < atual ? i : folhas.length - i + 10;
      f.classList.toggle("virada", i < atual);
    });
    btn.textContent = atual >= folhas.length - 1 ? "↺ Ler de novo" : "Virar a página ›";
  }
  btn.addEventListener("click", function () {
    if (atual >= folhas.length - 1) { atual = 0; } else atual++;
    empilhar();
  });
  folhas.forEach(function (f) { f.addEventListener("click", function () { if (atual < folhas.length - 1) { atual++; empilhar(); } }); });
  empilhar();
});
