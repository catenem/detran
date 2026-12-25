const botoesModulo = document.querySelectorAll('.btn-module');

botoesModulo.forEach(botao => {
    botao.onclick = () => {
        const nomeModulo = botao.querySelector('p').innerText.trim();
        
        localStorage.setItem('moduloSelecionado', nomeModulo);
        
        window.location.href = 'questions.html';
    };
});
