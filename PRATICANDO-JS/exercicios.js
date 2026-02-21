// IF/ELSE

// definir um fluxo para somar ou multiplicar dois números usando if/else

const num1 = 2;
const num2 = 4;
const operacao = 'divisão';

if (operacao === 'soma') {
    console.log(num1 + num2);
} else if (operacao === 'multiplicação') {
    console.log(num1 * num2);
} else {
    console.log('Operação não identificada');
}

// localizar o nivel de bônus de acordo com a faixa salarial 
// ex: $11000 e acima: 3% de bônus 
// $10999 a $7000: 5% de bônus 
// $ 6999 a $4008: 7% de bônus 
// $3999 p baixo: 9% de bônus 

const salario = 2000;

if (salario >= 11000) {
    console.log('3% de bônus');
} else if (salario < 11000 && salario >= 7000) {
    console.log('5% de bônus');
} else if (salario < 7000 && salario >= 4000) {
    console.log('7% de bônus');
} else {
    console.log('9% de bônus');
}

// deve ser divisível por 4 mas NÃO divisível por 100
// OU
// deve ser divisível por 100 e por 400

const ano = 1995;

// const ano = 2000;
// const ano = 2022;
// const ano = 1992;

if (((ano % 4 === 0) && (ano % 100 !== 0)) || (ano % 400 === 0)) {
    console.log(`${ano} é bissexto`);
} else {
    console.log(`${ano} não é bissexto`);
}

// Verificar se estudante receberá bônus na nota.
// Estudantes recebem bônus se nota for 8 ou acima e se tiverem no máximo 2 faltas. 

const nome = "Roberta";
const nota = 8;
const faltas = 2;

const recebeBonus = (nota >= 8) && (faltas <= 2)
    ? `${nome} recebe bônus`
    : `${nome} não recebe bônus`;

console.log(recebeBonus);

// criar um fluxo que identifica o tipo de pessoa usuária e comunica de acordo.
// ex: pessoa usuária free tem acesso limitado ao app
//     pessoa usuária premium tem acesso a todas as funções
//     pessoa usuária super premium tem acesso total e bônus especiais


const user = 'free';

switch(user){
    case 'free':
        console.log('acesso limitado');
        break;

    case 'premium':
        console.log('acesso total ao app');
        break;

    case 'super premium':
        console.log('acesso total ao app e bônus');
        break;
    default:
        console.log('tipo de usuário não identificado');
        break;
}

// FOR

 let contador = 0;

for (let contador = 1; contador <= 30; contador++) {
    const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    if (numero === 15) {
        console.log(`${numero} em ${contador} tentativas`);
        break;
    }
}

console.log(contador);

for (let i = 1, contador = 0; i <= 30; i++) {
    const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    if (numero % 5 === 0) {
        continue;
    }
    contador++;
}

console.log(contador);

// WHILE

let numeroSecreto = 8;
let numeroAleatorio = 0;
// let contador = 0;

while (numeroSecreto !== numeroAleatorio) {
    numeroAleatorio = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    contador++;
}

console.log(`adivinhou em ${contador} tentativas`);

// DO WHILE

 let numeroRandom;

do {
    numeroRandom = Math.floor(Math.random() * (50 - 1 + 1) + 1);
} while (numeroRandom % 2 !== 0);

console.log(numeroRandom);

// Propiedade Length

const palavra = "papagaio"; 

for (i=0; i < palavra.length; i++) { 
    console.log(palavra[i]); 
}; 

// Gerar um laço que tente "adivinhar" um dado número de 1 a 50
// e conte a quantidade de tentativas até o resultado

//const numeroSecreto = 8;
//let numeroAleatorio = 0;
let tentativas = 0;

while (numeroSecreto !== numeroAleatorio) {
    numeroAleatorio = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    tentativas++;
}

console.log(`adivinhou em ${tentativas} tentativas`);

// Gerar um laço que tente "adivinhar" um dado número de 1 a 50
// e conte a quantidade de tentativas até o resultado

// let numeroRandom = 0;

do {
    numeroRandom = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    console.log(numeroRandom);
} while (numeroRandom % 2 !== 0);

console.log(numeroRandom);

// criar um laço que recebe um texto e verifica se é um palíndromo
// imprimir no console o texto, informando se é ou não palíndromo

// const texto = 'alura!';
// const texto = 'arara';
const texto = 'luz azul';

let textoInvertido = '';

for (let i = texto.length - 1; i >= 0; i--) {
    textoInvertido += texto[i];
}

console.log(textoInvertido);

// const result = texto === textoInvertido
     `${texto} é palíndromo`
     `${texto} não é palíndromo`;
        
console.log(result);

// código omitido
// Function
function calculaPotencia(num, pow) {
  let resultado = 1;
  for (let i = 0; i < pow; i++) {
    resultado = resultado * num;
  }
  return resultado;
};

console.log(calculaPotencia(4, 3));
console.log(calculaPotencia(5, 5));
console.log(calculaPotencia(3, 4));

// código omitido
// Expressão de Função
// criar função que calcula o fatorial de um número usando recursão.
// fatorial: n! multiplicação de n por seus antecessores maiores ou iguais a 1
// ex: 5! = 5 x 4 x 3 x 2 x 1

// código omitido

const fatorial = function f(num) {
  if (num === 0 || num === 1) return 1;
  return num * f(num - 1);
}
5 * fatorial(4) // 120
4 * fatorial(3) // 24
3 * fatorial(2) // 6
2 * fatorial(1) // 2
console.log(fatorial(5));

// Arrow function
//criando função para calcular juros compostos

const calculaJuros = (valor, juros, tempo) => {
  let taxaJuros = (juros/100) + 1;
  return valor * Math.pow(taxaJuros, tempo);
}

console.log(calculaJuros(1000, 5, 2)); // 1102.5

// CALLBACK
// criar uma função que faça operações matemáticas entre 2 valores (soma e multiplicação)
// função deve receber por parâmetro: operação desejada, valor 1 e valor 2

function soma(a, b) { return a + b };
function multiplica(a, b) { return a * b };
function calcula(fnOperacao, valorA, valorB) {
  return fnOperacao(valorA, valorB);
}
console.log(calcula(soma, 5, 5));
console.log(calcula(multiplica, 5, 5));

const userId = '4545656';
const avisaUsuario = userId => console.log(`sessão de ${userId} está inativa`);
setTimeout((userId) => console.log(`sessão de ${userId} está inativa`), 4000, userId);

// ARRAY
// pratique construindo arrays e acessando seus elementos através dos índices

const arr = [1, 2, 3, 4];

console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);

arr[0] = 3;
console.log(arr);
arr[5] = 10;
console.log(arr);
delete arr[4];
console.log(arr);

// código omitido

// criar um array com uma sequência de números entre x e y

// código omitido

function criaArrNum(inicio, fim) {
  const arr = [];
  let elemento = inicio;

  for(let i = 0, j = 0; j < fim; i++, elemento++) {
    arr[i] = elemento;
    j = elemento;
  }
  return arr;
}

// código omitido

console.log(criaArrNum(2007, 2026));

// código omitido

// MÉTODOS

// clonar array multidimensional com "deep copy"
// por que não podemos clonar arrays via variável?

// código omitido

// código omitido

const arr1 = [[1, 2], 2, 3];

const copiaArray = (arr) => {
  const copia = [];
  arr.forEach((elem) => {
    if (Array.isArray(elem)) {
      copia.push(copiaArray(elem));
    } else {
      copia.push(elem);
    }
  })
  return copia;
}

// código omitido

const arr2 = copiaArray(arr1);
arr1[0][0] = 5;

console.log(arr1);
console.log(arr2);

// código omitido

// filtrar um array e alterar valores específicos
// ex: alterar números para strings

// código omitido

const cpfs = ['12323434545', '34658756786', 43254365434, '76547865345', 56768767564];
const result = cpfs.map(cpf => typeof cpf === 'string' ? cpf : cpf.toString());
console.log(result);

// OBJETOS

const pessoa = {
    nome: 'Roberta R',
    nascimento: '2020-01-01',
    cpf: '23445667889',
    pontuacao: 4576,
    trofeus: ['speedrunner', 'indie']
};

console.log(pessoa.nome);
console.log(pessoa.trofeus[0]);

delete pessoa.cpf;

// METODOS OBJETO

user.calculaIdade = function calculaIdade() {
    const anoNasc = parseInt(this.nascimento.slice(0, 4));
    const idade = new Date().getFullYear() - anoNasc;
    console.log(`A idade é ${idade}`);
}

user.calculaIdade()

console.log(user);

const cliente = {
  nome: 'Joana A',
  cpf: '12345678987',
  email: 'j@j.com',
  score: 865,
  recorrente: true,
  tags: ['premium', 'clube'],
};

console.log(Object.keys(cliente));
// Saída: ['nome', 'cpf', 'email', 'score', 'recorrente', 'tags']

console.log(Object.values(cliente));
// Saída: ['Joana A', '12345678987', 'j@j.com', 865, true, ['premium', 'clube']]

console.log(Object.entries(cliente));
// Saída: [['nome', 'Joana A'], ['cpf', '12345678987'], ['email', 'j@j.com'], ['score', 865], ['recorrente', true], ['tags', ['premium', 'clube']]]

for (const info in cliente) {
  const texto = `chave ${info}, valor do tipo ${typeof cliente[info]}`;
  console.log(texto);
}

// acesse um array de objetos e imprima no terminal os nomes e status de ativação de cada pessoa.

const clientes = [
    {
        nome: 'Marina M',
        ativo: true,
    },
    {
        nome: 'Rafael R',
        ativo: false,
    },
    {
        nome: 'Fabio F',
        ativo: false,
    },
];

for (const cliente of clientes) {
    const status = cliente.ativo ? 'ativo' : 'inativo';
    console.log(`status cliente ${cliente.nome}: ${status}`);
}

