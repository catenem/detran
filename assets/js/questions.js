
const LOCAL_JSON_URL = '../data/questoes_formatadas.json';
const GITHUB_JSON_URL = 'https://raw.githubusercontent.com/catenem/detran/refs/heads/main/data/questoes_formatadas.json';

let questoesAtuais = [];
let indiceAtual = 0;
let respostasUsuario = [];


const SEGUNDOS_POR_QUESTAO = 60; // altere aqui o tempo
let relogio = null;

function iniciarTempo(totalQuestoes) {
    const fim = Date.now() + totalQuestoes * SEGUNDOS_POR_QUESTAO * 1000;
    const atualizar = () => {
        const s = Math.max(0, Math.ceil((fim - Date.now()) / 1000));
        const h = Math.floor(s / 3600);
        const mm = String(Math.floor(s / 60) % 60).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        document.getElementById('timer').innerText = `⏱ ${h ? h + ':' : ''}${mm}:${ss}`;
        if (s === 0) {
            mostrarGabarito();
            document.getElementById('score-title').innerText += ' (tempo esgotado)';
        }
    };
    relogio = setInterval(atualizar, 500);
    atualizar();
}

function sair(destino) {
    if (confirm('Sair agora? Suas respostas serão perdidas.')) {
        window.location.href = destino;
    }
}


function voltar() {
    const veioDosModulos = (localStorage.getItem('moduloSelecionado') || '').startsWith('MÓDULO');
    sair(veioDosModulos ? 'beginner.html' : '../index.html');
}

async function iniciarQuiz() {
    const moduloSelecionado = localStorage.getItem('moduloSelecionado') || 'Todos';

    try {
        let resposta = await fetch(LOCAL_JSON_URL).catch(() => null);
        if (!resposta || !resposta.ok) resposta = await fetch(GITHUB_JSON_URL);
        if (!resposta.ok) throw new Error("Erro no download");
        
        const bancoCompleto = await resposta.json();

        if (moduloSelecionado === 'Todos') {
            questoesAtuais = bancoCompleto;
        } else {
            questoesAtuais = bancoCompleto.filter(q => q.modulo === moduloSelecionado);
        }

        if (questoesAtuais.length === 0) {
            document.getElementById('question-text').innerHTML = `<h1>Nenhuma questão encontrada para: ${moduloSelecionado}</h1>`;
            return;
        }

        carregarQuestao();
        iniciarTempo(questoesAtuais.length);

    } catch (erro) {
        document.getElementById('question-text').innerHTML = "<h1>Erro ao baixar o arquivo. Verifique o Github.</h1>";
        console.error(erro);
    }
}

function embaralhar(array) {
    let arrayCopia = [...array];
    for (let i = arrayCopia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arrayCopia[i], arrayCopia[j]] = [arrayCopia[j], arrayCopia[i]];
    }
    return arrayCopia;
}

function carregarQuestao() {
    const questao = questoesAtuais[indiceAtual];
    
    document.getElementById('progress').innerText = `Questão ${indiceAtual + 1} de ${questoesAtuais.length}`;
    
    const nivelCSS = questao.nivel.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    document.getElementById('difficulty').innerHTML = `<p class="${nivelCSS}">${questao.nivel}</p>`;
    
    document.getElementById('module-title').innerText = questao.modulo;

    document.getElementById('question-text').innerHTML = `<h1>${questao.numero}. ${questao.pergunta}</h1>`;

    let alternativas = [...questao.respostas_incorretas, questao.resposta_correta];
    alternativas = embaralhar(alternativas);

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    alternativas.forEach(textoAlternativa => {
        const btn = document.createElement('button');
        btn.className = 'option'; // Usando sua classe do CSS
        btn.innerText = textoAlternativa;
        btn.onclick = () => registrarResposta(textoAlternativa, questao.resposta_correta);
        optionsContainer.appendChild(btn);
    });
}

function registrarResposta(respostaSelecionada, respostaCorreta) {
    respostasUsuario.push({
        questao: questoesAtuais[indiceAtual],
        selecionada: respostaSelecionada,
        correta: respostaCorreta,
        acertou: respostaSelecionada === respostaCorreta
    });

    indiceAtual++;
    if (indiceAtual < questoesAtuais.length) {
        carregarQuestao();
    } else {
        mostrarGabarito();
    }
}

function mostrarGabarito() {
    clearInterval(relogio);
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';

    const containerResultados = document.getElementById('results-container');
    let acertos = 0;

    respostasUsuario.forEach((item) => {
        if (item.acertou) acertos++;

        const div = document.createElement('div');

        let html = `<h3>${item.questao.numero}. ${item.questao.pergunta}</h3>`;

        const corUser = item.acertou ? 'green' : 'red';
        const iconeUser = item.acertou ? '✓' : '✗';
        html += `<p style="color: ${corUser};"><strong>Sua resposta:</strong> ${iconeUser} ${item.selecionada}</p>`;

        if (!item.acertou) {
            html += `<p style="color: green; margin-bottom: 5px;"><strong>Correta:</strong> ✓ ${item.correta}</p>`;
        }

        if (item.questao.comentario) {
            html += `<div><strong>Comentário:</strong> ${item.questao.comentario}</div>`;
        }

        div.innerHTML = html;
        containerResultados.appendChild(div);
    });

    document.getElementById('score-title').innerText = `Gabarito Completo - Você acertou ${acertos} de ${questoesAtuais.length}`;
}

iniciarQuiz();
