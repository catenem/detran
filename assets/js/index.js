// Botão Iniciante (Módulos) -> Vai para a tela de módulos
document.querySelector('.btn.beginner').onclick = () => {
    window.location.href = 'pages/beginner.html';
};

// Botão Intermediário (Parte 2) -> Salva a escolha e vai direto pras questões
document.querySelector('.btn.intermediate').onclick = () => {
    localStorage.setItem('moduloSelecionado', 'PARTE 2 - Teste seus conhecimentos');
    window.location.href = 'pages/questions.html';
};

// Botão Expert (Todas) -> Salva a escolha e vai direto pras questões
document.querySelector('.btn.expert').onclick = () => {
    localStorage.setItem('moduloSelecionado', 'Todos');
    window.location.href = 'pages/questions.html';
};

// Botão Placas -> Vai para o quiz de imagens
document.querySelector('.btn.placas').onclick = () => {
    window.location.href = 'pages/placas.html';
};
