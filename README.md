# Ducado de Portucale

**Um Portugal que nunca existiu, no ano 950.** Um cenário de campanha original para um RPG de mesa (Daggerheart™ Compatible), feito a partir das lendas portuguesas: mouras encantadas nas fontes, olharapos nas serras, afogados nas noites de cheia. Este repositório é o **site para os jogadores**: tudo o que precisam de saber para criar uma personagem e entrar no mundo, sem spoilers.

🔗 **Site:** https://ducado.netlify.app/

![O mapa do Ducado, desenhado a partir de coordenadas reais](docs/img/mapa-ducado.png)

---

## O projeto

O Ducado de Portucale é uma campanha caseira que se joga como **campanha seguida**, com **one-shots** de vez em quando para trazer jogadores novos. Por isso o material para jogadores tem de se explicar sozinho: quem chega pela primeira vez abre o site, escolhe uma classe, lê as lendas da terra de onde vem e está pronto para jogar.

O projeto completo tem duas partes:

| Parte | O que é | Onde está |
|---|---|---|
| **Material dos jogadores** | O mundo, o mapa, as regras resumidas, a criação de personagem, as lendas e as notas de mesa | **Este repositório** |
| **Material do mestre** | Missões por lugar, encontros, bestiário, mapas e notas só do mestre, simuladores de sessões | Privado (spoilers) |

A separação é uma regra do projeto: nada do material do mestre entra aqui.

## O site (9 páginas)

| Página | O que tem |
|---|---|
| **Início** (`index.html`) | O pitch, o tom e os temas, como funciona o mundo e as diferenças em relação às regras base |
| **Mapa** (`mapa.html`) | Mapa clicável com 34 lugares: cada pino abre a descrição e as distâncias a pé. Filtros por tipo de lugar que levam à secção certa da lista. Tabela de distâncias e lugares fora do Ducado |
| **Regras** (`regras.html`) | Resumo das regras do SRD 2.0 para ter à mão durante o jogo, com as duas regras da casa da campanha e a interpretação da casa do movimento em combate |
| **Personagem** (`personagem.html`) | Criação de personagem passo a passo: as classes com a cara do Ducado, as ancestralidades, as comunidades com perguntas de background ligadas a lugares reais |
| **Pré-geradas** (`pregeradas.html`) | Seis personagens de nível 1 prontas a jogar, com retrato, números, cartas e história, ligadas umas às outras. «Usar esta personagem» abre a ficha na página de fichas (fica guardada no browser); também há o PDF para imprimir (frente e verso em A4) e o ficheiro para importar |
| **Fichas** (`fichas.html`) | Fichas de personagem guardadas no browser: a mesma organização da ficha de cada classe, para preencher, marcar durante o jogo (HP, Stress, Hope, Armor Slots, gold) e imprimir em A4. Assistente de criação em 8 passos, com as ideias do Ducado. Folhas extra quando a personagem as usa: o companheiro do Ranger Beastbound, as Martial Stances do Brawler e as Beastforms do Druid. Mesa de cartas (ancestralidade, comunidade, subclasse e cartas de domínio, refeitas a partir do SRD) para virar de lado, pôr tokens e fazer descansos. Lista de personagens, exportar e importar |
| **Lendas** (`lendas.html`) | As lendas do povo, arrumadas por onde se encontram: fontes e águas, serras, encruzilhadas, adros e castros, a casa à noite |
| **À mesa** (`mesa.html`) | Princípios de jogador, perguntas para a sessão zero e ferramentas de segurança |
| **GM** (`gm.html`) | O ecrã do mestre, para ter aberto durante a sessão: a Fear (com os ganhos dos descansos), countdowns que avançam com o resultado de cada rolagem, a luta (Battle Points e HP/Stress dos adversários, com as 86 fichas de tier 1 do SRD), as regras do lado do GM, dados e um gerador de nomes da época. Só regras: nada da história da campanha |

**Em inglês:** as 9 páginas também existem em inglês, em `/en/` (`/en/mapa`, `/en/fichas`…). O seletor PT/EN, no canto do cabeçalho, leva à mesma página na outra língua (e ao mesmo sítio da página). Os nomes portugueses (lugares, pessoas, criaturas) ficam como estão, explicados da primeira vez. As pré-geradas em inglês têm os mesmos números, e as fichas e o ecrã do GM guardam-se no mesmo sítio nas duas línguas. O material impresso continua só em português.

## Destaques técnicos

- **Site estático, sem frameworks.** HTML, CSS e JavaScript simples, publicados pelo Netlify a partir deste repositório no GitHub. Não há dependências nem passo de build no browser.
- **Gerador em Python (só biblioteca padrão).** `fonte/site.py` junta o texto de cada página com o cabeçalho, o menu e o rodapé comuns. Também constrói a página do mapa: os pinos, os cartões de cada lugar e as distâncias, calculadas a partir de uma só lista de rotas.
- **Mapa desenhado por código a partir de coordenadas reais.** Cada lugar é guardado em latitude e longitude. Um script com Pillow converte as coordenadas para píxeis sobre um mapa-base da região. A conversão usa uma transformação afim ajustada por mínimos quadrados a seis cidades de controlo, mais uma correção por distância inversa para os pontos de controlo baterem certo. O mesmo script desenha as estradas romanas e as serras, e exporta a posição de cada lugar em percentagem (`fonte/posicoes.json`) para os pinos do site ficarem sempre alinhados com a imagem.
- **Mapa interativo em JavaScript simples.** Tocar num pino mostra o lugar por baixo do mapa e guarda-o no endereço (`#lugar-…`), para se poder partilhar a ligação. Quando os pinos estão tão perto que se tapam (Portucale e Cale, Braga e Dume, e muitos mais no telemóvel), o toque escolhe o lugar mais perto do dedo e o painel mostra os vizinhos em “Aqui perto”. Os filtros mostram só um tipo de lugar no mapa e na lista e levam à secção respetiva.
- **Procura em todo o site.** Abre com a lupa do cabeçalho, com `/` ou com Ctrl+K, e procura nas 9 páginas enquanto se escreve: secções, lugares, regras, classes, lendas, perguntas. Não liga a acentos nem a singular e plural, aceita erros de escrita («Querias dizer…») e outras palavras para a mesma coisa («Porto» leva a Portucale). Uma pergunta por extenso também serve: se nenhum sítio tem as palavras todas, aparecem os que têm mais delas. Cada resultado abre no sítio certo da página, também no painel do mapa e no separador do ecrã do GM. O índice (`procura-dados.js`, cerca de 96 KB por língua) é tirado das páginas pelo `site.py`, só se descarrega quando alguém vai procurar e fica na cópia que funciona sem rede. Não procura nas cartas e armas da página de fichas nem nas fichas dos adversários do ecrã do GM, que têm as suas próprias listas.
- **Menu de três barras no telemóvel.** Abaixo de 768 px, e nos telemóveis deitados (até 1024 px de largura e 448 px de altura), o cabeçalho é uma só linha (o nome do site, a lupa e as três barras), presa no topo enquanto se desce; a altura dela está na variável `--cab` do `estilo.css`, que os saltos e as barras da ficha e do ecrã do GM descontam. No ecrã do GM com o telemóvel deitado não se prende, para sobrar ecrã. O menu abre por cima da página e fecha com um toque fora, com Esc, ao escolher uma página ou ao rodar o telemóvel. Sem JavaScript, o menu fica à vista.
- **Partilhar com QR code.** O botão de partilhar (ao lado da lupa no computador, dentro do menu no telemóvel) abre um cartão com o QR code do site, o endereço, «Copiar ligação» e, nos aparelhos que o têm, o menu de partilha do sistema. Cada língua tem o seu código. O `fonte/qr.py` desenha-os em SVG, com as cores do site e o D da letra dos títulos no centro; a correção de erros máxima (H) deixa lê-los com o centro tapado. Imprimir a página com o cartão aberto dá uma folha só com o título, o QR code e o endereço.
- **Botão «Instalar a app».** Está no menu do telemóvel, por baixo de «Partilhar o site», e no aviso da página de fichas. No Android e no computador abre a janela de instalação do browser (`beforeinstallprompt`); no iPhone e no iPad, onde um site não se pode instalar com um botão, abre um cartão com os dois passos. Só aparece onde dá para instalar, e nunca dentro da app. No iPhone, a app instalada escapa ao apagar dos dados ao fim de 7 dias, mas não vê o que está guardado no Safari: quem já tem fichas é avisado para as exportar antes.
- **Funciona sem rede (PWA).** Na primeira visita, um service worker (`sw.js`) guarda no telemóvel ou no computador o que faz falta sem rede, cerca de 3 MB: as páginas nas duas línguas, o mapa, os retratos, o estilo e as letras. Ficam de fora, e vêm da rede quando são precisos, os PDFs (descarregam-se e ficam no aparelho), as imagens de partilha, as letras que o site não usa e o PNG e o JPG que têm um WebP ao lado. À mesa, sem rede, o site abre na mesma, e pode ser instalado como app (“Adicionar ao ecrã principal”). Com rede, tudo vem da versão mais recente do servidor, menos as letras, que nunca mudam e vêm logo da cópia (as três do topo das páginas pedem-se logo com o estilo, por `preload`, e o mapa pede-se com prioridade alta); se a rede falhar, demorar mais de 3 segundos ou o servidor estiver em baixo, abre a cópia guardada. O `sw.js` é gerado pelo `site.py` com uma versão calculada a partir dos ficheiros que guarda: quando algum muda, os browsers confirmam cada ficheiro com o servidor, descarregam só os que mudaram e apagam a cópia antiga.
- **Fichas de personagem no browser.** A página de fichas segue a organização da ficha oficial de cada classe, com desenho próprio: a licença da comunidade não deixa copiar o design da Darrington Press. Guarda as personagens no `localStorage` a cada mudança. Exporta e importa ficheiros JSON, para fazer cópias ou passar a ficha ao GM. Os ficheiros importados são validados campo a campo e nunca entram como HTML. Dois separadores abertos não apagam as alterações um do outro. A impressão usa uma folha de estilo própria (`fichas-print.css`): frente e verso em duas páginas A4, a preto e branco, com o texto das cartas no verso. A mesa de cartas simula o jogo à mesa: cada carta usada vira-se de lado, e o Short rest, o Long rest e o Fim de sessão endireitam as cartas e limpam os tokens conforme o que cada carta diz (“once per rest”, “once per long rest”, “at the end of each session”). Os dados vêm do SRD 2.0 por um script que lê o PDF coluna a coluna, e as tabelas pela posição das colunas. Os testes confirmam cada frase e cada linha das tabelas com uma segunda leitura, feita com outra ferramenta.
- **Os termos das cartas explicam-se.** Nas cartas da página de fichas e no assistente, a primeira vez que aparece um termo de jogo (Hope, Vulnerable, Very Close…) fica sublinhada: um toque abre uma explicação de uma ou duas frases, na língua da página, com a ligação ao sítio certo das Regras. São 41 termos, na tabela `TERMOS` do `fichas.js`. Funciona com o teclado (Enter abre, Esc fecha) e dentro da carta ampliada; fechar a explicação não vira a carta, e no papel não há sublinhados.
- **Assistente de criação.** Oito passos, os do guia de personagem: classe, subclasse, ancestralidade e comunidade, traits, equipamento, cartas, Experiences e background. Cada escolha vai logo para a ficha, com as regras do SRD já aplicadas:
  - os traits distribuem-se como +2, +1, +1, +0, +0, −1;
  - Giant dá +1 HP e Human dá +1 Stress, também na ancestralidade mista;
  - as armas mágicas só ficam disponíveis com spellcast trait;
  - Evasion, Armor Score e thresholds já contam as features das armas e da armadura, e as regras especiais (sem armadura, Bare Bones, Untouchable, o Brawler's Strike, o Warrior que ignora o burden, os slots e bónus de algumas subclasses);
  - os valores escritos à mão ficam: só se recalcula um campo que ainda tem o último valor calculado;
  - o dano leva a Proficiency 1, e o inventário leva a poção com o nome do Ducado.
  - As ideias de Experiences e as perguntas da comunidade vêm do guia do Ducado.
- **Ecrã do GM.** Quatro separadores (Sessão, Luta, Regras, Dados), em cima no computador e numa barra fixa em baixo no telemóvel, ao alcance do polegar; cada separador lembra-se de onde se estava. A Fear tem um só controlo à vista: − e +, o número e uma barra de 12 segmentos onde se toca (ou se arrasta o dedo) para pôr o valor. No computador, é uma faixa de lado a lado na barra de cima, sempre à vista (com o rato por cima, a barra engrossa e marca o que o clique muda); o «Fear N ⌄» da faixa abre um painel por baixo dela com o último registo, os descansos, os PCs na mesa e o início da campanha (fecha com Esc, com um clique fora ou depois de um descanso), e o quadro da Fear não aparece (as mesmas peças mudam de sítio com a largura do ecrã). No telemóvel, o controlo está no quadro, com − e + grandes, e os descansos por baixo. Nos limites (0 e 12) a barra abana e nada muda; com «reduzir movimento» ligado, não há animações. Uma barra fixa no topo tem a Fear (no telemóvel, numa pílula que só aparece quando o quadro da Fear sai do ecrã), os countdowns mais perto de disparar, um botão para desfazer a última mudança e os cinco resultados de uma action roll: um toque soma 1 Fear nas rolagens com Fear e avança os countdowns, e um aviso curto diz o que mudou. Os countdowns seguem a tabela do SRD: os standard −1, os progress e os consequence conforme o resultado, e os long-term só nos descansos; os loops recomeçam (e sobem ou descem 1, se forem increasing ou decreasing). Na luta, o orçamento de Battle Points conta sozinho os ajustes de Solos e de lutas sem Bruisers, Hordes, Leaders nem Solos, e os Minions por grupos do tamanho do grupo de PCs. Cada adversário tem as marcas de HP e de Stress, um campo de dano que marca 1, 2 ou 3 HP pelos thresholds, a ficha do SRD, as criaturas que restam numa horda e o aviso de quando o ataque dela enfraquece. As fichas saem do PDF do SRD lidas coluna a coluna; alguns algarismos do PDF vêm numa letra à parte (caracteres de uso privado) e são traduzidos, conferidos na imagem das páginas. Os quadros das regras abrem e fecham e o ecrã lembra-se deles; uma caixa de procura (sem ligar a acentos) mostra só os quadros que têm a palavra e realça-a. No telemóvel, a tabela da Difficulty empilha os três verbos de cada trait.
- **Pronto para os motores de busca.** Cada página tem um título e uma descrição só seus, com as palavras que se procuram primeiro, e o endereço canónico (`/mapa`, como o Netlify serve as páginas), para o Google não contar `/mapa` e `/mapa.html` como duas páginas. As etiquetas Open Graph mostram uma imagem de partilha (`img/partilha.jpg`, 1200 × 630, desenhada pelo `icones.py` a partir do mapa) quando se manda uma ligação pelo WhatsApp ou pelo Discord. A página inicial tem os dados estruturados do site (JSON-LD `WebSite`), para o Google mostrar o nome «Ducado de Portucale» e não «netlify.app». O `site.py` gera o `robots.txt` e o `sitemap.xml`, e também o `llms.txt` ([llmstxt.org](https://llmstxt.org)), que diz aos assistentes de IA o que é o site, em que é que as regras diferem do SRD e que páginas há. A data de cada página no sitemap só muda quando a página muda: o `fonte/datas.json` guarda o hash e o dia. Cada página diz ao Google onde está a outra língua (`hreflang`, com o português como versão por omissão), e a versão inglesa tem a sua imagem de partilha (`img/partilha-en.jpg`).
- **Em duas línguas, sem duplicar código.** As páginas inglesas usam o mesmo estilo, os mesmos scripts e os mesmos ids que as portuguesas; só o texto muda. Os scripts escolhem a língua pelo `<html lang>`, com cada texto em pares `T("português", "inglês")`. O `fonte/en/origem.json` guarda o hash de cada fonte portuguesa do dia em que o inglês a acompanhou: quando o português muda, o `site.py` avisa até o inglês ser posto em dia.
- **Tema escuro em violeta e ouro.** Cores definidas como variáveis CSS, tipografia de iluminura (Uncial Antiqua) com Alegreya Sans. As letras vêm do próprio site (`docs/fontes/`, licença SIL Open Font License, com o texto ao lado) e não do Google Fonts, por isso quem visita não manda o seu endereço IP a terceiros.
- **Cena animada em pixel art na página inicial.** A companhia vê o sol pôr-se sobre Portucale e o Douro, e a noite chega e passa em 104 segundos. As peças foram modeladas em Blender e passadas para pixel art com uma paleta escolhida à mão; o `cena.js` desenha tudo num canvas pequeno, sem bibliotecas, mudando as cores da paleta (como nos jogos antigos), por isso a animação inteira cabe em ~120 KB. Cada píxel da arte ocupa um número inteiro de píxeis do ecrã, e a composição adapta-se: no computador o título fica por cima do lado escuro, no telemóvel por baixo da cena. Para quando sai do ecrã, tem um botão de parar, e quem pede menos movimento vê-a parada. Sem JavaScript fica a imagem.
- **Faixas animadas em cinco páginas.** Da mesma maneira e em ponto mais pequeno (35 a 100 KB cada uma), no cimo da página: nas Lendas, uma moura encantada penteia-se à beira de uma fonte, e a sombra dela no muro é, de vez em quando, a de uma serpente; na Personagem, a companhia está à volta de uma fogueira, ao pé de uma anta; À mesa, um velho conta histórias numa taberna, com chuva na janela; nas Regras, os dois d12 da Hope e da Fear rolam em cima de um livro e fica a brilhar o mais alto; no Mapa, uns almocreves passam numa crista, de madrugada. Cada uma é uma matriz de índices com duas luzes, uma fria e uma quente; o lume, a chuva, a névoa, as sombras e o céu são calculados no browser. O que têm em comum está no `cena-comum.js`, e cada página carrega só a sua. As Fichas, o ecrã do GM e as Pré-geradas não têm nenhuma: ali mexe-se muito na página.
- **Página perdida.** Quem abre uma ligação que não existe vê uma página do site (`404.html`), com a sua faixa: numa encruzilhada com nevoeiro, um halfling procura o caminho atrás de um mapa maior do que ele, e o burro vai-lhe comendo o mapa. Tem botões para o início, o mapa e a procura. O Netlify mostra-a em qualquer endereço, por isso as ligações dela partem da raiz (`<base>`); o `_redirects` dá a inglesa a quem se perde em `/en/`. Não entra no Google, na procura nem na cópia que funciona sem rede.
- **Acessível e responsivo.** Funciona em telemóvel (sem scroll horizontal; as tabelas largas deslizam dentro de uma caixa). Botões com `aria-pressed`, foco visível, `prefers-reduced-motion` respeitado e uma folha de estilo para imprimir.
- **Base histórica.** Os lugares que não vêm do texto original têm base documental do século X: *civitates* e castelos de fronteira (segundo o estudo de Mário Jorge Barroca), mosteiros, testemunhos moçárabes e salinas.
- **Verificado por testes.** No projeto completo, uma bateria de 814 testes automáticos confirma que o site, os mapas e o material do mestre dizem o mesmo. Por exemplo, cada lugar do mapa tem pino, cartão e secção. Os testes confirmam também que as distâncias batem certo em todo o lado, que o site não tem spoilers e que a licença está cumprida. Esses testes ficam no repositório privado.

## Estrutura

```
docs/                    o site publicado (Netlify)
  index.html, mapa.html, regras.html, personagem.html, pregeradas.html, fichas.html, lendas.html, mesa.html, gm.html
  404.html               a página perdida (gerada pelo site.py); _redirects: a inglesa para quem se perde em /en/ (editado diretamente)
  pregeradas/*.json      as fichas das personagens pré-geradas (formato da página de fichas), postas aqui por um script privado
  pregeradas/*.pdf       a ficha de cada uma em PDF (a folha impressa da página de fichas), impressa pelo mesmo script
  img/pregeradas/*.webp  os retratos das pré-geradas (iluminuras em fundo branco), postos aqui pelo mesmo script
                         (os *.jpg são os mesmos, para os browsers antigos)
  estilo.css             tema e layout (editado diretamente)
  site.js                menu do telemóvel, cartão de partilha, mapa clicável, filtros e registo do service worker (editado diretamente)
  procura.js             a janela da procura (editado diretamente)
  procura-dados.js       o índice da procura, tirado das páginas (gerado pelo site.py)
  manifest.json          nome, cores e ícones da app (editado diretamente)
  fichas.js              página de fichas: guardar, lista, exportar, importar, marcar (editado diretamente)
  fichas-dados.js        dados do SRD para as fichas (classes, subclasses, ancestralidades, comunidades, cartas de nível 1,
                         armas e armaduras de tier 1, Beastforms, stances), gerado por um script privado a partir do SRD
  img/dominios/*.png     ícones dos dez domínios (conteúdo livre do SRD), gerados pelo mesmo script
  fichas.css             a ficha no ecrã; fichas-print.css: a ficha impressa em A4 (editados diretamente)
  gm.js, gm.css          ecrã do GM: Fear, countdowns, luta, dados e nomes, guardados no browser (editados diretamente)
  gm-dados.js            fichas dos adversários de tier 1 do SRD e tabelas de nomes, gerado por um script privado
  cena-comum.js          o que as cenas em pixel art partilham: cores, pincéis, a composição das faixas, a animação na página e o botão de parar (editado diretamente)
  cena.js, cena-*.js     o desenho de cada cena: a da página inicial e as faixas das Lendas, da Personagem, À mesa, das Regras,
                         do Mapa e da página perdida (editados diretamente)
  img/cena*.bin          as peças de cada cena (paletas, camadas e fotogramas), geradas por um script privado a partir do Blender
  img/cena-*.webp        cada cena parada, em três ou quatro tamanhos: o que se vê antes de a animação arrancar (do mesmo script)
  sw.js                  service worker: guarda o site para funcionar sem rede (gerado pelo site.py)
  robots.txt, sitemap.xml  para os motores de busca (gerados pelo site.py)
  llms.txt               o site em poucas linhas, para os assistentes de IA (gerado pelo site.py)
  google714248eed761958e.html  verificação do Google Search Console (não apagar: o Google confirma-o de tempos a tempos)
  img/partilha.jpg       a imagem que aparece quando se partilha uma ligação (gerada pelo icones.py)
  _headers               cabeçalhos de segurança que o Netlify envia (Content-Security-Policy e outros; editado diretamente)
  img/mapa-ducado.webp   o mapa que as páginas mostram, gerado por código (o .png é o mesmo, para os browsers antigos
                         e para este README; img/mapa-ducado-en.*: o mesmo, com a legenda em inglês)
  img/partilha-en.jpg    a imagem de partilha da versão inglesa (gerada pelo icones.py)
  img/qr.svg, qr-en.svg  os QR codes do site, um por língua (gerados pelo qr.py)
  favicon.ico            ícone do separador, gerado pelo icones.py (o mesmo D do centro dos QR codes)
  img/icone-*.png        ícones da app (192, 512 e 180 para o iPhone), gerados pelo icones.py
  en/                    a versão inglesa: as 9 páginas com os mesmos nomes, a 404.html, o manifest.json, o fichas-dados.js,
                         o procura-dados.js e as pré-geradas (en/pregeradas/, com os PDFs), geradas como as portuguesas
fonte/
  site.py                gera as 9 páginas de docs/ e as 9 de docs/en/, as duas 404.html, o índice da procura, o sw.js, o robots.txt, o sitemap.xml e o llms.txt (a das pré-geradas a partir de docs/pregeradas/)
  datas.json             o dia em que cada página mudou pela última vez (para o sitemap; gerido pelo site.py)
  icones.py              gera os ícones da app e as imagens de partilha (precisa do Pillow)
  qr.py                  desenha os QR codes (precisa do segno, do fonttools e do brotli; só se corre se o endereço do site mudar)
  posicoes.json          posição de cada lugar no mapa, em percentagem
  paginas/               o texto de cada página
  en/                    o texto inglês de cada página, os textos do Ducado para o en/fichas-dados.js (fichas-dados.json)
                         e o origem.json (de que versão do português é o inglês)
```

## Ver no computador

```bash
python -m http.server 8765 --bind 127.0.0.1 --directory docs
```

Depois abre `http://localhost:8765`. O `--bind 127.0.0.1` deixa o site visível só neste computador; sem ele, o servidor abre-se a toda a rede local.

## Mudar alguma coisa

1. Edita o texto em `fonte/paginas/`. As descrições dos lugares estão no dicionário `L` de `fonte/site.py`, e as rotas na lista `DIST`, que serve para a tabela e para as distâncias de cada lugar.
2. Gera as páginas: `python -I fonte/site.py`.
3. Vê no computador (acima) e envia para o GitHub; o Netlify publica sozinho.

`estilo.css`, `site.js`, `procura.js`, `manifest.json` e os ficheiros `fichas*` e `gm*` (menos as páginas `.html` e os `*-dados.js`) editam-se diretamente em `docs/`; o corpo das páginas de fichas e do GM está em `fonte/paginas/fichas.body.html` e `fonte/paginas/gm.body.html`. Depois de os mudar, corre-se também o `site.py`: é ele que muda a versão do `sw.js`, e sem isso quem tem o site guardado continua a ver a cópia antiga.

**Procura:** o índice refaz-se sozinho com o `site.py`, a partir do texto das páginas. Para uma palavra que não está no texto levar a um sítio, junta-se ao dicionário `TAMBEM` do `site.py`, nas duas línguas.

**Sem rede:** o service worker só funciona em `https` (o Netlify) ou em `localhost`; aberto como ficheiro, o site trabalha como antes, mas sem cópia guardada. Para testar, abre o site no computador (acima), recarrega uma vez e, nas ferramentas do browser, põe a rede em “Offline”.

**Mapa:** a imagem e o `posicoes.json` são gerados por scripts que ficam fora deste repositório, porque também desenham os mapas do mestre. Quando um lugar muda, gera-se o mapa outra vez (as duas versões) e depois as páginas.

**Inglês:** quando uma página portuguesa muda, muda-se também a inglesa em `fonte/en/` e corre-se `python -I fonte/site.py --ingles-em-dia`, que regista que o inglês acompanhou o português. As descrições e as distâncias dos lugares em inglês estão no `site.py`, ao lado das portuguesas; os textos dos scripts, nos pares `T("…", "…")`.

## Publicar (Netlify)

O site está no ar em https://ducado.netlify.app/. O Netlify publica de novo sempre que o repositório no GitHub muda. As definições (Site configuration → Build & deploy) são:

| Campo | Valor |
|---|---|
| Branch to deploy | `main` |
| Build command | *(vazio: as páginas já vêm geradas)* |
| Publish directory | `docs` |

O `netlify.toml` diz o mesmo (pasta `docs`, sem build). O site não precisa de build no servidor: as páginas geram-se no computador com `fonte/site.py` e envia-se a pasta `docs/` já pronta.

**Segurança:** o `docs/_headers` diz ao Netlify que cabeçalhos enviar: uma Content-Security-Policy que só deixa correr os scripts do próprio site (nada de scripts inline nem de outros sites) e não deixa a página pedir nada a outros sites (as letras estão no próprio site), `nosniff`, nenhuma moldura (iframe) e uma Referrer-Policy. O site não tem formulários que enviem dados, nem contas, nem cookies: as fichas ficam só no browser de cada jogador.

## Licenças

O repositório junta material com três licenças:
- **O código e o conteúdo original** (cenário, textos, mapa, scripts, HTML, CSS e JavaScript): licença MIT, no ficheiro [`LICENSE`](LICENSE).
- **O que vem do SRD 2.0**: o texto das regras e os dados de jogo nas páginas, em `docs/fichas-dados.js` e `docs/gm-dados.js`, nas pré-geradas em `docs/pregeradas/` e nos ícones dos domínios em `docs/img/dominios/`. É © Critical Role, LLC, usado nos termos da DPCGL 2.0 (ver abaixo), e não está sob a MIT.
- **As letras** em `docs/fontes/` (Alegreya Sans e Uncial Antiqua): SIL Open Font License 1.1, com o texto de cada uma ao lado (`OFL-*.txt`). Também não estão sob a MIT.

### SRD 2.0 e DPCGL 2.0

O site partilha material do SRD 2.0, por isso segue a Darrington Press Community Gaming License 2.0 (secção 4.1, uso não comercial). O rodapé de todas as páginas tem:
- a atribuição oficial: *"This product includes materials from the Daggerheart System Reference Document 2.0, © Critical Role, LLC. under the terms of the Darrington Press Community Gaming (DPCGL) License. More information can be found at https://www.daggerheart.com. There are no previous modifications by others."*;
- as ligações para o SRD (daggerheart.com/srd) e para a licença (darringtonpress.com/license);
- a indicação de que as regras foram resumidas e traduzidas por nós.

**Regras do nome "Daggerheart"** (secção 2.5): não pode aparecer em títulos nem na "capa" (o topo da página inicial); no texto descritivo leva "Compatible" ao lado ("Daggerheart™ Compatible"). Se o projeto for algum dia comercial, a secção 4.2 pede ainda o logótipo de conteúdo da comunidade.

O cenário, os textos e o mapa são originais. As lendas são do povo português.
