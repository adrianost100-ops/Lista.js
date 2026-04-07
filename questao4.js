// Questão 4 - Simulador de Compra com Estoque

// Importa o prompt
const prompt = require("prompt-sync")();

// Recebe os dados do produto
let produto = prompt("Nome do produto: ");
let preco = parseFloat(prompt("Preço do produto: "));
let estoque = parseInt(prompt("Quantidade em estoque: "));
let quantidade = parseInt(prompt("Quantidade desejada: "));

// Verifica se há estoque suficiente
if (quantidade > estoque) {
    console.log("Erro: estoque insuficiente.");
} else {
    // Calcula o valor total da compra
    let total = preco * quantidade;

    // Aplica desconto de 5% se o valor for maior que 500
    if (total > 500) {
        total = total - (total * 0.05);
    }

    // Exibe o resultado da compra
    console.log("Produto:", produto);
    console.log("Quantidade comprada:", quantidade);
    console.log("Valor final da compra:", total);
}