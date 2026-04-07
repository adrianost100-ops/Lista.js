// Questão 3 - Sistema de Login

// Importa o prompt
const prompt = require("prompt-sync")();

// Define a senha correta
let senhaCorreta = "1234";

// Define o número máximo de tentativas
let tentativas = 3;

// Loop para permitir até 3 tentativas
while (tentativas > 0) {
    let senha = prompt("Digite a senha: ");

    // Verifica se a senha está correta
    if (senha === senhaCorreta) {
        console.log("Acesso permitido.");
        break; // encerra o loop se acertar
    } else {
        tentativas--; // diminui uma tentativa

        // Mostra quantas tentativas restam
        if (tentativas > 0) {
            console.log("Senha incorreta. Tentativas restantes: " + tentativas);
        } else {
            console.log("Acesso bloqueado.");
        }
    }
}