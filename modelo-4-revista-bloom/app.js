document.addEventListener("DOMContentLoaded", function () {
  var $ = function (id) { return document.getElementById(id); };
  var rev = $("rev"), nav = $("nav"), pg = $("pg"), prog = $("prog"), intro = $("intro");
  var total = rev.children.length, timers = [];

  /* ---- intro paparazzi ---- */
  function flash(x, y, d) {
    timers.push(setTimeout(function () {
      var f = document.createElement("div"); f.className = "flash";
      f.style.left = x + "%"; f.style.top = y + "%"; intro.appendChild(f);
      requestAnimationFrame(function () { f.classList.add("on"); });
      setTimeout(function () { f.remove(); }, 600);
    }, d));
  }
  function em(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function fimIntro() {
    timers.forEach(clearTimeout); timers = [];
    intro.classList.add("fora");
    setTimeout(function () { intro.remove(); }, 1000);
  }
  function rodarIntro() {
    Convite.tocar();
    for (var i = 0; i < 14; i++) flash(10 + Math.random() * 80, 10 + Math.random() * 80, 200 + Math.random() * 4200);
    em(300, function () { $("l1").classList.add("on"); });
    em(2000, function () { $("l1").classList.remove("on"); });
    em(2500, function () { $("l2").classList.add("on"); });
    em(4100, function () { $("l2").classList.remove("on"); $("capaVoa").classList.add("on"); });
    em(5600, function () { var c = $("clarao"); c.classList.add("on"); });
    em(5900, fimIntro);
  }
  $("pularIntro").addEventListener("click", fimIntro);

  /* ---- desafio: quiz ---- */
  Convite.desafio({
    titulo: "Quiz da edição",
    texto: "Esta revista é exclusiva para quem conhece a Laura. Acerte as perguntas para liberar a capa.",
    sucesso: "Acesso liberado · boa leitura",
    montar: function (area, ok, st) {
      area.className += " quiz";
      var perguntas = [
        { q: "Quantos anos a Laura vai completar?", r: ["13", "15", "18"], c: 1 },
        { q: "Qual é a cor do tema da festa?", r: ["Azul", "Dourado", "Rosa"], c: 2 },
        { q: "A festa vai ser…", r: ["de dia", "à meia-noite", "na praia"], c: 0 }
      ];
      var i = 0;
      function mostrar() {
        area.textContent = "";
        var p = perguntas[i];
        var n = document.createElement("small"); n.textContent = "Pergunta " + (i + 1) + " de " + perguntas.length; area.appendChild(n);
        var h = document.createElement("h3"); h.textContent = p.q; area.appendChild(h);
        p.r.forEach(function (txt, k) {
          var b = document.createElement("button"); b.type = "button"; b.textContent = txt;
          b.onclick = function () {
            if (k === p.c) {
              b.classList.add("certa"); st("Resposta certa");
              setTimeout(function () { i++; if (i < perguntas.length) { st(""); mostrar(); } else ok(); }, 600);
            } else { b.classList.add("errada", "treme"); st("Quase! Tente outra opção"); }
          };
          area.appendChild(b);
        });
      }
      mostrar();
    },
    depois: rodarIntro
  });

  /* ---- navegação ---- */
  function atual() { return Math.round(rev.scrollLeft / rev.clientWidth); }
  function ir(i) { rev.scrollTo({ left: Math.max(0, Math.min(total - 1, i)) * rev.clientWidth, behavior: "smooth" }); }
  function atualizar() {
    var i = atual();
    pg.textContent = (i + 1) + " / " + total;
    prog.style.width = (i / (total - 1) * 100) + "%";
    nav.classList.toggle("na-capa", i === 0);
  }
  rev.addEventListener("scroll", atualizar, { passive: true });
  $("abrir").addEventListener("click", function () { Convite.petalas(40); ir(1); });
  $("ant").addEventListener("click", function () { ir(atual() - 1); });
  $("prox").addEventListener("click", function () { ir(atual() + 1); });
  $("sumario").addEventListener("click", function (e) { var b = e.target.closest("[data-ir]"); if (b) ir(+b.getAttribute("data-ir")); });
  document.addEventListener("keydown", function (e) {
    if (e.target.matches("input,textarea,select")) return;
    if (e.key === "ArrowRight") ir(atual() + 1);
    if (e.key === "ArrowLeft") ir(atual() - 1);
  });
  atualizar();
});
