// Seleciona o botão e o parágrafo da mensagem
const botao = document.getElementById('btnCupom');
const mensagem = document.getElementById('mensagem');

// Função que será acionada pelo botão
function mostrarCupom() {
    // Sorteia um cupom diferente a cada clique
    const cupons = [
        "🎉 Cupom PAPEL10 — 10% de desconto em cadernos!",
        "🎉 Cupom ARTE20 — 20% de desconto em materiais de desenho!",
        "🎉 Cupom VOLTA5 — R$ 5,00 de desconto na primeira compra!",
        "🎉 Cupom ESTUDO15 — 15% de desconto em itens de escritório!"
    ];

    const sorteado = cupons[Math.floor(Math.random() * cupons.length)];

    mensagem.textContent = sorteado;
    mensagem.classList.add('visivel');
}

// Adiciona o evento de clique ao botão
botao.addEventListener('click', mostrarCupom);