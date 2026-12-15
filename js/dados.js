// Todo texto e dado do site mora aqui. Trocar aqui, não no HTML.

// PROVISÓRIO: trocar pelo número real (55 + DDD + número, só dígitos).
const WHATSAPP = "5500000000000";

const MARCA = {
  empresa: "Biel, seu assistente",
  produto: "Biel",
  frase: "Responder, marcar, lembrar:",
  assinatura: "deixa comigo.",
  sub: "Conheça o Biel, seu assistente do dia a dia: responde no WhatsApp, marca na agenda e lembra o cliente. Pra qualquer cidade.",
  selo: "sites e assistente de WhatsApp",
  ola: "Olá! Sou o Biel, seu assistente 👋",
  msgPadrao: "Oi, Gabriel! Vi o site do Biel e quero entender como funciona pro meu negócio.",
};

// Os 4 moldes = os 4 universos da vitrine. Cores: fundo do slide e cor de destaque, por tema.
const MOLDES = [
  {
    id: "horario",
    rotulo: "MARCA HORÁRIO",
    pergunta: "Você marca horário?",
    palavra: "AGENDA",
    desc: "O Biel oferece os horários livres e marca direto na agenda do seu painel. Na véspera, lembra o cliente. Ninguém esquece, ninguém fica sem resposta.",
    nichos: ["Veterinário", "Dentista", "Estética", "Psicólogo", "Barbearia", "Salão", "Personal"],
    cena: "agenda",
    // flutuantes: x/y em % da cena dos aparelhos (y negativo = acima do notebook); w = % da largura da cena;
    // camada 1 = perto (maior, mexe mais), 2 = longe (menor, mexe menos; some no celular)
    // PENDENTE: float-balao.webp (balão com ✓), camada 2, à direita
    flutuantes: [
      { src: "assets/ia/float-relogio.webp", camada: 1, x: 3, y: -54, w: 15, r: -8 },
    ],
    cores: {
      escuro: { de: "#16386B", para: "#0F1A2E", destaque: "#6FA8FF" },
      claro: { de: "#D6E5FF", para: "#F3EFE7", destaque: "#1F4FE0" },
    },
    msg: "Oi, Gabriel! Eu marco horário com meus clientes e quero ver como o Biel funcionaria pra mim.",
  },
  {
    id: "orcamento",
    rotulo: "MARCA VISITA",
    pergunta: "Precisa ver antes de passar o preço?",
    palavra: "VISITA",
    desc: "O Biel entende o que a pessoa precisa e marca a visita ou a reunião com você. Lá você vê e combina o preço. No painel, cada pessoa vira um cartão: chegou, marcou, recebeu a proposta, fechou.",
    nichos: ["Advogado", "Contador", "Oficina", "Energia solar", "Seguros", "Corretor", "Assistência técnica"],
    cena: "funil",
    flutuantes: [
      { src: "assets/ia/float-prancheta.webp", camada: 1, x: 4, y: -46, w: 15, r: -10 },
      { src: "assets/ia/float-aviao.webp", camada: 2, x: 80, y: -40, w: 12, r: 6 },
    ],
    cores: {
      escuro: { de: "#2B2F78", para: "#0F1A2E", destaque: "#A9B6FF" },
      claro: { de: "#E1E3FF", para: "#F3EFE7", destaque: "#4C5FD6" },
    },
    msg: "Oi, Gabriel! Eu só passo o preço depois de ver e quero ver como o Biel marcaria as visitas.",
  },
  {
    id: "mensal",
    rotulo: "COBRA TODO MÊS",
    pergunta: "Você recebe todo mês?",
    palavra: "MENSAL",
    desc: "Cada contrato no seu painel, com o vencimento. Quem pagou fica marcado, você mesmo ou o Pix gerado pelo sistema, e o lembrete só vai pra quem ainda não pagou.",
    nichos: ["Aluguel de kitnet", "Van escolar", "Escolinhas", "Cursinhos"],
    cena: "mensal",
    flutuantes: [
      { src: "assets/ia/float-moedas.webp", camada: 1, x: 78, y: -50, w: 15, r: 8 },
      { src: "assets/ia/float-sino.webp", camada: 2, x: 6, y: -38, w: 11, r: -12 },
    ],
    cores: {
      escuro: { de: "#0E4566", para: "#0F1A2E", destaque: "#7DD3FC" },
      claro: { de: "#D3EEFB", para: "#F3EFE7", destaque: "#0B6FAE" },
    },
    msg: "Oi, Gabriel! Eu recebo mensalidade/aluguel e quero ver como o Biel lembraria meus clientes.",
  },
  {
    // 14/12 (pedido do Gabriel): cardápio digital e loja com compra dentro do site. Pagamento pelo Mercado Pago
    // (Pix/cartão): só fica "pago" quando o Mercado Pago avisa. Notebook = painel de pedidos; celular = o cardápio.
    id: "pedido",
    rotulo: "VENDE PELO SITE",
    pergunta: "Você vende pelo site?",
    palavra: "PEDIDO",
    desc: "Cardápio ou loja no seu site: o cliente escolhe, paga por Pix ou cartão e o pedido cai pago no seu painel. Saiu pra entrega? O Biel avisa o cliente sozinho.",
    nichos: ["Lanchonete", "Pizzaria", "Doceria", "Açaí", "Loja de roupa", "Presentes"],
    cena: "pedidos",
    flutuantes: [
      { src: "assets/ia/float-sacola.webp", camada: 1, x: 3, y: -52, w: 13, r: -8 },
      { src: "assets/ia/float-moto.webp", camada: 2, x: 78, y: -42, w: 15, r: 4 },
    ],
    cores: {
      escuro: { de: "#3B2A7A", para: "#0F1A2E", destaque: "#C4B5FD" },
      claro: { de: "#ECE3FF", para: "#F3EFE7", destaque: "#6B4FD6" },
    },
    msg: "Oi, Gabriel! Quero vender pelo site (cardápio ou loja) e ver como o Biel cuidaria dos pedidos.",
  },
];

// "Como funciona": a história de um cliente, do site ao lembrete (exemplo: veterinário).
// Demo "Teste o Biel": um assistente de exemplo por nicho (negócios e nomes INVENTADOS, só pra demonstrar).
// molde: agenda (marca horário) · funil (marca visita, antes "pede orçamento": o Biel marca a visita/reunião, o preço é combinado lá) · contratos (cobra todo mês)
// art: artigo antes do nome do negócio ("cliente DA Clínica Patas")
// todos: a lista completa de negócios de cada molde ("+ ver todos" na demo). Os que têm demo abrem a conversa.
const MOLDES_DEMO = [
  { id: "agenda", nome: "Marca horário", emoji: "📅",
    todos: ["Unhas", "Sobrancelha e cílios", "Cabeleireiro", "Barbearia", "Depilação", "Estética", "Tatuagem", "Banho e tosa", "Veterinário", "Massoterapia", "Personal trainer", "Aulas particulares", "Lava-rápido", "Fotógrafo", "Dentista", "Psicólogo", "Nutricionista", "Fisioterapia"] },
  { id: "funil", nome: "Marca visita", emoji: "💬",
    todos: ["Advocacia", "Oficina", "Assistência técnica", "Marcenaria e planejados", "Reformas", "Eletricista", "Ar-condicionado", "Energia solar", "Buffet e festas", "Decoração", "Gráfica", "Corretor de imóveis", "Corretor de seguros", "Despachante", "Contabilidade"] },
  { id: "contratos", nome: "Cobra todo mês", emoji: "🔁",
    todos: ["Kitnet", "Aluguel direto (casa)", "Van escolar", "Escolinha de futebol", "Natação", "Pilates", "Escola de idiomas", "Cursinho", "Contador (honorário)"] },
];
const NICHOS = [
  {
    id: "unhas", nome: "Unhas", molde: "agenda", art: "do", negocio: "Studio da Ju", emoji: "💅", cliente: "Carla",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual do Studio da Ju 💅 O que você quer fazer?",
    servicos: [{ nome: "Mão" }, { nome: "Pé" }, { nome: "Pé e mão" }, { nome: "Alongamento", sinal: "R$ 30" }], // sinal só no serviço longo
    ocupados: ["Bia · mão", "Lu · pé e mão", "Rê · alongamento", "Nanda · pé", "Duda · mão", "Mari · manutenção"],
  },
  {
    id: "sobrancelha", nome: "Sobrancelha", molde: "agenda", art: "do", negocio: "Espaço Lívia", emoji: "✨", cliente: "Paula",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual do Espaço Lívia ✨ Qual procedimento?",
    servicos: [{ nome: "Design" }, { nome: "Design com henna" }, { nome: "Brow lamination", sinal: "R$ 40" }],
    ocupados: ["Gabi · design", "Tati · henna", "Jô · lamination", "Clara · design", "Vivi · henna", "Lia · design"],
  },
  {
    id: "vet", nome: "Veterinário", molde: "agenda", art: "da", negocio: "Clínica Patas", emoji: "🐾", cliente: "Thor", pets: ["Thor 🐶", "Luna 🐱"], petsArt: ["o", "a"], // o Biel já conhece os pets desse número
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual da Clínica Patas 🐾 Como posso ajudar o seu pet?",
    servicos: [{ nome: "Consulta" }, { nome: "Vacina" }, { nome: "Banho e tosa" }],
    ocupados: ["Mel · vacina V10", "Nina · retorno", "Bob · banho e tosa", "Luna · consulta", "Fred · vacina", "Pipoca · retorno"],
  },
  {
    id: "tatuagem", nome: "Tatuagem", molde: "agenda", art: "do", negocio: "Estúdio Traço Fino", emoji: "🖋️", cliente: "Lucas",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual do Estúdio Traço Fino 🖋️ O que você quer fazer?",
    servicos: [{ nome: "Tattoo pequena", sinal: "R$ 50" }, { nome: "Tattoo média", sinal: "R$ 100" }, { nome: "Retoque" }],
    ocupados: ["Rafa · fechamento de braço", "Bia · fineline", "Caio · retoque", "Duda · lettering", "Leo · old school", "Mila · fineline"],
  },
  {
    id: "advocacia", nome: "Advocacia", molde: "funil", art: "do", negocio: "Escritório Dra. Paula", emoji: "⚖️", cliente: "João",
    saudacao: "Olá! Sou o Biel 🤖, assistente virtual do escritório da Dra. Paula. Sobre qual assunto você precisa de ajuda?",
    assuntos: ["Trabalhista", "Família", "Previdência", "Consumidor"],
    pergunta2: "Entendi. Tem algum prazo ou audiência marcada?", respostas2: ["Sim, tem prazo", "Não é urgente"],
    // a pessoa ESCOLHE o horário (antes o Biel marcava sozinho); "hoje" só aparece se ainda der tempo (relógio de verdade)
    oferta: ["Como tem prazo, separei os primeiros horários livres da Dra. Paula (pode ser por vídeo). Qual fica melhor?", "Certo! Qual horário fica melhor pra conversar com a Dra. Paula? Pode ser por vídeo."],
    slots: [10, 14, 16], fecha: 18,
    fim: "Marcado ✓ Sua conversa com a Dra. Paula é {quando}. Lá ela entende o caso e fala de valores.",
    encontro: "Reunião",
    lembrete: "Oi, João! {Quando} é a sua conversa com a Dra. Paula. Confirma? 🙂",
    colunas: { Novo: ["Carla · família"], Marcado: ["Rui · consumidor", "Bia · trabalhista"], Proposta: ["Ana · previdência"] },
  },
  {
    id: "oficina", nome: "Oficina", molde: "funil", art: "da", negocio: "Oficina do Zé", emoji: "🔧", cliente: "Marcos",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual da Oficina do Zé 🔧 O que o seu veículo está apresentando?",
    assuntos: ["Barulho", "Freio", "Revisão", "Ar-condicionado"],
    // tipo de veículo, não modelo (lista de modelos seria infinita; o modelo o Zé vê na hora)
    pergunta2: "É carro, moto ou caminhão?", respostas2: ["Carro", "Moto", "Caminhão"], noCartao: "min",
    oferta: "Pra passar o valor, o Zé precisa ver. Quando você consegue trazer?",
    slots: [8, 10, 14, 16], fecha: 18,
    fim: "Marcado ✓ {Quando} o Zé te espera aqui na oficina 🔧",
    encontro: "Visita",
    lembrete: "Oi, Marcos! {Quando} o Zé te espera pra ver o veículo. Confirma? 🔧",
    colunas: { Novo: ["Rita · revisão"], Marcado: ["Léo · freio", "Sônia · barulho"], Proposta: ["Caio · embreagem"] },
  },
  {
    id: "assistencia", nome: "Assistência técnica", molde: "funil", art: "da", negocio: "Conserta Cel", emoji: "📱", cliente: "Renata",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual da Conserta Cel 📱 O que aconteceu com o aparelho?",
    assuntos: ["Tela quebrada", "Bateria", "Não liga", "Caiu na água"],
    pergunta2: "É iPhone ou Android?", respostas2: ["iPhone", "Samsung", "Motorola", "Outro"], noCartao: true,
    // balcão: dá pra levar HOJE sem hora marcada (se a loja ainda estiver aberta), o técnico avalia na hora
    oferta: "O valor depende do modelo e do defeito: o técnico avalia na hora, sem compromisso, e já te passa o preço. Quando você consegue trazer?",
    naHora: true, slots: [10, 14, 16], fecha: 18,
    fim: "Combinado ✓ Te espero {quando}. A avaliação leva uns 15 minutos 📱",
    encontro: "Avaliação",
    lembrete: "Oi, Renata! {Quando} é a avaliação do seu aparelho. Confirma? 📱",
    lembreteHoje: "Oi, Renata! A loja fecha às 18h: ainda dá tempo de trazer o aparelho pra avaliação 📱",
    colunas: { Novo: ["Júlio · bateria"], Marcado: ["Tais · não liga", "Beto · tela"], Proposta: ["Nina · conector"] },
  },
  {
    id: "kitnet", nome: "Kitnet", molde: "contratos", art: "das", negocio: "Kitnets do Sr. Antônio", emoji: "🏠", cliente: "Bruno",
    dono: "Sr. Antônio", valor: "R$ 850", vence: "dia 10", papel: "o inquilino", conta: "Seu aluguel",
    contratos: [["Kitnet 1 · Ana", "R$ 900 · dia 05", "pago ✓"], ["Kitnet 2 · Bruno", "R$ 850 · dia 10", "vence em 3 dias"], ["Kitnet 3 · Carla", "R$ 900 · dia 15", "em dia"], ["Kitnet 4 · Diego", "R$ 950 · dia 20", "em dia"]],
  },
  {
    id: "van", nome: "Van escolar", molde: "contratos", art: "da", negocio: "Van do Tio Beto", emoji: "🚐", cliente: "Sandra",
    dono: "Tio Beto", valor: "R$ 420", vence: "dia 10", papel: "a mãe do Pedro", conta: "A mensalidade da van do Pedro",
    contratos: [["Ana Clara · 5º ano", "R$ 420 · dia 05", "pago ✓"], ["Pedro · 2º ano", "R$ 420 · dia 10", "vence em 3 dias"], ["Lívia · 1º ano", "R$ 380 · dia 10", "em dia"], ["Davi · 4º ano", "R$ 420 · dia 15", "em dia"]],
  },
];

// "O que a gente faz" (14/12): o caminho do cliente, do primeiro oi até ele voltar. Só o que a gente FAZ
// (o card "Da porta pra dentro", com o que não fazemos, foi tirado: "parece que a gente não tem capacidade").
// trilha da abertura (14/12): o caminho do cliente, do primeiro oi até ele voltar. Cada passo acende junto com a
// conversa do celular e mostra o texto embaixo. Só o que a gente FAZ (nada de lista do que não fazemos).
const TRILHA = [
  { t: "Acha", d: "Te acha no Google e no seu site: do negócio, cardápio, vitrine ou portfólio." },
  { t: "Chama", d: "O cliente chama no WhatsApp, às 22h ou no domingo." },
  { t: "Responde", d: "O Biel responde na hora, do jeito que a gente combinou com você." },
  { t: "Marca", d: "Marca horário, visita ou reunião direto no seu painel." },
  { t: "Paga", d: "Cobra o sinal ou a mensalidade por Pix, só se você quiser." },
  { t: "Lembra", d: "Lembra o cliente na véspera. Ninguém esquece." },
  { t: "Volta", d: "Chama de novo no ritmo de cada cliente: uma de 15 em 15 dias, outra toda semana." },
];

// 22:14 com relógio (14/12): a pessoa gira o relógio e os 2 cards (antes/depois) trocam pra conversa daquela hora.
// ate = até que minuto do dia vale a faixa. c = cliente, r = Biel, c2/r2 = a marcação. Conversas de EXEMPLO.
const HORAS_CLIENTE = [
  { ate: 5 * 60, nome: "madrugada", c: "Oi, vocês atendem sábado?", r: "Atendo sim! 🙂 Sábado tenho 9h e 11h.", c2: "9h", r2: "Marcado! Sábado às 9h <b>✓</b> Te lembro na véspera." },
  { ate: 9 * 60, nome: "cedinho", c: "Dá pra remarcar meu horário de hoje?", r: "Claro! Hoje tenho 15h ou 17h.", c2: "17h", r2: "Remarcado pra hoje às 17h <b>✓</b>" },
  { ate: 12 * 60, nome: "manhã", c: "Qual o valor do pé e mão?", r: "Pé e mão sai R$ 60 🙂 Quer deixar um horário?", c2: "Quero, amanhã cedo", r2: "Amanhã às 9h <b>✓</b> Tá marcado!" },
  { ate: 14 * 60, nome: "almoço", c: "Tô no almoço, consigo marcar rapidinho?", r: "Consegue! Amanhã 10h ou 14h?", c2: "14h", r2: "Marcado! Amanhã às 14h <b>✓</b>" },
  { ate: 18 * 60, nome: "tarde", c: "Vocês fazem alongamento em gel?", r: "Faço sim! 💅 Sexta tenho 15h e 17h.", c2: "15h", r2: "Sexta às 15h <b>✓</b> Tá marcado!" },
  { ate: 21 * 60, nome: "fim do dia", c: "Saí do trabalho agora, ainda dá pra hoje?", r: "Hoje lotou 😕 Amanhã às 8h tem vaga.", c2: "Pode ser", r2: "Marcado! Amanhã às 8h <b>✓</b>" },
  { ate: 24 * 60, nome: "noite", c: "Boa noite! Tem horário amanhã pra pé e mão?", r: "Boa noite! 🙂 Amanhã tenho 10h, 14h e 16h.", c2: "14h", r2: "Marcado! Amanhã às 14h <b>✓</b> Te lembro na véspera." },
];

// final (14/12): o robô que a pessoa joga pro lado e volta. Frases quando ele volta.
const FALAS_VOLTA = ["Viu? Eu sempre volto. 😄", "Ufa! Voltei. Com o seu cliente é igual.", "Pode jogar de novo, eu aguento 💪", "Tonto, mas de volta pro trabalho 🤖"];

const PACOTES = [
  { nome: "Site interativo", cena: "site", desc: "Um site que se mexe, com a sua cara, no computador e no celular. Pagou, é seu.", preco: "pagamento único", itens: ["Feito do zero, sem modelo pronto", "Leva pro WhatsApp com mensagem pronta", "Aparece no Google"], msg: "Oi, Gabriel! Quero saber do pacote Site." },
  { nome: "Assistente Biel", cena: "biel", desc: "O Biel no seu WhatsApp + painel com login. Responde, marca, lembra e guarda a ficha.", preco: "implantação + mensalidade", itens: ["WhatsApp oficial, sem risco de bloqueio", "Agenda, contatos e lembretes automáticos", "Eu configuro tudo e te dou suporte"], destaque: true, msg: "Oi, Gabriel! Quero saber do assistente Biel." },
  { nome: "Completo", cena: "completo", desc: "Site interativo + Biel ligados: o botão do site já conversa com o Biel.", preco: "sob consulta", itens: ["Tudo do Site e do Biel", "O site manda o assunto pro Biel", "Desconto na implantação"], msg: "Oi, Gabriel! Quero saber do pacote Completo (site + Biel)." },
];

const PASSOS = [
  { titulo: "Conversa", texto: "Você me conta como atende hoje. Pode ser pelo WhatsApp ou por chamada." },
  { titulo: "Prévia", texto: "Eu monto uma prévia com o seu nome e te mando o link pra ver no celular." },
  { titulo: "Ajustes", texto: "A gente acerta textos, cores e mensagens do Biel juntos." },
  { titulo: "No ar", texto: "Publico, configuro no seu celular e fico de suporte." },
];

// Seção "Sobre" tirada do site em 12/12 (pedido do Gabriel). Dados guardados caso volte.
const SOBRE = {
  rotulo: "Sobre o Biel",
  titulo: "Duas frentes,",
  tituloAssina: "um responsável.",
  frentes: [
    { id: "site", nome: "Sites", texto: "Feitos do zero, com a cara do seu negócio, levando direto pro seu WhatsApp. Pagou, é seu." },
    { id: "sa", nome: "Assistente Biel", texto: "Seu assistente do dia a dia: responde no WhatsApp, marca no painel e lembra o cliente. Eu configuro e cuido; você paga por mês." },
  ],
  fecho: "Eu monto tudo e cuido de tudo. Você não precisa aprender sistema nenhum.",
  pessoa: {
    nome: "Gabriel de Carvalho",
    papel: "Fundador",
    texto: "Formado em Análise e Desenvolvimento de Sistemas, desenvolvedor backend. Criei o Biel porque vi muito negócio bom perdendo cliente por não responder o WhatsApp a tempo.",
  },
};

const FAQ = [
  { p: "Preciso entender de tecnologia?", r: "Não. Eu configuro tudo, inclusive no seu celular, e te mostro como usar o painel. Se der problema, você fala comigo." },
  { p: "O Biel usa o meu número de WhatsApp?", r: "Usa a API oficial do WhatsApp, a única sem risco de bloqueio. O ideal é um número só pra isso, e eu te ajudo a configurar." },
  { p: "O Biel vai responder coisa errada pro meu cliente?", r: "Ele só fala o que a gente combinou: horários, menu e perguntas fixas. Quando é algo diferente, passa pra você." },
  { p: "Atende a minha cidade?", r: "Sim. Funciona pra qualquer cidade, e a configuração pode ser por chamada de vídeo." },
  { p: "E se eu quiser cancelar?", r: "Você leva os seus dados (contatos, agenda, fichas). O site, se você comprou, continua seu." },
];
