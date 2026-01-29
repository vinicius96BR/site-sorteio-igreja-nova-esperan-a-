// Lista das famílias
let listaFamilias = [];

// Controle da contagem
let tempo = 5;
let intervalo;

// ================= ETAPA 1 → ETAPA 2 =================
function avancar() {
  const texto = document.getElementById("familias").value;

  // Transforma o texto em lista
  listaFamilias = texto
    .split("\n")
    .map(nome => nome.trim())
    .filter(nome => nome !== "");

  // Validação
  if (listaFamilias.length === 0) {
    alert("Digite pelo menos uma família!");
    return;
  }

  // Esconde etapa 1 e mostra etapa 2
  document.getElementById("etapa-nomes").style.display = "none";
  document.getElementById("etapa-sorteio").style.display = "block";
}

// ================= INICIAR SORTEIO =================
function iniciarSorteio() {
  tempo = 5;

  // Limpa resultados anteriores
  document.getElementById("resultado").innerHTML = "";
  document.getElementById("contador").innerHTML = tempo;

  // Evita múltiplas contagens
  clearInterval(intervalo);

  // Inicia contagem regressiva
  intervalo = setInterval(contagem, 1000);
}

// ================= CONTAGEM REGRESSIVA =================
function contagem() {
  tempo--;

  const contador = document.getElementById("contador");
  const resultado = document.getElementById("resultado");

  if (tempo > 0) {
    contador.innerHTML = tempo;

    contador.classList.remove("contador-animado", "contador-final");
    void contador.offsetWidth;

    if (tempo <= 3) {
      contador.classList.add("contador-final");
    } else {
      contador.classList.add("contador-animado");
    }
  } else {
    clearInterval(intervalo);
    contador.innerHTML = "";

    // Texto de suspense
    resultado.className = "suspense";
    resultado.innerHTML = "Preparando resultado...";

    // Pausa antes do sorteio
    setTimeout(() => {
      const sorteado =
        listaFamilias[Math.floor(Math.random() * listaFamilias.length)];

      resultado.className = "resultado-sorteio";
resultado.innerHTML =
  "Família sorteada<br><strong>" + sorteado + "</strong>";


      // Animação do nome sorteado
      resultado.classList.remove("nome-sorteado");
      void resultado.offsetWidth;
      resultado.classList.add("nome-sorteado");
    }, 1000);
  }
}

