const btnAnalisar = document.getElementById("btnAnalisar");
const mensagemResultado = document.getElementById("mensagemResultado");

btnAnalisar.addEventListener("click", () => {
  const urgencia = Number(document.getElementById("urgencia").value);
  const pagamento = Number(document.getElementById("pagamento").value);
  const dados = Number(document.getElementById("dados").value);
  const empresa = Number(document.getElementById("empresa").value);
  const inesperado = Number(document.getElementById("inesperado").value);

  const pontuacao = urgencia + pagamento + dados + empresa + inesperado;

  mensagemResultado.classList.remove("risco-baixo", "risco-medio", "risco-alto");

  if (pontuacao <= 2) {
    mensagemResultado.textContent =
      "Poucos sinais de golpe. Mesmo assim, confirme com calma antes de responder.";
    mensagemResultado.classList.add("risco-baixo");
  } else if (pontuacao <= 5) {
    mensagemResultado.textContent =
      "Atenção: existem sinais de possível golpe. Não envie dados nem dinheiro antes de confirmar.";
    mensagemResultado.classList.add("risco-medio");
  } else {
    mensagemResultado.textContent =
      "Alerta alto de possível golpe. Pare agora, não faça Pix, não passe senha e fale com alguém de confiança.";
    mensagemResultado.classList.add("risco-alto");
  }
});