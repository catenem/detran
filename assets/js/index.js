
document.querySelector('.btn.beginner').onclick = () => {
    window.location.href = 'pages/beginner.html';
};


document.querySelector('.btn.intermediate').onclick = () => {
    localStorage.setItem('moduloSelecionado', 'PARTE 2 - Teste seus conhecimentos');
    window.location.href = 'pages/questions.html';
};


document.querySelector('.btn.expert').onclick = () => {
    localStorage.setItem('moduloSelecionado', 'Todos');
    window.location.href = 'pages/questions.html';
};


document.querySelector('.btn.placas').onclick = () => {
    window.location.href = 'pages/placas.html';
};
