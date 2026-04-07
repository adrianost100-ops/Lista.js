// Questão 1 - Sistema de Desconto Inteligente

// Importa o prompt para entrada de dados
const prompt = require("prompt-sync")();

// Recebe os dados do produto do usuário
let nome = prompt("Nome do produto: ");
let preco = parseFloat(prompt("Preço: "));
let quantidade = parseInt(prompt("Quantidade: "));

// Variável que guarda o desconto (começa em 0)
let desconto = 0;

// Verifica a quantidade para aplicar desconto
if (quantidade > 20) {
    desconto = 0.20; // 20% de desconto
} else if (quantidade > 10) {
    desconto = 0.10; // 10% de desconto
}

// Calcula o valor total da compra
let total = preco * quantidade;

// Calcula o valor final com desconto aplicado
let totalFinal = total - (total * desconto);

// Exibe os resultados
console.log("Produto:", nome);
console.log("Quantidade:", quantidade);
console.log("Preço final:", totalFinal);