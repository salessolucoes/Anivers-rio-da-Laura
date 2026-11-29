document.addEventListener("DOMContentLoaded", function () {
  Convite.desafio({
    titulo: "Raspe o ingresso",
    texto: "Só entra na estreia quem tem ingresso. Raspe a área dourada com o dedo.",
    sucesso: "Ingresso validado · sessão liberada",
    montar: function (area, ok, st) {
      area.className += " raspa";
      var tk = document.createElement("div"); tk.className = "raspa-tk";
      ["Admit one", "LAURA GLIS", "Estreia · 14 . 02 . 2027", "Fileira VIP · Assento seu"].forEach(function (t, i) {
        var e = document.createElement(i === 1 ? "b" : "span"); e.textContent = t; tk.appendChild(e);
      });
      area.appendChild(tk);
      var cv = document.createElement("canvas"); area.appendChild(cv);
      var W = area.clientWidth, H = area.clientHeight, r = devicePixelRatio || 1;
      cv.width = W * r; cv.height = H * r;
      var c = cv.getContext("2d"); c.scale(r, r);
      var g = c.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#9a7434"); g.addColorStop(.35, "#e9cf8f"); g.addColorStop(.6, "#b58b45"); g.addColorStop(1, "#f1dca2");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = "rgba(60,40,10,.55)"; c.font = "600 13px Montserrat, sans-serif"; c.textAlign = "center";
      c.fillText("R A S P E   A Q U I", W / 2, H / 2 + 5);
      c.globalCompositeOperation = "destination-out";
      var desenhando = false, n = 0, ultimo = null;
      function ponto(e) { var b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
      function risca(p) {
        c.lineWidth = 34; c.lineCap = "round"; c.beginPath();
        c.moveTo((ultimo || p)[0], (ultimo || p)[1]); c.lineTo(p[0], p[1]); c.stroke(); ultimo = p;
        if (++n % 8 === 0) {
          var d = c.getImageData(0, 0, cv.width, cv.height).data, z = 0, t = 0;
          for (var i = 3; i < d.length; i += 64) { t++; if (d[i] === 0) z++; }
          var pct = Math.round(z / t * 100);
          st("Raspado: " + Math.min(100, Math.round(pct / .55)) + "%");
          if (pct > 55) { cv.style.opacity = 0; ok(); }
        }
      }
      cv.addEventListener("pointerdown", function (e) { desenhando = true; ultimo = null; cv.setPointerCapture(e.pointerId); risca(ponto(e)); });
      cv.addEventListener("pointermove", function (e) { if (desenhando) risca(ponto(e)); });
      cv.addEventListener("pointerup", function () { desenhando = false; });
    },
    depois: function () {}
  });

  var $ = function (id) { return document.getElementById(id); };
  var filme = $("filme"), v1 = $("v1"), v2 = $("v2"), timers = [];

  // rolo de filme com as fotos
  var fotos = ["foto1", "foto2", "foto3", "foto4"], tr = $("trilho");
  for (var k = 0; k < 2; k++) fotos.forEach(function (f) {
    var i = document.createElement("img"); i.src = "../assets/" + f + ".jpg"; i.alt = ""; i.loading = "lazy"; tr.appendChild(i);
  });

  function em(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function mostra(id, on) { $(id).classList.toggle("vis", on); }

  function terminar() {
    timers.forEach(clearTimeout); timers = [];
    filme.classList.remove("on");
    document.body.classList.remove("travado");
    window.scrollTo(0, 0);
    setTimeout(function () { v1.pause(); v2.pause(); }, 1200);
  }

  function rodar() {
    timers.forEach(clearTimeout); timers = [];
    ["l1", "l2", "l3", "l4"].forEach(function (l) { mostra(l, false); });
    v1.classList.remove("vis"); v2.classList.remove("vis");
    document.body.classList.add("travado");
    filme.classList.add("on");
    v1.currentTime = 0; v2.currentTime = 0;
    v1.play().catch(function () {}); v1.classList.add("vis");
    em(500, function () { mostra("l1", true); });
    em(2500, function () { mostra("l1", false); });
    em(3000, function () { mostra("l2", true); });
    em(4800, function () { mostra("l2", false); v2.play().catch(function () {}); v2.classList.add("vis"); v1.classList.remove("vis"); });
    em(5600, function () { mostra("l3", true); Convite.petalas(45); });
    em(9000, function () { mostra("l3", false); });
    em(9400, function () { mostra("l4", true); });
    em(12300, function () { mostra("l4", false); });
    em(12800, terminar);
  }

  $("play").addEventListener("click", function () {
    Convite.tocar();
    $("intro").classList.add("fora");
    rodar();
  });
  $("pular").addEventListener("click", terminar);
  $("rever").addEventListener("click", function () { window.scrollTo(0, 0); rodar(); });
});
