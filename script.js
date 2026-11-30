// ===== CARRINHO =====
const botoesComprar = document.querySelectorAll('.btn-comprar');
const listaCarrinho = document.getElementById('listaCarrinho');
const totalSpan = document.getElementById('total');

let carrinho = []; // cada item: { nome, preco }
let total = 0;

function atualizarCarrinho() {
    if (carrinho.length === 0) {
        listaCarrinho.textContent = 'Nenhum item adicionado ainda.';
        totalSpan.textContent = 'R$ 0,00';
        return;
    }

    // Agrupa itens iguais
    const resumo = {};
    carrinho.forEach(item => {
        resumo[item.nome] = (resumo[item.nome] || 0) + 1;
    });

    listaCarrinho.innerHTML = Object.entries(resumo)
        .map(([nome, qtd]) => `• ${nome} (x${qtd})`)
        .join('<br>');

    totalSpan.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
}

botoesComprar.forEach(botao => {
    botao.addEventListener('click', () => {
        const nome = botao.dataset.produto;
        const preco = parseFloat(botao.dataset.preco);

        carrinho.push({ nome, preco });
        total += preco;

        atualizarCarrinho();

        // feedback visual no botão
        botao.textContent = '✓ Adicionado!';
        setTimeout(() => {
            botao.textContent = 'Adicionar ao carrinho';
        }, 900);
    });
});

// ===== FINALIZAR COMPRA =====
const btnCupom = document.getElementById('btnCupom');
const mensagem = document.getElementById('mensagem');

function finalizarCompra() {
    if (carrinho.length === 0) {
        mensagem.textContent = '🛒 Seu carrinho está vazio. Adicione um produto primeiro!';
        mensagem.classList.add('visivel');
        return;
    }

    const cupons = [
        "🎉 Cupom PAPEL10 — 10% de desconto em cadernos!",
        "🎉 Cupom ARTE20 — 20% de desconto em materiais de desenho!",
        "🎉 Cupom VOLTA5 — R$ 5,00 de desconto na próxima compra!",
        "🎉 Cupom ESTUDO15 — 15% de desconto em itens de escritório!"
    ];
    const sorteado = cupons[Math.floor(Math.random() * cupons.length)];

    mensagem.innerHTML =
        `✅ Compra finalizada no valor de <strong>R$ ${total.toFixed(2).replace('.', ',')}</strong>!<br>` +
        `Seu cupom: ${sorteado}`;

    mensagem.classList.add('visivel');

    // limpa carrinho após finalizar
    carrinho = [];
    total = 0;
    atualizarCarrinho();
}

btnCupom.addEventListener('click', finalizarCompra);