document.addEventListener("DOMContentLoaded", function () {
  Convite.desafio({
    titulo: "Jogo da memória",
    texto: "Encontre os três pares para ganhar a chave das cortinas.",
    sucesso: "Pares encontrados · cortinas liberadas",
    pularApos: 12000,
    montar: function (area, ok, st) {
      area.className += " memoria";
      var tipos = ["coracao", "joia", "perfume"], cartas = tipos.concat(tipos).sort(function () { return Math.random() - .5; });
      var abertas = [], pares = 0, trava = false;
      st("0 de 3 pares");
      cartas.forEach(function (t) {
        var b = document.createElement("button"); b.type = "button"; b.className = "carta-m"; b.dataset.t = t;
        var f = document.createElement("span"); f.className = "lado frente"; f.textContent = "XV";
        var v = document.createElement("span"); v.className = "lado verso"; v.appendChild(Convite.icone(t));
        b.appendChild(f); b.appendChild(v);
        b.onclick = function () {
          if (trava || b.classList.contains("vira") ) return;
          b.classList.add("vira"); abertas.push(b);
          if (abertas.length < 2) return;
          trava = true;
          var a = abertas[0], c = abertas[1]; abertas = [];
          if (a.dataset.t === c.dataset.t) {
            pares++; a.classList.add("par"); c.classList.add("par"); trava = false;
            st(pares + " de 3 pares"); if (pares === 3) ok();
          } else setTimeout(function () { a.classList.remove("vira"); c.classList.remove("vira"); trava = false; }, 800);
        };
        area.appendChild(b);
      });
    }
  });

  var trilho = document.getElementById("trilho"), knob = document.getElementById("knob"), palco = document.getElementById("palco");
  var arrastando = false, x0 = 0, pos = 0, aberto = false;
  function max() { return trilho.clientWidth - knob.clientWidth - 10; }
  function abrir() {
    if (aberto) return; aberto = true;
    knob.style.transform = "translateX(" + max() + "px)";
    Convite.tocar();
    palco.classList.add("aberta");
    setTimeout(function () { Convite.petalas(60, ["#f4c6cf", "#e8a7b4", "#f9e1e5", "#e7cf98"]); }, 800);
    setTimeout(function () { document.body.classList.remove("travado"); palco.style.display = "none"; }, 2400);
  }
  knob.addEventListener("pointerdown", function (e) { if (aberto) return; arrastando = true; x0 = e.clientX - pos; knob.setPointerCapture(e.pointerId); knob.style.transition = "none"; });
  knob.addEventListener("pointermove", function (e) {
    if (!arrastando) return;
    pos = Math.max(0, Math.min(max(), e.clientX - x0));
    knob.style.transform = "translateX(" + pos + "px)";
    if (pos >= max() * .92) { arrastando = false; abrir(); }
  });
  function soltar() {
    if (!arrastando) return; arrastando = false;
    knob.style.transition = "transform .4s"; pos = 0; knob.style.transform = "translateX(0)";
  }
  knob.addEventListener("pointerup", soltar);
  knob.addEventListener("pointercancel", soltar);
  // acessibilidade: tocar/Enter no trilho também abre
  trilho.addEventListener("dblclick", abrir);
  trilho.tabIndex = 0;
  trilho.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") abrir(); });
});
