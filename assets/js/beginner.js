const botoesModulo = document.querySelectorAll('.btn-module');

botoesModulo.forEach(botao => {
    botao.onclick = () => {
        // Pega o texto de dentro da tag <p> do botão clicado
        const nomeModulo = botao.querySelector('p').innerText.trim();
        
        // Salva na memória do navegador
        localStorage.setItem('moduloSelecionado', nomeModulo);
        
        // Redireciona para as questões
        window.location.href = 'questions.html';
    };
});
