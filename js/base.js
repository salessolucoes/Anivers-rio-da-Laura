/* =====================================================
   Base comum dos convites — Sales Soluções
   Segurança: nada digitado pelo convidado vai para innerHTML;
   tudo é criado com createElement/textContent. Sem servidor, sem chaves.
   ===================================================== */
(function () {
  "use strict";
  var C = window.CONVITE;
  if (!C) return;

  /* ---------- utilidades ---------- */
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function svgNS(tag, attrs) {
    var e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function limpar(s, max) {
    return String(s || "").replace(/[\u0000-\u001f<>{}\[\]\\]/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 120);
  }
  function brl(v) { return "R$ " + Number(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function abrirWhats(msg) {
    var num = String(C.whatsapp).replace(/\D/g, "");
    var w = window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    if (w) w.opener = null;
  }
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("cv-laura-" + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("cv-laura-" + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("cv-laura-" + k); } catch (e) {} }
  };
  function css(nome, padrao) { var v = getComputedStyle(document.body).getPropertyValue(nome).trim(); return v || padrao; }

  var toastEl, toastT;
  function toast(t) {
    if (!toastEl) { toastEl = el("div", "cv-toast"); toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }
  function copiar(txt, msg) {
    function ok() { toast(msg || "Copiado!"); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
    function fallback() { var t = el("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); ok(); } catch (e) {} t.remove(); }
  }

  /* ---------- ícones de traço fino ---------- */
  var ICONES = {
    pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z M12 12.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z",
    rota: "M3 11 21 3l-8 18-2-8-8-2Z",
    agenda: "M4 6h16v15H4Z M4 10h16 M8 3v5 M16 3v5",
    perfume: "M9 3h6v3H9Z M10 6v2 M14 6v2 M6 12a6 6 0 0 1 12 0v9H6Z M9 15h6",
    batom: "M9 21h6V11H9Z M10 11V6l4-3v8 M8 21h8",
    bolsa: "M5 9h14l-1 12H6Z M9 9V7a3 3 0 0 1 6 0v2",
    joia: "M6 3h12l3 6-9 12L3 9Z M3 9h18 M9 3l3 6 3-6 M12 9v12",
    skincare: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5",
    livro: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2Z M4 21V5 M8 7h8",
    presente: "M4 10h16v11H4Z M3 7h18v3H3Z M12 7v14 M12 7S10 3 8 3.5 7 7 12 7Zm0 0s2-4 4-3.5S17 7 12 7Z",
    coracao: "M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11Z",
    nota: "M9 18V5l11-2v13 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    check: "M5 12l5 5L20 7",
    flor: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z M12 10c-1.5-3-1-6 0-7 1 1 1.5 4 0 7Zm0 4c1.5 3 1 6 0 7-1-1-1.5-4 0-7Zm-2-2c-3 1.5-6 1-7 0 1-1 4-1.5 7 0Zm4 0c3-1.5 6-1 7 0-1 1-4 1.5-7 0Z",
    ticket: "M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v3h18v-3a2 2 0 0 1 0-4 2 2 0 0 1 0-4V5H3Z M14 5v14",
    camera: "M4 8h3l2-3h6l2 3h3v12H4Z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    aviao: "M10.5 21 13 14l7-1c1.5-.2 1.5-2.3 0-2.5l-7-1-2.5-7H9l1 7-5 1-2-2H2l1 4-1 4h1l2-2 5 1-1 7Z",
    celular: "M7 2h10v20H7Z M11 18h2",
    sacola: "M5 8h14l-1.2 13H6.2Z M9 8V6a3 3 0 0 1 6 0v2",
    x: "M6 6l12 12M18 6 6 18",
    compartilhar: "M12 3v12 M8 7l4-4 4 4 M5 12v8h14v-8",
    copiar: "M8 8h12v12H8Z M4 16V4h12",
    download: "M12 3v12 M7 10l5 5 5-5 M5 20h14",
    pix: "M12 3 21 12 12 21 3 12Z M8.5 12 12 8.5 15.5 12 12 15.5Z",
    relogio: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2",
    mais: "M12 5v14M5 12h14",
    seta: "M5 12h14M13 6l6 6-6 6"
  };
  function icone(nome, cls) {
    var s = svgNS("svg", { viewBox: "0 0 24 24", class: "cv-ic " + (cls || ""), "aria-hidden": "true" });
    s.appendChild(svgNS("path", { d: ICONES[nome] || ICONES.presente }));
    return s;
  }
  function comIcone(tag, cls, nome, txt) { var e = el(tag, cls); e.appendChild(icone(nome)); e.appendChild(el("span", null, txt)); return e; }
  function botao(cls, nome, txt) { var b = nome ? comIcone("button", cls, nome, txt) : el("button", cls, txt); b.type = "button"; return b; }

  /* ---------- convidado personalizado (?para=Nome&qtd=3) ---------- */
  var params = new URLSearchParams(location.search);
  var CONVIDADO = limpar(params.get("para"), 40);
  var MAXP = Math.max(1, Math.min(10, parseInt(params.get("qtd"), 10) || C.maxPessoasPadrao || 2));

  function preencher() {
    document.querySelectorAll("[data-c]").forEach(function (n) {
      var v = C[n.getAttribute("data-c")];
      if (v != null) n.textContent = v;
    });
    document.querySelectorAll("[data-para]").forEach(function (n) {
      if (CONVIDADO) n.textContent = n.getAttribute("data-para").replace("{nome}", CONVIDADO);
      else if (n.hasAttribute("data-sem")) n.textContent = n.getAttribute("data-sem");
      else n.hidden = true;
    });
  }

  /* ---------- contagem regressiva ---------- */
  function contagem(box) {
    var alvo = new Date(C.dataISO).getTime();
    var nomes = ["dias", "horas", "min", "seg"], nums = [];
    var wrap = el("div", "cv-count");
    nomes.forEach(function (n) {
      var u = el("div", "cv-count-u"), b = el("b", null, "00");
      nums.push(b); u.appendChild(b); u.appendChild(el("span", null, n)); wrap.appendChild(u);
    });
    box.appendChild(wrap);
    function tick() {
      var d = Math.max(0, alvo - Date.now());
      [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60]
        .forEach(function (x, i) { var t = String(x).padStart(2, "0"); if (nums[i].textContent !== t) { nums[i].textContent = t; nums[i].classList.remove("tic"); void nums[i].offsetWidth; nums[i].classList.add("tic"); } });
      if (d === 0) { wrap.replaceWith(el("p", "cv-count-fim", "É hoje!")); clearInterval(t); }
    }
    tick(); var t = setInterval(tick, 1000);
  }

  /* ---------- local ---------- */
  function ics() {
    var ini = new Date(C.dataISO), fim = new Date(ini.getTime() + 6 * 36e5);
    function f(d) { return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"; }
    var txt = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sales Solucoes//Convite//PT", "BEGIN:VEVENT",
      "UID:" + ini.getTime() + "@convite", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(ini), "DTEND:" + f(fim),
      "SUMMARY:15 anos de " + C.nome, "LOCATION:" + C.local + " - " + C.endereco,
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Amanhã: 15 anos de " + C.nome, "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    baixar(new Blob([txt], { type: "text/calendar" }), "15-anos-" + C.primeiroNome.toLowerCase() + ".ics");
  }
  function baixar(blob, nome) {
    var a = el("a"); a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function local(box) {
    box.appendChild(el("h4", "cv-local-nome", C.local));
    box.appendChild(el("p", "cv-local-end", C.endereco));
    var q = encodeURIComponent(C.local + ", " + C.endereco);
    var bt = el("div", "cv-btns");
    [["pin", "Google Maps", "https://www.google.com/maps/search/?api=1&query=" + q],
     ["rota", "Waze", "https://waze.com/ul?q=" + q]].forEach(function (b) {
      var a = comIcone("a", "cv-btn", b[0], b[1]); a.href = b[2]; a.target = "_blank"; a.rel = "noopener noreferrer";
      bt.appendChild(a);
    });
    var ag = botao("cv-btn", "agenda", "Lembrete na agenda"); ag.onclick = ics; bt.appendChild(ag);
    box.appendChild(bt);
  }

  /* ---------- cronograma ---------- */
  function cronograma(box) {
    var ol = el("ol", "cv-crono");
    C.cronograma.forEach(function (c) {
      var li = el("li", "cv-crono-i rv");
      li.appendChild(el("span", "cv-crono-h", c.hora));
      var d = el("div"); d.appendChild(el("b", null, c.titulo)); d.appendChild(el("p", null, c.desc));
      li.appendChild(d); ol.appendChild(li);
    });
    box.appendChild(ol);
    box.appendChild(el("p", "cv-obs", "Horários previstos, podem variar um pouquinho."));
  }

  /* ---------- perguntas frequentes ---------- */
  function faq(box) {
    C.faq.forEach(function (f) {
      var d = el("details", "cv-faq"), s = el("summary");
      s.appendChild(el("span", null, f.p)); s.appendChild(icone("mais"));
      d.appendChild(s); d.appendChild(el("p", null, f.r)); box.appendChild(d);
    });
  }

  /* ---------- compartilhar ---------- */
  function compartilhar(box) {
    var b = botao("cv-btn", "compartilhar", "Compartilhar convite");
    b.onclick = function () {
      var url = location.origin + location.pathname; // sem o nome do convidado
      if (navigator.share) navigator.share({ title: "15 anos de " + C.nome, text: "Você está convidado(a) para os 15 anos de " + C.nome + "!", url: url }).catch(function () {});
      else copiar(url, "Link copiado!");
    };
    box.appendChild(b);
  }

  /* ---------- dress code ---------- */
  function croqui(cor, tipo) {
    var s = svgNS("svg", { viewBox: "0 0 60 150", class: "cv-look" });
    var lin = { stroke: "#6b4a50", "stroke-width": ".8", "stroke-linejoin": "round", "stroke-linecap": "round" };
    function p(d, extra) { var a = { d: d }; for (var k in lin) a[k] = lin[k]; for (k in extra) a[k] = extra[k]; s.appendChild(svgNS("path", a)); }
    p("M30 6c3 0 5 2.6 5 6s-2 7-5 7-5-3.6-5-7 2-6 5-6Z", { fill: "none" });
    p("M28 19v4M32 19v4", { fill: "none" });
    if (tipo === "v") {
      p("M24 24c4 2 8 2 12 0l2 18c-2 2-14 2-16 0Z", { fill: cor });
      p("M22 42c-3 30-10 62-14 100 14 4 30 4 44 0-4-38-11-70-14-100-5 2-11 2-16 0Z", { fill: cor, "fill-opacity": ".85" });
      p("M30 44c-1 30-3 62-6 98M33 44c2 30 6 62 10 98", { fill: "none", "stroke-opacity": ".35" });
      p("M24 25c-4 6-5 14-6 22M36 25c4 6 5 14 6 22", { fill: "none" });
    } else {
      p("M20 26c6-3 14-3 20 0l1 46H19Z", { fill: cor });
      p("M27 25l3 18 3-18", { fill: "#fff" });
      p("M30 43v29", { fill: "none", "stroke-opacity": ".4" });
      p("M20 72h20l-2 70h-6l-2-58-2 58h-6Z", { fill: "#4b3a3d" });
      p("M20 27c-3 10-4 26-4 40M40 27c3 10 4 26 4 40", { fill: "none" });
    }
    return s;
  }
  function dresscode(box) {
    box.appendChild(el("h4", "cv-traje", C.traje));
    var looks = el("div", "cv-looks"), cs = C.trajeCores;
    looks.appendChild(croqui(cs[0].cor, "v")); looks.appendChild(croqui(cs[3].cor, "t"));
    looks.appendChild(croqui(cs[2].cor, "v")); looks.appendChild(croqui(cs[4].cor, "t"));
    box.appendChild(looks);
    var sw = el("div", "cv-chips");
    cs.forEach(function (c, i) {
      var d = el("div", "cv-chip");
      var cor = el("span", "cv-chip-cor"); cor.style.background = c.cor;
      d.appendChild(cor); d.appendChild(el("b", null, c.nome)); d.appendChild(el("small", null, "15-" + (1500 + i * 37) + " TCX"));
      sw.appendChild(d);
    });
    box.appendChild(sw);
    box.appendChild(el("p", "cv-traje-dica", C.trajeDica));
  }

  /* ---------- QR Code (biblioteca local js/vendor/qrcode.js) ---------- */
  function qrMatriz(txt) {
    if (!window.qrcode) return null;
    var q = window.qrcode(0, "M"); q.addData(txt); q.make(); return q;
  }
  function qrSVG(txt, cor) {
    var q = qrMatriz(txt); if (!q) return el("p", "cv-obs", "QR indisponível");
    var n = q.getModuleCount(), d = "";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) d += "M" + c + " " + r + "h1v1h-1z";
    var s = svgNS("svg", { viewBox: "-2 -2 " + (n + 4) + " " + (n + 4), class: "cv-qr", "shape-rendering": "crispEdges" });
    s.appendChild(svgNS("rect", { x: -2, y: -2, width: n + 4, height: n + 4, fill: "#fff" }));
    s.appendChild(svgNS("path", { d: d, fill: cor || "#2b1a1f" }));
    return s;
  }
  function qrCanvas(ctx, txt, x, y, tam, cor) {
    var q = qrMatriz(txt); if (!q) return;
    var n = q.getModuleCount(), m = tam / n;
    ctx.fillStyle = cor;
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect(Math.floor(x + c * m), Math.floor(y + r * m), Math.ceil(m), Math.ceil(m));
  }

  /* ---------- Pix "copia e cola" (padrão BR Code do Banco Central) ---------- */
  function semAcento(s, max) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 ]/g, "").toUpperCase().slice(0, max); }
  function tlv(id, v) { return id + String(v.length).padStart(2, "0") + v; }
  function crc16(s) {
    var crc = 0xFFFF;
    for (var i = 0; i < s.length; i++) {
      crc ^= s.charCodeAt(i) << 8;
      for (var j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }
  function pixPayload(valor) {
    var chave = C.pix || "00000000000";
    var p = tlv("00", "01") + tlv("26", tlv("00", "br.gov.bcb.pix") + tlv("01", chave)) +
      tlv("52", "0000") + tlv("53", "986") + (valor > 0 ? tlv("54", valor.toFixed(2)) : "") +
      tlv("58", "BR") + tlv("59", semAcento(C.pixNome || C.nome, 25)) + tlv("60", semAcento(C.pixCidade || "BRASIL", 15)) +
      tlv("62", tlv("05", "LAURA15")) + "6304";
    return p + crc16(p);
  }

  /* ---------- confirmação de presença + ingresso ---------- */
  function rsvp(box) {
    var salvo = store.get("rsvp");
    if (salvo) return sucessoRSVP(box, salvo);
    var f = el("form", "cv-rsvp"); f.noValidate = true; f.setAttribute("autocomplete", "off");
    if (CONVIDADO) f.appendChild(el("p", "cv-rsvp-para", "Convite para " + CONVIDADO + (MAXP > 1 ? " · até " + MAXP + " pessoas" : " · individual")));
    function campo(lbl, inp, pai) { var l = el("label", "cv-campo"); l.appendChild(el("span", null, lbl)); l.appendChild(inp); (pai || f).appendChild(l); return inp; }

    var vai = el("div", "cv-opcoes"), escolha = "sim";
    var nome = el("input"); nome.maxLength = 60; nome.placeholder = "Seu nome completo"; nome.value = CONVIDADO && !/^fam[ií]lia/i.test(CONVIDADO) ? CONVIDADO : "";
    campo("Seu nome", nome);
    [["sim", "Estarei presente"], ["nao", "Não poderei ir"]].forEach(function (op, i) {
      var b = botao("cv-op" + (i === 0 ? " on" : ""), null, op[1]);
      b.onclick = function () { escolha = op[0]; vai.querySelectorAll(".cv-op").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); extra.hidden = escolha !== "sim"; };
      vai.appendChild(b);
    });
    f.appendChild(vai);

    var extra = el("div", "cv-rsvp-extra"); f.appendChild(extra);
    var qtd = el("select");
    for (var i = 1; i <= MAXP; i++) { var o = el("option", null, i === 1 ? "Só eu" : i + " pessoas (eu + " + (i - 1) + ")"); o.value = i; qtd.appendChild(o); }
    if (MAXP > 1) campo("Quantas pessoas no total", qtd, extra);
    var acomp = el("div", "cv-acomp"); extra.appendChild(acomp);
    var nomesAc = [];
    function montarAcomp() {
      acomp.textContent = ""; nomesAc = [];
      for (var k = 1; k < +qtd.value; k++) { var a = el("input"); a.maxLength = 60; a.placeholder = "Nome do acompanhante " + k; nomesAc.push(campo("Acompanhante " + k, a, acomp)); }
    }
    qtd.onchange = montarAcomp;
    var musica = el("input"); musica.maxLength = 80; musica.placeholder = "Ex.: a música que te faz dançar";
    campo("Música que não pode faltar (opcional)", musica, extra);

    var msg = el("textarea"); msg.maxLength = 220; msg.rows = 2; msg.placeholder = "Deixe um recadinho para a " + C.primeiroNome;
    campo("Recado (opcional)", msg);
    var erro = el("p", "cv-erro"); erro.setAttribute("aria-live", "polite"); f.appendChild(erro);
    var env = el("button", "cv-btn cv-btn-main", "Confirmar resposta"); env.type = "submit"; f.appendChild(env);
    f.appendChild(el("p", "cv-obs", "Confirme até " + C.confirmarAte + ". A resposta é enviada pelo WhatsApp."));

    f.onsubmit = function (e) {
      e.preventDefault();
      var n = limpar(nome.value, 60);
      if (n.length < 3) { erro.textContent = "Digite seu nome, por favor."; nome.focus(); return; }
      var acs = nomesAc.map(function (x) { return limpar(x.value, 60); }).filter(Boolean);
      var dados = { nome: n, vai: escolha === "sim", pessoas: escolha === "sim" ? +qtd.value : 0, acompanhantes: acs, musica: limpar(musica.value, 80), recado: limpar(msg.value, 220) };
      var t = dados.vai
        ? "Olá! Confirmo presença nos 15 anos da " + C.nome + ".\nNome: " + n + "\nTotal de pessoas: " + dados.pessoas +
          (acs.length ? "\nAcompanhantes: " + acs.join(", ") : "") + (dados.musica ? "\nMúsica pedida: " + dados.musica : "")
        : "Olá! Infelizmente não poderei ir aos 15 anos da " + C.nome + ".\nNome: " + n;
      if (dados.recado) t += "\nRecado: " + dados.recado;
      abrirWhats(t);
      store.set("rsvp", dados);
      box.textContent = ""; sucessoRSVP(box, dados);
      if (dados.vai && window.Convite) Convite.petalas(90, ["#f4b6c2", "#e7cf98", "#fbe1e6", "#e58fa7", "#d8b26e"]);
    };
    box.appendChild(f);
  }
  function sucessoRSVP(box, d) {
    var w = el("div", "cv-ok");
    w.appendChild(el("span", "cv-ok-ic")).appendChild(icone(d.vai ? "check" : "coracao"));
    w.appendChild(el("h4", null, d.vai ? "Presença confirmada!" : "Resposta enviada"));
    w.appendChild(el("p", null, d.vai ? "Obrigada, " + d.nome.split(" ")[0] + "! Seu ingresso está pronto. Salve no celular e mostre na entrada." : "Obrigada por avisar, " + d.nome.split(" ")[0] + ". Você vai fazer falta!"));
    if (d.vai) {
      var prev = el("img", "cv-ing-prev"); prev.alt = "Seu ingresso"; w.appendChild(prev);
      var dl = botao("cv-btn cv-btn-main", "download", "Baixar meu ingresso"); w.appendChild(dl);
      gerarIngresso(d, function (blob) {
        prev.src = URL.createObjectURL(blob);
        dl.onclick = function () { baixar(blob, "ingresso-15-anos-" + semAcento(d.nome, 20).toLowerCase().replace(/ /g, "-") + ".png"); };
      });
    }
    var ed = botao("cv-link", null, "Alterar minha resposta");
    ed.onclick = function () { store.del("rsvp"); box.textContent = ""; rsvp(box); };
    w.appendChild(ed);
    box.appendChild(w);
  }
  function gerarIngresso(d, cb) {
    var W = 1080, H = 1620, cv = el("canvas"); cv.width = W; cv.height = H;
    var x = cv.getContext("2d");
    var cor = css("--ing-cor", css("--cor", "#c9798e")), ouro = css("--cor2", "#b8925a");
    var fundo1 = css("--ing-f1", "#fffaf7"), fundo2 = css("--ing-f2", "#f6dfe4"), tx = css("--ing-tx", "#4a2f36");
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
      var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, fundo1); g.addColorStop(1, fundo2);
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = ouro; x.lineWidth = 3; x.strokeRect(40, 40, W - 80, H - 80);
      x.lineWidth = 1; x.strokeRect(56, 56, W - 112, H - 112);
      x.textAlign = "center"; x.fillStyle = ouro;
      x.font = "500 26px Montserrat"; espacado(x, "INGRESSO · CONVITE INDIVIDUAL", W / 2, 150, 8);
      x.fillStyle = cor; x.font = "190px 'Pinyon Script'"; x.fillText(C.primeiroNome, W / 2, 380);
      x.fillStyle = tx; x.font = "500 40px 'Playfair Display'"; espacado(x, "GLIS · 15 ANOS", W / 2, 460, 14);
      x.strokeStyle = ouro; x.beginPath(); x.moveTo(340, 520); x.lineTo(740, 520); x.stroke();
      x.fillStyle = ouro; x.save(); x.translate(W / 2, 520); x.rotate(Math.PI / 4); x.fillRect(-8, -8, 16, 16); x.restore();
      x.fillStyle = tx; x.font = "500 24px Montserrat"; espacado(x, "CONVIDADO(A)", W / 2, 610, 6);
      x.font = "italic 500 " + (d.nome.length > 22 ? 52 : 66) + "px 'Playfair Display'"; x.fillText(d.nome, W / 2, 690);
      var y = 750;
      if (d.acompanhantes && d.acompanhantes.length) {
        x.font = "400 30px 'Cormorant Garamond'";
        x.fillText("com " + d.acompanhantes.slice(0, 4).join(", "), W / 2, y, W - 200); y += 40;
      }
      x.font = "500 26px Montserrat"; x.fillStyle = cor;
      espacado(x, d.pessoas + (d.pessoas > 1 ? " PESSOAS" : " PESSOA"), W / 2, y + 20, 6);
      var cols = [["DATA", "14.02.2027"], ["HORÁRIO", "12h30"], ["LOCAL", C.local]];
      cols.forEach(function (c, i) {
        var cx = 230 + i * 310; x.fillStyle = ouro; x.font = "500 22px Montserrat"; espacado(x, c[0], cx, 920, 5);
        x.fillStyle = tx; x.font = "600 38px 'Playfair Display'"; x.fillText(c[1], cx, 975, 290);
      });
      // picote
      x.setLineDash([14, 12]); x.strokeStyle = ouro; x.lineWidth = 2; x.beginPath(); x.moveTo(90, 1050); x.lineTo(W - 90, 1050); x.stroke(); x.setLineDash([]);
      x.fillStyle = fundo2; [40, W - 40].forEach(function (cx) { x.beginPath(); x.arc(cx, 1050, 34, 0, 7); x.fill(); });
      x.fillStyle = "#fff"; roundRect(x, W / 2 - 175, 1100, 350, 350, 24); x.fill();
      qrCanvas(x, "15 ANOS LAURA GLIS | " + d.nome + " | " + d.pessoas + " pessoa(s)" + (d.acompanhantes.length ? " | " + d.acompanhantes.join(", ") : ""), W / 2 - 145, 1130, 290, "#2b1a1f");
      x.fillStyle = tx; x.font = "500 24px Montserrat"; espacado(x, "APRESENTE NA ENTRADA", W / 2, 1510, 6);
      x.globalAlpha = .55; x.font = "400 20px Montserrat"; x.fillText("Sales Soluções · convite digital", W / 2, 1555); x.globalAlpha = 1;
      cv.toBlob(cb, "image/png");
    });
  }
  function espacado(x, t, cx, y, sp) {
    var w = 0, i; for (i = 0; i < t.length; i++) w += x.measureText(t[i]).width + sp; w -= sp;
    var px = cx - w / 2, al = x.textAlign; x.textAlign = "left";
    for (i = 0; i < t.length; i++) { x.fillText(t[i], px, y); px += x.measureText(t[i]).width + sp; }
    x.textAlign = al;
  }
  function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }

  /* ---------- lista de presentes: vitrine + sacola + Pix ---------- */
  var sacola = store.get("sacola") || [], livre = 0, sacBtn, sacCount, sacTotal, gaveta;
  function itemPorId(id) { return C.presentes.filter(function (p) { return p.id === id; })[0]; }
  function totalSacola() { return sacola.reduce(function (s, id) { var p = itemPorId(id); return s + (p ? p.valor : 0); }, 0) + livre; }
  function atualizarSacola() {
    sacola = sacola.filter(itemPorId); store.set("sacola", sacola);
    var n = sacola.length + (livre > 0 ? 1 : 0);
    if (sacBtn) { sacBtn.classList.toggle("on", n > 0); sacCount.textContent = n; sacTotal.textContent = brl(totalSacola()); }
    document.querySelectorAll(".cv-gift").forEach(function (c) {
      var na = sacola.indexOf(c.getAttribute("data-id")) > -1;
      c.classList.toggle("na", na);
      var b = c.querySelector(".cv-gift-bt span"); if (b) b.textContent = na ? "Na sacola" : "Presentear";
    });
  }
  function presentes(box) {
    var topo = el("div", "cv-loja-topo");
    topo.appendChild(el("p", "cv-pres-intro", "Sua presença é o maior presente. Mas, se quiser mimar a " + C.primeiroNome + ", escolha na vitrine, monte sua sacola e presenteie por Pix ou levando no dia."));
    box.appendChild(topo);
    var cats = ["Todos"]; C.presentes.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    var filtros = el("div", "cv-filtros"), grade = el("div", "cv-loja");
    cats.forEach(function (c, i) {
      var b = botao("cv-filtro" + (i === 0 ? " on" : ""), null, c);
      b.onclick = function () {
        filtros.querySelectorAll(".cv-filtro").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on");
        grade.querySelectorAll(".cv-gift").forEach(function (g) { g.hidden = c !== "Todos" && g.getAttribute("data-cat") !== c; });
      };
      filtros.appendChild(b);
    });
    box.appendChild(filtros);
    C.presentes.forEach(function (p) {
      var c = el("article", "cv-gift"); c.setAttribute("data-id", p.id); c.setAttribute("data-cat", p.cat);
      var ic = el("div", "cv-gift-ic"); ic.appendChild(icone(p.icone)); c.appendChild(ic);
      c.appendChild(el("small", null, p.cat));
      c.appendChild(el("h5", null, p.nome));
      c.appendChild(el("p", null, p.desc));
      c.appendChild(el("strong", null, brl(p.valor)));
      var b = botao("cv-gift-bt", "sacola", "Presentear");
      b.onclick = function () {
        var i = sacola.indexOf(p.id);
        if (i > -1) sacola.splice(i, 1); else { sacola.push(p.id); toast(p.nome + " foi para a sacola"); }
        atualizarSacola();
      };
      c.appendChild(b); grade.appendChild(c);
    });
    box.appendChild(grade);
    // mostra 4 primeiro; o resto com "ver todos"
    var extras = [].slice.call(grade.children).slice(4);
    if (extras.length) {
      extras.forEach(function (g) { g.classList.add("cv-oculto"); });
      var mais = botao("cv-btn cv-mais", null, "Ver todos os " + C.presentes.length + " presentes");
      mais.onclick = function () { extras.forEach(function (g) { g.classList.remove("cv-oculto"); }); mais.remove(); };
      box.appendChild(mais);
      filtros.addEventListener("click", function () { if (mais.isConnected) { extras.forEach(function (g) { g.classList.remove("cv-oculto"); }); mais.remove(); } });
    }
    var lv = el("div", "cv-livre");
    lv.appendChild(el("span", null, "Prefere um valor livre?"));
    var inp = el("input"); inp.type = "number"; inp.min = "1"; inp.max = "5000"; inp.inputMode = "decimal"; inp.placeholder = "R$ 0,00";
    inp.oninput = function () { livre = Math.max(0, Math.min(5000, Math.round((parseFloat(inp.value) || 0) * 100) / 100)); atualizarSacola(); };
    lv.appendChild(inp); box.appendChild(lv);
    criarSacola(); atualizarSacola();
  }
  function criarSacola() {
    if (sacBtn) return;
    sacBtn = el("button", "cv-sac-bt"); sacBtn.type = "button"; sacBtn.setAttribute("aria-label", "Abrir sacola de presentes");
    sacBtn.appendChild(icone("sacola")); sacCount = el("b", "cv-sac-n", "0"); sacBtn.appendChild(sacCount);
    sacTotal = el("span", null, "R$ 0"); sacBtn.appendChild(sacTotal);
    sacBtn.onclick = abrirGaveta; document.body.appendChild(sacBtn);
  }
  function abrirGaveta() {
    if (gaveta) gaveta.remove();
    gaveta = el("div", "cv-gav"); var p = el("div", "cv-gav-p"); gaveta.appendChild(p);
    gaveta.onclick = function (e) { if (e.target === gaveta) fechar(); };
    function fechar() { gaveta.classList.remove("on"); setTimeout(function () { gaveta && gaveta.remove(); gaveta = null; }, 400); }
    var x = botao("cv-gav-x", "x", ""); x.setAttribute("aria-label", "Fechar"); x.onclick = fechar; p.appendChild(x);
    function etapa1() {
      p.textContent = ""; p.appendChild(x);
      p.appendChild(el("small", "cv-gav-rot", "Sua sacola"));
      p.appendChild(el("h4", null, "Presentes para a " + C.primeiroNome));
      var ul = el("ul", "cv-gav-lista");
      sacola.forEach(function (id) {
        var it = itemPorId(id), li = el("li");
        li.appendChild(icone(it.icone)); li.appendChild(el("span", null, it.nome)); li.appendChild(el("b", null, brl(it.valor)));
        var rm = botao("cv-rm", "x", ""); rm.setAttribute("aria-label", "Remover " + it.nome);
        rm.onclick = function () { sacola.splice(sacola.indexOf(id), 1); atualizarSacola(); if (!sacola.length && !livre) fechar(); else etapa1(); };
        li.appendChild(rm); ul.appendChild(li);
      });
      if (livre > 0) { var li = el("li"); li.appendChild(icone("coracao")); li.appendChild(el("span", null, "Valor livre")); li.appendChild(el("b", null, brl(livre))); ul.appendChild(li); }
      p.appendChild(ul);
      var tot = el("div", "cv-gav-tot"); tot.appendChild(el("span", null, "Total")); tot.appendChild(el("b", null, brl(totalSacola()))); p.appendChild(tot);
      var nome = el("input"); nome.maxLength = 60; nome.placeholder = "Seu nome"; nome.value = CONVIDADO;
      var cartao = el("textarea"); cartao.maxLength = 200; cartao.rows = 2; cartao.placeholder = "Escreva um cartãozinho para a " + C.primeiroNome + " (opcional)";
      [["De", nome], ["Cartão", cartao]].forEach(function (c) { var l = el("label", "cv-campo"); l.appendChild(el("span", null, c[0])); l.appendChild(c[1]); p.appendChild(l); });
      var erro = el("p", "cv-erro"); p.appendChild(erro);
      function quem() { var n = limpar(nome.value, 60); if (n.length < 2) { erro.textContent = "Digite seu nome para a Laura saber quem presenteou."; nome.focus(); return null; } return n; }
      function lista() { return sacola.map(function (id) { return "• " + itemPorId(id).nome + " (" + brl(itemPorId(id).valor) + ")"; }).concat(livre > 0 ? ["• Valor livre (" + brl(livre) + ")"] : []).join("\n"); }
      var bp = botao("cv-btn cv-btn-main", "pix", "Presentear via Pix");
      bp.onclick = function () { var n = quem(); if (n) etapaPix(n, limpar(cartao.value, 200), lista()); };
      var bl = botao("cv-btn", "presente", "Vou comprar e levar no dia");
      bl.onclick = function () {
        var n = quem(); if (!n) return;
        abrirWhats("Olá! Sou " + n + " e vou levar no dia este presente para a " + C.nome + ":\n" + lista() + (cartao.value ? "\nCartão: " + limpar(cartao.value, 200) : ""));
        sacola = []; livre = 0; atualizarSacola(); fechar(); toast("Obrigada pelo carinho!");
      };
      p.appendChild(bp); p.appendChild(bl);
    }
    function etapaPix(n, cartao, lista) {
      var v = totalSacola(), code = pixPayload(v);
      p.textContent = ""; p.appendChild(x);
      p.appendChild(el("small", "cv-gav-rot", "Pagamento via Pix"));
      p.appendChild(el("h4", null, brl(v)));
      if (!C.pix) p.appendChild(el("p", "cv-demo", "Modo demonstração: a chave Pix real será configurada pela família."));
      var qr = el("div", "cv-gav-qr"); qr.appendChild(qrSVG(code)); p.appendChild(qr);
      p.appendChild(el("p", "cv-obs", "Abra o app do seu banco › Pix › Ler QR Code. Ou copie o código abaixo."));
      var cp = botao("cv-btn", "copiar", "Copiar Pix copia e cola"); cp.onclick = function () { copiar(code, "Código Pix copiado!"); }; p.appendChild(cp);
      var av = botao("cv-btn cv-btn-main", "check", "Já fiz o Pix · avisar a " + C.primeiroNome);
      av.onclick = function () {
        abrirWhats("Olá! Sou " + n + " e enviei um presente via Pix de " + brl(v) + " para a " + C.nome + ":\n" + lista() + (cartao ? "\nCartão: " + cartao : ""));
        sacola = []; livre = 0; atualizarSacola(); fechar(); toast("Presente enviado com carinho!");
        if (window.Convite) Convite.petalas(70);
      };
      p.appendChild(av);
      var vt = botao("cv-link", null, "‹ Voltar para a sacola"); vt.onclick = etapa1; p.appendChild(vt);
    }
    etapa1();
    document.body.appendChild(gaveta);
    requestAnimationFrame(function () { gaveta.classList.add("on"); });
  }

  /* ---------- galeria com visualizador ---------- */
  function galeria(box) {
    var fotos = (box.getAttribute("data-fotos") || "").split(",").filter(Boolean);
    var g = el("div", "cv-gal");
    fotos.forEach(function (f, i) {
      var b = el("button", "cv-gal-i"); b.type = "button";
      var im = el("img"); im.src = "../assets/" + f.trim() + ".jpg"; im.alt = "Foto " + (i + 1); im.loading = "lazy";
      b.appendChild(im); b.onclick = function () { ver(i); }; g.appendChild(b);
    });
    box.appendChild(g);
    function ver(i) {
      var v = el("div", "cv-lb"), im = el("img"); v.appendChild(im);
      var cont = el("span", "cv-lb-n"); v.appendChild(cont);
      function mostrar() { i = (i + fotos.length) % fotos.length; im.src = "../assets/" + fotos[i].trim() + ".jpg"; cont.textContent = (i + 1) + " / " + fotos.length; }
      var ant = botao("cv-lb-a", null, "‹"), prox = botao("cv-lb-p", null, "›"), x = botao("cv-lb-x", "x", "");
      ant.onclick = function (e) { e.stopPropagation(); i--; mostrar(); }; prox.onclick = function (e) { e.stopPropagation(); i++; mostrar(); };
      x.onclick = function () { v.remove(); }; v.onclick = function (e) { if (e.target === v) v.remove(); };
      var x0 = null; v.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      v.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { i += dx < 0 ? 1 : -1; mostrar(); } x0 = null; });
      [ant, prox, x].forEach(function (b) { v.appendChild(b); });
      mostrar(); document.body.appendChild(v);
    }
  }

  /* ---------- música ---------- */
  var audio, mbtn;
  function musica() {
    audio = new Audio(document.body.getAttribute("data-musica") || "../assets/musica.mp3");
    audio.loop = true; audio.preload = "auto"; audio.volume = 0.8;
    mbtn = el("button", "cv-music"); mbtn.type = "button"; mbtn.appendChild(icone("nota")); mbtn.setAttribute("aria-label", "Ligar/desligar música");
    var eq = el("span", "cv-eq"); for (var i = 0; i < 3; i++) eq.appendChild(el("i")); mbtn.appendChild(eq);
    mbtn.onclick = function () { audio.paused ? tocar() : (audio.pause(), mbtn.classList.remove("on")); };
    document.body.appendChild(mbtn);
  }
  function tocar() {
    if (!audio) return;
    var p = audio.play(); mbtn.classList.add("on", "show");
    if (p && p.catch) p.catch(function () { mbtn.classList.remove("on"); });
  }

  /* ---------- pétalas / confete ---------- */
  var cv, cx, pts = [], rodando = false;
  function petalas(qtd, cores) {
    if (!cv) {
      cv = el("canvas", "cv-petalas"); document.body.appendChild(cv); cx = cv.getContext("2d");
      var rs = function () { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; };
      rs(); addEventListener("resize", rs);
    }
    cores = cores || ["#f4b6c2", "#f7c9d2", "#eaa0b4", "#fbe1e6", "#e58fa7"];
    for (var i = 0; i < (qtd || 40); i++) pts.push({
      x: Math.random() * cv.width, y: -Math.random() * cv.height * .6, s: (6 + Math.random() * 9) * devicePixelRatio,
      vy: (.6 + Math.random() * 1.3) * devicePixelRatio, vx: (Math.random() - .5) * devicePixelRatio,
      r: Math.random() * 6, vr: (Math.random() - .5) * .05, w: Math.random() * 6, c: cores[i % cores.length]
    });
    if (!rodando) { rodando = true; requestAnimationFrame(loop); }
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    pts = pts.filter(function (p) {
      p.y += p.vy; p.w += .03; p.x += p.vx + Math.sin(p.w) * .8; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, .6 + .4 * Math.sin(p.w * 2));
      cx.fillStyle = p.c; cx.globalAlpha = .9;
      cx.beginPath(); cx.moveTo(0, -p.s); cx.bezierCurveTo(p.s, -p.s, p.s, p.s * .6, 0, p.s);
      cx.bezierCurveTo(-p.s, p.s * .6, -p.s, -p.s, 0, -p.s); cx.fill(); cx.restore();
      return p.y < cv.height + 30;
    });
    if (pts.length) requestAnimationFrame(loop); else { rodando = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- aparecer ao rolar ---------- */
  function revelar() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll(".rv").forEach(function (n) { io.observe(n); });
  }

  /* ---------- desafio para abrir o convite ---------- */
  function desafio(o) {
    var ov = el("div", "dsf"), box = el("div", "dsf-box");
    if (CONVIDADO) box.appendChild(el("p", "dsf-para", CONVIDADO + ", antes de abrir…"));
    box.appendChild(el("small", "dsf-rot", "Desafio para abrir o convite"));
    box.appendChild(el("h2", "dsf-tit", o.titulo));
    box.appendChild(el("p", "dsf-txt", o.texto));
    var area = el("div", "dsf-area"); box.appendChild(area);
    var status = el("p", "dsf-status"); status.setAttribute("aria-live", "polite"); box.appendChild(status);
    var pular = el("button", "dsf-pular", "Pular desafio"); pular.type = "button"; box.appendChild(pular);
    ov.appendChild(box); document.body.appendChild(ov);
    setTimeout(function () { pular.classList.add("on"); }, o.pularApos || 9000);
    var feito = false;
    function sair() { ov.classList.add("fora"); setTimeout(function () { ov.remove(); if (o.depois) o.depois(); }, 900); }
    function concluir() {
      if (feito) return; feito = true;
      status.textContent = o.sucesso || "Desafio concluído!";
      box.classList.add("ok"); setTimeout(sair, 1100);
    }
    pular.onclick = function () { feito = true; sair(); };
    o.montar(area, concluir, function (t) { status.textContent = t; });
  }

  var blocos = { contagem: contagem, local: local, rsvp: rsvp, presentes: presentes, dresscode: dresscode, cronograma: cronograma, faq: faq, compartilhar: compartilhar, galeria: galeria };
  document.addEventListener("DOMContentLoaded", function () {
    document.title = (CONVIDADO ? CONVIDADO + ", você foi convidado(a) · " : "") + "15 anos de " + C.nome;
    preencher();
    document.querySelectorAll("[data-bloco]").forEach(function (b) { var f = blocos[b.getAttribute("data-bloco")]; if (f) f(b); });
    if (document.body.hasAttribute("data-musica")) musica();
    revelar();
  });

  window.Convite = { convidado: CONVIDADO, desafio: desafio, icone: icone, tocar: tocar, petalas: petalas, el: el, svgNS: svgNS, abrirWhats: abrirWhats, toast: toast, store: store };
})();
