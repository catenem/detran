# Detran — Simulador de Prova Teórica

Plataforma web estática em HTML, CSS e JavaScript voltada à preparação para a prova teórica do Detran, com trilhas por nível, estudo modular (Módulos 1 a 4), simulado completo, quiz de placas por categoria, cronômetro por rodada e gabarito comentado[cite: 1, 2, 3, 4, 5, 6, 7, 8, 9].

## Funcionalidades

* **Navegação por perfil:** acesso direto pela tela inicial a módulos iniciais, revisão avançada (`PARTE 2 - Teste seus conhecimentos`), simulado completo (`Todos`) e quiz de placas, persistindo a seleção via `localStorage`[cite: 1, 6, 7, 9].
* **Estudo modular:** seleção de módulos temáticos em `beginner.html` (*MÓDULO 1 - Placas, Cores e Caminhos*, *MÓDULO 2 - Escolhas e Consequências*, *MÓDULO 3 - Na Direção da Segurança* e *MÓDULO 4 - Cuidar, Agir e Preservar*)[cite: 2, 5, 6].
* **Banco de questões:** carrega `data/questoes_formatadas.json` com fallback remoto no GitHub, exibindo nível de dificuldade, contador, temporizador (60s por questão) e embaralhamento de alternativas[cite: 3, 5, 9].
* **Quiz de placas:** sorteia rodadas de 20 questões a partir de `placas-dados.js`, permitindo filtrar por *Todas as placas*, *Regulamentação*, *Advertência*, *Serviços auxiliares* e *Marcas viárias*, com fallback visual caso a imagem não seja encontrada[cite: 4, 8, 10].
* **Correção e gabarito:** exibe pontuação final, respostas escolhidas, marcação de acerto/erro e comentários explicativos ao concluir a rodada ou encerrar o tempo[cite: 3, 4, 5, 8, 9].

## Prints da aplicação

| Tela | Captura | O que destacar |
| :--- | :--- | :--- |
| **Início (`index.html`)** | `docs/prints/home.png` | Proposta principal e os 4 botões de etapa de estudo |
| **Módulos (`beginner.html`)** | `docs/prints/modulos.png` | Escolha entre os Módulos 1 a 4[cite: 2, 6] |
| **Questões (`questions.html`)** | `docs/prints/questoes.png` | Contador, cronômetro, badge de nível e alternativas[cite: 3, 9] |
| **Quiz de placas (`placas.html`)** | `docs/prints/placas.png` | Seleção por categoria e imagem da placa[cite: 4, 8] |
| **Gabarito / Resultados** | `docs/prints/gabarito.png` | Resumo de acertos, respostas e comentários[cite: 3, 4, 5, 8, 9] |

## Estrutura de pastas

```text
.
├── index.html
├── pages/
│   ├── beginner.html
│   ├── placas.html
│   └── questions.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── logo.png
│   │   └── placas/
│   └── js/
│       ├── beginner.js
│       ├── index.js
│       ├── placas-dados.js
│       ├── placas.js
│       └── questions.js
└── data/
    └── questoes_formatadas.json
