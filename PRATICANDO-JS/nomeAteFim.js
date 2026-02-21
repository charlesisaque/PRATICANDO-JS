// Você está criando um sistema de cadastro em que a pessoa usuária pode cadastrar
//  quantos nomes quiser, um por vez. O processo deve continuar até que seja encontrado
//   a palavra "fim" (com letras minúsculas).

// Crie um programa que com base em uma entrada pré-definida de nomes, 
// exiba cada um deles, e encerre somente quando encontrar o valor "fim".

const entradas = ["Bia", "Bruno", "Carla", "fim", "Ana",];

for (let nome of entradas) {
    if (nome === "fim") {
        console.log("Encerrando o cadastro.");
        break;
    }
    console.log("Nome cadastrado:", nome);
}