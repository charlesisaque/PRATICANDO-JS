// Você foi a pessoa encarregada de desenvolver uma funcionalidade para o sistema de inspeções técnicas de uma fábrica.
// Cada máquina inspecionada gera automaticamente um relatório de medições, contendo dados como temperatura,
// vibração, pressão e nível de ruído.Essas informações são organizadas dentro de um objeto,
// onde cada chave representa uma categoria avaliada e o valor representa o nível registrado na inspeção.

// Exibir todas as categorias avaliadas;
// Exibir todos os valores registrados;
// Percorra todas as medições (pares categoria/valor) e imprima um detalhamento com status, seguindo a seguinte lógica:
// Se o valor for maior que 50, mostre a mensagem (alerta)
// Caso contrário, mostre (ok)

const relatorio = {
    temperatura: 65,
    vibração: 40,
    pressão: 70,
    nívelDeRuído: 30
};

console.log("Categorias avaliadas:", Object.keys(relatorio));
console.log("Valores registrados:", Object.values(relatorio));

for (const [categoria, valor] of Object.entries(relatorio)) {
    if (valor > 50) {
        console.log(`${categoria}: alerta`);
    } else {
        console.log(`${categoria}: ok`);
    }
}