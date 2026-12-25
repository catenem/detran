"""Baixa as imagens da página de placas do Destran, cada uma com seu nome.

Como usar:  python scripts/baixar_placas.py
Só usa a biblioteca padrão do Python (não precisa instalar nada).
"""
import re
import time
import unicodedata
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin
from urllib.request import Request, urlopen

URL = "https://www.destran.com.br/links/Consultas/placas/placas.htm"
PASTA = Path(__file__).resolve().parent.parent / "assets" / "img" / "placas"


def bloco(inicio, nomes):
    """Associa nomes separados por ';' a números de imagem consecutivos."""
    return {inicio + i: nome.strip() for i, nome in enumerate(nomes.split(";"))}


# Número do arquivo (placas23.gif -> 23) -> nome, conforme o texto da página
NOMES = {}
NOMES.update(bloco(1, "Ilustracao sinalizacao"))
NOMES.update(bloco(2, "Dê a preferência;Pare;Velocidade máxima;Sentido proibido;"
                      "Proibido virar à esquerda;Sentido obrigatório;Siga em frente;"
                      "Proibido ultrapassar"))
NOMES.update(bloco(10, "Curva acentuada à esquerda;Curva à esquerda;Curva à direita;"
                       "Pista acentuada em S à esquerda;Curva em S à direita"))
NOMES.update(bloco(19, "Área de estacionamento;Serviço telefônico;Serviço mecânico;Abastecimento"))
# Regulamentação
NOMES.update(bloco(23, "Parada obrigatória;Dê a preferência;Velocidade máxima;Sentido obrigatório;"
                       "Passagem obrigatória;Siga em frente;Vire à esquerda"))
NOMES.update(bloco(30, "Vire à direita;Siga em frente ou à esquerda;Siga em frente ou à direita;"
                       "Sentido proibido;Proibido virar à esquerda;Proibido virar à direita;"
                       "Proibido retornar"))
NOMES.update(bloco(37, "Proibido mudar de faixa;Carga máxima permitida;Altura máxima permitida;"
                       "Largura máxima permitida;Peso máximo permitido por eixo;"
                       "Comprimento máximo permitido;Estacionamento permitido"))
NOMES.update(bloco(44, "Alfândega;Mantenha-se à direita;Veículos lentos usem a faixa da direita;"
                       "Mão dupla;Pedestre ande pela esquerda;Pedestre ande pela direita;"
                       "Proibido ultrapassar"))
NOMES.update(bloco(51, "Proibido veículo de carga;Proibido veículos automotores;"
                       "Proibido trânsito de bicicletas;Proibido acionar buzina ou sinal sonoro;"
                       "Proibido trânsito de pedestres;Proibido parar e estacionar;"
                       "Uso obrigatório de corrente"))
NOMES.update(bloco(58, "Proibido trânsito de veículos de tração animal;"
                       "Proibido trânsito de máquinas agrícolas;Circulação exclusiva de bicicletas;"
                       "Sentido circular obrigatório;Circulação exclusiva de ônibus;"
                       "Proibido estacionar;Informação complementar"))
# Advertência
NOMES.update(bloco(65, "Curva acentuada à direita;Curva acentuada à esquerda;Curva à esquerda;"
                       "Curva à direita;Curva acentuada em S à esquerda;Curva acentuada em S à direita"))
NOMES.update(bloco(71, "Curva em S à esquerda;Junções sucessivas contrárias 1ª à esquerda;"
                       "Bifurcação em T;Bifurcação em Y;Entroncamento oblíquo à esquerda;"
                       "Entroncamento oblíquo à direita"))
NOMES.update(bloco(77, "Pista sinuosa à direita;Pista sinuosa à esquerda;Confluência à direita;"
                       "Confluência à esquerda;Pista irregular;Saliência ou lombada"))
NOMES.update(bloco(83, "Depressão;Declive acentuado;Aclive acentuado;Ponte móvel;"
                       "Mão dupla adiante;Área com desabamento"))
NOMES.update(bloco(89, "Pista escorregadia;Projeção de cascalho;Altura limitada;"
                       "Largura limitada;Ciclistas;Máquinas agrícolas"))
NOMES.update(bloco(95, "Passagem de pedestres;Área escolar;Crianças;Cuidado animais;"
                       "Animais silvestres;Semáforo à frente"))
NOMES.update(bloco(101, "Parada obrigatória à frente;Ponte estreita;Estreitamento de pista à direita;"
                        "Estreitamento de pista ao centro;Início de pista dupla;Fim de pista dupla"))
NOMES.update(bloco(107, "Via lateral à direita;Via lateral à esquerda;Cruzamento de vias;"
                        "Passagem de nível sem barreira;Passagem de nível com barreira;"
                        "Curva em S à direita"))
NOMES.update(bloco(113, "Inserção em círculo;Aeroporto;Vento lateral;Bonde;Sentido duplo;Sentido único"))
NOMES.update(bloco(119, "Rua sem saída;Obras;Cruz de Santo André;Passagem sinalizada de escolares;"
                        "Passagem sinalizada de pedestres;Junções sucessivas contrárias 1ª à direita"))
NOMES.update(bloco(125, "Pista dividida"))
# Indicação, serviços e educativas
NOMES.update(bloco(126, ";".join(f"Orientação e destino {i}" for i in range(1, 7))))
NOMES.update(bloco(132, "Serviço mecânico;Abastecimento;Serviço sanitário;Restaurante;Hotel;"
                        "Serviço telefônico;Área de camping;Aeroporto;Estacionamento de trailer;"
                        "Área de estacionamento;Transporte sobre a água;Ponto de parada;"
                        "Travessia de pedestres;Pronto socorro"))
NOMES.update(bloco(146, "Use o cinto;Obedeça a sinalização;Ultrapasse com segurança;"
                        "Pare fora da pista;Declive;Luz baixa;Ultrapassagem faixa contínua;"
                        "Luz baixa em neblina;Use freio motor;Verifique os freios;"
                        "Ultrapasse pela esquerda;Reduza a velocidade;Atrativos turísticos"))
# Marcas viárias, semáforos e gestos
NOMES.update(bloco(159, "Faixa de pedestre;Faixa tracejada;Faixa tracejada e contínua;"
                        "Faixa contínua;Faixa contínua dupla;Semáforo 1;Semáforo 2;"
                        "Gesto do agente 1;Gesto do agente 2;Gesto do agente 3"))


class ColetorDeImagens(HTMLParser):
    def __init__(self):
        super().__init__()
        self.imagens = []

    def handle_starttag(self, tag, attrs):
        src = dict(attrs).get("src")
        if tag == "img" and src:
            self.imagens.append(src.strip().replace("\\", "/"))


def baixar(url):
    pedido = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(pedido, timeout=30) as resposta:
        return resposta.read()


def nome_seguro(texto):
    """Remove acentos e caracteres que o sistema não aceita em nomes de arquivo."""
    texto = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^A-Za-z0-9 _-]", "", texto).strip()


def main():
    coletor = ColetorDeImagens()
    coletor.feed(baixar(URL).decode("latin-1"))

    PASTA.mkdir(parents=True, exist_ok=True)
    ok, falhas, vistas = 0, [], set()

    for src in coletor.imagens:
        url = urljoin(URL, src)
        achou = re.search(r"/placas(\d+)(?:gif)?\.(gif|jpe?g|png)$", url, re.IGNORECASE)
        if not achou or url in vistas:  # ignora ícones e repetidas
            continue
        vistas.add(url)

        numero, extensao = int(achou.group(1)), achou.group(2).lower()
        nome = nome_seguro(NOMES.get(numero, "Sem nome"))
        destino = PASTA / f"{numero:03d} - {nome}.{extensao}"

        try:
            destino.write_bytes(baixar(url))
            ok += 1
            print(f"OK    {destino.name}")
        except OSError as erro:
            falhas.append(url)
            print(f"ERRO  {url}: {erro}")
        time.sleep(0.2)  # para não sobrecarregar o site

    print(f"\n{ok} imagens salvas em {PASTA}")
    if falhas:
        print(f"{len(falhas)} falharam.")


if __name__ == "__main__":
    main()