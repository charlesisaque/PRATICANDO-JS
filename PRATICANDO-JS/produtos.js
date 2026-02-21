// Você está desenvolvendo um painel de vendas para a área comercial de uma empresa. 
// O time quer uma visão clara de quais produtos venderam bem, quanto cada um arrecadou, e qual gerou mais lucro.

// Você precisa:

// Mostrar todos os produtos (nome, preço, quantidade).
// Filtrar os que venderam mais de 100 unidades e exibir seus nomes.
// Calcular os totais de venda de cada produto.
// Descobrir o mais lucrativo.

// Relatório de produtos vendidos:

// Produto: Notebook | Preço: 2500 | Quantidade vendida: 75
// Produto: Mouse | Preço: 100 | Quantidade vendida: 180
// Produto: Teclado | Preço: 150 | Quantidade vendida: 125
// Produto: Monitor | Preço: 900 | Quantidade vendida: 95

const produtos = [
  { nome: 'Notebook', preco: 2500, quantidadeVendida: 75 },
  { nome: 'Mouse', preco: 100, quantidadeVendida: 180 },
  { nome: 'Teclado', preco: 150, quantidadeVendida: 125 },
  { nome: 'Monitor', preco: 900, quantidadeVendida: 95 }
];

console.log('Relatório de produtos vendidos:');
produtos.forEach((produto) => {
  console.log(`Produto: ${produto.nome} | Preço: ${produto.preco} | Quantidade vendida: ${produto.quantidadeVendida}`);
});

console.log('\nProdutos com alto volume de vendas (> 100 unidades):');
produtos.forEach((produto) => {
  if (produto.quantidadeVendida > 100) {
    console.log(produto.nome);
  }
});

console.log('\nTotal de vendas por produto:');
produtos.forEach((produto) => {
  const totalVendas = produto.preco * produto.quantidadeVendida;
  console.log(`${produto.nome}: R$ ${totalVendas}`);
});

let produtoMaisLucrativo = produtos[0];
produtos.forEach((produto) => {
  const totalVendas = produto.preco * produto.quantidadeVendida;
  const totalVendasMaisLucrativo = produtoMaisLucrativo.preco * produtoMaisLucrativo.quantidadeVendida;
    if (totalVendas > totalVendasMaisLucrativo) {
        produtoMaisLucrativo = produto;
    }
});

const totalVendasProdutoMaisLucrativo = produtoMaisLucrativo.preco * produtoMaisLucrativo.quantidadeVendida;
console.log(`\nProduto mais lucrativo: ${produtoMaisLucrativo.nome} com R$ ${totalVendasProdutoMaisLucrativo} em vendas.`);

