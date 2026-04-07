// Questão 2 - Classificador de Número

// Importa o prompt
const prompt = require("prompt-sync")();

// Recebe um número do usuário
let numero = parseInt(prompt("Digite um número: "));

// Verifica se é positivo ou negativo
if (numero >= 0) {
    console.log("O número é positivo.");
} else {
    console.log("O número é negativo.");
}

// Verifica se é par ou ímpar
if (numero % 2 === 0) {
    console.log("O número é par.");
} else {
    console.log("O número é ímpar.");
}