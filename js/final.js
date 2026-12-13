/* Biel · final: relógio de 24 h com o mascote no meio.
   A pessoa arrasta o ponteiro pra qualquer hora → chega a mensagem de um cliente daquela hora → o robô responde.
   Sem ninguém mexer, o ponteiro passeia sozinho por algumas horas (só com o final na tela). Conversas de EXEMPLO. */
(() => {
  "use strict";
  const rel = document.querySelector(".relogio");
  if (!rel) return;
  const $ = (s) => document.querySelector(s);
  const robo = $(".fi-robo"), pino = $(".rl-pino"), feito = $(".rl-feito"), hora = $(".rl-hora");
  const quando = $(".fi-quando"), msgC = $(".fi-msg.c"), msgR = $(".fi-msg.r"), tempo = $(".fi-tempo");
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const temGsap = typeof gsap !== "undefined";
  // a seção acompanha a hora do ponteiro: escurece de noite (com estrelas), clareia de dia, luz lilás no amanhecer/entardecer
  const fin = $(".final");
  fin.insertAdjacentHTML("afterbegin", '<div class="fi-fundo" aria-hidden="true"><i class="fi-noite"></i><i class="fi-sol"></i></div>');
  const fNoite = $(".fi-noite"), fSol = $(".fi-sol");
  const cl = (v) => Math.max(0, Math.min(1, v));

  // faixas do dia: o que um cliente manda nessa hora e o que o robô responde (exemplos)
  const FAIXAS = [
    { ate: 5 * 60, nome: "madrugada", c: "Oi, vocês atendem sábado?", r: "Atendo sim! Sábado tenho 9h e 11h. Quer que eu marque?", t: "ninguém precisou acordar" },
    { ate: 9 * 60, nome: "cedinho", c: "Dá pra remarcar meu horário de hoje?", r: "Claro! Tenho 15h ou 17h. Qual fica melhor?", t: "antes de você abrir as portas" },
    { ate: 12 * 60, nome: "manhã", c: "Qual o valor do serviço?", r: "Te mando a tabela agora 👇 Quer já deixar um horário reservado?", t: "enquanto você atendia outro cliente" },
    { ate: 14 * 60, nome: "almoço", c: "Tô no almoço, consigo marcar rapidinho?", r: "Consegue! Amanhã 10h ou 14h?", t: "no seu horário de almoço" },
    { ate: 18 * 60, nome: "tarde", c: "Vocês fazem orçamento?", r: "Faço sim. Me conta o que precisa que eu já anoto pro responsável.", t: "com as suas mãos ocupadas" },
    { ate: 21 * 60, nome: "fim do dia", c: "Saí do trabalho agora, ainda dá pra hoje?", r: "Hoje lotou 😕 Amanhã às 8h tem vaga. Marco?", t: "depois do expediente" },
    { ate: 24 * 60, nome: "noite", c: "Boa noite! Tem horário amanhã?", r: "Boa noite! Tenho 10h, 14h e 16h 🙂", t: "às 22h, sem ninguém de plantão" },
  ];
  const faixa = (m) => FAIXAS.find((f) => m < f.ate);
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

  /* ----- marcas do relógio (24 risquinhos; 0, 6, 12, 18 com número) ----- */
  const ns = "http://www.w3.org/2000/svg";
  const marcas = $(".rl-marcas");
  for (let h = 0; h < 24; h++) {
    const a = (h / 24) * Math.PI * 2, g = h % 6 === 0;
    const l = document.createElementNS(ns, "line");
    const r1 = g ? 152 : 158, r2 = 166;
    l.setAttribute("x1", 200 + r1 * Math.sin(a)); l.setAttribute("y1", 200 - r1 * Math.cos(a));
    l.setAttribute("x2", 200 + r2 * Math.sin(a)); l.setAttribute("y2", 200 - r2 * Math.cos(a));
    if (g) l.classList.add("grande");
    marcas.append(l);
    if (g) {
      const t = document.createElementNS(ns, "text");
      t.setAttribute("x", 200 + 134 * Math.sin(a)); t.setAttribute("y", 200 - 134 * Math.cos(a));
      t.textContent = `${h}h`;
      marcas.append(t);
    }
  }

  /* ----- desenha a hora (ponteiro, arco, céu) ----- */
  let min = 22 * 60 + 14, faixaAtual = null, tResp = 0, ficha = 0;
  function pintar(m) {
    min = ((Math.round(m) % 1440) + 1440) % 1440;
    const a = (min / 1440) * Math.PI * 2;
    pino.style.left = 50 + 45 * Math.sin(a) + "%";
    pino.style.top = 50 - 45 * Math.cos(a) + "%";
    feito.style.strokeDasharray = `${Math.max(1, min)} 1440`;
    hora.textContent = hhmm(min);
    // 0 de madrugada, 1 ao meio-dia
    const dia = (1 - Math.cos(((min - 60) / 1440) * Math.PI * 2)) / 2;
    rel.style.setProperty("--dia", dia.toFixed(3));
    // noite: escuro total das ~21h às ~5h; amanhecer (~6h) e entardecer (~18h30) com a luz lilás
    const noite = cl((0.5 - dia) / 0.2);
    fNoite.style.opacity = noite.toFixed(3);
    fSol.style.opacity = (cl(1 - Math.abs(dia - 0.45) / 0.13)).toFixed(3);
    fin.classList.toggle("anoiteceu", noite > 0.5);
    rel.setAttribute("aria-valuenow", min);
    rel.setAttribute("aria-valuetext", hhmm(min));
    const f = faixa(min);
    if (f !== faixaAtual) { faixaAtual = f; chega(f); }
    else quando.textContent = `${f.nome} · ${hhmm(min)}`;
  }
  // chega um cliente nessa faixa; o robô pensa e responde
  function chega(f) {
    const minha = ++ficha;
    clearTimeout(tResp);
    quando.textContent = `${f.nome} · ${hhmm(min)}`;
    msgC.textContent = f.c;
    msgR.textContent = "•••";
    msgR.classList.add("dig");
    tempo.textContent = "";
    robo.dataset.pose = "pensando";
    if (temGsap && !reduz) gsap.fromTo(msgC, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
    tResp = setTimeout(() => {
      if (minha !== ficha) return;
      msgR.textContent = f.r;
      msgR.classList.remove("dig");
      tempo.textContent = `respondido em 3 s · ${f.t}`;
      robo.dataset.pose = "comemora";
      if (temGsap && !reduz) gsap.fromTo(msgR, { y: 10, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.4)" });
      setTimeout(() => minha === ficha && (robo.dataset.pose = "oi"), 1600);
    }, reduz ? 0 : 900);
  }

  /* ----- arrastar o ponteiro (mouse e dedo) ----- */
  let solto = true;
  const doPonto = (e) => {
    const r = rel.getBoundingClientRect();
    const a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)));
    return ((a / (Math.PI * 2)) * 1440 + 1440) % 1440;
  };
  rel.addEventListener("pointerdown", (e) => { parar(); solto = false; rel.setPointerCapture(e.pointerId); pintar(doPonto(e)); });
  rel.addEventListener("pointermove", (e) => { if (!solto) pintar(doPonto(e)); });
  const soltar = () => (solto = true);
  rel.addEventListener("pointerup", soltar);
  rel.addEventListener("pointercancel", soltar);
  rel.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 60, PageDown: -60 }[e.key];
    if (d) { e.preventDefault(); parar(); pintar(min + d); }
  });

  /* ----- o ponteiro gira sozinho, sem parar (12/12, pedido do Gabriel): uma volta de 24 h a cada 48 s, só com o
     final na tela. A pessoa mexeu (arrastou/teclado)? Para; 4 s depois de soltar, volta a girar de onde ela deixou. */
  const VOLTA_S = 30; // uma volta de 24 h em 30 s (mais rápido, a faixa do almoço não dava tempo de ler)
  let mexeu = false, visivel = false, tVolta = 0, acc = 0;
  function girar(_t, dt) {
    if (mexeu || !visivel || solto === false) return;
    if (Math.abs(acc - min) > 1.5) acc = min;           // a pessoa mexeu: continua de onde ela deixou
    acc = (acc + (Math.min(dt, 100) / 1000) * (1440 / VOLTA_S)) % 1440;   // conta com fração (pintar arredonda)
    pintar(acc);
  }
  function parar() {
    mexeu = true;
    clearTimeout(tVolta);
    tVolta = setTimeout(() => (mexeu = false), 4000);
  }
  rel.addEventListener("pointerup", () => { clearTimeout(tVolta); tVolta = setTimeout(() => (mexeu = false), 4000); });
  if (temGsap && !reduz) gsap.ticker.add(girar);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { threshold: 0.4 }).observe(rel);

  pintar(min);
})();
