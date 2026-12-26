# Detran — Simulador de Prova Teórica

<img src="docs/prints/index-1.png" alt="Tela inicial" width="420">
Plataforma voltada à preparação para a prova teórica do Detran, com trilhas por nível, estudo modular (Módulos 1 a 4), simulado completo, quiz de placas por categoria, cronômetro por rodada e gabarito comentado[cite: 1, 2, 3, 4, 5, 6, 7, 8, 9].

## Funcionalidades

* **Navegação por perfil:** acesso direto pela tela inicial a módulos iniciais, revisão avançada (`PARTE 2 - Teste seus conhecimentos`), simulado completo (`Todos`) e quiz de placas, persistindo a seleção via `localStorage`[cite: 1, 6, 7, 9].
* **Estudo modular:** seleção de módulos temáticos em `beginner.html` (*MÓDULO 1 - Placas, Cores e Caminhos*, *MÓDULO 2 - Escolhas e Consequências*, *MÓDULO 3 - Na Direção da Segurança* e *MÓDULO 4 - Cuidar, Agir e Preservar*)[cite: 2, 5, 6].
* **Banco de questões:** carrega `data/questoes_formatadas.json` com fallback remoto no GitHub, exibindo nível de dificuldade, contador, temporizador (60s por questão) e embaralhamento de alternativas[cite: 3, 5, 9].
* **Quiz de placas:** sorteia rodadas de 20 questões a partir de `placas-dados.js`, permitindo filtrar por *Todas as placas*, *Regulamentação*, *Advertência*, *Serviços auxiliares* e *Marcas viárias*, com fallback visual caso a imagem não seja encontrada[cite: 4, 8, 10].
* **Correção e gabarito:** exibe pontuação final, respostas escolhidas, marcação de acerto/erro e comentários explicativos ao concluir a rodada ou encerrar o tempo[cite: 3, 4, 5, 8, 9].

## Prints da aplicação

| Tela | Captura | O que destacar |
| :--- | :--- | :--- |
| **Início (parte 1)** | ![Início 1](docs/prints/index-1.png) | Cabeçalho, logo e proposta principal |
| **Início (parte 2)** | ![Início 2](docs/prints/index-2.png) | Botões de etapa de estudo e rodapé |
| **Módulos** | ![Módulos](docs/prints/begginer.png) | Escolha entre os Módulos 1 a 4 |
| **Quiz de placas** | ![Quiz de placas](docs/prints/placas.png) | Categorias e exibição da placa |