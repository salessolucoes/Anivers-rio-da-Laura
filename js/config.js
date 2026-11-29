/* =====================================================
   CONVITE LAURA GLIS · 15 ANOS — Sales Soluções
   >>> EDITE SÓ ESTE ARQUIVO para trocar os dados <<<
   Vale para TODOS os modelos de uma vez.

   LINK PERSONALIZADO: adicione no final do link
     ?para=Maria                 → "Maria, você foi convidada"
     ?para=Família%20Souza&qtd=4 → libera até 4 pessoas no RSVP
   ===================================================== */
window.CONVITE = Object.freeze({
  nome: "Laura Glis",
  primeiroNome: "Laura",
  idade: 15,

  dataISO: "2027-02-14T12:30:00-03:00",
  dataTexto: "Domingo, 14 de fevereiro de 2027",
  dataCurta: "14 . 02 . 2027",
  horario: "a partir das 12h30",

  // ⚠️ LOCAL FICTÍCIO — trocar quando o cliente mandar
  local: "Chácara Lima",
  endereco: "Rua das Flores, 150 · Zona Rural · Fortaleza - CE",

  // WhatsApp que recebe confirmações e avisos de presente (55 + DDD + número)
  // ⚠️ Está com o número da Sales Soluções para teste — trocar
  whatsapp: "5585994081708",
  confirmarAte: "30 de janeiro de 2027",
  maxPessoasPadrao: 2, // sem ?qtd no link: convidado + 1

  traje: "Esporte fino",
  trajeDica: "Tons de rosé, nude, lilás e verde-sálvia. Evite rosa-claro (é a cor da aniversariante) e branco.",
  trajeCores: [
    { cor: "#E8B4B8", nome: "Rosé" }, { cor: "#D9B8A6", nome: "Nude" },
    { cor: "#C8B6D9", nome: "Lilás" }, { cor: "#A8B89A", nome: "Sálvia" }, { cor: "#E9D8C4", nome: "Champanhe" }
  ],

  frase: "Há quinze primaveras nasceu a flor mais bonita do nosso jardim.",

  // Programação do dia (horários previstos — ajustar com a família)
  cronograma: [
    { hora: "12h30", titulo: "Recepção", desc: "Boas-vindas, drinks e fotos no jardim" },
    { hora: "13h30", titulo: "Almoço", desc: "Buffet servido à sombra das árvores" },
    { hora: "15h00", titulo: "Entrada da debutante", desc: "O momento mais esperado da tarde" },
    { hora: "15h30", titulo: "Valsa e homenagens", desc: "Família e amigos especiais" },
    { hora: "16h30", titulo: "Parabéns", desc: "Bolo, doces e muita emoção" },
    { hora: "17h00", titulo: "Pista aberta", desc: "Até o pôr do sol" }
  ],

  // Perguntas frequentes (editar à vontade)
  faq: [
    { p: "Posso levar acompanhante?", r: "Seu convite mostra quantas pessoas estão incluídas no formulário de confirmação. Se tiver dúvida, fale com a família." },
    { p: "Tem estacionamento?", r: "Sim, a chácara tem estacionamento no local." },
    { p: "Qual é o traje?", r: "Esporte fino, em tons claros e florais. Evite rosa-claro e branco." },
    { p: "Até quando confirmo presença?", r: "Até 30 de janeiro de 2027, pelo botão de confirmação deste convite." }
  ],

  // ===== LISTA DE PRESENTES (vitrine com sacola + Pix) =====
  // ⚠️ Chave Pix vazia = modo DEMONSTRAÇÃO (QR de exemplo, não paga ninguém)
  pix: "",
  pixNome: "Laura Glis",      // nome do recebedor (aparece no app do banco)
  pixCidade: "Fortaleza",
  presentes: [
    { id: "perfume",   cat: "Beleza",       nome: "Perfume",                   desc: "Uma fragrância para marcar a nova fase", valor: 180, icone: "perfume" },
    { id: "make",      cat: "Beleza",       nome: "Kit de maquiagem",          desc: "Paleta, gloss e pincéis",                valor: 120, icone: "batom" },
    { id: "skincare",  cat: "Beleza",       nome: "Kit skincare",              desc: "Rotina de cuidados completa",            valor: 90,  icone: "skincare" },
    { id: "bolsa",     cat: "Moda",         nome: "Bolsa",                     desc: "Para acompanhar todos os rolês",         valor: 150, icone: "bolsa" },
    { id: "acessorio", cat: "Moda",         nome: "Acessórios",                desc: "Brincos, colar e pulseiras",             valor: 70,  icone: "joia" },
    { id: "spa",       cat: "Experiências", nome: "Dia de spa",                desc: "Um dia inteiro de autocuidado",          valor: 200, icone: "flor" },
    { id: "cinema",    cat: "Experiências", nome: "Cinema com as amigas",      desc: "Ingressos + pipoca para a turma",        valor: 80,  icone: "ticket" },
    { id: "ensaio",    cat: "Experiências", nome: "Ensaio fotográfico",        desc: "Registro profissional dos 15 anos",      valor: 250, icone: "camera" },
    { id: "viagem",    cat: "Cotas",        nome: "Cota viagem dos sonhos",    desc: "Ajude a realizar a primeira viagem",     valor: 50,  icone: "aviao" },
    { id: "celular",   cat: "Cotas",        nome: "Cota celular novo",         desc: "Cada cota ajuda um pouquinho",           valor: 50,  icone: "celular" }
  ]
});
