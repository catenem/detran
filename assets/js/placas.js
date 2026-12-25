const PASTA = '../assets/img/placas/';
const QUESTOES_POR_RODADA = 20;

let questoes = [];
let indice = 0;
let respostas = [];

const $ = id => document.getElementById(id);
const caminho = placa => PASTA + encodeURIComponent(placa.arquivo);

// ===== CRONÔMETRO =====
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
            if (1) {
                window.location.href = destino;
            }
        }

function embaralhar(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function criarBotao(texto, aoClicar) {
    const botao = document.createElement('button');
    botao.className = 'option';
    botao.textContent = texto;
    botao.onclick = aoClicar;
    return botao;
}

function montarCategorias() {
    document.querySelectorAll('.btn-module').forEach(botao => {
        botao.onclick = () => iniciar(botao.dataset.categoria);
    });
}

function iniciar(categoria) {
    const banco = categoria === 'Todas' ? PLACAS : PLACAS.filter(p => p.categoria === categoria);
    questoes = embaralhar(banco).slice(0, QUESTOES_POR_RODADA);
    $('start-screen').hidden = true;
    $('play-screen').hidden = false;
    carregarQuestao();
    iniciarTempo(questoes.length);
}

// 3 nomes errados, de preferência da mesma categoria da placa
function alternativas(placa) {
    const erradas = embaralhar([...new Set(
        PLACAS.filter(p => p.categoria === placa.categoria && p.nome !== placa.nome).map(p => p.nome)
    )]).slice(0, 3);
    return embaralhar([placa.nome, ...erradas]);
}

function carregarQuestao() {
    const placa = questoes[indice];
    $('progress').textContent = `Questão ${indice + 1} de ${questoes.length}`;
    $('module-title').textContent = placa.categoria;
    $('aviso').hidden = true;
    $('placa').hidden = false;
    $('placa').src = caminho(placa);
    $('options').replaceChildren(...alternativas(placa).map(nome => criarBotao(nome, () => responder(nome))));
}

$('placa').onerror = () => {
    $('placa').hidden = true;
    $('aviso').hidden = false;
    $('aviso').textContent = `Imagem não encontrada: ${PASTA}${questoes[indice].arquivo}`;
};

function responder(nome) {
    respostas.push({ placa: questoes[indice], escolhida: nome });
    indice++;
    if (indice < questoes.length) carregarQuestao();
    else mostrarGabarito();
}

function mostrarGabarito() {
    clearInterval(relogio);
    $('quiz-screen').style.display = 'none';
    $('result-screen').style.display = 'block';
    let acertos = 0;

    respostas.forEach(({ placa, escolhida }, i) => {
        const acertou = escolhida === placa.nome;
        if (acertou) acertos++;

        const item = document.createElement('div');
        item.innerHTML = `
            <h3>Questão ${i + 1}</h3>
            <img class="placa-mini" src="${caminho(placa)}" alt="">
            <p style="color: ${acertou ? 'green' : 'red'}"><strong>Sua resposta:</strong> ${acertou ? '✓' : '✗'} ${escolhida}</p>
            ${acertou ? '' : `<p style="color: green"><strong>Correta:</strong> ✓ ${placa.nome}</p>`}`;
        $('results-container').appendChild(item);
    });

    $('score-title').textContent = `Gabarito Completo - Você acertou ${acertos} de ${questoes.length}`;
}

montarCategorias();
