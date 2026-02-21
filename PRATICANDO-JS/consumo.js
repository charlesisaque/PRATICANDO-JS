// Você está desenvolvendo um sistema para ajudar pessoas a entenderem melhor 
// o consumo de energia elétrica de seus aparelhos eletrônicos.
// O sistema deve calcular o consumo mensal estimado com base no uso diário,
// classificar o consumo (baixo, moderado ou alto) e exibir uma mensagem clara para o usuário.

// Sua missão é criar três funções separadas, com responsabilidades bem definidas:

// calcularConsumo(potencia, horasPorDia): Retorna o consumo mensal em kWh, 
// com base na fórmula: consumo = (potencia × horasPorDia × 30) / 1000
// classificarConsumo(consumo): Retorna a classificação com base na tabela:

const nomeAparelho = "Geladeira";
const consumo = calcularConsumo(150, 4);
const classificacao = classificarConsumo(consumo);
exibirResumo(nomeAparelho, consumo, classificacao);

function calcularConsumo(potencia, horasPorDia) {
    return (potencia * horasPorDia * 30) / 1000;
}   

function classificarConsumo(consumo) {
    if (consumo < 30) {
        return "Baixo";
    } else if (consumo < 100) {
        return "Moderado";
    } else {
        return "Alto";
    }
}

function exibirResumo(nomeAparelho, consumo, classificacao) {
    console.log(`O consumo mensal estimado para a ${nomeAparelho} é de ${consumo.toFixed(2)} kWh, o que é considerado um consumo ${classificacao}.`);
}


