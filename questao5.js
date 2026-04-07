// Questão 5 - Avaliação de Desempenho do Aluno

// Importa o prompt
const prompt = require("prompt-sync")();

// Recebe as notas do aluno
let nota1 = parseFloat(prompt("Digite a primeira nota: "));
let nota2 = parseFloat(prompt("Digite a segunda nota: "));

// Calcula a média
let media = (nota1 + nota2) / 2;

// Exibe a média
console.log("Média do aluno: " + media);

// Verifica a situação do aluno
if (media === 10) {
    console.log("Desempenho Excelente.");
} else if (media >= 7) {
    console.log("Aprovado.");
} else if (media >= 5) {
    console.log("Recuperação.");
} else {
    console.log("Reprovado.");
}