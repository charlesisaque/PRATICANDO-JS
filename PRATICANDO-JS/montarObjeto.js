// Imagine que você está desenvolvendo uma funcionalidade de importação de dados para uma empresa.
// Os dados chegam como um array de pares, onde cada par representa uma chave e seu respectivo valor,
// e você precisa transformar isso em um objeto estruturado, que será usado pelo sistema para 
// preencher os campos automaticamente.

// Sua tarefa é:

function montarObjeto(pares) {
    const objeto = {};
    for (let i = 0; i < pares.length; i++) {
        const chave = pares[i][0];
        const valor = pares[i][1];
        objeto[chave] = valor;
    }

    return objeto;
}

const pares = [['nome', 'João'], ['idade', 30], ['cidade', 'Curitiba']];
const resultado = montarObjeto(pares);
console.log(resultado);

