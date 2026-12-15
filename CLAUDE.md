> IMPORTANTE: neste projeto, SEMPRE use a skill `site-vitrine-animada`
> (~/.claude/skills/site-vitrine-animada/). Comece pelo SKILL.md: a seção 0
> diz qual arquivo ler pra cada tarefa (componentes.md tem código testado:
> copie e adapte). O site é interativo e cinematográfico. Nunca um site comum.

# Projeto: Biel, seu assistente (site da própria empresa; antes "Carvalho Tech")

> **NOME DA EMPRESA (12/12/2026, decisão do Gabriel): "Biel, seu assistente"** (simpático/próximo). No topo:
> cabeça do robô + "**biel** seu assistente" (≤340px só "biel"); selo "Biel · sites e assistente de WhatsApp";
> rodapé "Biel, seu assistente · sites e atendimento no WhatsApp"; aba "Biel, seu assistente · …". `MARCA.empresa`.
> REPROVADOS: Carvalho Tech ("não quero que chame Carvalho Tech"), Biel Robô ("estranho"), Amigo Biel / Biel Amigo,
> Deixa com o Biel ("deixa o quê?"), só "Biel", Oi Biel / Chama o Biel / Fala Biel, Biel Tech, Assistente Tech
> (genérico, INPI nega, perde o Biel). Pendente: domínio (ex.: bielseuassistente.com.br), @ no Instagram e INPI.
> Pastas e documentos de fora (PLANO-COMERCIAL etc.) ainda dizem Carvalho Tech: trocar só se o Gabriel pedir.
> Mudou o visual do topo/abertura → refazer os prints `mini-site-*.webp` (pacotes) com `print-site.js`.

Contexto do negócio: `../PLANO-COMERCIAL.md` (frase, diferenciais, pacotes, estrutura da página)
e `../MODELO-SISTEMAS.md` (o que é o sistema, preços de referência).

## Marca (decidido em 12/12/2026)
- **Empresa:** Carvalho Tech (um "o" só). Escrito no logo em minúsculas: "carvalho **tech**"
  ("tech" mais leve).
- **Sistema (painel + assistente):** **Biel** (12/12, apelido de Gabriel), apresentado como ASSISTENTE:
  "Conheça o Biel, seu assistente do dia a dia". O mascote robô É o Biel (guia: "Oi, eu sou o Biel 👋").
  No site falar "assistente", não "robô". Na demo o assistente se apresenta como
  "Oi! Sou o Biel 🤖, assistente virtual do Studio da Ju 💅…" (12/12, pedido do Gabriel: o nome Biel e o emoji na
  mensagem); topo da conversa "Biel · assistente · online" (no celular "Biel · online", senão quebrava em 3 linhas).
  **Nome no robô:** "• Biel" (ponto azul do logo + nome) gravado no peito das 3 poses (`nome-peito.py`, a partir de
  `assets/ia-original/robo-*-sem-nome.webp`; na pose pensando fica na barriga, os braços cobrem o peito).
  **Logo do Biel nos painéis:** a cabeça do robô no lugar do C (barra "Biel" do notebook/celular da vitrine e da demo).
  REPROVADOS: "Biel" ("não gostei") e "Assistente Gabriel" (confunde com o Gabriel da reunião).
- **Frase da abertura (12/12, 2ª versão):** "Responder, marcar, lembrar:" + "deixa comigo." em azul
  Final do site: "O cliente chama a qualquer hora." + "Deixa comigo."
  REPROVADO: "Você só atende." (parece que a pessoa tem que atender o telefone) e
  "Eu monto o atendimento… Você só atende." (contradição).
- **NADA de verde nem de árvore** (nem o verde do WhatsApp nos botões).
- **Logo do site = o robô (12/12, pedido do Gabriel):** no topo, a cabeça do Biel (`assets/ia/robo-logo.webp`,
  recorte do `robo-oi`, feito por `recorte-cabeca.py`: a borda de baixo segue a curva da cabeça; corte reto
  deixava a cabeça "cortada" ou com pescoço) + "carvalho **tech**"; favicon `assets/ia/favicon.png` (mesma cabeça). Hover: inclina e a
  antena brilha. **Loader também é o robô** (12/12): a cabeça chega voando da direita, pousa com "digitando…" (3
  pontinhos) e a antena pisca; ao sair, a cabeça voa até o lugar do logo no topo. O C do "Sinal" só fica dentro do
  painel (barra "Biel").
- **Logo "Sinal" (antes):** C aberto (traço grosso, pontas redondas) com um ponto coral entrando pela
  abertura = a mensagem do cliente chegando. SVG em `rascunhos/proposta-marca.html` (direção 1).
  Biel pode usar o mesmo C com o ponto virando ✓ (a confirmar).

### Paleta: tema claro e escuro (variáveis CSS; mesmo nome, valor muda pelo `data-tema`)
| Variável | Pra quê | Escuro | Claro |
|---|---|---|---|
| `--fundo` | fundo da página | `#0F1A2E` tinta | `#F3EFE7` papel |
| `--superficie` | cards, balões, painel | `#1C2A47` | `#FFFFFF` |
| `--borda` | linhas e contornos | `#2A3A5C` | `#E2DCD0` |
| `--texto` | texto principal | `#F3EFE7` | `#0F1A2E` |
| `--suave` | texto secundário | `#AAB3C5` | `#4A5468` |
| `--acao` / `--ponto` | botões, ponto do logo | `#6FA8FF` azul-céu | `#1F4FE0` azul firme |
| `--sobre-acao` | texto do botão | `#0F1A2E` (7,2:1) | `#FFFFFF` (6,5:1) |
| `--destaque` | azul usado como TEXTO (assinatura, rótulos) | `#8AB8FF` | `#1F4FE0` |
| `--apoio` | ✓, chips, relógio 22:14 | `#A9B6FF` névoa | `#4C5FD6` índigo |
- Paleta **monocromática** (marinho + creme + tons de azul): calma e organizada, a promessa do Biel.
- Cor de cada universo da vitrine (só no slide, a interface continua azul-céu): marca horário =
  azul-céu, pede orçamento = lilás `#A9B6FF`/`#4C5FD6`, cobra todo mês = azul-gelo `#7DD3FC`/`#0B6FAE`
  (escuro/claro). Valores em `js/dados.js` → `MOLDES[].cores`.
- Tema: segue o modo do aparelho (escuro se não souber); botão sol/lua no topo troca e salva.

### Tipografia (1 fonte desde 12/12)
- **Bricolage Grotesque** (títulos 800, texto 400/600).
- **Destaques dos títulos** ("deixa comigo.", "E aí?", "faz falta hoje."…) na MESMA Bricolage 800, só que em
  `--destaque` (azul). REPROVADO (12/12): Instrument Serif itálico ("esse tipo de letra não gostei"); a fonte saiu
  do carregamento. Hoje o site usa 1 fonte só.

## Decisões já tomadas
- Logo "Sinal" escolhido entre 3 (Sinal, Balão, Fio).
- REPROVADOS (12/12): coral `#FF5B3A` ("botão vermelho") e amarelo-ouro ("azul com amarelo não
  combina"). Fundo marinho + creme mantido. Botão **azul-céu** usado na v1 por recomendação minha,
  enquanto o Gabriel não escolhe entre azul-céu, lilás, azul-gelo e azul elétrico
  (`rascunhos/cores-botao.html`).
- Botão do WhatsApp com o ícone do WhatsApp na cor do texto do botão (nada de verde).
- Atende **qualquer cidade**: nada de "Sorocaba e região" no site.

- **v1 (12/12/2026), "só pra ter a ideia"; caprichar depois.** Estrutura (PLANO-COMERCIAL 7):
  1. Abertura: frase entrando palavra por palavra + C gigante do logo se desenhando ao fundo +
     celular com conversa do robô em loop (só com a abertura na tela).
  2. O problema (`js/antes-depois.js`, 12/12): "22:14" + "O cliente chama às 22h. / *E aí?*" e ANTES E DEPOIS em
     **2 cards lado a lado** (no celular, empilhados): "Antes · Ninguém responde" (relógio do card corre 22:14 → 22:31 →
     22:47, cliente desiste, card esmaece) e "Depois · Com o Biel" ("digitando…", responde na hora, marca às 22:15).
     Cada card toca sozinho quando aparece. O "digitando…" fica por cima do lugar da resposta (fora do fluxo): se a
     altura mudar durante a rolagem, os links do menu param no lugar errado. REPROVADO: o celular com divisória
     arrastável ("não precisa ser celular, pode ser 2 cards").
     **Relógio no 22:14 (14/12, pedido do Gabriel: o relógio do final "tá repetido", juntar aqui):** relógio pequeno de
     24 h ao lado dos números (`.mini-rel`, lua de noite / sol de dia no meio). Girar (arrastar ou setas) muda os números
     gigantes, o título ("O cliente chama às 10h."), o céu (`.ceu-dia` cobre as estrelas de dia, `.ceu-sol` luz lilás no
     amanhecer/entardecer; o texto só fica claro se for noite no relógio) e a conversa dos 2 cards (`HORAS_CLIENTE` no
     `dados.js`, uma por faixa do dia, Studio da Ju). Os cards só trocam quando a pessoa para de girar (350 ms). A
     rolagem ainda leva de 18:00 a 22:14 até a pessoa mexer (`window.prob22` faz a ponte com o main.js). A cópia do
     card no "mergulho" é refeita com a conversa e as cores da hora (`window.mergulhoRefaz`, `.mg-dia`).
  3. Vitrine (`#pra-quem`, tela cheia): 4 universos = 4 moldes (o 4º, "Vende pelo site?", entrou em 14/12); troca em ONDA (12/12, no lugar do círculo): a cor entra
     pelo lado do gesto com a borda curva que achata no fim, crista clara (`.vt-crista`, cor `de`) na frente e o fundo do
     universo (`.vt-cobre`) 0,13 s atrás; A/B no celular 4x lento: onda 55,2 fps × círculo 55,6 (empate). Cena
     girando, pergunta letra por letra (palavra nunca quebra), palavra gigante vazada; cada cena
     (agenda / funil / contratos) tem uma animação em loop. Swipe, setas, ← →, autoplay 7 s.
  4. Teste o Biel (`#como`): demo interativa com mascote (ver abaixo). Substituiu as 5 etapas.
  5. Pacotes · 6. Quatro passos · 7. Dúvidas · 8. Final.
- **Quatro passos (12/12):** uma linha só presa à rolagem (scrub): enche descendo, **esvazia subindo**, e cada
  número acende quando a linha passa (o número fica parado na linha; o texto sobe). Pedido do Gabriel.
- **Passagens (12/12, só computador):** o conteúdo da seção que sai sobe, encolhe .96 e esmaece até .55 enquanto a
  próxima chega (skill componentes 19). Títulos `.sec-tit` sobem palavra por palavra de trás de uma máscara
  (no celular sobem inteiros: palavra por palavra custava ~1,5 fps no celular lento).
- **Final (14/12, `js/final.js`): o robô que a pessoa JOGA** ("um robô que você pode girar, jogar pro lado"):
  "Último teste: pode me jogar pro lado." / "Eu sempre volto. *E respondo.*". Arrasta e solta com força: ele sai
  rodando, quica nas bordas da seção (um pouco de gravidade), fica tonto ("Ui… 😵‍💫", pose pensando) e volta voando
  pro lugar comemorando, com uma frase de `FALAS_VOLTA` no balão ("Viu? Eu sempre volto. 😄"). Toque rápido: dá um
  giro ("Weee!"). Teclado: Enter/Espaço joga. Sem animação (reduced motion): toque só troca a pose e ele fala.
  Só transform no `.fi-jogo`; o `.fi-robo` dentro é do "chegar voando". Ideia futura: girar 360° de verdade com vídeo
  do Kling (frente/lado/costas no arrastar), se o Gabriel quiser.
  O relógio de 24 h que ficava aqui (12/12) foi pro 22:14. REPROVADO antes: linhas que entortam com o mouse (cópia da
  feltecsolutions.com.br). O "mascote arrastável" reprovado em 12/12 foi pedido de volta em 14/12, agora como jogar.
- **Robô em todo lugar (12/12), um por vez:**
  - **Chegada do Biel (12/12), em toda seção com robô:** ele chega voando do lado direito num arco baixo e pousa;
    quando a seção sai da faixa do meio da tela (descendo OU subindo) ele sai voando, e volta quando ela reaparece.
    Na abertura, na 1ª chegada, balão "Olá! Sou o Biel, seu assistente 👋" (`MARCA.ola`). Código: `voar`,
    `sairVoando`, `seguirRobo` no `main.js` (observa a SEÇÃO, não o robô: depois de sair voando o robô está fora da
    tela e nunca "voltaria"). Arco baixo (y −60) pra não passar atrás do menu fixo.
  - **Guia** (`js/guia.js`): robozinho que aparece PARADO no vão livre acima de cada seção (de preferência na margem
    de cima dela; medido pela posição final, sem as animações), chega voando, fala por 6 s e fica; ao trocar de
    seção sai voando. REPROVADO: deslizar seguindo a rolagem e ficar por cima de texto. Toque repete. Some onde já
    tem robô grande (abertura, demo, dúvidas, final) e no 22:14 (a fala "Oi, eu sou o Biel…" foi tirada: ele já se
    apresenta na abertura).
  - **Demo:** o robô fica NO MEIO, sentado em cima do notebook (ou entre os dois celulares no modo "Celular"). A
    resposta sai do celular do cliente, entra no robô (ele "pensa", visor acende, anel) e ele manda pro painel.
    Desde a 1ª mensagem cada resposta do cliente voa do celular pro visor (pílula com o texto) e a resposta do robô sai
    do visor e cai no celular (pílula "…"), pedido do Gabriel em 12/12.
  - **Dúvidas** (`js/duvidas.js`): robô pensativo com "?"; no computador, clicar na pergunta faz ele "programar"
    a resposta numa telinha de código AO LADO dele ("biel · respostas", cor do visor #01152D): digita
    `› biel.responder("pergunta")`, depois a resposta, depois `// pronto ✓`. Parado: "esperando sua pergunta".
    REPROVADO: resposta no visor (tampava a cara). No celular a resposta abre embaixo e ele só reage.
- REPROVADO (12/12): "o site inteiro é o robô" (cabeça = abertura, peito = painel…), protótipo feito e apagado.
  "Não gostei, deixe o nosso mesmo."
- Desempenho 14/12 (celular 4x lento, `auditoria-desempenho.js mob`, 2 medidas cada): antes das mudanças do dia
  19–37 ms por quadro na rolagem, depois 29–44 ms; zero 404. A medida varia muito de uma vez pra outra nesta máquina
  (não deu pra afirmar piora nem melhora); o 59,8 fps de 12/12 não se repetiu nem na versão antiga.
- Conferido em 12/12 (depois da demo): auditoria-menu sem ✘ (1280×576, 1440×900, 375×812, 375×667),
  varredura sem tela vazia, celular 4x lento a 59,8 fps (pior quadro 33 ms), 514 KB, zero 404.
  A auditoria do menu não mede `.demo-lado` (display: contents): medir a demo com o fim de `.demo-acoes`. A auditoria-contraste acusa
  botões em pílula por engano (mede o fundo em volta do botão); na conta real passam.
- **"Pede orçamento" virou "Marca visita" (14/12, Gabriel: "não tem como pedir orçamento sem o dono ver"):** aba da demo e
  rótulo da vitrine. A ideia do molde: o Biel CAPTA o contato na hora (a pessoa não procura outro) e marca a visita/reunião;
  diferente de "Marca horário" (serviço com duração fixa, o Biel marca sozinho na agenda). **Academia tirada** ("já tem
  sistema pronto, não vai migrar os clientes"); nichos do mensal na vitrine: kitnet, van escolar, escolinhas, cursinhos.
  Com a lista "+ ver todos" aberta, o botão flutuante do WhatsApp some (tampava o "Me chama").
- **Demo "Marca visita" revisada (14/12, prints do Gabriel: "você marcou horário sem a pessoa ver", "vai listar 1000
  carros?", "e se eu quero ver hoje?"):** o Biel OFERECE 3 horários e a pessoa escolhe (`horariosFunil` no `demo.js`);
  "hoje" só aparece se ainda der tempo pelo RELÓGIO DE VERDADE (o relógio do celular da demo mostra a hora real; o
  22:14 fica só na abertura e no 22:14). Oficina pergunta "carro, moto ou caminhão?" (nunca lista de modelos);
  assistência pergunta "iPhone ou Android?" e é balcão ("Hoje, até as 18h", avaliação na hora, sem compromisso),
  lembrete às 17h se for hoje. Advocacia com prazo: "separei os primeiros horários". Lembrete: véspera (amanhã) ou
  1 h antes (hoje). Campos em `NICHOS`: `oferta`, `slots`, `fecha`, `naHora`, `noCartao`, `fim`/`lembrete` com
  {quando}/{Quando}, `lembreteHoje`. Tatuagem: saudação "O que você quer fazer?" (antes "o que quer tatuar?").
- **Demo "Marca horário" revisada (14/12, "valida o marca horário também"):** dias DE VERDADE (`montarDias` no
  `demo.js`): Hoje (se ainda tem horário daqui a 1 h) · Amanhã · próximo dia; domingo fecha (vale no "Marca visita"
  também: sábado à noite oferece "Segunda"). Horário que já passou aparece apagado no painel ("já passou"). Confirmação
  tem "Trocar horário" (volta pra escolha do dia). Marcou pra daqui a menos de 2 h: "Te espero daqui a pouco!", sem
  lembrete; hoje: lembrete 1 h antes; outro dia: véspera 18h ("é o seu horário de…"). Lembrete da véspera sempre diz
  "amanhã". Veterinário pergunta "pra qual dos seus pets?" (Thor 🐶 / Luna 🐱, o Biel já conhece os pets do número;
  `pets`/`petsArt` pra "Pra Luna"/"da Luna"). Unhas: sinal só no alongamento (sinal nunca obrigatório). Remarcar com
  sinal pago: "o seu sinal continua valendo".
- **Quem pede orçamento: o Biel MARCA, não passa preço (14/12, decisão do Gabriel):** "não tem como passar um valor
  sem ver antes; é marcar uma reunião e nessa conversa falar de preço". Slide 2 da vitrine: "Precisa ver antes de
  passar o preço?", palavra gigante VISITA; o quadro do painel tem as colunas **Novo · Marcado · Proposta · Fechou**
  (antes "Conversa"), e a animação leva a Carla de Novo pra Marcado ("reunião sex 10h"). Demo (Advocacia, Oficina,
  Assistência técnica): o Biel marca reunião/visita/avaliação (`encontro`, `quando` em `NICHOS`), o cartão cai em
  "Marcado" e o botão extra é o lembrete da VÉSPERA (não mais "cobrar quem sumiu" sobre um orçamento). No celular
  some a coluna Proposta (nunca a Marcado). Preço só em serviço de tabela (ex.: pé e mão R$ 60 no 22:14).
- **4º universo "Vende pelo site?" (14/12, pedido do Gabriel: "cardápio, comprar dentro do site, coloque que nós
  faz também"):** palavra PEDIDO, cor lavanda (`#3B2A7A`/`#C4B5FD` escuro, `#ECE3FF`/`#6B4FD6` claro). Nichos:
  Lanchonete, Pizzaria, Doceria, Açaí, Loja de roupa, Presentes. Cena `pedidos`: notebook = painel "Pedidos de hoje"
  (#21…#24, exemplo inventado), celular = o CARDÁPIO que o cliente vê ("Lanchonete do Zé"; `celApp` no `montarCena`
  troca o app inteiro do celular). Loop: açaí vai pra sacola → Pagar → "Pago ✓" → o #23 cai no painel "pago ✓" →
  "saiu pra entrega 🛵". Texto honesto: pago só quando o Mercado Pago avisa; "saiu pra entrega" quem toca é a loja e o
  Biel avisa o cliente. **ATENÇÃO:** loja/cardápio com pagamento no site e a tela de pedidos AINDA NÃO EXISTEM no
  sistema; vender só sabendo que precisa construir (escolhido entre 4º universo, pacote e dúvida). Celular REALISTA (14/12, "é o cliente, tem que ser
  bonito, do lanche, do copo de açaí"): cara de app de delivery (capa com o lanche, logo "Zé", aberto · 30–40 min,
  categorias, cards com FOTO do produto, sacola flutuante "Ver sacola · Pagar com Pix"). Fotos `assets/ia/loja-{xbacon,
  acai,refri}.webp` (recorte, fundo verde); sem a foto aparece o emoji no quadrinho. X-bacon e açaí feitos (Gemini, 14/12; o fundo veio verde escuro
  e não #00FF00: pão de baixo ficou esverdeado e foi corrigido no recorte; no açaí o copo transparente mostrava o
  verde, ficaram manchas cinza que não aparecem no tamanho do card). Refri feito (14/12, verde certo, recorte limpo). No notebook o #23 nunca some (o
  buraco ficava feio): "aguardando Pix" → "pago ✓" → "saiu pra entrega 🛵". Flutuantes
  `float-sacola.webp` (camada 1, esquerda) e `float-moto.webp` (camada 2, direita), Gemini, recortados em 14/12.
- **Telas da vitrine = telas do painel** (12/12): topo com logo + "Biel" à esquerda e o nome
  da tela à direita (Agenda da semana / Contatos / Contratos); descrições falam "no seu painel".
- **Sem preço no site** (12/12): nem do pacote Site ("pagamento único · sob consulta").
- **Cards sem giro 3D na entrada** (12/12): rotationX deixava a letra tremida e o transform
  preso bloqueava o hover. Entrada só y/opacity com `clearProps`.
- **Texto honesto sobre o que o sistema sabe** (12/12): ele não lê o banco do cliente; só sabe
  o que alguém marcou no painel ou o que o Pix gerado por ele (Mercado Pago) avisou. Nada de
  frase que pareça mágica (ex.: slide do aluguel; no funil, Proposta/Fechou quem move é a pessoa).
- Portfólio (Felipe, Vitoria, Ana) fora da v1 até ter autorização. Cidade fora do "Quem sou".

- **Selo da abertura:** "Carvalho Tech · sites e assistente de WhatsApp" (no celular ≤420px só a 2ª parte).
  Sub: "Conheça o Biel, seu assistente do dia a dia…"; 2º botão "Conhecer o Biel".
- **Menu:** Telas (vitrine `#pra-quem`, que mostra as telas do painel) · Como funciona · Pacotes · Dúvidas.
- **Seção "Sobre a Carvalho Tech" TIRADA (12/12, pedido do Gabriel).** Os textos continuam em `SOBRE` no `dados.js`
  caso volte; CSS `.sobre/.frente/.pessoa` ficou sem uso.
- **Pacotes (12/12):** cada card abre com uma mini cena REALISTA ("não tá realista" → refeito): as mesmas fotos
  `notebook.webp`/`celular.webp` da demo, com um PRINT REAL do próprio site rolando na tela (`mini-site-pc.webp`,
  `mini-site-cel.webp`: 3 telas emendadas, `print-site.js`); "Assistente Biel" = robô + celular com o print do painel
  da agenda (`mini-painel-cel.webp`) e um brilho pulsando na linha marcada; "Completo" = notebook + celular + robô.
  Mudou o visual do site → tirar os prints de novo. As animações param com os pacotes fora da tela. Preço e "Quero saber" na mesma linha (cabe em 1280×576). Selo
  "recomendado" na linha do título (em cima da cena tampava o painel).
- **Vitrine com notebook + celular** (o painel abre nos dois). No celular a composição inverte: celular
  na frente, notebook atrás, sem o aviso.

- **Seção "Teste o Biel" (`#como`, feita em 12/12, `js/demo.js`):** o visitante escolhe o nicho
  (Unhas, Sobrancelha, Veterinário, Advocacia, Oficina, Kitnet; dados em `NICHOS` no `dados.js`, negócios
  inventados), conversa tocando nas respostas e a confirmação VOA do celular e cai no painel do notebook
  (agenda / cartão no funil / contrato pago), com aviso "Nova marcação pelo robô". Botão extra: lembrete da
  véspera (agenda) ou lembrete pra quem sumiu (funil). Kitnet: Pix gerado pelo sistema marca pago sozinho;
  "já paguei" fica "a conferir" (texto honesto). Começa sozinha ao aparecer, sem prender a rolagem.
  Computador: notebook à esquerda, celular na frente do teclado à direita (não tampa a tela do painel).
  Celular: só o celular; o painel entra deslizando DENTRO do aparelho; mascote ao lado; dica embaixo;
  em tela ≤700px de altura somem rótulo, dica e "Quero um desses" (flutuante do WhatsApp continua).
  O flutuante some enquanto os botões da demo estão na tela (celular).
- **Aparelhos realistas** (`celular.webp`, `notebook.webp` + máscaras `tela-*.png`): a tela da foto é
  vazada e o HTML entra por baixo com `matrix3d` (cantos medidos em `APARELHOS` no `demo.js`). Abertura
  usa o mesmo celular com a conversa em loop e o mascote acenando ao lado (poses seguem a conversa).
- **Demo deixa claro quem é quem (12/12):** rótulo "Seu cliente · no WhatsApp" no celular do cliente; botão
  "Você · seu painel no [Computador] [Celular]" troca o notebook pelo celular do dono com o painel (o painel abre
  nos dois). No celular do visitante, depois da marcação o aparelho troca sozinho pro celular do dono ("Agora é o
  seu celular, com o painel") e volta pro cliente com "← conversa".
- **Sinal antes de marcar (12/12):** com sinal, o robô gera o Pix e o horário fica **reservado 15 min · aguardando
  Pix** (contorno tracejado no painel); só depois do pagamento vira **sinal pago ✓** e confirmado.
- **Aparelhos de frente (12/12):** `celular.webp`/`notebook.webp` vêm de `ia-original/*-frente.png` (retos, sem
  perspectiva) → encaixe 2D `matrix()` em vez de `matrix3d` (que às vezes sumia com o texto no Chrome e deixava o
  celular "virado"). Proporções: celular 700×1387 (CSS usa `--cel-w * 2`), notebook 1200×712. Na demo do
  computador notebook e celular ficam LADO A LADO (`100% - --cel-w - 28px`; 12/12, "celular tá tampando o notebook").
- **Vitrine com aparelhos reais (12/12):** `montarCena` monta `.vt-note` + `.vt-cel` com as mesmas fotos e chama
  `window.encaixarAparelhos` a cada troca.
- **Mascote robô 3D** (escolhido 12/12 no lugar do avatar simples): robô flutuante creme com visor
  marinho, olhos azul-céu e antena com o ponto do logo. Poses recortadas em `assets/ia/robo-{oi,pensando,comemora}.webp`
  (mesma caixa, alinhadas; o "aponta" saiu outro robô 2x e foi descartado: o gesto de apontar é no código), geradas no ChatGPT na mesma conversa (mesmo robô). Reage na demo.
- **Fase "bonitão" (em andamento):** feitos a abertura com celular real + mascote, a demo e a vitrine com
  aparelhos reais (fotos de frente), passos, passagens, robô guia/demo/dúvidas, relógio no final, 22:14
  antes e depois e troca em onda na vitrine. Flutuantes por universo FEITOS (12/12): 2 por universo, estilo do
  mascote (creme fosco + marinho + brilho na cor do universo), dados em `MOLDES[].flutuantes` (x/y/w em % da cena
  dos aparelhos; camada 1 perto, 2 longe e some no celular). Ficam acima do notebook/celular, nunca sobre texto; na
  troca saem pro lado do gesto e os novos entram girando; flutuam em CSS (pausam fora da tela) e mexem com o mouse.
  Tela baixa (≤760px de altura): menores e colados no notebook. Celular: `.vt-palco` com 44px em cima pra não
  ficarem atrás do menu. **Pendente: `float-balao.png`** (balão com ✓, universo 1, camada 2, à direita); o relógio
  do ChatGPT (`float-relogio-chatgpt.png`) ficou de fora: brilhoso demais perto dos outros 5 (Gemini).

- **Venda = reunião (12/12):** nada de assinar/pagar no site. Todo botão leva pro WhatsApp do Gabriel,
  onde o **robô da própria Carvalho Tech** (Biel de verdade) pergunta o que a pessoa procura (site /
  robô + painel / os dois / dúvida), o negócio e o nome, e marca uma conversa de 20 min com o Gabriel.
  Na reunião ele entende o negócio e configura. Continua sem preço no site. Assinatura direto no site
  (e a cliente configurando sozinha) fica pra quando tiver muitos clientes.

- **O QUE A GENTE FAZ = "a porta da frente" (14/12, decisão do Gabriel):** a empresa organiza o caminho do cliente
  até o negócio: achar (site/Google) → chamar no WhatsApp → ser respondido → marcar → pagar o sinal (Pix do Mercado
  Pago; a gente só liga, não é sistema de pagamento) → ser lembrado. **Pra dentro não é com a gente:** estoque, nota
  fiscal, contabilidade, loja com carrinho e frete, app pra baixar, plataforma sob medida. Tipos de site que fazemos:
  do negócio, cardápio digital, vitrine de loja, portfólio. Cliente com iFood/BeeFood: site vitrine, botão leva pra lá.
  Explicação pro sócio: "vitrine + recepcionista; ninguém pede pra recepcionista fazer o estoque".
  Isso é decisão INTERNA (pra saber o que recusar), não vai pro site como lista do que não fazemos.
  **No site, tudo na ABERTURA (14/12):** trilha embaixo dos botões, "Acha › Chama › Responde › Marca › Paga › Lembra ›
  Volta" (`TRILHA` no `dados.js`, cada passo com texto), e embaixo dela o TEXTO do passo aceso (`.ab-trilha-txt`, ex.:
  "Cobra o sinal ou a mensalidade por Pix, só se você quiser."). Acende junto com a conversa do celular: "Acha" (2,4 s,
  chat vazio) → cliente chama → Biel responde com horários → marca 10h → sinal R$ 30 com "Pix copia e cola" → "Recebi
  o Pix ✓" → aviso "hoje · 18h" + lembrete → aviso "30 dias depois" + "Quer marcar o retorno?". No celular a trilha
  fica embaixo do aparelho (4 + 3). Em 1280×576 cabe com a trilha numa linha (tracinhos curtos, texto até 64ch).
  As mensagens antigas do chat saem por cima (`caber()` soma as alturas: o scrollHeight contava o translateY da bolha
  entrando e apagava tudo). "Volta" = o Biel chama de novo no ritmo que a dona marca no cliente (15 em 15 dias...).
  REPROVADOS (14/12): seção separada "O que a gente faz" / "O cliente chega. E volta." com card e porta ("isso tem que
  sair, não deve existir; jogar as informações lá em cima") e o link "O que faz" no menu; card "Da porta pra dentro ·
  é com você" e a pergunta "Você faz estoque?" ("parece que a gente não tem capacidade"). Sinal nunca como
  obrigatório: nem todo negócio cobra antes.
- **Nome da empresa vai mudar (14/12):** o Gabriel vai chamar um sócio (50/50) e quer um nome que não seja o apelido
  dele. **Biel continua como nome do robô/assistente.** Ideias dadas (nenhuma escolhida): Sempre Aberto (minha
  preferida), Chamou, Plantão, Balcão, Fila Zero, Recado. Conferir domínio, @ e INPI antes.
- **"A noite cai" (12/12, abertura → 22:14; escolhido entre 4 efeitos de rolagem):** descendo, um céu de noite
  (`.ceu`, fixo atrás do conteúdo, com estrelas e lua) aparece com a rolagem (scrub), o celular da abertura se
  afasta e o relógio gigante corre de 18:00 até 22:14; abertura e 22:14 ganham as cores do tema escuro (`.anoiteceu`)
  enquanto é noite; saindo do 22:14 o céu vai embora. `main` virou camada própria (z-index 0) pro céu ficar embaixo.
  Medido no celular 4x lento: com e sem o céu dá o mesmo (o céu não pesa).
  A troca do texto (`.anoiteceu`) segue o progresso da TIMELINE (céu passou de meia opacidade), não o da rolagem crua:
  com o atraso do scrub ficava texto escuro sobre céu escuro nas bordas (achado no pente fino de 12/12).
- **"Mergulho no card" (12/12, 22:14 → vitrine):** descendo, o card "Depois · Com o Biel" cresce até cobrir a tela e
  vira o fundo da vitrine. Camada fixa `.mergulho` (z-index 1, cor `--para` do slide atual) recortada com clip-path do
  retângulo do card até a tela inteira, conforme a rolagem; a vitrine (z-index 2) sobe por cima. O topo da vitrine
  começa na cor `--para` (degradê em `.vt-fundo`) pra emendar sem marca.
  Refeito (12/12, "o branco ficou estranho"): uma cópia do card (`.mg-copia`, cores da noite) cresce COM o conteúdo
  e esmaece; o fundo fica na cor escura do card e só vira o `--para` no fim (p .8→.98): trocar no meio dava um bloco
  cinza chapado.
- **"Notebook que viaja" (12/12, vitrine → demo, só computador >900px):** descendo, a tampa do notebook da vitrine
  fecha, ele voa num arco até o lugar do notebook da demo e lá a tampa abre (scrub; subindo desfaz). Cópias em
  `.note-voo` (fixo, z 60); os reais somem só durante a viagem. Termina em `top 22%` (com 12% o link do menu, em
  1280×576, parava no meio e a cópia ficava por cima). Ao esconder, esconder também `.nv-par`: filho com
  `visibility: visible` aparece mesmo com o pai `hidden` (era o "notebook parado" que o Gabriel viu).
  Tampa gira em 3D na dobradiça (`perspective rotateX` até −86°; `scaleY` parecia tela amassada, "tá bugado"). A cópia
  leva as variáveis de cor da origem (fora da seção ela perdia o azul e o painel ficava cinza). 
- **Aviso do WhatsApp da vitrine TIRADO (12/12, "tire essa mensagem que tampa o notebook"):** o card "Biel · agora…"
  que flutuava na frente do notebook saiu dos 3 universos (campo `aviso` e CSS removidos).
- **Guia embaixo do menu:** se o link do menu leva a seção até o topo, o vão onde o guia para fica sob o menu fixo;
  aí ele esmaece (`.guia.sob-topo`) até a página andar.
  Ideia ainda NÃO escolhida: "pacotes em leque".
- **Frase da demo (12/12):** "A gente configura do seu jeito, de acordo com o seu negócio." embaixo do título
  (`.demo-sub`; "a gente configura" porque quem configura é o Gabriel na reunião). Some no celular (cortava a demo).
- **Demo com moldes (12/12):** em cima 3 abas (📅 Marca horário · 💬 Pede orçamento · 🔁 Cobra todo mês,
  `MOLDES_DEMO`), embaixo os nichos daquele molde. Nichos: Unhas, Sobrancelha, Veterinário, **Tatuagem** (sinal no
  Pix) · Advocacia, Oficina, **Assistência técnica** · Kitnet, **Van escolar** (mensalidade, "você é a mãe do
  Pedro"). Campos novos em `NICHOS`: `art` (do/da/das), `papel` e `conta` (molde contratos). No celular as 3 abas
  dividem a largura, sem emoji. **"+ ver todos"** (12/12) no fim dos nichos abre a lista completa de negócios daquele
  molde (`MOLDES_DEMO[].todos`); os que têm demo vêm em azul com ▸ e abrem a conversa; rodapé "Não achou o seu? Me
  chama". Fica `position: fixed` e filha do `body` (dentro da `.demo`, que tem overflow hidden, era cortada). Abre
  embaixo da fileira ou, se não couber, pra cima; no celular sobe do pé da tela (gaveta). Fecha se a página rolar.
  Fecha com ×, Esc, toque fora e troca de molde.
- **Cache (12/12):** CSS e JS entram com `?v=...` no `index.html`. Mudou CSS/JS → trocar o `v` (o Firefox do Gabriel
  ficou com o `duvidas.js` antigo e a telinha das Dúvidas aparecia vazia).

## Pendências
- [ ] **Número do WhatsApp** real em `js/dados.js` (hoje `5500000000000`).
- [ ] Foto do Gabriel: só se a seção Sobre voltar (foi tirada em 12/12).
- [ ] Escolher o tom de azul definitivo dos botões.
- [ ] Fase "bonitão": cardápio de efeitos com o Gabriel (skill, seção 1), portfólio, páginas por
  nicho (`/veterinarios`, `/advogados`), "Teste você mesmo" apontando pro robô da Carvalho Tech.
- [ ] Conferir domínio, Instagram e INPI de "Carvalho Tech" e INPI de "Biel".
- [ ] `rascunhos/` fica fora do git quando o repositório do site for criado.
- [ ] **Portfólio para estudante (ideia, 14/12, ainda não decidido):** Gabriel quer oferecer site de portfólio pra
  estudante (design, arquitetura, programação, foto). Pode ficar no próprio site, sem página separada. Opções:
  (1) uma linha no pacote Site ("ou portfólio dos seus trabalhos, também pra estudantes"), (2) uma pergunta nas
  Dúvidas, (3) um 4º pacote "Portfólio" (risco de confundir o dono de negócio). Recomendação: 1 + 2.
