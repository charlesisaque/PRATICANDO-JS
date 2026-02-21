// Sua missão é criar uma função chamada contagemRegressiva que:

// Receba um número inteiro positivo (ex: 5)
// Imprima esse número e, a cada chamada, reduza em 1
// Quando chegar em 0, exiba a mensagem: "Lançamento!"
// A função deve ser implementada de forma recursiva, sem usar loops (for ou while).

contagemRegressiva(5);

function contagemRegressiva(numero) {
    console.log(numero);
    if (numero > 0) {
        contagemRegressiva(numero - 1);
    } else {
        console.log("Lançamento!");
    }
}