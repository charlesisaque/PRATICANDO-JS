// Imagine que você está desenvolvendo uma interface de atendimento online.
// Quando o usuário envia uma pergunta, o sistema precisa simular que está "pensando"
// ou "processando a resposta", e só depois exibir a resposta final.

// Sua tarefa é criar uma função chamada responderUsuario, que receba dois parâmetros:

// o nome do usuário, e
// uma função de callback que será executada após 3 segundos.

responderUsuario("Camila", mostrarResposta);

function responderUsuario(nome, callback) {
    console.log(`Olá, ${nome}! Estou processando sua pergunta...`);
    setTimeout(() => {
        callback(nome);
    }, 3000);
}

function mostrarResposta(nome) {
    console.log(`Obrigado por esperar, ${nome}! Aqui está a resposta para sua pergunta.`);
}


