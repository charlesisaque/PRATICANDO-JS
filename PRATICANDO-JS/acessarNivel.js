// Você está criando um sistema para um jogo,
// onde o personagem tem que passar por duas condições 
// para conseguir avançar para o próximo nível:

// O personagem precisa ter mais de 50 pontos.
// O personagem deve ter pelo menos uma vida restante.
// Crie um programa que, dado os pontos e as vidas restantes,
// verifique se o personagem pode ou não avançar para o próximo nível.

const pontos = 60;
const vidasRestantes = 1;

if (pontos > 50 && vidasRestantes > 0) {
    console.log("Parabéns! Você avançou para o próximo nível!");
} else {
    console.log("Infelizmente, você não pode avançar para o próximo nível. Tente novamente!");
}