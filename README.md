# Simulado Detran

## Estrutura
    index.html        tela inicial
    pages/            módulos, simulado e quiz de placas
    assets/css/       estilos
    assets/js/        um script por página e os dados das placas
    assets/img/       logo, fundo e placas/ (imagens do quiz)
    data/             banco de questões (JSON)
    scripts/          download das imagens das placas

## Imagens das placas
Mova o conteúdo de Downloads/placas_transito para assets/img/placas,
ou rode: python scripts/baixar_placas.py

## Questões
Publicado em um servidor, o site usa data/questoes_formatadas.json.
Aberto direto do disco, usa o arquivo do GitHub.
