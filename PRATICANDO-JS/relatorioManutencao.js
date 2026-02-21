// Você está desenvolvendo um sistema de manutenção preventiva para uma indústria.
// Cada máquina registra os meses em que passou por manutenção
// ao longo do ano, armazenando a quantidade de dias parados em um objeto,
// onde cada chave representa um mês e o valor representa os dias de inatividade.

// Agora, o sistema precisa gerar um relatório que exiba:

// O total de dias parados no ano.
// A quantidade de meses com manutenção (ou seja, com valor maior que zero).
// Um alerta caso o total de dias parados seja maior que 20 dias: Status: Atenção! Acima do limite anual.
// ou Status: Dentro do limite anual.

const relatorio = {
    janeiro: 5,
    fevereiro: 0,
    março: 10,
    abril: 0,
    maio: 15,
    junho: 0,
    julho: 20,
    agosto: 0,
    setembro: 0,
    outubro: 0,
    novembro: 30,
    dezembro: 0
};

let totalDiasParados = 0;
let mesesComManutencao = 0;

for (const [mes, dias] of Object.entries(relatorio)) {
    totalDiasParados += dias;
    if (dias > 0) {
        mesesComManutencao++;
    }
}

console.log("Total de dias parados no ano:", totalDiasParados);
console.log("Quantidade de meses com manutenção:", mesesComManutencao);

if (totalDiasParados > 20) {
    console.log("Status: Atenção! Acima do limite anual.");
} else {
    console.log("Status: Dentro do limite anual.");
}

