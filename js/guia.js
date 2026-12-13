/* Biel · robozinho guia: aparece PARADO na "costura" entre duas seções (o vão livre entre o fim de uma e
   o começo da outra), diz uma frase e fica ali; a página segue rolando e ele vai embora junto. Nunca desliza e
   nunca fica por cima de texto. Some nas seções que já têm o robô grande (abertura, demo, dúvidas, final). */
(() => {
  "use strict";
  const g = document.querySelector(".guia");
  if (!g || typeof ScrollTrigger === "undefined") return;
  const robo = g.querySelector(".guia-robo"), balao = g.querySelector(".guia-balao");
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = () => matchMedia("(max-width: 900px)").matches;

  const PARADAS = [
    { sel: "#inicio", fora: true },
    { sel: ".problema", fora: true },
    { sel: "#pra-quem", pose: "oi", txt: () => (celular() ? "Essas são as telas do seu painel. Arrasta pro lado 👉" : "Essas são as telas do seu painel. Dá pra usar as setas ← →") },
    { sel: "#como", fora: true },
    { sel: "#pacotes", pose: "oi", txt: "Sem preço aqui: a gente conversa 20 min e monta do seu jeito." },
    { sel: "#contratacao", pose: "comemora", txt: "Quatro passos. O primeiro é só me chamar no WhatsApp." },
    { sel: "#duvidas", fora: true },
    { sel: ".final", fora: true },
  ];

  // onde está o conteúdo de verdade de uma seção (ignora fundos que ocupam a seção inteira)
  // posição FINAL na página (soma offsetTop): ignora o y das animações de entrada/saída que estão no meio
  function caixa(el) {
    if (!(el instanceof HTMLElement) || !el.offsetParent) {
      const r = el.getBoundingClientRect();
      return { t: r.top + scrollY, l: r.left, w: r.width, h: r.height };
    }
    let t = 0, l = 0;
    for (let e = el; e; e = e.offsetParent) { t += e.offsetTop; l += e.offsetLeft; }
    return { t, l, w: el.offsetWidth, h: el.offsetHeight };
  }
  function conteudo(sec) {
    const s = caixa(sec);
    let topo = Infinity, base = -Infinity, esq = Infinity;
    for (const el of sec.querySelectorAll("*")) {
      if (el.children.length && !(el instanceof SVGSVGElement) && el.tagName !== "PICTURE") continue;
      const r = caixa(el);
      if (!r.w || !r.h) continue;
      if (r.w > s.w * 0.9 && r.h > s.h * 0.5) continue; // fundo
      if (getComputedStyle(el).visibility === "hidden") continue;
      topo = Math.min(topo, r.t); base = Math.max(base, r.t + r.h); esq = Math.min(esq, r.l);
    }
    return { secTopo: s.t, topo, base, esq };
  }

  // coloca o robô no vão livre acima desta seção: de preferência dentro da margem dela (não em cima da
  // emenda de cor entre as duas); se não couber, no vão todo entre o fim da de cima e o começo desta
  function posicionar(sec) {
    const ant = sec.previousElementSibling;
    const aqui = conteudo(sec);
    const fimAnt = ant ? conteudo(ant).base : aqui.topo - 120;
    const h = g.offsetHeight, folga = 10;
    const de = aqui.topo - aqui.secTopo >= h + 2 * folga ? aqui.secTopo : fimAnt;
    const meio = (de + aqui.topo) / 2;
    g.style.top = `${Math.round(Math.min(meio - h / 2, aqui.topo - h - folga))}px`;
    g.style.left = `${Math.round(Math.max(10, aqui.esq))}px`;
  }

  let atual = null, tCala = 0;
  const texto = (p) => (typeof p.txt === "function" ? p.txt() : p.txt);
  function falar(p) {
    balao.textContent = texto(p);
    g.classList.add("fala");
    clearTimeout(tCala);
    tCala = setTimeout(() => g.classList.remove("fala"), 6000);
  }
  function ir(p, el) {
    if (p === atual) return;
    atual = p;
    clearTimeout(tCala);
    if (p.fora) { sair(); return; }
    robo.dataset.pose = p.pose;
    balao.textContent = texto(p); // mede já com o texto certo
    const entrar = () => {
      posicionar(el);
      g.classList.remove("fora");
      // chega voando do lado direito (como na abertura) e só fala depois de pousar
      if (!reduz && typeof gsap !== "undefined") {
        gsap.fromTo(robo, { x: Math.min(320, innerWidth * 0.4), y: -70, rotation: -14, opacity: 0 },
          { x: 0, y: 0, rotation: 0, opacity: 1, duration: 1.1, ease: "power3.out", clearProps: "transform,opacity" });
        clearTimeout(tCala);
        tCala = setTimeout(() => atual === p && falar(p), 850);
      } else falar(p);
    };
    // se ele estava em outro lugar: sai voando de lá e chega aqui (nunca atravessa a página)
    if (!g.classList.contains("fora") && !reduz) sair(() => atual === p && entrar());
    else entrar();
  }
  // sai voando pro lado direito (subindo ou descendo a página) e some
  function sair(depois) {
    g.classList.remove("fala");
    if (g.classList.contains("fora") || reduz || typeof gsap === "undefined") { g.classList.add("fora"); if (depois) depois(); return; }
    gsap.to(robo, { x: Math.min(320, innerWidth * 0.4), y: -70, rotation: 14, opacity: 0, duration: 0.55, ease: "power2.in",
      onComplete: () => { g.classList.add("fora"); gsap.set(robo, { clearProps: "transform,opacity" }); if (depois) depois(); } });
  }
  PARADAS.forEach((p) => {
    const el = document.querySelector(p.sel);
    if (el) ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 40%", onToggle: (s) => s.isActive && ir(p, el) });
  });
  // tamanho da tela mudou: reposiciona onde ele está
  ScrollTrigger.addEventListener("refresh", () => {
    if (atual && !atual.fora) posicionar(document.querySelector(atual.sel));
  });
  // embaixo do menu fixo do topo (ex.: link do menu levou a seção até lá em cima) ele esmaece: nunca aparece "atrás" do menu
  const topoEl = document.querySelector(".topo");
  let pedido = 0;
  const conferirTopo = () => {
    pedido = 0;
    const r = g.getBoundingClientRect(), lim = topoEl ? topoEl.getBoundingClientRect().bottom : 72;
    g.classList.toggle("sob-topo", r.top < lim + 4 && r.bottom > 0);
  };
  addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(conferirTopo); }, { passive: true });
  // toque no robô: ele repete o que disse
  robo.addEventListener("click", () => atual && !atual.fora && falar(atual));
})();
