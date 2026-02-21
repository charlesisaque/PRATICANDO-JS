// Imagine que você está criando um sistema para um e-commerce que vende livros.
// Toda vez que o cliente aplica um cupom de desconto,
// o sistema precisa calcular quanto ele vai pagar com base no valor original
// e na porcentagem de desconto.

// Sua missão é criar uma função chamada calcularDesconto que receba dois parâmetros:

// o preço original do produto,
// a porcentagem de desconto (com um valor padrão de 10%).


function calcularDesconto(precoOriginal, porcentagemDesconto = 10) {
    const valorDesconto = (precoOriginal * porcentagemDesconto) / 100;
    const precoFinal = precoOriginal - valorDesconto;
    console.log(`O preço final do produto é: R$ ${precoFinal.toFixed(2)}`);
}

calcularDesconto(100, 20);

