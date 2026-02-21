// Você está desenvolvendo o sistema de login de um app interno da empresa.
// O sistema precisa permitir que o usuário tente digitar sua senha corretamente até 3 vezes.
// Se digitar certo, exibe uma mensagem de acesso permitido.
// Se errar 3 vezes,bloqueia o acesso.

// Seu desafio é escolher o laço de repetição mais adequado para resolver este problema.

// Saída esperada:

// Tentativa 1 inválida.
// Tentativa 2 inválida.
// Acesso permitido!
// Copiar código
// Caso atinja o número total de tentativas:

// Acesso bloqueado. Número máximo de tentativas atingido.

const tentativas = ["1234", "admin", "secreto"];
const senhaCorreta = "secreto";

for (let i = 0; i < tentativas.length; i++) {
    const tentativa = tentativas[i];
    if (tentativa === senhaCorreta) {
        console.log("Acesso permitido!");
        break;
    } else {
        console.log(`Tentativa ${i + 1} inválida.`);
        if (i === tentativas.length - 1) {
            console.log("Acesso bloqueado. Número máximo de tentativas atingido.");
        }
    }
}