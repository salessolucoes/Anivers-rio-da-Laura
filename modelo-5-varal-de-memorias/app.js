document.addEventListener("DOMContentLoaded", function () {
  Convite.desafio({
    titulo: "Monte a foto",
    texto: "A foto da Laura caiu e se embaralhou. Toque em duas peças para trocá-las de lugar até montar a imagem.",
    sucesso: "Foto montada · agora é só revelar",
    pularApos: 12000,
    montar: function (area, ok, st) {
      area.className += " puzzle";
      var N = 3, ordem = [], sel = null, mov = 0;
      for (var i = 0; i < N * N; i++) ordem.push(i);
      do { ordem.sort(function () { return Math.random() - .5; }); } while (ordem.every(function (v, k) { return v === k; }));
      var pecas = ordem.map(function (v) {
        var b = document.createElement("button"); b.type = "button"; b.className = "peca";
        b.dataset.v = v;
        b.style.backgroundPosition = (v % N) * 50 + "% " + Math.floor(v / N) * 50 + "%";
        b.onclick = function () {
          if (area.classList.contains("feito")) return;
          if (!sel) { sel = b; b.classList.add("sel"); return; }
          if (sel === b) { b.classList.remove("sel"); sel = null; return; }
          var a = sel; sel.classList.remove("sel"); sel = null;
          var va = a.dataset.v, pa = a.style.backgroundPosition;
          a.dataset.v = b.dataset.v; a.style.backgroundPosition = b.style.backgroundPosition;
          b.dataset.v = va; b.style.backgroundPosition = pa;
          mov++;
          var certo = pecas.filter(function (x, k) { return +x.dataset.v === k; }).length;
          st(certo + " de 9 peças no lugar");
          if (certo === 9) { area.classList.add("feito"); ok(); }
        };
        area.appendChild(b); return b;
      });
      st(pecas.filter(function (x, k) { return +x.dataset.v === k; }).length + " de 9 peças no lugar");
    }
  });

  var C = window.CONVITE, $ = function (id) { return document.getElementById(id); };
  var intro = $("intro"), revelou = false;

  $("pg").addEventListener("click", function () {
    if (revelou) return; revelou = true;
    Convite.tocar();
    $("flash").classList.add("on");
    intro.classList.add("revelado");
  });
  $("seguir").addEventListener("click", function () {
    intro.classList.add("fora");
    document.body.classList.remove("travado");
    window.scrollTo(0, 0);
    Convite.petalas(50);
  });

  // luzinhas no varal
  document.querySelectorAll("svg.fio").forEach(function (s) {
    for (var i = 0; i < 9; i++) {
      var t = (i + .5) / 9, x = -2 + 104 * t, y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 26 + t * t * 6;
      var c = Convite.svgNS("ellipse", { cx: x, cy: y * .9 + 1.6, rx: .9, ry: 2.4, fill: i % 2 ? "#ffd27a" : "#ffb3c6", class: "luz" });
      c.style.animationDelay = (i * .25) + "s";
      c.style.filter = "drop-shadow(0 0 2px #ffd27a)";
      s.appendChild(c);
    }
  });

  var fotos = [
    { img: "foto1", rot: "O dia", tit: "Domingo", txt: "14 de fevereiro de 2027" },
    { img: "foto2", rot: "A hora", tit: "12h30", txt: "Festa de dia, com sol, flores e muita música" },
    { img: "foto3", rot: "O lugar", tit: C.local, txt: C.endereco },
    { img: "foto4", rot: "O look", tit: C.traje, txt: "Tons de rosé, nude, lilás e verde. Evite rosa-claro e branco." },
    { img: "rosas", rot: "O pedido", tit: "Vem comigo?", txt: "Confirme sua presença até " + C.confirmarAte + " ♡" }
  ];
  var modal = $("modal"), tm;
  document.querySelectorAll(".pola").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = fotos[+b.getAttribute("data-i")];
      $("m-img").src = "../assets/" + f.img + ".jpg";
      $("m-rot").textContent = f.rot; $("m-tit").textContent = f.tit; $("m-txt").textContent = f.txt;
      modal.classList.remove("virou"); modal.classList.add("on");
      clearTimeout(tm); tm = setTimeout(function () { modal.classList.add("virou"); }, 650);
    });
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.id === "fechar") { modal.classList.remove("on", "virou"); }
    else modal.classList.toggle("virou");
  });

  /* ---- cabine de fotos (tudo local, nada é enviado) ---- */
  var tela = $("cabTela"), video = $("cabVideo"), foto = $("cabFoto"), cont = $("cabCont"), bts = $("cabBts"), stream = null, blob = null;
  function botoes(lista) {
    bts.textContent = "";
    lista.forEach(function (b) { var e = document.createElement("button"); e.type = "button"; e.className = "cv-btn" + (b[2] ? " cv-btn-main" : ""); e.textContent = b[0]; e.onclick = b[1]; bts.appendChild(e); });
  }
  function parar() { if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } }
  function abrirCam() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { Convite.toast("Seu navegador não liberou a câmera."); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1080 }, height: { ideal: 1350 } }, audio: false }).then(function (s) {
      stream = s; video.srcObject = s; video.play();
      tela.classList.remove("pronta"); tela.classList.add("ao-vivo"); foto.hidden = true;
      botoes([["Tirar foto", disparar, true], ["Cancelar", function () { parar(); tela.classList.remove("ao-vivo"); botoes([["Abrir câmera", abrirCam, true]]); }]]);
    }).catch(function () { Convite.toast("Permita o acesso à câmera para usar a cabine."); });
  }
  function disparar() {
    var n = 3; bts.textContent = "";
    cont.textContent = n;
    var t = setInterval(function () {
      n--;
      if (n > 0) { cont.textContent = n; return; }
      clearInterval(t); cont.textContent = ""; cont.classList.remove("flash"); void cont.offsetWidth; cont.classList.add("flash");
      compor();
    }, 800);
  }
  function compor() {
    var W = 1080, H = 1500, P = 60, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var x = cv.getContext("2d");
    x.fillStyle = "#fffdf9"; x.fillRect(0, 0, W, H);
    var fw = W - 2 * P, fh = fw * 5 / 4, vw = video.videoWidth, vh = video.videoHeight;
    var esc = Math.max(fw / vw, fh / vh), sw = fw / esc, sh = fh / esc;
    x.save(); x.translate(P + fw, P); x.scale(-1, 1);
    x.drawImage(video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, fw, fh); x.restore();
    x.fillStyle = "#3a2a2e"; x.textAlign = "center"; x.font = "700 86px Caveat";
    x.fillText("Laura · 15 anos ♡", W / 2, P + fh + 130);
    x.font = "500 44px Caveat"; x.fillStyle = "#c6577a"; x.fillText("eu vou! · 14.02.2027", W / 2, P + fh + 200);
    parar(); tela.classList.remove("ao-vivo"); tela.classList.add("pronta");
    cv.toBlob(function (b) {
      blob = b; foto.src = URL.createObjectURL(b); foto.hidden = false;
      botoes([["Baixar foto", function () { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "eu-vou-laura-15.png"; document.body.appendChild(a); a.click(); a.remove(); }, true], ["Tirar outra", abrirCam]]);
    }, "image/png");
  }
  $("cabAbrir").addEventListener("click", abrirCam);
  window.addEventListener("pagehide", parar);
});
