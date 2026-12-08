document.addEventListener('DOMContentLoaded', () => {
    const cartoes = document.querySelectorAll('.cartao-viria');

    cartoes.forEach(cartao => {
        // Interação por clique (Mouse / Touch)
        cartao.addEventListener('click', () => {
            cartao.classList.toggle('girado');
            atualizarAcessibilidade(cartao);
        });

        // Interação por teclado para Acessibilidade (Enter ou Espaço)
        cartao.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                cartao.classList.toggle('girado');
                atualizarAcessibilidade(cartao);
            }
        });

        // Efeito de brilho dinâmico estilo holograma no mousemove
        cartao.addEventListener('mousemove', (e) => {
            const rect = cartao.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            cartao.style.boxShadow = `${(x - rect.width / 2) / 15}px ${(y - rect.height / 2) / 15}px 25px rgba(0, 240, 255, 0.25)`;
        });

        cartao.addEventListener('mouseleave', () => {
            cartao.style.boxShadow = 'none';
        });
    });

    function atualizarAcessibilidade(cartao) {
        const isGirado = cartao.classList.contains('girado');
        cartao.setAttribute('aria-pressed', isGirado);
    }

    // --- CONTROLES DO PAINEL DE ACESSIBILIDADE WCAG ---
    const btnContraste = document.getElementById('btn-contraste');
    const btnFonte = document.getElementById('btn-fonte');
    const btnCinza = document.getElementById('btn-cinza');
    const btnReset = document.getElementById('btn-reset');

    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('alto-contraste');
    });

    btnFonte.addEventListener('click', () => {
        document.body.classList.toggle('fonte-grande');
    });

    btnCinza.addEventListener('click', () => {
        document.body.classList.toggle('escala-cinza');
    });

    btnReset.addEventListener('click', () => {
        document.body.classList.remove('alto-contraste', 'fonte-grande', 'escala-cinza');
    });

    console.log("Sistema de Verificação de Fatos e Painel WCAG Inicializados com Sucesso.");
});