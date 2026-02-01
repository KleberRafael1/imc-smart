document.addEventListener("DOMContentLoaded", function () {

  const botao = document.getElementById("btnCalcular");
  const resultado = document.getElementById("resultado");

  const listaHistorico = document.getElementById("listaHistorico");
  const botaoLimpar = document.getElementById("limparHistorico");

  const alturaInput = document.getElementById("altura");
  const pesoInput = document.getElementById("peso");

  let historico = [];

  // Botão calcular
  botao.addEventListener("click", function () {
    let altura = alturaInput.value.trim();
    let peso = pesoInput.value.trim();

    if (!altura || !peso) {
      resultado.innerHTML = "Preencha todos os campos.";
      return;
    }

    // Normaliza altura
    altura = altura.replace(',', '.'); // vírgula vira ponto

    // Se digitou algo tipo 180, transforma em 1.80
    if (!altura.includes('.') && altura.length === 3) {
      altura = altura[0] + '.' + altura.slice(1);
    }

    altura = parseFloat(altura);
    peso = parseFloat(peso.replace(',', '.'));

    if (isNaN(altura) || isNaN(peso)) {
      resultado.innerHTML = "Valores inválidos.";
      return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);

    let cor = "";
    let percentual = 0;
    let classificacao = "";
    let mensagem = "";

    if (imc < 18.5) {
      classificacao = "Magreza";
      mensagem = "Considere procurar um profissional de saúde.";
      cor = "#3498db";
      percentual = 25;
    } else if (imc < 25) {
      classificacao = "Normal";
      mensagem = "Continue mantendo hábitos saudáveis.";
      cor = "#2ecc71";
      percentual = 50;
    } else if (imc < 30) {
      classificacao = "Sobrepeso";
      mensagem = "Pequenos ajustes já fazem diferença.";
      cor = "#f1c40f";
      percentual = 70;
    } else if (imc < 35) {
      classificacao = "Obesidade Grau I";
      mensagem = "Buscar orientação profissional é um ótimo passo.";
      cor = "#e67e22";
      percentual = 85;
    } else {
      classificacao = "Obesidade";
      mensagem = "Procure acompanhamento médico.";
      cor = "#e74c3c";
      percentual = 100;
    }

    resultado.innerHTML = `
      Seu IMC é <strong>${imcFormatado}</strong><br>
      Classificação: <strong>${classificacao}</strong><br>
      <small>${mensagem}</small>
    `;

    const barra = document.getElementById("barra");
    barra.style.width = percentual + "%";
    barra.style.backgroundColor = cor;

    // Histórico
    adicionarAoHistorico(imcFormatado, classificacao);
  });

  botaoLimpar.addEventListener("click", function() {
    historico = [];
    atualizarHistorico();
  });

  function adicionarAoHistorico(imc, classificacao) {
    historico.unshift({ imc, classificacao });
    atualizarHistorico();
  }

  function atualizarHistorico() {
    listaHistorico.innerHTML = "";
    historico.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${item.imc}</span><span>${item.classificacao}</span>`;
      listaHistorico.appendChild(li);
    });
  }
});
