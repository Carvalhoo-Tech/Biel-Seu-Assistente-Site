/* Biel · site (v1). Dados em js/dados.js. */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = () => matchMedia("(max-width: 900px)").matches;
  const temGsap = typeof gsap !== "undefined";
  const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg || MARCA.msgPadrao)}`;
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const tema = () => document.documentElement.dataset.tema;

  if (temGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- WhatsApp: todo [data-wa] leva a mensagem padrão ---------- */
  $$("[data-wa]").forEach((a) => {
    a.href = wa(a.dataset.wa || "");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Textos vindos do dados.js ---------- */
  const fraseEl = $(".ab-frase");
  fraseEl.innerHTML = MARCA.frase.split(" ").map((p) => `<span class="pal"><span>${p}</span></span>`).join(" ");
  $(".ab-assina").innerHTML = `<span class="pal"><span>${MARCA.assinatura}</span></span>`;
  $(".ab-sub").textContent = MARCA.sub;
  $(".ano").textContent = new Date().getFullYear();

  /* ---------- Tema claro/escuro ---------- */
  const metaCor = $('meta[name="theme-color"]');
  function aplicarTema(t) {
    document.documentElement.dataset.tema = t;
    metaCor.content = t === "claro" ? "#F3EFE7" : "#0F1A2E";
    try { localStorage.setItem("tema", t); } catch (e) {}
    pintarVitrine(atual, true);
  }
  $(".tema-btn").addEventListener("click", () => aplicarTema(tema() === "claro" ? "escuro" : "claro"));

  /* ---------- Lenis + rolagem ---------- */
  let lenis = null;
  if (!reduz && typeof Lenis !== "undefined" && temGsap) {
    lenis = new Lenis({ lerp: 0.075 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.addEventListener("refresh", () => lenis.resize());
  }
  const topo = $(".topo");
  function irPara(hash) {
    const alvo = hash === "#inicio" ? 0 : $(hash);
    if (alvo === null) return;
    // seção de tela cheia já reserva o espaço do topo: para no começo dela
    const off = alvo !== 0 && alvo.hasAttribute("data-cheia") ? 0 : -($(".topo").offsetHeight - 1);
    if (lenis) lenis.scrollTo(alvo, { offset: alvo === 0 ? 0 : off, duration: 1.3 });
    else window.scrollTo({ top: alvo === 0 ? 0 : alvo.getBoundingClientRect().top + scrollY + off, behavior: reduz ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    e.preventDefault();
    fecharMenu();
    irPara(a.getAttribute("href"));
  });
  const aoRolar = () => topo.classList.toggle("rolou", scrollY > 20);
  addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ---------- Menu do celular ---------- */
  const menuBtn = $(".menu-btn");
  function fecharMenu() {
    if (!document.body.classList.contains("menu-aberto")) return;
    document.body.classList.remove("menu-aberto");
    menuBtn.setAttribute("aria-expanded", "false");
    $("#menu-cel").setAttribute("aria-hidden", "true");
    lenis && lenis.start();
  }
  menuBtn.addEventListener("click", () => {
    if (document.body.classList.contains("menu-aberto")) return fecharMenu();
    document.body.classList.add("menu-aberto");
    menuBtn.setAttribute("aria-expanded", "true");
    $("#menu-cel").setAttribute("aria-hidden", "false");
    lenis && lenis.stop();
  });
  addEventListener("keydown", (e) => e.key === "Escape" && fecharMenu());

  /* ---------- Bolhas de conversa (abertura e como funciona) ---------- */
  function bolha(caixa, html, eu = false) {
    const b = document.createElement("div");
    b.className = "bolha" + (eu ? " eu" : "");
    b.innerHTML = html;
    caixa.append(b);
    if (temGsap && !reduz) gsap.from(b, { y: 14, opacity: 0, scale: 0.96, transformOrigin: eu ? "100% 100%" : "0 100%", duration: 0.45, ease: "power2.out" });
    return b;
  }
  function digitando(caixa) {
    const d = document.createElement("div");
    d.className = "bolha digitando";
    d.innerHTML = "<i></i><i></i><i></i>";
    caixa.append(d);
    return d;
  }
  function opcoes(caixa, lista) {
    const o = document.createElement("div");
    o.className = "opcoes";
    o.innerHTML = lista.map((t) => `<span>${t}</span>`).join("");
    caixa.append(o);
    if (temGsap && !reduz) gsap.from(o.children, { y: 8, opacity: 0, stagger: 0.08, duration: 0.35, ease: "power2.out" });
    return o;
  }

  /* ---------- Abertura: conversa em loop (só com a abertura na tela) ---------- */
  const abChat = $(".ab-chat"), abRobo = $(".ab-robo");
  let abSaudando = false;
  const abPose = (p) => { if (!abSaudando) abRobo.dataset.pose = p; };
  /* chegada do Biel: quando ele aparece na tela pela 1ª vez (no computador, logo ao abrir; no celular, ao descer
     até o aparelho), vem voando do lado direito, faz um arco, pousa e diz "Olá! Sou o Biel, seu assistente". */
  const abOla = abRobo.querySelector(".ab-ola");
  abOla.textContent = MARCA.ola;
  let chegou = false;
  function chegarBiel() {
    if (chegou) return;
    chegou = true;
    abSaudando = true;
    abRobo.dataset.pose = "oi";
    const dizer = () => {
      abOla.classList.add("on");
      setTimeout(() => { abOla.classList.remove("on"); abSaudando = false; }, 4200);
    };
    if (!temGsap || reduz) { if (temGsap) gsap.set(abRobo, { opacity: 1 }); dizer(); return; }
    dizer();
  }
  /* o robô chega voando do lado direito, faz um arco e pousa (abertura, demo, dúvidas, final; o guia tem o seu) */
  function voar(el, dur = 1.5) {
    gsap.killTweensOf(el);
    const r = el.getBoundingClientRect();
    const longe = Math.max(260, innerWidth - (r.left - (gsap.getProperty(el, "x") || 0)) + 40);
    return gsap.timeline({ onComplete: () => gsap.set(el, { clearProps: "transform" }) })
      .set(el, { opacity: 1, scale: 0.85 })
      .fromTo(el, { x: longe }, { x: 0, duration: dur, ease: "power3.out" }, 0)
      .fromTo(el, { y: -60 }, { y: 0, duration: dur, ease: "sine.inOut" }, 0)
      .fromTo(el, { rotation: -14 }, { rotation: 0, scale: 1, duration: dur - 0.3, ease: "power2.out" }, 0.3);
  }
  function sairVoando(el) {
    gsap.killTweensOf(el);
    const r = el.getBoundingClientRect();
    return gsap.to(el, { x: Math.max(260, innerWidth - r.left + 40), y: -50, rotation: 14, scale: 0.85, duration: 0.8, ease: "power2.in",
      onComplete: () => gsap.set(el, { opacity: 0 }) });
  }
  // chega quando o lugar dele entra na faixa do meio da tela e sai voando quando sai dela (subindo ou descendo).
  // Observa o PAI (parado): o próprio robô, depois de sair voando, está fora da tela e nunca "voltaria".
  function seguirRobo(el, aoChegar) {
    let dentro = false;
    gsap.set(el, { opacity: 0 });
    new IntersectionObserver(([e]) => {
      if (!dentro && e.isIntersecting) {
        dentro = true;
        const t = voar(el, 1.3);
        if (aoChegar) t.eventCallback("onComplete", () => { gsap.set(el, { clearProps: "transform" }); aoChegar(); });
      } else if (dentro && !e.isIntersecting) {
        dentro = false;
        sairVoando(el);
      }
    }, { rootMargin: "-30% 0px -30% 0px" }).observe(el.closest("section") || el.parentElement);
  }
  if (temGsap && !reduz) document.querySelectorAll(".demo-robo, .duv-corpo, .fi-robo").forEach((el) => seguirRobo(el));
  /* trilha da abertura (14/12): Acha › Chama › Responde › Marca › Paga › Lembra › Volta. Cada passo acende junto
     com a conversa do celular e o texto dele aparece embaixo (era a seção "O que a gente faz", tirada: "as
     informações têm que estar lá em cima"). No celular ela vai pra baixo do aparelho, perto da conversa. */
  const trilha = $(".ab-trilha"), trilhaTxt = $(".ab-trilha-txt");
  trilha.innerHTML = TRILHA.map((p) => `<li><i></i>${p.t}</li>`).join("");
  const passosTr = $$("li", trilha);
  const passoTrilha = (n) => {
    passosTr.forEach((li, i) => { li.classList.toggle("feito", i < n); li.classList.toggle("agora", i === n); });
    const txt = TRILHA[Math.max(0, Math.min(n, TRILHA.length - 1))].d;
    if (trilhaTxt.textContent === txt) return;
    trilhaTxt.textContent = txt;
    if (temGsap && !reduz) gsap.fromTo(trilhaTxt, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" });
  };
  passoTrilha(0);
  const lugarTrilha = () => (celular() ? $(".ab-cel").after(trilha, trilhaTxt) : $(".ab-botoes").after(trilha, trilhaTxt));
  lugarTrilha();
  matchMedia("(max-width: 900px)").addEventListener("change", lugarTrilha);
  // a conversa cresce: as mensagens mais antigas saem por cima (o chat não rola)
  // (mede a soma das alturas, não o scrollHeight: a bolha entra com translateY e isso "transbordava" sem transbordar)
  const altChat = () => [...abChat.children].reduce((s, e) => s + e.offsetHeight + 8, 6);
  const caber = () => { while (altChat() > abChat.clientHeight && abChat.children.length > 1) abChat.firstElementChild.remove(); };
  const fala = (html, eu) => { const b = bolha(abChat, html, eu); caber(); return b; };
  const biel = async (html, ms = 1100) => { abPose("pensando"); const d = digitando(abChat); caber(); await esperar(ms); d.remove(); abPose("oi"); return fala(html); };
  const virarDia = (txt) => { abChat.innerHTML = `<p class="dia">${txt}</p>`; };
  let abVisivel = true, abRodando = false;
  async function loopAbertura() {
    if (abRodando) return;
    abRodando = true;
    while (abVisivel) {
      abChat.innerHTML = "";
      passoTrilha(0); // acha (o site / Google)
      await esperar(2400);
      passoTrilha(1); // chama
      fala("Boa noite! Consigo marcar pro meu cachorro amanhã?", true);
      await esperar(900);
      passoTrilha(2); // responde
      await biel("Boa noite! 🐾 Amanhã tenho estes horários:", 1300);
      const o = opcoes(abChat, ["10h", "15h", "17h30"]);
      caber();
      await esperar(1500);
      passoTrilha(3); // marca
      o.children[0].classList.add("on");
      await esperar(500);
      fala("10h", true);
      await esperar(700);
      await biel("Pronto! Amanhã às 10h <b>✓</b>");
      await esperar(1300);
      passoTrilha(4); // paga (o sinal, quando o negócio cobra antes)
      await biel('Pra garantir, o sinal é R$ 30 👇<span class="pix">Pix copia e cola</span>', 900);
      await esperar(1700);
      await biel("Recebi o Pix <b>✓</b> Tá confirmado!", 700);
      abPose("comemora");
      await esperar(2200);
      if (!abVisivel) break;
      passoTrilha(5); // lembra (na véspera)
      virarDia("hoje · 18h");
      abPose("oi");
      await esperar(600);
      await biel("Oi! Lembrete: amanhã às 10h 🐾 Confirma?", 900);
      await esperar(1000);
      fala("Confirmo ✓", true);
      await esperar(1800);
      if (!abVisivel) break;
      passoTrilha(6); // volta (no ritmo de cada cliente)
      virarDia("30 dias depois");
      await esperar(600);
      await biel("Oi! Já faz um mês da última visita 🐾 Quer marcar o retorno?", 1000);
      await esperar(1100);
      fala("Quero!", true);
      abPose("comemora");
      await esperar(2600);
      abPose("oi");
      passoTrilha(7); // tudo feito
      await esperar(1400);
    }
    abRodando = false;
  }
  new IntersectionObserver(([e]) => {
    abVisivel = e.isIntersecting;
    if (abVisivel && iniciou) loopAbertura();
  }).observe($(".abertura"));

  /* ---------- Vitrine: os 3 moldes ---------- */
  const vit = $(".vitrine");
  const cenaEl = $(".vt-cena");
  let atual = 0, travado = false, cenaTl = null, vitVisivel = false, autoplay = null, interagiu = false;

  // topo de toda tela da vitrine: "Biel" (o painel) à esquerda, nome da tela à direita
  // logo do Biel nas barras do painel = a cabeça do robô (pedido do Gabriel: "deve ser a logo do Biel")
  const logoSA = () => '<img class="logo-biel" src="assets/ia/robo-logo.webp?v=2" alt="" width="128" height="128">';
  const barraPainel = (tela) => `<span class="tb-marca">${logoSA(10)}Biel</span><small>${tela}</small>`;
  // ícones do menu do painel
  const ICO = {
    hoje: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    agenda: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8.5 3v4M15.5 3v4"/>',
    clientes: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 20c.5-3.4 3-5.3 6-5.3s5.5 1.9 6 5.3"/><path d="M15.5 5.2a3.3 3.3 0 0 1 0 6.6M17.5 14.8c1.9.6 3.1 2.4 3.4 5.2"/>',
    contratos: '<path d="M6.5 3h8.5l4 4v14h-12.5z"/><path d="M14.5 3v4.5H19M9.5 12.5h6.5M9.5 16.5h4.5"/>',
    servicos: '<path d="M3.5 11.5V4h7.5l9.5 9.5-7.5 7.5z"/><circle cx="7.8" cy="8.3" r="1.3"/>',
    pedidos: '<path d="M5 8h14l-1.2 12.5H6.2z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
    cardapio: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>',
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
  const menuLado = (itens, ativo) => `<nav class="side" aria-hidden="true">${itens.map((k) => `<i class="${k === ativo ? "on" : ""}">${ico(k)}</i>`).join("")}</nav>`;
  const menuBaixo = (itens, ativo) => `<div class="mc-bar">${itens.map((k) => `<i class="${k === ativo ? "on" : ""}">${ico(k)}</i>`).join("")}</div>`;
  // notebook e celular de verdade (fotos): o painel entra na tela de cada um (o aviso do WhatsApp na frente saiu: tampava o notebook)
  // celApp (opcional): troca o app inteiro do celular (ex.: o cardápio que o CLIENTE vê, no universo "vende pelo site")
  const montarCena = ({ menu, ativo, titulo, corpo, celTitulo, celCorpo, celApp }) => `<div class="cena-wrap">
      <div class="aparelho ap-note vt-note" data-aparelho="notebook" data-base-cel="440,267"><div class="ap-tela"><div class="ap-conteudo tela"><div class="tela-bar">${barraPainel(titulo)}</div><div class="tela-corpo">${menuLado(menu, ativo)}<div class="tela-conteudo">${corpo}</div></div></div></div><img class="ap-img" src="assets/ia/notebook.webp" alt="" width="1200" height="712"></div>
      <div class="aparelho ap-cel vt-cel" data-aparelho="celular" data-base-cel="150,315"><div class="ap-tela"><div class="ap-conteudo vt-app">${celApp || `<div class="mc-top">${logoSA(11)}Biel</div><b class="mc-tit">${celTitulo}</b><div class="mc-lista">${celCorpo}</div>${menuBaixo(menu, ativo)}`}</div></div><img class="ap-img" src="assets/ia/celular.webp" alt="" width="700" height="1387"></div>
    </div>`;
  const encaixar = () => window.encaixarAparelhos && window.encaixarAparelhos(cenaEl);
  const mcL = (n, s, dir = "", cls = "") => `<div class="mc-l ${cls}"><span>${n}<small>${s}</small></span>${dir}</div>`;

  const cenas = {
    agenda() {
      const dias = ["Seg", "Ter", "Qua", "Qui", "Sex"], horas = ["09h", "10h", "11h", "14h", "15h", "16h"];
      const ocup = new Set(["0-0", "1-1", "3-0", "0-3", "4-2", "2-4", "1-5", "3-3", "4-4"]);
      let g = `<div class="ag-h"></div>` + dias.map((d) => `<div class="ag-d">${d}</div>`).join("");
      horas.forEach((h, l) => {
        g += `<div class="ag-h">${h}</div>`;
        dias.forEach((_, c) => {
          const nova = l === 1 && c === 2;
          g += `<div class="ag-s${ocup.has(`${c}-${l}`) ? " ocup" : ""}${nova ? " nova" : ""}">${nova ? "Thor<br>✓" : ""}</div>`;
        });
      });
      return montarCena({
        menu: ["hoje", "agenda", "clientes", "servicos"], ativo: "agenda", titulo: "Agenda da semana",
        corpo: `<div class="ag">${g}</div>`,
        celTitulo: "Quarta",
        celCorpo: mcL("09:00", "Mel · vacina") + mcL("10:00", "Thor · consulta", "<em>✓</em>", "mc-nova on") + mcL("11:30", "Nina · retorno") + mcL("14:00", "Bob · banho"),
      });
    },
    funil() {
      const col = (t, cards) => `<div class="fn-col"><b>${t}</b>${cards}</div>`;
      const c = (n, s, cls = "") => `<div class="fn-card ${cls}">${n}<small>${s}</small></div>`;
      return montarCena({
        menu: ["hoje", "clientes", "agenda", "servicos"], ativo: "clientes", titulo: "Contatos",
        // colunas = o caminho de quem pede orçamento: chegou → visita/reunião marcada → recebeu a proposta → fechou
        corpo: `<div class="fn">${col("Novo", c("Rui", "família") + c("Carla", "trabalhista", "vai"))}${col("Marcado", c("Júlia", "reunião qui 14h"))}${col("Proposta", c("Paulo", "trabalhista") + c("Ana", "previdência"))}${col("Fechou", c("Marcos", "família"))}</div>`,
        celTitulo: "Contatos",
        celCorpo: mcL("Carla", "trabalhista", '<span class="chip mc-alvo">novo</span>') + mcL("Júlia", "reunião qui 14h", '<span class="chip">marcado</span>') + mcL("Paulo", "trabalhista", '<span class="chip">proposta</span>') + mcL("Marcos", "família", '<span class="chip cheio">fechou ✓</span>'),
      });
    },
    mensal() {
      const l = (n, s, chip, cls = "") => `<div class="mn-l"><span>${n}<br><small>${s}</small></span><span></span><span class="chip ${cls}">${chip}</span></div>`;
      return montarCena({
        menu: ["hoje", "contratos", "clientes", "servicos"], ativo: "contratos", titulo: "Contratos · dezembro",
        corpo: `<div class="mn">${l("Kitnet 1 · Ana", "R$ 900 · vence dia 05", "pago ✓", "cheio")}${l("Kitnet 2 · Bruno", "R$ 850 · vence dia 10", "vence em 3 dias", "mn-alvo")}${l("Kitnet 3 · Carla", "R$ 900 · vence dia 15", "em dia")}${l("Kitnet 4 · Diego", "R$ 950 · vence dia 20", "em dia")}</div>`,
        celTitulo: "Contratos",
        celCorpo: mcL("Ana", "vence dia 05", '<span class="chip cheio">pago ✓</span>') + mcL("Bruno", "vence dia 10", '<span class="chip mn-alvo">vence em 3 dias</span>') + mcL("Carla", "vence dia 15", '<span class="chip">em dia</span>') + mcL("Diego", "vence dia 20", '<span class="chip">em dia</span>'),
      });
    },
    // vende pelo site: no celular o CARDÁPIO que o cliente vê (exemplo inventado); no notebook o painel de pedidos.
    // "pago ✓" só quando o Mercado Pago avisa (texto honesto); "saiu pra entrega" quem toca é a loja, o Biel avisa o cliente.
    pedidos() {
      const l = (n, s, chip, cls = "", lcls = "") => `<div class="mn-l ${lcls}"><span>${n}<br><small>${s}</small></span><span></span><span class="chip ${cls}">${chip}</span></div>`;
      // foto do produto (recorte em assets/ia/loja-*.webp); sem a foto, fica o emoji no quadrinho
      const foto = (id, emo) => `<span class="lj-foto" data-emo="${emo}"><img src="assets/ia/loja-${id}.webp" alt="" decoding="async" onerror="this.remove()"></span>`;
      const item = (id, emo, n, d, p, cls = "") => `<div class="lj-item ${cls}">${foto(id, emo)}<span class="lj-txt"><b>${n}</b><small>${d}</small><em>${p}</em></span><i class="lj-mais">+</i></div>`;
      return montarCena({
        menu: ["hoje", "pedidos", "cardapio", "clientes"], ativo: "pedidos", titulo: "Pedidos de hoje",
        // o #23 fica sempre na lista (sumir deixava um buraco): chega "aguardando Pix", vira "pago ✓" e "saiu pra entrega"
        corpo: `<div class="mn">${l("#21 · Ana", "2 X-bacon + refri · R$ 58", "entregue ✓", "cheio")}${l("#22 · Bruno", "X-salada · R$ 22", "na cozinha")}${l("#23 · Carla", "Açaí 500 ml · R$ 28 · Pix", "aguardando Pix", "pd-alvo", "pd-nova")}${l("#24 · Diego", "X-bacon · R$ 26 · cartão", "pago ✓", "cheio")}</div>`,
        // celular = o site da loja que o CLIENTE vê (exemplo inventado), com cara de app de delivery
        celApp: `<div class="lj-capa">${foto("xbacon", "🍔")}<span class="lj-logo">Zé</span></div>
          <b class="lj-nome">Lanchonete do Zé</b><small class="lj-info"><i></i>aberto · 30–40 min</small>
          <div class="lj-cats"><span class="on">Lanches</span><span>Açaí</span><span>Bebidas</span></div>
          <div class="lj-lista">${item("xbacon", "🍔", "X-bacon", "brioche, bacon e cheddar", "R$ 26")}${item("acai", "🍇", "Açaí 500 ml", "granola, banana e leite ninho", "R$ 28", "pd-item")}${item("refri", "🥤", "Refri lata", "350 ml, bem gelado", "R$ 6")}</div>
          <div class="pd-sacola"><span class="pd-qtd">1</span><span>Ver sacola<small>R$ 28</small></span><b class="pd-pagar">Pagar com Pix</b></div>`,
      });
    },
  };

  // animação em loop de cada cena (o "uau" pequeno: algo acontece sozinho, no notebook e no celular juntos)
  function animarCena(tipo) {
    if (cenaTl) cenaTl.kill();
    if (!temGsap || reduz) return;
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, paused: !vitVisivel });
    if (tipo === "agenda") {
      const nova = [$(".ag-s.nova", cenaEl), $(".mc-nova", cenaEl)];
      tl.set(nova, { scale: 0.6, opacity: 0 })
        .to(nova, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" }, 0.8)
        .to(nova, { opacity: 0, duration: 0.4 }, 5);
    } else if (tipo === "funil") {
      const card = $(".fn-card.vai", cenaEl), chipCel = $(".mc-alvo", cenaEl);
      const passo = () => card.parentElement.offsetWidth + 8;
      // a Carla chega (Novo) e o Biel marca a reunião: o cartão anda pra "Marcado" e ganha o dia
      const sub = card.querySelector("small");
      tl.set(card, { x: 0 }).call(() => { chipCel.textContent = "novo"; chipCel.classList.remove("cheio"); sub.textContent = "trabalhista"; })
        .to(card, { x: () => passo(), duration: 0.8, ease: "power2.inOut" }, 1)
        .call(() => { chipCel.textContent = "marcado ✓"; chipCel.classList.add("cheio"); sub.textContent = "reunião sex 10h"; }, null, 1.8)
        .fromTo(chipCel, { scale: 0.8 }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, 1.8)
        .to(card, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1 }, 1.8)
        .to(card, { opacity: 0, duration: 0.4 }, 5.6)
        .set(card, { x: 0 }).to(card, { opacity: 1, duration: 0.3 });
    } else if (tipo === "pedidos") {
      // o cliente põe o açaí na sacola e paga → o #23 vira "pago ✓" no painel → a loja despacha e o Biel avisa
      const item = $(".pd-item", cenaEl), mais = $(".pd-item .lj-mais", cenaEl), sacola = $(".pd-sacola", cenaEl),
        pagar = $(".pd-pagar", cenaEl), nova = $(".pd-nova", cenaEl), chip = $(".pd-alvo", cenaEl);
      const estado = (txt, cheio) => { chip.textContent = txt; chip.classList.toggle("cheio", cheio); };
      tl.call(() => { item.classList.remove("on"); pagar.textContent = "Pagar com Pix"; sacola.classList.remove("pago"); estado("aguardando Pix", false); nova.classList.remove("on"); })
        .set(sacola, { yPercent: 140, opacity: 0 })
        .to(mais, { scale: 1.35, duration: 0.18, yoyo: true, repeat: 1 }, 0.8)
        .call(() => item.classList.add("on"), null, 0.9)
        .to(sacola, { yPercent: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 1)
        .to(pagar, { scale: 1.1, duration: 0.18, yoyo: true, repeat: 1 }, 2)
        .call(() => { pagar.textContent = "Pago ✓"; sacola.classList.add("pago"); }, null, 2.3)
        .call(() => { estado("pago ✓", true); nova.classList.add("on"); }, null, 2.6)
        .fromTo(chip, { scale: 0.8 }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, 2.6)
        .call(() => estado("saiu pra entrega 🛵", true), null, 4.4)
        .fromTo(chip, { scale: 0.8 }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, 4.4)
        .to({}, { duration: 0.1 }, 6.5);
    } else {
      const chips = $$(".mn-alvo", cenaEl);
      tl.call(() => chips.forEach((c) => { c.textContent = "vence em 3 dias"; c.classList.remove("cheio"); }))
        .call(() => chips.forEach((c) => { c.textContent = "lembrado ✓"; c.classList.add("cheio"); }), null, 2)
        .fromTo(chips, { scale: 0.8 }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, 2)
        .to({}, { duration: 0.1 }, 5.5); // mantém o ciclo de ~6 s
    }
    cenaTl = tl;
  }

  function coresDe(i) {
    const c = MOLDES[i].cores[tema()];
    return { de: c.de, para: c.para, cor: c.destaque, sobre: tema() === "claro" ? "#FFFFFF" : "#0F1A2E" };
  }
  function pintarVitrine(i, tudo) {
    const c = coresDe(i);
    vit.style.setProperty("--cor", c.cor);
    vit.style.setProperty("--sobre-cor", c.sobre);
    if (tudo) { const f = $(".vt-fundo"); f.style.setProperty("--de", c.de); f.style.setProperty("--para", c.para); }
  }
  // letra por letra, mas cada palavra inteira numa caixa (nunca quebra no meio da palavra)
  function letras(txt) {
    return txt.split(" ").map((p) => `<span class="pv">${p.split("").map((ch) => `<span class="ch">${ch}</span>`).join("")}</span>`).join(" ");
  }
  /* flutuantes do universo: caixa do tamanho da cena dos aparelhos (as posições são relativas ao notebook/celular) */
  const flutEl = document.createElement("div");
  flutEl.className = "vt-flut";
  flutEl.setAttribute("aria-hidden", "true");
  $(".vt-palco").append(flutEl);
  function montarFlut(i) {
    flutEl.innerHTML = (MOLDES[i].flutuantes || []).map((f, k) =>
      `<div class="fl fl-${f.camada}" style="--x:${f.x}%;--y:${f.y}%;--w:${f.w}%;--r:${f.r || 0}deg;--atraso:${-k * 1.7}s"><div class="fl-mov"><img src="${f.src}" alt="" decoding="async"></div></div>`).join("");
  }
  // baixa todos cedo (são leves, ~15–25 KB) pra não "pipocar" na troca
  const preFlut = () => MOLDES.forEach((m) => (m.flutuantes || []).forEach((f) => { const im = new Image(); im.src = f.src; }));
  "requestIdleCallback" in window ? requestIdleCallback(preFlut, { timeout: 4000 }) : setTimeout(preFlut, 2500);
  // computador: os de perto mexem mais com o mouse que os de longe (profundidade)
  if (temGsap && !reduz && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    vit.addEventListener("pointermove", (e) => {
      const r = vit.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
      $$(".fl-mov", flutEl).forEach((el) => {
        const fundo = el.parentElement.classList.contains("fl-1") ? 34 : 14;
        gsap.to(el, { x: dx * fundo, y: dy * fundo, duration: 0.9, ease: "power2.out", overwrite: "auto" });
      });
    });
  }

  function preencherTexto(i) {
    const m = MOLDES[i];
    $(".vt-num").textContent = String(i + 1).padStart(2, "0");
    $(".vt-rot").textContent = m.rotulo;
    $(".vt-pergunta").innerHTML = letras(m.pergunta);
    $(".vt-pergunta").setAttribute("aria-label", m.pergunta);
    $(".vt-desc").textContent = m.desc;
    $(".vt-nichos").innerHTML = m.nichos.map((n) => `<li>${n}</li>`).join("");
    $(".vt-btn").href = wa(m.msg);
    $(".vt-palavra").textContent = m.palavra;
    $(".vt-cont").textContent = `${String(i + 1).padStart(2, "0")} / ${String(MOLDES.length).padStart(2, "0")}`;
    $$(".vt-pontos button").forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
  }
  $(".vt-pontos").innerHTML = MOLDES.map((m, k) => `<button type="button" aria-label="${m.pergunta}"></button>`).join("");
  $$(".vt-pontos button").forEach((b, k) => b.addEventListener("click", () => { pararAuto(); irSlide(k, k > atual ? 1 : -1); }));

  /* onda: p = 0 (nada) → 1 (cobre tudo); a borda é curva (barriga no meio) e achata no fim */
  function onda(lado, p, curva) {
    const c = (curva * (1 - p)).toFixed(1) + "px", f = ((1 - p) * 100).toFixed(2) + "%";
    if (lado === "direita") return `inset(0% 0% 0% ${f} round ${c} 0px 0px ${c} / 50% 0% 0% 50%)`;
    return `inset(0% ${f} 0% 0% round 0px ${c} ${c} 0px / 0% 50% 50% 0%)`;
  }
  const curvaOnda = () => (matchMedia("(max-width: 900px)").matches ? innerWidth * 0.4 : Math.min(innerHeight * 0.28, innerWidth * 0.22));
  function irSlide(n, dir) {
    if (travado || n === atual) return;
    n = (n + MOLDES.length) % MOLDES.length;
    const anterior = atual;
    atual = n;
    if (!temGsap || reduz) {
      pintarVitrine(n, true); preencherTexto(n); montarFlut(n);
      cenaEl.innerHTML = cenas[MOLDES[n].cena]();
      encaixar();
      return;
    }
    travado = true;
    const c = coresDe(n);
    const cobre = $(".vt-cobre"), fundo = $(".vt-fundo");
    cobre.style.setProperty("--de", c.de);
    cobre.style.setProperty("--para", c.para);
    // a cor nova entra em onda pelo lado de onde o gesto empurrou (próximo = vem da direita)
    const crista = $(".vt-crista"), lado = dir > 0 ? "direita" : "esquerda", curva = curvaOnda();
    crista.style.setProperty("--de", c.de);
    const pc = { p: 0 }, pf = { p: 0 };
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => { travado = false; } });
    tl.to(pc, { p: 1, duration: 0.95, ease: "power2.inOut", onUpdate: () => (crista.style.clipPath = onda(lado, pc.p, curva)) }, 0)
      .to(pf, { p: 1, duration: 0.95, ease: "power2.inOut", onUpdate: () => (cobre.style.clipPath = onda(lado, pf.p, curva * 1.15)) }, 0.13)
      .call(() => {
        fundo.style.setProperty("--de", c.de); fundo.style.setProperty("--para", c.para);
        cobre.style.clipPath = crista.style.clipPath = "";
      }, null, 1.1)
      .to(".vt-pergunta .ch", { yPercent: -60, opacity: 0, stagger: 0.008, duration: 0.25, ease: "power2.in" }, 0)
      .to([".vt-desc", ".vt-nichos", ".vt-btn", ".vt-rotulo"], { y: -10, opacity: 0, duration: 0.25, ease: "power2.in" }, 0)
      .to(".vt-palavra", { xPercent: -30 * dir, opacity: 0, duration: 0.45, ease: "power2.in" }, 0)
      .to(cenaEl, { x: -140 * dir, rotationY: -35 * dir, rotationZ: -4 * dir, opacity: 0, duration: 0.45, ease: "power2.in" }, 0)
      .to($$(".fl", flutEl), { x: -110 * dir, y: -24, rotation: -18 * dir, scale: 0.7, opacity: 0, stagger: 0.05, duration: 0.42, ease: "power2.in" }, 0)
      .call(() => {
        pintarVitrine(n, false);
        preencherTexto(n);
        cenaEl.innerHTML = cenas[MOLDES[n].cena]();
        encaixar();
        animarCena(MOLDES[n].cena);
        montarFlut(n);
        gsap.fromTo($$(".fl", flutEl), { x: 120 * dir, y: 26, rotation: 16 * dir, scale: 0.6, opacity: 0 },
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, stagger: 0.1, duration: 0.85, delay: 0.12, ease: "back.out(1.3)", clearProps: "transform,opacity" });
      }, null, 0.46)
      .fromTo(cenaEl, { x: 160 * dir, rotationY: 35 * dir, rotationZ: 4 * dir, opacity: 0 }, { x: 0, rotationY: 0, rotationZ: 0, opacity: 1, duration: 0.8, ease: "back.out(1.2)", clearProps: "transform" }, 0.48)
      .fromTo(".vt-palavra", { xPercent: 30 * dir, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.9 }, 0.5)
      .fromTo(".vt-pergunta .ch", { yPercent: 90, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.018, duration: 0.5 }, 0.5)
      .fromTo([".vt-rotulo", ".vt-desc", ".vt-nichos", ".vt-btn"], { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.6 }, 0.62);
    void anterior;
  }
  const prox = () => irSlide(atual + 1, 1), ant = () => irSlide(atual - 1, -1);
  $(".vt-prox").addEventListener("click", () => { pararAuto(); prox(); });
  $(".vt-ant").addEventListener("click", () => { pararAuto(); ant(); });
  addEventListener("keydown", (e) => {
    if (!vitVisivel) return;
    if (e.key === "ArrowRight") { pararAuto(); prox(); }
    if (e.key === "ArrowLeft") { pararAuto(); ant(); }
  });
  // swipe
  let x0 = null, y0 = null;
  vit.addEventListener("pointerdown", (e) => { if (e.target.closest("a,button")) return; x0 = e.clientX; y0 = e.clientY; });
  vit.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { pararAuto(); dx < 0 ? prox() : ant(); }
  });
  vit.addEventListener("pointercancel", () => { x0 = null; });
  function pararAuto() { interagiu = true; clearInterval(autoplay); autoplay = null; }
  function ligarAuto() { if (interagiu || autoplay || reduz) return; autoplay = setInterval(prox, 7000); }

  pintarVitrine(0, true);
  preencherTexto(0);
  montarFlut(0);
  cenaEl.innerHTML = cenas[MOLDES[0].cena]();
  encaixar();
  animarCena(MOLDES[0].cena);

  /* palavra por palavra num <span class="pal"><span>…</span></span> (mantém o <em> da assinatura) */
  function quebrarPalavras(el) {
    const embrulha = (txt) => txt.split(/(\s+)/).map((p) => (/^\s+$/.test(p) || !p ? p : `<span class="pal"><span>${p}</span></span>`)).join("");
    el.innerHTML = [...el.childNodes].map((n) => (n.nodeType === 3 ? embrulha(n.textContent) : (n.innerHTML = embrulha(n.textContent), n.outerHTML))).join("");
  }

  /* Quatro passos: UMA linha presa à rolagem (scrub). Enche descendo, esvazia subindo, e acende cada passo
     quando passa por ele (componentes.md 20 da skill). Os passos não têm gatilho próprio. */
  function linhaPassos() {
    const trilho = $(".ps-trilho"), fio = $(".ps-fio"), itens = $$(".ps-lista li");
    let vert = celular(), marcos = [];
    const vertical = () => vert;
    const medir = () => {
      vert = celular();
      // posição do centro de cada número no trilho (o trilho cinza não escala; o fio azul dentro dele sim)
      const t = $(".ps-linha").getBoundingClientRect();
      marcos = itens.map((li) => { const n = $(".ps-n", li).getBoundingClientRect(); return vertical() ? (n.top + n.height / 2 - t.top) / t.height : (n.left + n.width / 2 - t.left) / t.width; });
    };
    // o número fica parado em cima da linha (só acende pelo CSS .aceso); quem sobe é o texto
    const textos = itens.map((li) => $$("h3, p", li));
    gsap.set(textos.flat(), { autoAlpha: 0.25, y: 14 });
    ScrollTrigger.create({
      trigger: trilho, start: () => (vertical() ? "top 70%" : "top 78%"), end: () => (vertical() ? "bottom 60%" : "top 32%"), scrub: 1.2,
      invalidateOnRefresh: true, onRefresh: medir,
      onUpdate: (st) => {
        fio.style.transform = vert ? `scaleY(${st.progress.toFixed(4)})` : `scaleX(${st.progress.toFixed(4)})`;
        itens.forEach((li, i) => {
          const ok = st.progress >= marcos[i] - 0.001;
          if (ok === li.classList.contains("aceso")) return;
          li.classList.toggle("aceso", ok);
          gsap.to(textos[i], { y: ok ? 0 : 14, autoAlpha: ok ? 1 : 0.25, duration: ok ? 0.9 : 0.5, stagger: ok ? 0.08 : 0, ease: "power2.out", overwrite: true });
        });
      },
    });
    medir();
  }

  /* ---------- Entradas na rolagem (suaves: y curto, power2.out) ---------- */
  function montarEntradas() {
    if (!temGsap) return;
    // vitrine: só anima/autoplay com ela na tela
    ScrollTrigger.create({
      trigger: vit, start: "top 70%", end: "bottom 30%",
      onToggle: (s) => { vitVisivel = s.isActive; vit.classList.toggle("vt-parada", !s.isActive); if (cenaTl) s.isActive ? cenaTl.play() : cenaTl.pause(); s.isActive ? ligarAuto() : (clearInterval(autoplay), (autoplay = null)); },
    });
    // botão flutuante depois da abertura
    ScrollTrigger.create({ trigger: ".problema", start: "top 60%", onToggle: (s) => $(".wa-flutua").classList.toggle("on", s.isActive || s.progress > 0), end: "max" });

    if (reduz) return;
    const suave = { ease: "power2.out", duration: 1.2 };
    gsap.from(".pl > span", { yPercent: 105, stagger: 0.18, ...suave, scrollTrigger: { trigger: ".problema", start: "top 72%" } });
    gsap.from([".prob-topo", ".prob-dica"], { opacity: 0, y: 24, stagger: 0.15, ...suave, scrollTrigger: { trigger: ".problema", start: "top 72%" } });
    /* "A noite cai" (abertura → 22:14): descendo, um céu de noite cobre o fundo, o celular da abertura se afasta e o
       relógio gigante corre de 18:00 até 22:14 junto com a rolagem. Saindo do 22:14, o céu vai embora. */
    (() => {
      const ceu = document.createElement("div");
      ceu.className = "ceu";
      ceu.setAttribute("aria-hidden", "true");
      ceu.innerHTML = '<i class="ceu-estrelas"></i><i class="ceu-lua"></i>';
      $("main").prepend(ceu);
      const prob = $(".problema"), ab = $(".abertura");
      // os números e o relógio são do antes-depois.js (prob22): a rolagem só leva de 18:00 a 22:14 até a pessoa girar
      const rel = { m: 18 * 60 };
      const pinta = () => window.prob22 && window.prob22.rolar(rel.m);
      // o texto troca pra claro junto com o CÉU (passou de meia opacidade), não com a rolagem crua: o céu vem com o
      // atraso do scrub e, trocando antes, ficava texto escuro em céu escuro (contraste 1,05:1) nas bordas
      let eraNoite = null;
      gsap.timeline({
        scrollTrigger: { trigger: prob, start: "top 95%", end: "bottom 15%", scrub: 1.2 },
        onUpdate() {
          const t = this.progress(), noite = t > 0.175 && t < 0.925;
          if (noite === eraNoite) return;
          eraNoite = noite;
          if (window.prob22) window.prob22.ceu(noite); // o 22:14 só fica com texto claro se o relógio estiver de noite
          else prob.classList.toggle("anoiteceu", noite);
          ab.classList.toggle("anoiteceu", noite);
        },
      })
        .fromTo(ceu, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "none" }, 0)
        .fromTo(".ceu-estrelas", { y: 60 }, { y: -40, duration: 1, ease: "none" }, 0)
        .fromTo(".ceu-lua", { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power1.out" }, 0)
        .fromTo(rel, { m: 18 * 60 }, { m: 22 * 60 + 14, duration: 0.4, ease: "power1.inOut", onUpdate: pinta }, 0)
        .to(ceu, { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.85);
      gsap.to(".ab-cel", { scale: 0.86, y: -30, autoAlpha: 0.4, ease: "none", scrollTrigger: { trigger: ab, start: "top top", end: "bottom top", scrub: 1 } });
    })();
    /* "Mergulho no card" (22:14 → vitrine): descendo, o card "Depois · Com o Biel" cresce até cobrir a tela e vira
       o fundo colorido da vitrine. Uma camada fixa (.mergulho, com o mesmo fundo da vitrine) recorta do retângulo do
       card até a tela inteira; a vitrine sobe POR CIMA dela (z-index 2), então a cor parece uma coisa só. */
    (() => {
      const card = $(".ad-card.depois"), vtFundo = $(".vt-fundo");
      if (!card || !vtFundo) return;
      const mg = document.createElement("div");
      mg.className = "mergulho";
      mg.setAttribute("aria-hidden", "true");
      $("main").prepend(mg);
      const lerp = (a, b, t) => a + (b - a) * t;
      const ease = gsap.parseEase("power2.inOut");
      // dentro da camada vai uma cópia do card: ela cresce junto (a câmera "mergulha" na conversa) e some no fim;
      // o fundo começa na cor do card (noite) e só no fim vira a cor da vitrine (--para do slide atual)
      let copia = null, corCard = "", corVt = "";
      const cor = () => {
        corVt = getComputedStyle(vtFundo).getPropertyValue("--para").trim();
        corCard = getComputedStyle(card).backgroundColor;
        copia = card.cloneNode(true);
        copia.classList.add("mg-copia");
        // de dia (relógio do 22:14 girado pra uma hora clara) a cópia fica com as cores normais, não as da noite
        copia.classList.toggle("mg-dia", !$(".problema").classList.contains("anoiteceu"));
        copia.style.width = card.offsetWidth + "px";
        copia.style.height = card.offsetHeight + "px";
        mg.replaceChildren(copia);
      };
      // o antes-depois.js chama quando a hora do relógio muda (conversa e cores novas)
      window.mergulhoRefaz = () => { if (copia) cor(); };
      const mistura = (t) => gsap.utils.interpolate(corCard, corVt, t);
      const desenha = (p) => {
        if (p <= 0 || p >= 1 || !copia) { mg.style.visibility = "hidden"; return; }
        const r = card.getBoundingClientRect(), e = ease(p), W = innerWidth, H = innerHeight;
        const t = lerp(r.top, 0, e), d = lerp(W - r.right, 0, e), b = lerp(H - r.bottom, 0, e), l = lerp(r.left, 0, e);
        mg.style.visibility = "visible";
        mg.style.background = mistura(Math.max(0, Math.min(1, (p - 0.8) / 0.18))); // troca no fim: no meio daria cinza
        mg.style.clipPath = `inset(${t}px ${d}px ${b}px ${l}px round ${lerp(22, 0, e)}px)`;
        // a cópia fica centrada no retângulo que cresce e aumenta junto
        const cx = (l + (W - d)) / 2, cy = (t + (H - b)) / 2, s = lerp(1, 2.1, e);
        copia.style.transform = `translate(${cx - card.offsetWidth / 2}px, ${cy - card.offsetHeight / 2}px) scale(${s})`;
        copia.style.opacity = 1 - Math.max(0, Math.min(1, (p - 0.3) / 0.35));
      };
      ScrollTrigger.create({
        trigger: ".vitrine", start: "top bottom", end: "top top",
        onEnter: cor, onEnterBack: cor,
        onUpdate: (s) => desenha(s.progress),
        onLeave: () => desenha(1), onLeaveBack: () => desenha(0),
      });
    })();
    gsap.from(".ad-card", { y: 30, opacity: 0, stagger: 0.12, clearProps: "transform,opacity", ...suave, scrollTrigger: { trigger: ".problema", start: "top 72%" } });
    // títulos: cada palavra sobe de trás de uma máscara (mesmo efeito da abertura)
    // (só no computador: no celular lento as palavras separadas custavam ~1,5 fps; lá o título sobe inteiro)
    $$(".sec-tit").forEach((t) => {
      if (celular()) return gsap.from(t, { y: 28, opacity: 0, ...suave, scrollTrigger: { trigger: t, start: "top 86%" } });
      quebrarPalavras(t);
      const pals = $$(".pal > span", t);
      gsap.from(pals, { yPercent: 115, stagger: 0.05, duration: 1.05, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 86%" } });
    });
    $$(".sec-rot").forEach((r) => gsap.from(r, { y: 16, opacity: 0, ...suave, scrollTrigger: { trigger: r, start: "top 88%" } }));
    // passagem: o conteúdo da seção que sai se afasta (sobe, encolhe um pouco, esmaece) enquanto a próxima chega.
    // Nada passa por cima de nada; só no computador (no celular as seções são mais altas que a tela).
    gsap.matchMedia().add("(min-width: 901px)", () => {
      [[".prob-txt", ".vitrine"], [".vt-grade", ".demo"], [".demo-palco", ".pacotes"], [".pac-grade", ".passos"],
       [".ps-trilho", ".duvidas"], [".faq", ".final"]].forEach(([sai, prox]) => {
        gsap.fromTo(sai, { scale: 1, y: 0, autoAlpha: 1 }, {
          scale: 0.96, y: () => -innerHeight * 0.08, autoAlpha: 0.55, ease: "none", transformOrigin: "50% 0%", immediateRender: false,
          scrollTrigger: { trigger: prox, start: "top 55%", end: "top 8%", scrub: 1.2, invalidateOnRefresh: true },
        });
      });
    });
    gsap.from(".demo-moldes, .demo-nichos, .demo-robo-box, .demo-acoes", { y: 24, opacity: 0, stagger: 0.06, ...suave, clearProps: "transform,opacity", scrollTrigger: { trigger: ".demo", start: "top 72%" } });
    notebookViaja();
    gsap.from(".demo-cel", { y: 60, opacity: 0, ...suave, delay: 0.15, clearProps: "transform,opacity", scrollTrigger: { trigger: ".demo", start: "top 70%" } });
    // entrada só com y/opacity (giro 3D deixava a letra tremida) e limpa o transform no fim pro hover do CSS funcionar
    gsap.from(".pac", { y: 32, opacity: 0, stagger: 0.12, ...suave, clearProps: "transform,opacity", scrollTrigger: { trigger: ".pac-grade", start: "top 82%" } });
    linhaPassos();
    gsap.from(".faq details", { y: 20, opacity: 0, stagger: 0.08, ...suave, scrollTrigger: { trigger: ".faq", start: "top 82%" } });
    gsap.from([".fi-ante", ".fi-tit"], { y: 28, opacity: 0, stagger: 0.12, ...suave, scrollTrigger: { trigger: ".final", start: "top 75%" } });
    gsap.from([".fi-dica", ".final .btn"], { y: 20, opacity: 0, stagger: 0.12, ...suave, delay: 0.3, scrollTrigger: { trigger: ".fi-palco", start: "top 80%" } });
    // abertura sai devagar (parallax leve do C gigante)
    gsap.to(".ab-c", { yPercent: 12, rotation: -8, ease: "none", scrollTrigger: { trigger: ".abertura", start: "top top", end: "bottom top", scrub: 1.4 } });
  }

  /* ---------- "Notebook que viaja" (vitrine → demo, só computador) ----------
     Descendo, a tampa do notebook da vitrine fecha (gira na dobradiça), o notebook fechado voa até o lugar do
     notebook da demo e lá a tampa abre mostrando o painel da demo. Tudo preso à rolagem (scrub): subindo, desfaz.
     O voo é uma cópia (clone) num invólucro fixo: os aparelhos de verdade ficam escondidos só durante a viagem. */
  function notebookViaja() {
    const DOBRA = 0.864; // a dobradiça fica a 86,4% da altura da foto (notebook.webp 1200×712)
    const dmN = $(".demo-palco .ap-note"), palco = $(".demo-palco");
    if (!dmN) return;
    const voo = document.createElement("div");
    voo.className = "note-voo";
    voo.setAttribute("aria-hidden", "true");
    voo.innerHTML = '<div class="nv-par nv-vt"><div class="nv-tampa"></div><div class="nv-base"></div></div><div class="nv-par nv-dm"><div class="nv-tampa"></div><div class="nv-base"></div></div>';
    document.body.append(voo);
    const parVt = $(".nv-vt", voo), parDm = $(".nv-dm", voo);
    let vtN = null, larVt = 0, larDm = 0;
    const lerp = (a, b, t) => a + (b - a) * t, cl = (v) => Math.max(0, Math.min(1, v));
    const io = gsap.parseEase("power2.inOut"), sai = gsap.parseEase("power2.out");
    function copiar(par, el) {
      const w = el.getBoundingClientRect().width / (gsap.getProperty(el, "scaleX") || 1);
      par.querySelectorAll(".nv-tampa, .nv-base").forEach((p) => {
        const c = el.cloneNode(true);
        c.removeAttribute("style");
        c.style.width = w + "px";
        c.style.opacity = 1;
        p.replaceChildren(c);
      });
      par.style.width = w + "px";
      // a cópia vive fora da seção: leva junto as cores do lugar de origem (sem isso o painel ficava cinza, sem o azul)
      const cs = getComputedStyle(el);
      ["--cor", "--sobre-cor", "--acao", "--sobre-acao", "--destaque", "--apoio", "--superficie", "--borda", "--texto", "--suave", "--fundo"]
        .forEach((v) => par.style.setProperty(v, cs.getPropertyValue(v)));
      return w;
    }
    function montar() {
      vtN = $(".vt-note");
      if (!vtN) return false;
      larVt = copiar(parVt, vtN);
      larDm = copiar(parDm, dmN);
      return true;
    }
    function mostrarReais(vt, dm) {
      if (vtN) vtN.style.opacity = vt ? "" : 0;
      dmN.style.opacity = dm ? "" : 0;
    }
    const st = { p: 0 };
    function desenhar() {
      const p = st.p;
      if (p > 0.001 && p < 0.999 && (!vtN || !vtN.isConnected)) montar(); // a vitrine trocou de slide no meio do voo
      if (p <= 0.001 || p >= 0.999 || !vtN || palco.dataset.ver === "cel" || innerWidth <= 900) {
        // esconde as cópias também: filho com visibility "visible" aparece mesmo com o pai "hidden"
        // (era o notebook parado no fim da página que o Gabriel viu)
        voo.style.visibility = parVt.style.visibility = parDm.style.visibility = "hidden";
                mostrarReais(true, true);
        return;
      }
      mostrarReais(false, false);
      voo.style.visibility = "visible";
      const a = vtN.getBoundingClientRect(), b = dmN.getBoundingClientRect();
      const fecha = io(cl(p / 0.3)), viaja = io(cl((p - 0.25) / 0.5)), abre = sai(cl((p - 0.72) / 0.28));
      const usaDm = p > 0.6, par = usaDm ? parDm : parVt, outro = usaDm ? parVt : parDm, lar = usaDm ? larDm : larVt;
      par.style.visibility = "visible"; outro.style.visibility = "hidden";
      const x = lerp(a.left, b.left, viaja), y = lerp(a.top, b.top, viaja) - Math.sin(Math.PI * viaja) * 90;
      const w = lerp(a.width, b.width, viaja);
      gsap.set(par, { x, y, scale: w / lar, rotation: Math.sin(Math.PI * viaja) * -5, transformOrigin: "0 0" });
      const aberta = usaDm ? 0.04 + 0.96 * abre : 1 - 0.96 * fecha;
      const tampa = par.querySelector(".nv-tampa");
      // tampa gira de verdade na dobradiça (3D): o topo vem pra frente e desce, como fechar um notebook
      tampa.style.transform = `perspective(1600px) rotateX(${(-86 * (1 - aberta)).toFixed(2)}deg)`;
      tampa.style.filter = `brightness(${(0.35 + 0.65 * aberta).toFixed(3)})`;
    }
    const anim = gsap.to(st, {
      p: 1, ease: "none", onUpdate: desenhar,
      scrollTrigger: {
        trigger: ".demo", start: "top 85%", end: "top 22%", scrub: 0.8,
        onToggle: (s) => { if (s.isActive) montar(); },
      },
    });
    // trava de segurança: parou de rolar fora do trecho da viagem → a cópia some e os notebooks de verdade voltam
    // (no Firefox do Gabriel a cópia ficou presa no fim da página)
    const fora = () => {
      const t = anim.scrollTrigger;
      if (t && !t.isActive) { st.p = t.progress >= 1 ? 1 : 0; desenhar(); }
    };
    ScrollTrigger.addEventListener("scrollEnd", fora);
    addEventListener("scroll", () => { clearTimeout(fora.t); fora.t = setTimeout(fora, 250); }, { passive: true });
    voo.style.setProperty("--dobra", DOBRA * 100 + "%");
  }

  /* ---------- Pacotes, passos, dúvidas (do dados.js) ---------- */
  // mini cenas no topo de cada pacote (só CSS + o robô): site no pc e no celular / Biel + painel / os três
  // aparelhos de verdade (as mesmas fotos da demo) com um print real do site rolando na tela (pedido do Gabriel: "não tá realista")
  const mpc = '<div class="mc-pc"><div class="mc-tela"><img class="mc-print" src="assets/ia/mini-site-pc.webp?v=2" alt="" width="480" height="876" loading="lazy"></div><img class="mc-foto" src="assets/ia/notebook.webp" alt="" width="1200" height="712" loading="lazy"></div>';
  const mcel = '<div class="mc-cel"><div class="mc-tela"><img class="mc-print" src="assets/ia/mini-site-cel.webp?v=2" alt="" width="200" height="1261" loading="lazy"></div><img class="mc-foto" src="assets/ia/celular.webp" alt="" width="700" height="1387" loading="lazy"></div>';
  const mrobo = '<div class="mc-robo"><img src="assets/ia/robo-oi.webp?v=2" alt="" width="524" height="640" loading="lazy"></div>';
  const mpainel = '<div class="mc-cel mc-cel-painel"><div class="mc-tela"><img class="mc-print-fixo" src="assets/ia/mini-painel-cel.webp" alt="" width="220" height="461" loading="lazy"><i class="mc-marca"></i></div><img class="mc-foto" src="assets/ia/celular.webp" alt="" width="700" height="1387" loading="lazy"></div>';
  const cenasPac = { site: mpc + mcel, biel: mrobo + mpainel, completo: mpc + mcel + mrobo };
  $(".pac-grade").innerHTML = PACOTES.map((p) => `
    <article class="pac${p.destaque ? " dest" : ""}">
      ${p.cena ? `<div class="pac-cena cena-${p.cena}" aria-hidden="true">${cenasPac[p.cena]}</div>` : ""}
      ${p.destaque ? '<span class="pac-selo">recomendado</span>' : ""}
      <h3>${p.nome}</h3><p>${p.desc}</p>
      <ul>${p.itens.map((i) => `<li>${i}</li>`).join("")}</ul>
      <div class="pac-pe"><p class="pac-preco">${p.preco}</p>
      <a class="btn" href="${wa(p.msg)}" target="_blank" rel="noopener">Quero saber</a></div>
    </article>`).join("");
  // as animações das mini cenas só rodam com os pacotes perto da tela
  const gradePac = $(".pac-grade");
  gradePac.classList.add("parado");
  new IntersectionObserver(([e]) => gradePac.classList.toggle("parado", !e.isIntersecting), { rootMargin: "100px 0px" }).observe(gradePac);
  $(".ps-lista").innerHTML = PASSOS.map((p, i) => `<li><span class="ps-n">${i + 1}</span><h3>${p.titulo}</h3><p>${p.texto}</p></li>`).join("");
  $(".selo-txt").textContent = MARCA.selo;
  $(".faq").innerHTML = FAQ.map((f) => `<details><summary>${f.p}<i aria-hidden="true"></i></summary><p class="resp">${f.r}</p></details>`).join("");

  /* ---------- Loader → abertura ---------- */
  let iniciou = false;
  function iniciar() {
    if (iniciou) return;
    iniciou = true;
    if (temGsap && !reduz) {
      gsap.set([".selo", ".ab-sub", ".ab-botoes", ".ab-trilha", ".ab-trilha-txt"], { y: 20, opacity: 0 });
      gsap.set(".ab-titulo .pal > span", { yPercent: 110 });
      gsap.set(".ab-cel .ap-cel", { y: 40, opacity: 0 });
      gsap.set(".ab-robo", { opacity: 0 });
      const traco = $(".ab-c-traco"), comp = traco.getTotalLength();
      gsap.set(traco, { strokeDasharray: comp, strokeDashoffset: comp });
      gsap.set(".ab-c-ponto", { x: 14, opacity: 0 });
    }
    montarEntradas();
    const loader = $(".loader");
    // a cabeça do Biel do loader voa até o lugar do logo no topo enquanto a tela de carregamento some
    const lImg = $(".loader-robo img"), logo = $(".marca-robo");
    if (temGsap && !reduz && lImg && logo && logo.getBoundingClientRect().width) {
      const de = lImg.getBoundingClientRect(), para = logo.getBoundingClientRect();
      const voa = lImg.cloneNode();
      voa.style.cssText = `position:fixed;left:${de.left}px;top:${de.top}px;width:${de.width}px;height:${de.height}px;margin:0;z-index:1001;pointer-events:none;animation:none`;
      document.body.append(voa);
      lImg.style.visibility = "hidden";
      logo.style.visibility = "hidden";
      gsap.to(voa, {
        x: para.left - de.left, y: para.top - de.top, scale: para.width / de.width, transformOrigin: "0 0",
        duration: 0.9, ease: "power3.inOut",
        onComplete: () => { logo.style.visibility = ""; voa.remove(); },
      });
      gsap.to(voa, { rotation: -12, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1 }); // inclina no voo e endireita ao pousar
    }
    loader.classList.add("sai");
    setTimeout(() => loader.remove(), 700);
    if (temGsap && !reduz) {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(".ab-c-traco", { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0)
        .to(".ab-c-ponto", { x: 0, opacity: 0.9, duration: 0.8 }, 1.2)
        .to(".selo", { y: 0, opacity: 1, duration: 0.8 }, 0.15)
        .to(".ab-titulo .pal > span", { yPercent: 0, stagger: 0.045, duration: 0.9 }, 0.25)
        .to([".ab-sub", ".ab-botoes", ".ab-trilha", ".ab-trilha-txt"], { y: 0, opacity: 1, stagger: 0.1, duration: 0.9 }, 0.8)
        .to(".ab-cel .ap-cel", { y: 0, opacity: 1, duration: 1.1, ease: "power2.out" }, 0.6);
    }
    setTimeout(loopAbertura, reduz ? 0 : 1100);
    setTimeout(() => {
      if (temGsap && !reduz) seguirRobo(abRobo, () => { if (!chegou) chegarBiel(); });
      else chegarBiel();
    }, reduz ? 0 : 900);
    if (temGsap) ScrollTrigger.refresh();
  }
  const inicio = performance.now();
  const pronto = () => setTimeout(iniciar, Math.max(0, (reduz ? 0 : 1300) - (performance.now() - inicio)));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pronto); else addEventListener("load", pronto);
  setTimeout(iniciar, 3500); // nunca preso no loader
})();
