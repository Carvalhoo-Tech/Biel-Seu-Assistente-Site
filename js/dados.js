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

// Os 3 moldes = os 3 universos da vitrine. Cores: fundo do slide e cor de destaque, por tema.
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
    rotulo: "PEDE ORÇAMENTO",
    pergunta: "Você faz orçamento?",
    palavra: "FUNIL",
    desc: "Cada pessoa que chega vira um cartão no seu painel, separada por assunto. Você vê quem está em conversa e quem recebeu proposta, e o lembrete cobra quem sumiu.",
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
    msg: "Oi, Gabriel! Eu trabalho com orçamento e quero ver como o Biel organizaria meus contatos.",
  },
  {
    id: "mensal",
    rotulo: "COBRA TODO MÊS",
    pergunta: "Você recebe todo mês?",
    palavra: "MENSAL",
    desc: "Cada contrato no seu painel, com o vencimento. Quem pagou fica marcado, você mesmo ou o Pix gerado pelo sistema, e o lembrete só vai pra quem ainda não pagou.",
    nichos: ["Aluguel de kitnet", "Mensalidades", "Escolinhas", "Academias"],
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
];

// "Como funciona": a história de um cliente, do site ao lembrete (exemplo: veterinário).
// Demo "Teste o Biel": um assistente de exemplo por nicho (negócios e nomes INVENTADOS, só pra demonstrar).
// molde: agenda (marca horário) · funil (pede orçamento) · contratos (cobra todo mês)
// art: artigo antes do nome do negócio ("cliente DA Clínica Patas")
// todos: a lista completa de negócios de cada molde ("+ ver todos" na demo). Os que têm demo abrem a conversa.
const MOLDES_DEMO = [
  { id: "agenda", nome: "Marca horário", emoji: "📅",
    todos: ["Unhas", "Sobrancelha e cílios", "Cabeleireiro", "Barbearia", "Depilação", "Estética", "Tatuagem", "Banho e tosa", "Veterinário", "Massoterapia", "Personal trainer", "Aulas particulares", "Lava-rápido", "Fotógrafo", "Dentista", "Psicólogo", "Nutricionista", "Fisioterapia"] },
  { id: "funil", nome: "Pede orçamento", emoji: "💬",
    todos: ["Advocacia", "Oficina", "Assistência técnica", "Marcenaria e planejados", "Reformas", "Eletricista", "Ar-condicionado", "Energia solar", "Buffet e festas", "Decoração", "Gráfica", "Corretor de imóveis", "Corretor de seguros", "Despachante", "Contabilidade"] },
  { id: "contratos", nome: "Cobra todo mês", emoji: "🔁",
    todos: ["Kitnet", "Aluguel direto (casa)", "Van escolar", "Escolinha de futebol", "Natação", "Pilates", "Academia pequena", "Escola de idiomas", "Cursinho", "Contador (honorário)"] },
];
const NICHOS = [
  {
    id: "unhas", nome: "Unhas", molde: "agenda", art: "do", negocio: "Studio da Ju", emoji: "💅", cliente: "Carla",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual do Studio da Ju 💅 O que você quer fazer?",
    servicos: [{ nome: "Mão", sinal: "R$ 15" }, { nome: "Pé", sinal: "R$ 15" }, { nome: "Pé e mão", sinal: "R$ 20" }, { nome: "Alongamento", sinal: "R$ 30" }],
    ocupados: ["Bia · mão", "Lu · pé e mão", "Rê · alongamento", "Nanda · pé", "Duda · mão", "Mari · manutenção"],
  },
  {
    id: "sobrancelha", nome: "Sobrancelha", molde: "agenda", art: "do", negocio: "Espaço Lívia", emoji: "✨", cliente: "Paula",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual do Espaço Lívia ✨ Qual procedimento?",
    servicos: [{ nome: "Design" }, { nome: "Design com henna" }, { nome: "Brow lamination", sinal: "R$ 40" }],
    ocupados: ["Gabi · design", "Tati · henna", "Jô · lamination", "Clara · design", "Vivi · henna", "Lia · design"],
  },
  {
    id: "vet", nome: "Veterinário", molde: "agenda", art: "da", negocio: "Clínica Patas", emoji: "🐾", cliente: "Thor",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual da Clínica Patas 🐾 Como posso ajudar o seu pet?",
    servicos: [{ nome: "Consulta" }, { nome: "Vacina" }, { nome: "Banho e tosa" }],
    ocupados: ["Mel · vacina V10", "Nina · retorno", "Bob · banho e tosa", "Luna · consulta", "Fred · vacina", "Pipoca · retorno"],
  },
  {
    id: "tatuagem", nome: "Tatuagem", molde: "agenda", art: "do", negocio: "Estúdio Traço Fino", emoji: "🖋️", cliente: "Lucas",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual do Estúdio Traço Fino 🖋️ O que você quer tatuar?",
    servicos: [{ nome: "Tattoo pequena", sinal: "R$ 50" }, { nome: "Tattoo média", sinal: "R$ 100" }, { nome: "Retoque" }],
    ocupados: ["Rafa · fechamento de braço", "Bia · fineline", "Caio · retoque", "Duda · lettering", "Leo · old school", "Mila · fineline"],
  },
  {
    id: "advocacia", nome: "Advocacia", molde: "funil", art: "do", negocio: "Escritório Dra. Paula", emoji: "⚖️", cliente: "João",
    saudacao: "Olá! Sou o Biel 🤖, assistente virtual do escritório da Dra. Paula. Sobre qual assunto você precisa de ajuda?",
    assuntos: ["Trabalhista", "Família", "Previdência", "Consumidor"],
    pergunta2: "Entendi. Tem algum prazo ou audiência marcada?", respostas2: ["Sim, tem prazo", "Não é urgente"],
    fim: "Anotei tudo. A Dra. Paula te responde até amanhã às 12h. (Eu só organizo: quem orienta é ela.)",
    lembrete: "Oi, João! A Dra. Paula te mandou a proposta na terça. Conseguiu ver? Se tiver dúvida, é só responder.",
    colunas: { Novo: ["Carla · família"], Conversa: ["Rui · consumidor", "Bia · trabalhista"], Proposta: ["Ana · previdência"] },
  },
  {
    id: "oficina", nome: "Oficina", molde: "funil", art: "da", negocio: "Oficina do Zé", emoji: "🔧", cliente: "Marcos",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual da Oficina do Zé 🔧 O que o carro está apresentando?",
    assuntos: ["Barulho", "Freio", "Revisão", "Ar-condicionado"],
    pergunta2: "Qual é o carro?", respostas2: ["Gol 2015", "Onix 2020", "HB20 2018"],
    fim: "Anotado! O Zé te manda o orçamento ainda hoje. Se quiser, já deixo um horário reservado.",
    lembrete: "Oi, Marcos! Conseguiu ver o orçamento? Essa semana ainda tenho horário na quinta.",
    colunas: { Novo: ["Rita · revisão"], Conversa: ["Léo · freio", "Sônia · barulho"], Proposta: ["Caio · embreagem"] },
  },
  {
    id: "assistencia", nome: "Assistência técnica", molde: "funil", art: "da", negocio: "Conserta Cel", emoji: "📱", cliente: "Renata",
    saudacao: "Oi! Sou o Biel 🤖, assistente virtual da Conserta Cel 📱 O que aconteceu com o aparelho?",
    assuntos: ["Tela quebrada", "Bateria", "Não liga", "Caiu na água"],
    pergunta2: "Qual é o modelo?", respostas2: ["iPhone 11", "Galaxy A54", "Moto G84"],
    fim: "Anotado! Te mando o orçamento em até 1 hora. Aprovou, fica pronto no mesmo dia.",
    lembrete: "Oi, Renata! O orçamento da sua tela vale até sexta. Quer que eu reserve a peça?",
    colunas: { Novo: ["Júlio · bateria"], Conversa: ["Tais · não liga", "Beto · tela"], Proposta: ["Nina · conector"] },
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
