// =====================================================================
//  CONFIGURAÇÕES DO SITE — é só este arquivo que você precisa editar.
//  Troque os textos entre aspas "..." e salve (Commit changes).
// =====================================================================

const CONFIG = {
  // ------------------------------------------------------------------
  // PIX: os QR Codes de cada presente são gerados automaticamente a
  // partir destes dados. Use letras sem acento no nome e na cidade.
  // ------------------------------------------------------------------
  pix: {
    chave: "COLOQUE-SUA-CHAVE-PIX-AQUI", // e-mail, celular (+5511999999999), CPF ou chave aleatória
    nome: "GUSTAVO",                     // nome do recebedor (até 25 letras, sem acento)
    cidade: "SAO PAULO",                 // cidade (até 15 letras, sem acento)
  },

  // ------------------------------------------------------------------
  // TRAJE e CONFIRMAÇÃO DE PRESENÇA (ainda não definidos).
  // Quando decidir, troque o texto e mude "aConfirmar" para false.
  // ------------------------------------------------------------------
  traje: {
    texto: "Esporte fino",
    detalhe: "Sugestão: tons leves combinam com a tarde de maio. Evite branco, que é da noiva.",
    aConfirmar: true,
  },
  rsvp: {
    prazo: "15 de abril de 2027",
    link: "", // cole aqui o link de um formulário (ex.: Google Forms) ou de um WhatsApp (https://wa.me/5511999999999)
    aConfirmar: true,
  },

  // ------------------------------------------------------------------
  // LISTA DE PRESENTES (simbólica). Para cada presente:
  //   nome, descricao, valor (em reais, use ponto: 150.00),
  //   linkCartao: link de pagamento no cartão (Mercado Pago, PagSeguro,
  //   InfinitePay etc.). Deixe "" enquanto não tiver o link.
  // Para remover um presente, apague o bloco { ... } inteiro.
  // ------------------------------------------------------------------
  presentes: [
    { nome: "Jantar romântico na lua de mel", descricao: "Uma noite especial a dois, por sua conta.", valor: 250.00, linkCartao: "" },
    { nome: "Diária de hotel na lua de mel", descricao: "Uma noite com vista bonita.", valor: 500.00, linkCartao: "" },
    { nome: "Cota da passagem aérea", descricao: "Ajude a gente a chegar lá.", valor: 800.00, linkCartao: "" },
    { nome: "Passeio de barco", descricao: "Sol, mar e um brinde a vocês.", valor: 350.00, linkCartao: "" },
    { nome: "Vinho para a noite de núpcias", descricao: "Prometemos brindar em sua homenagem.", valor: 180.00, linkCartao: "" },
    { nome: "Cafés da manhã do primeiro ano", descricao: "Pão quentinho para começar bem a vida a dois.", valor: 200.00, linkCartao: "" },
    { nome: "Pizza de domingo", descricao: "Para os domingos preguiçosos de casados.", valor: 100.00, linkCartao: "" },
    { nome: "Aulas de culinária para o noivo", descricao: "A noiva agradece muito.", valor: 300.00, linkCartao: "" },
    { nome: "Plantinha para o novo lar", descricao: "Prometemos regar.", valor: 80.00, linkCartao: "" },
  ],
};
