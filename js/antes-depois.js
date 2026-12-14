/* Biel · 22:14 com relógio (14/12; antes o relógio de 24 h ficava no final e repetia a ideia).
   Antes e depois em 2 cards: a mesma mensagem chega na hora do relógio. No "antes" ninguém responde (o relógio do
   card corre +33 min e o cliente desiste); no "depois" o Biel responde na hora e marca.
   O relógio pequeno ao lado dos números gira (arrastar ou setas do teclado): mudam os números gigantes, o título
   ("O cliente chama às 10h."), o céu (dia/noite) e a conversa dos 2 cards (HORAS_CLIENTE no dados.js).
   Rolando a página, o "a noite cai" do main.js leva o relógio de 18:00 a 22:14, até a pessoa girar ele. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const ad = $(".ad"), rel = $(".mini-rel"), prob = $(".problema");
  if (!ad || !rel) return;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const temGsap = typeof gsap !== "undefined";
  const cards = [...ad.querySelectorAll(".ad-card")];
  const [hh, mm] = prob.querySelectorAll(".prob-hora span");
  const plHH = $(".pl-hh"), pino = $(".mr-pino"), feito = $(".mr-feito");
  const cl = (v) => Math.max(0, Math.min(1, v));
  const norm = (m) => ((Math.round(m) % 1440) + 1440) % 1440;
  const hhmm = (m) => { m = norm(m); return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
  const faixa = (m) => HORAS_CLIENTE.find((f) => norm(m) < f.ate);

  /* ----- risquinhos do relógio (24; 0, 6, 12, 18 maiores) ----- */
  const ns = "http://www.w3.org/2000/svg", marcas = $(".mr-marcas");
  for (let h = 0; h < 24; h++) {
    const a = (h / 24) * Math.PI * 2, g = h % 6 === 0, r1 = g ? 31 : 34, r2 = 37;
    const l = document.createElementNS(ns, "line");
    l.setAttribute("x1", 50 + r1 * Math.sin(a)); l.setAttribute("y1", 50 - r1 * Math.cos(a));
    l.setAttribute("x2", 50 + r2 * Math.sin(a)); l.setAttribute("y2", 50 - r2 * Math.cos(a));
    if (g) l.classList.add("grande");
    marcas.append(l);
  }

  /* ----- cards: monta a conversa daquela hora ----- */
  const bolha = (txt, h, t, eu, dig) => `<div class="bolha${eu ? " eu" : ""}" data-t="${t}" data-h="${h}"${dig ? ` data-dig="${dig}"` : ""}>${txt}<small>${h}${eu ? " ✓✓" : ""}</small></div>`;
  let montada = -1;
  function montar(m) {
    m = norm(m);
    montada = m;
    const f = faixa(m), h = hhmm(m);
    const [antes, depois] = cards;
    $(".ad-visto", antes).textContent = `visto por último às ${hhmm(m - 192)}`;
    $(".ad-chat", antes).innerHTML = bolha(f.c, h, 0.3, true) + bolha("Oi? 😕", hhmm(m + 17), 2.2, true) + bolha("Deixa, consegui em outro lugar.", hhmm(m + 33), 3.8, true);
    $(".ad-fim", antes).textContent = `✕ Às ${hhmm(m + 33)} marcou no concorrente`;
    $(".ad-chat", depois).innerHTML = bolha(f.c, h, 0.3, true) + bolha(f.r, h, 1.6, false, 0.7) + bolha(f.c2, hhmm(m + 1), 2.7, true) + bolha(f.r2, hhmm(m + 1), 3.8, false, 0.6);
    cards.forEach((c) => { $(".ad-hora", c).textContent = h; c.classList.remove("perdeu"); });
  }

  /* ----- tocar: cada card toca a conversa (sozinho quando aparece, e de novo quando a hora muda) ----- */
  const timers = new Map();
  function tocar(card) {
    (timers.get(card) || []).forEach(clearTimeout);
    const meus = []; timers.set(card, meus);
    const hora = $(".ad-hora", card);
    card.classList.remove("perdeu");
    card.querySelectorAll(".ad-dig").forEach((d) => d.remove());
    card.querySelectorAll("[data-t]").forEach((el) => {
      el.classList.remove("vis");
      const t = +el.dataset.t * 1000, dig = +(el.dataset.dig || 0) * 1000;
      if (dig) {
        // "digitando…" por cima do lugar da resposta (fora do fluxo): a altura do card nunca muda
        meus.push(setTimeout(() => {
          const d = document.createElement("div");
          d.className = "bolha digitando ad-dig vis";
          d.innerHTML = "<i></i><i></i><i></i>";
          d.style.cssText = `position:absolute;left:${el.offsetLeft}px;top:${el.offsetTop}px`;
          el.before(d);
        }, t - dig));
      }
      meus.push(setTimeout(() => {
        card.querySelectorAll(".ad-dig").forEach((d) => d.remove());
        el.classList.add("vis");
        if (el.dataset.h && hora.textContent !== el.dataset.h) {
          hora.textContent = el.dataset.h;
          hora.classList.remove("pula"); void hora.offsetWidth; hora.classList.add("pula");
        }
        if (el.classList.contains("ad-fim") && card.classList.contains("antes")) card.classList.add("perdeu");
      }, t));
    });
  }

  /* ----- a hora: números, título, relógio e céu ----- */
  // o céu (.ceu do main.js) ganha 2 camadas: dia (cobre as estrelas) e a luz lilás do amanhecer/entardecer
  let ceuDia = null, ceuSol = null, ceuVisivel = false, ehNoite = true;
  function ligarCeu() {
    const ceu = $(".ceu");
    if (!ceu || ceuDia) return;
    ceu.insertAdjacentHTML("beforeend", '<i class="ceu-dia"></i><i class="ceu-sol"></i>');
    ceuDia = $(".ceu-dia"); ceuSol = $(".ceu-sol");
  }
  function corDoTexto() {
    const antes = prob.classList.contains("anoiteceu");
    prob.classList.toggle("anoiteceu", ceuVisivel && ehNoite);
    if (antes !== prob.classList.contains("anoiteceu") && window.mergulhoRefaz) window.mergulhoRefaz();
  }
  let min = 22 * 60 + 14;
  function pintar(m) {
    min = norm(m);
    hh.textContent = String(Math.floor(min / 60)).padStart(2, "0");
    mm.textContent = String(min % 60).padStart(2, "0");
    plHH.textContent = `${Math.floor(min / 60)}h`;
    const a = (min / 1440) * Math.PI * 2;
    pino.style.left = 50 + 45 * Math.sin(a) + "%";
    pino.style.top = 50 - 45 * Math.cos(a) + "%";
    feito.style.strokeDasharray = `${Math.max(1, min)} 1440`;
    rel.setAttribute("aria-valuenow", min);
    rel.setAttribute("aria-valuetext", `${hhmm(min)}, ${faixa(min).nome}`);
    // 0 de madrugada, 1 ao meio-dia; noite total das ~21h às ~5h; luz lilás no amanhecer (~6h40) e entardecer (~19h20)
    const dia = (1 - Math.cos(((min - 60) / 1440) * Math.PI * 2)) / 2;
    const noite = cl((0.5 - dia) / 0.2);
    rel.style.setProperty("--dia", dia.toFixed(3));
    rel.classList.toggle("de-dia", noite < 0.5);
    ligarCeu();
    if (ceuDia) {
      ceuDia.style.opacity = (1 - noite).toFixed(3);
      ceuSol.style.opacity = cl(1 - Math.abs(dia - 0.45) / 0.13).toFixed(3);
    }
    ehNoite = noite > 0.5;
    corDoTexto();
  }

  /* ----- girar o relógio (mouse e dedo) e teclado ----- */
  let mexeu = false, segurando = false, tTroca = 0;
  const doPonto = (e) => {
    const r = rel.getBoundingClientRect();
    const a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)));
    return ((a / (Math.PI * 2)) * 1440 + 1440) % 1440;
  };
  // a conversa dos cards só troca quando a pessoa para de girar (senão recomeçava a cada risquinho)
  function trocarDepois() {
    clearTimeout(tTroca);
    tTroca = setTimeout(() => {
      if (segurando || norm(min) === montada) return;
      montar(min);
      if (!reduz) cards.forEach(tocar);
      if (window.mergulhoRefaz) setTimeout(window.mergulhoRefaz, 4700); // a cópia do "mergulho" com a conversa nova, já completa
    }, 350);
  }
  function mexer(m) { mexeu = true; pintar(m); trocarDepois(); }
  rel.addEventListener("pointerdown", (e) => { segurando = true; rel.setPointerCapture(e.pointerId); mexer(doPonto(e)); });
  rel.addEventListener("pointermove", (e) => { if (segurando) mexer(doPonto(e)); });
  const soltar = () => { if (!segurando) return; segurando = false; trocarDepois(); };
  rel.addEventListener("pointerup", soltar);
  rel.addEventListener("pointercancel", soltar);
  rel.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 60, PageDown: -60 }[e.key];
    if (d) { e.preventDefault(); mexer(min + d); }
  });

  /* ----- ponte com o "a noite cai" do main.js ----- */
  window.prob22 = {
    // a rolagem leva o relógio de 18:00 a 22:14 (até a pessoa girar ele)
    rolar(m) { if (!mexeu) pintar(m); },
    // o céu de noite está na tela? (o texto só fica claro se for noite no relógio)
    ceu(v) { ceuVisivel = v; ligarCeu(); corDoTexto(); },
  };

  montar(min);
  pintar(min);
  if (reduz || !("IntersectionObserver" in window)) { cards.forEach((c) => c.querySelectorAll("[data-t]").forEach((el) => el.classList.add("vis"))); return; }

  ad.classList.add("toca");
  // cada card toca quando aparece (no computador os dois juntos; no celular, um depois do outro)
  const dentro = new Set();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !dentro.has(e.target)) tocar(e.target);
    e.isIntersecting ? dentro.add(e.target) : dentro.delete(e.target);
  }), { threshold: 0.55 });
  cards.forEach((c) => io.observe(c));
})();
