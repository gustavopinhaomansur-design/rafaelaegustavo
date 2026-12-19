// Lógica do site. Não precisa editar este arquivo: as configurações ficam em config.js.

(function () {
  // ---------------- Contagem regressiva ----------------
  const DATA_CASAMENTO = new Date("2027-05-15T14:30:00-03:00");
  const el = (id) => document.getElementById(id);

  function atualizarContagem() {
    const diff = DATA_CASAMENTO - new Date();
    if (diff <= 0) {
      el("contagem").innerHTML = '<p class="caps">Chegou o grande dia!</p>';
      return;
    }
    const s = Math.floor(diff / 1000);
    el("dias").textContent = Math.floor(s / 86400);
    el("horas").textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    el("minutos").textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    el("segundos").textContent = String(s % 60).padStart(2, "0");
    setTimeout(atualizarContagem, 1000);
  }
  atualizarContagem();

  // ---------------- Traje e presença ----------------
  el("traje-texto").textContent = CONFIG.traje.texto;
  el("traje-detalhe").textContent = CONFIG.traje.detalhe;
  if (!CONFIG.traje.aConfirmar) el("traje-selo").remove();

  el("rsvp-prazo").textContent = CONFIG.rsvp.prazo;
  if (CONFIG.rsvp.link) {
    el("rsvp-botoes").innerHTML =
      '<a class="botao cheio" target="_blank" rel="noopener" href="' + encodeURI(CONFIG.rsvp.link) + '">Confirmar presença</a>';
  } else {
    el("rsvp-botoes").innerHTML = '<button class="botao" disabled>Link em breve</button>';
  }
  if (!CONFIG.rsvp.aConfirmar) el("rsvp-selo").remove();

  // ---------------- Pix (BR Code estático) ----------------
  const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const campo = (id, valor) => id + String(valor.length).padStart(2, "0") + valor;

  function crc16(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
        crc &= 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  function codigoPix(valor) {
    const p = CONFIG.pix;
    const conta = campo("00", "br.gov.bcb.pix") + campo("01", p.chave.trim());
    let codigo =
      campo("00", "01") +
      campo("26", conta) +
      campo("52", "0000") +
      campo("53", "986") +
      campo("54", valor.toFixed(2)) +
      campo("58", "BR") +
      campo("59", semAcento(p.nome).toUpperCase().slice(0, 25)) +
      campo("60", semAcento(p.cidade).toUpperCase().slice(0, 15)) +
      campo("62", campo("05", "***")) +
      "6304";
    return codigo + crc16(codigo);
  }

  const pixConfigurado = () => CONFIG.pix.chave && !/COLOQUE/i.test(CONFIG.pix.chave);
  const reais = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // ---------------- Lista de presentes ----------------
  const lista = el("lista-presentes");
  CONFIG.presentes.forEach((presente, i) => {
    const card = document.createElement("div");
    card.className = "presente";
    card.innerHTML =
      "<div><h3></h3><p></p></div>" +
      '<div><p class="valor"></p><button class="botao cheio">Presentear</button></div>';
    card.querySelector("h3").textContent = presente.nome;
    card.querySelector("p").textContent = presente.descricao;
    card.querySelector(".valor").textContent = reais(presente.valor);
    card.querySelector("button").addEventListener("click", () => abrir(i));
    lista.appendChild(card);
  });

  // ---------------- Janela de pagamento ----------------
  const janela = el("janela");
  el("fechar").addEventListener("click", () => janela.close());
  janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });

  function abrir(i) {
    const presente = CONFIG.presentes[i];
    el("janela-nome").textContent = presente.nome;
    el("janela-valor").textContent = reais(presente.valor);

    const pix = el("janela-pix");
    if (pixConfigurado()) {
      const codigo = codigoPix(presente.valor);
      const qr = qrcode(0, "M");
      qr.addData(codigo);
      qr.make();
      pix.innerHTML =
        '<p class="caps">Pague com Pix</p>' +
        '<img class="qr" alt="QR Code Pix" src="' + qr.createDataURL(6, 2) + '">' +
        '<p class="texto">Ou copie o código e cole no app do seu banco:</p>' +
        '<textarea class="copia" rows="3" readonly></textarea>' +
        '<div class="botoes"><button class="botao" id="copiar">Copiar código Pix</button></div>';
      pix.querySelector("textarea").value = codigo;
      el("copiar").addEventListener("click", (e) => {
        navigator.clipboard.writeText(codigo).then(() => {
          e.target.textContent = "Copiado!";
          setTimeout(() => (e.target.textContent = "Copiar código Pix"), 2000);
        });
      });
    } else {
      pix.innerHTML = '<p class="aviso">O Pix ainda não foi configurado. Em breve!</p>';
    }

    const cartao = el("janela-cartao");
    if (presente.linkCartao) {
      cartao.innerHTML = '<a class="botao" target="_blank" rel="noopener">Pagar com cartão</a>';
      cartao.querySelector("a").href = presente.linkCartao;
    } else {
      cartao.innerHTML = '<button class="botao" disabled>Cartão: link em breve</button>';
    }

    janela.showModal();
  }
})();
