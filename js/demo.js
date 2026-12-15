/* Biel · aparelhos realistas + mascote + demo "Teste o Biel". Dados em js/dados.js (NICHOS). */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = () => matchMedia("(max-width: 900px)").matches;
  const temGsap = typeof gsap !== "undefined";
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  /* ---------- Aparelhos: o conteúdo HTML entra na tela da foto, em perspectiva ----------
     Cantos da tela medidos na foto (em % da imagem): sup-esq, sup-dir, inf-dir, inf-esq.
     base = tamanho "de verdade" do conteúdo (px); o matrix3d estica ele até os 4 cantos. */
  const APARELHOS = {
    // fotos de frente (celular-frente / notebook-frente): cantos retos → encaixe 2D, texto sempre nítido
    celular: { base: [240, 504], cantos: [[4.802, 2.423], [94.35, 2.423], [94.35, 97.363], [4.802, 97.363]] },
    notebook: { base: [600, 364], cantos: [[11.493, 4.815], [88.507, 4.815], [88.507, 83.704], [11.493, 83.704]] },
  };
  // quadrado → quadrilátero (Heckbert); devolve o matrix3d do CSS
  function quadMatrix(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
    const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
    const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    const den = dx1 * dy2 - dx2 * dy1;
    const g = (dx3 * dy2 - dx2 * dy3) / den, hh = (dx1 * dy3 - dx3 * dy1) / den;
    const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0;
    const d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, f = y0;
    // foto reta (sem perspectiva): transformação 2D. Texto dentro de matrix3d às vezes some no navegador.
    if (Math.abs(g) < 2e-5 && Math.abs(hh) < 2e-5) return `matrix(${[(x1 - x0) / w, (y1 - y0) / w, (x3 - x0) / h, (y3 - y0) / h, x0, y0].join(",")})`;
    return `matrix3d(${[a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, c, f, 0, 1].join(",")})`;
  }
  function encaixar(ap) {
    const cfg = APARELHOS[ap.dataset.aparelho];
    const img = $(".ap-img", ap), cont = $(".ap-conteudo", ap);
    const W = img.offsetWidth, H = img.offsetHeight;
    if (!W || !H) return;
    // no celular a foto fica pequena: data-base-cel="largura,altura" encolhe o conteúdo pra letra não sumir
    const [bw, bh] = ap.dataset.baseCel && celular() ? ap.dataset.baseCel.split(",").map(Number) : cfg.base;
    // abre 1,5% pra fora do centro: a máscara da tela corta a sobra (nada de fresta na borda)
    const pts = cfg.cantos.map(([x, y]) => [x / 100 * W, y / 100 * H]);
    const cx = pts.reduce((s, p) => s + p[0], 0) / 4, cy = pts.reduce((s, p) => s + p[1], 0) / 4;
    const abre = pts.map(([x, y]) => [cx + (x - cx) * 1.015, cy + (y - cy) * 1.015]);
    cont.style.width = bw + "px";
    cont.style.height = bh + "px";
    cont.style.transform = quadMatrix(bw, bh, abre);
  }
  const observadas = new Set();
  const ro = new ResizeObserver((es) => es.forEach((e) => e.target.isConnected && encaixar(e.target.closest("[data-aparelho]"))));
  // chamado de novo pela vitrine a cada troca de cena (os aparelhos dela são recriados)
  function encaixarAparelhos(raiz = document) {
    observadas.forEach((img) => { if (!img.isConnected) { ro.unobserve(img); observadas.delete(img); } });
    $$("[data-aparelho]", raiz).forEach((ap) => {
      const img = $(".ap-img", ap);
      if (!observadas.has(img)) { ro.observe(img); observadas.add(img); }
      if (img.complete) encaixar(ap); else img.addEventListener("load", () => encaixar(ap), { once: true });
    });
  }
  window.encaixarAparelhos = encaixarAparelhos;
  encaixarAparelhos();
  matchMedia("(max-width: 900px)").addEventListener("change", () => encaixarAparelhos());

  /* ---------- Mascote: poses + flutuar + olhar pro mouse (só computador) ---------- */
  const pose = (robo, p) => robo && (robo.dataset.pose = p);
  if (temGsap && !reduz && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    // (o robô das Dúvidas não inclina: a resposta no visor ficaria torta; o guia tem o próprio movimento)
    const robos = $$(".robo:not(.duv-r):not(.guia-robo) .robo-incl").map((el) => ({
      el,
      rot: gsap.quickTo(el, "rotation", { duration: 0.8, ease: "power3.out" }),
      x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
    }));
    addEventListener("pointermove", (e) => {
      robos.forEach((r) => {
        const b = r.el.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) return;
        const dx = (e.clientX - (b.left + b.width / 2)) / innerWidth;
        r.rot(Math.max(-9, Math.min(9, dx * 18)));
        r.x(Math.max(-10, Math.min(10, dx * 24)));
      });
    }, { passive: true });
  }

  /* ---------- Demo ---------- */
  const sec = $(".demo");
  if (!sec || typeof NICHOS === "undefined") return;
  const chat = $(".demo-chat"), painelNote = $(".ap-note .painel"), painelDono = $(".painel-dono"), palcoDemo = $(".demo-palco");
  const robo = $(".demo-robo"), dica = $(".demo-dica"), extra = $(".demo-extra");
  const HORAS = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];
  // dias de verdade (14/12, pedido do Gabriel: nada de "quarta" fixa): hoje (se ainda tem horário daqui a 1 h),
  // amanhã e o próximo dia útil; domingo não abre. Cada dia sabe se escrever: "hoje", "amanhã", "na quinta", "no sábado".
  const SEMANA = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  let DIAS = [];
  const horaNum = (h) => parseInt(h, 10);
  function montarDias() {
    const ag = new Date(), agora = ag.getHours() + ag.getMinutes() / 60, lista = [];
    for (let k = 0; lista.length < 3 && k < 7; k++) {
      const dt = new Date(ag); dt.setDate(ag.getDate() + k);
      const sem = dt.getDay();
      if (sem === 0) continue;
      if (k === 0 && !HORAS.some((h) => horaNum(h) >= agora + 1)) continue;
      const nome = SEMANA[sem], hoje = k === 0, amanha = k === 1;
      lista.push({ rot: hoje ? "Hoje" : amanha ? "Amanhã" : nome, hoje, em: hoje ? "hoje" : amanha ? "amanhã" : `${sem === 6 ? "no" : "na"} ${nome.toLowerCase()}`, minimo: hoje ? agora + 1 : 0 });
    }
    DIAS = lista;
  }
  montarDias();
  const maiusc = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  let nicho = NICHOS[0], token = 0, estado = {};

  const logoSA = '<img class="logo-biel" src="assets/ia/robo-logo.webp?v=2" alt="" width="128" height="128">'; // cabeça do Biel (logo do Biel)
  const ICO = {
    agenda: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8.5 3v4M15.5 3v4"/>',
    clientes: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 20c.5-3.4 3-5.3 6-5.3s5.5 1.9 6 5.3"/><path d="M15.5 5.2a3.3 3.3 0 0 1 0 6.6M17.5 14.8c1.9.6 3.1 2.4 3.4 5.2"/>',
    contratos: '<path d="M6.5 3h8.5l4 4v14h-12.5z"/><path d="M14.5 3v4.5H19M9.5 12.5h6.5M9.5 16.5h4.5"/>',
    servicos: '<path d="M3.5 11.5V4h7.5l9.5 9.5-7.5 7.5z"/><circle cx="7.8" cy="8.3" r="1.3"/>',
    hoje: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
  const TELA = { agenda: ["agenda", "Agenda"], funil: ["clientes", "Contatos"], contratos: ["contratos", "Contratos · dezembro"] };

  // quem já está na agenda (inventado, fixo por dia): 2 ocupados e 4 livres por dia
  const ocupado = (d, h) => ((h + d) % 3 === 0 ? nicho.ocupados[(d * 6 + h) % nicho.ocupados.length] : null);

  /* ----- painel (notebook e versão celular, mesmo conteúdo) ----- */
  function conteudoPainel() {
    const m = nicho.molde;
    if (m === "agenda") {
      const d = estado.dia ?? 1;
      const abas = DIAS.map((n, k) => `<span class="pn-aba${k === d ? " on" : ""}">${n.rot}</span>`).join("");
      const linhas = HORAS.map((h, k) => {
        const quem = ocupado(d, k);
        if (DIAS[d].hoje && horaNum(h) < DIAS[d].minimo && !quem) return `<div class="pn-l livre passou" data-alvo="${h}"><span>${h}</span><span>já passou</span><em></em></div>`;
        const novo = estado.marcado && estado.marcado.dia === d && estado.marcado.hora === h;
        if (novo) return `<div class="pn-l nova${estado.marcado.reserva ? " reserva" : ""}" data-alvo="${h}"><span>${h}</span><span>${estado.marcado.txt}<small>${estado.marcado.reserva ? "reservado pelo Biel" : "marcado pelo Biel"}</small></span><em class="tag${estado.marcado.reserva ? " ok" : ""}">${estado.marcado.tag || "novo"}</em></div>`;
        return quem
          ? `<div class="pn-l" data-alvo="${h}"><span>${h}</span><span>${quem}</span><em class="tag ok">confirmado</em></div>`
          : `<div class="pn-l livre" data-alvo="${h}"><span>${h}</span><span>horário livre</span><em></em></div>`;
      }).join("");
      return `<div class="pn-abas">${abas}</div><div class="pn-lista">${linhas}</div>`;
    }
    if (m === "funil") {
      const cols = Object.entries(nicho.colunas).map(([t, cards]) => {
        let lista = cards.map((c) => `<div class="pn-card">${c}</div>`).join("");
        if (estado.card && estado.card.col === t) lista = `<div class="pn-card nova" data-alvo="card">${estado.card.txt}<small>${estado.card.tag}</small></div>` + lista;
        if (t === "Marcado" && !estado.card) lista = `<div class="pn-card vaga" data-alvo="card"></div>` + lista;
        return `<div class="pn-col"><b>${t}</b>${lista}</div>`;
      }).join("");
      return `<div class="pn-funil">${cols}</div>`;
    }
    const linhas = nicho.contratos.map(([n, s, chip], k) => {
      const alvo = k === 1;
      const c = alvo && estado.pago ? estado.pago : chip;
      return `<div class="pn-l pn-ct${alvo && estado.pago ? " nova" : ""}" ${alvo ? 'data-alvo="contrato"' : ""}><span>${n}<small>${s}</small></span><em class="tag${c.includes("✓") ? "" : " ok"}">${c}</em></div>`;
    }).join("");
    return `<div class="pn-lista">${linhas}</div>`;
  }
  function desenharPainel() {
    const [ic, nome] = TELA[nicho.molde];
    const titulo = nicho.molde === "agenda" ? `${nome} · ${DIAS[estado.dia ?? 1].rot.toLowerCase()}` : nome;
    const menu = ["hoje", ic, "clientes", "servicos"].filter((k, i, a) => a.indexOf(k) === i);
    const corpo = conteudoPainel();
    painelNote.innerHTML = `<div class="pn-bar"><span class="pn-marca">${logoSA}Biel</span><span class="pn-neg">${nicho.negocio}</span><small>${titulo}</small></div>
      <div class="pn-corpo"><nav class="pn-side">${menu.map((k) => `<i class="${k === ic ? "on" : ""}">${ico(k)}</i>`).join("")}</nav><div class="pn-cont">${corpo}</div></div>
      <div class="pn-toast" aria-hidden="true"></div>`;
    painelDono.innerHTML = `<div class="pn-bar"><button class="pn-volta" type="button" aria-label="Voltar pra conversa">‹</button><span class="pn-marca">${logoSA}Biel</span><small>${titulo}</small></div>
      <div class="pn-cont">${corpo}</div><div class="pn-toast" aria-hidden="true"></div>`;
    $(".pn-volta", painelDono).addEventListener("click", () => mostrarDono(false));
  }
  // celular: o painel do dono aparece num SEGUNDO celular que entra no lugar do celular do cliente
  function mostrarDono(sim) {
    sec.classList.toggle("dono-on", sim);
  }
  // computador: o dono escolhe ver o painel no notebook ou no celular dele
  function verPainelNo(onde) {
    palcoDemo.dataset.ver = onde;
    $$(".demo-ver button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ver === onde ? "true" : "false"));
    $(".demo-cel-dono").setAttribute("aria-hidden", onde === "cel" ? "false" : "true");
  }
  $$(".demo-ver button").forEach((b) => b.addEventListener("click", () => verPainelNo(b.dataset.ver)));
  function toast(txt) {
    $$(".pn-toast").forEach((t) => {
      t.textContent = txt;
      t.classList.remove("on");
      void t.offsetWidth;
      t.classList.add("on");
    });
  }

  /* ----- conversa ----- */
  function bolha(html, eu = false, cls = "") {
    const b = document.createElement("div");
    b.className = `bolha${eu ? " eu" : ""} ${cls}`;
    b.innerHTML = html;
    chat.append(b);
    if (temGsap && !reduz) gsap.from(b, { y: 14, opacity: 0, scale: 0.96, transformOrigin: eu ? "100% 100%" : "0 100%", duration: 0.45, ease: "power2.out" });
    rolarChat();
    return b;
  }
  function rolarChat() {
    // a conversa desce sozinha até a última mensagem (as antigas sobem, como no WhatsApp)
    while (chat.children.length > 24) chat.firstElementChild.remove();
    const alvo = chat.scrollHeight - chat.clientHeight;
    if (alvo <= 0) return;
    if (temGsap && !reduz) gsap.to(chat, { scrollTop: alvo, duration: 0.45, ease: "power2.out" });
    else chat.scrollTop = alvo;
  }
  /* cada mensagem passa pelo robô: a do cliente voa do celular pro visor dele,
     ele "pensa" e a resposta sai do visor e cai no celular */
  let pendente = null;
  const roboVisivel = () => robo && robo.getBoundingClientRect().width > 0;
  function visorDoRobo() {
    const r = $(".robo-incl", robo).getBoundingClientRect();
    return { x: r.left + r.width * 0.53, y: r.top + r.height * 0.36 };
  }
  async function pacote(html, de, ate, ida) {
    const v = document.createElement("div");
    v.className = "voo pacote";
    v.innerHTML = html;
    document.body.append(v);
    const w = v.offsetWidth, h = v.offsetHeight;
    const a = { x: de.x - w / 2, y: de.y - h / 2 }, b = { x: ate.x - w / 2, y: ate.y - h / 2 };
    gsap.set(v, { left: 0, top: 0, x: a.x, y: a.y, scale: ida ? 1 : 0.4 });
    await arco(v, a, b, { dur: celular() ? 0.5 : 0.6, alto: celular() ? 30 : 60, w0: w, w1: w * (ida ? 0.4 : 1) });
    v.remove();
  }
  async function robôDiz(html, tk, ms = 850) {
    const anima = temGsap && !reduz && roboVisivel();
    pose(robo, "pensando");
    // 1) o que o cliente respondeu entra no robô
    const ultima = pendente; pendente = null;
    if (anima && ultima && ultima.isConnected) {
      const r = ultima.getBoundingClientRect();
      const resumo = ultima.textContent.trim();
      await pacote(resumo.length > 22 ? resumo.slice(0, 20) + "…" : resumo, { x: r.left + r.width / 2, y: r.top + r.height / 2 }, visorDoRobo(), true);
      if (tk !== token) return null;
    }
    // 2) ele processa (o cliente vê "digitando…")
    const d = document.createElement("div");
    d.className = "bolha digitando";
    d.innerHTML = "<i></i><i></i><i></i>";
    chat.append(d);
    rolarChat();
    if (anima) robo.classList.add("processa");
    await esperar(reduz ? 150 : Math.max(ms - (anima ? 450 : 0), 300));
    robo.classList.remove("processa");
    if (tk !== token) { d.remove(); return null; }
    // 3) a resposta sai do visor e cai no celular, onde estava o "digitando"
    if (anima && d.isConnected) {
      const r = d.getBoundingClientRect();
      pose(robo, "oi");
      await pacote("<i></i><i></i><i></i>", visorDoRobo(), { x: r.left + r.width / 2, y: r.top + r.height / 2 }, false);
    }
    d.remove();
    if (tk !== token) return null;
    pose(robo, "oi");
    return bolha(html);
  }
  function divisor(txt) {
    const d = document.createElement("div");
    d.className = "app-div";
    d.textContent = txt;
    chat.append(d);
  }
  let chamarAtencao = null;
  function escolher(lista, tk) {
    return new Promise((resolve) => {
      const o = document.createElement("div");
      o.className = "opcoes";
      o.innerHTML = lista.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join("");
      chat.append(o);
      rolarChat();
      if (temGsap && !reduz) gsap.from(o.children, { y: 8, opacity: 0, stagger: 0.07, duration: 0.35, ease: "power2.out" });
      clearTimeout(chamarAtencao);
      chamarAtencao = setTimeout(() => o.isConnected && o.classList.add("chama"), 5000);
      o.addEventListener("click", (e) => {
        const bt = e.target.closest("button");
        if (!bt || tk !== token) return;
        clearTimeout(chamarAtencao);
        const i = +bt.dataset.i;
        o.remove();
        pendente = bolha(lista[i], true);
        resolve(i);
      });
    });
  }
  const falarDica = (t) => { dica.innerHTML = t; if (temGsap && !reduz) gsap.fromTo(dica, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }); };
  const setaChat = () => (celular() ? "👆" : "👉");
  const noPainel = (t) => (celular() ? `Agora é o <b>seu</b> celular, com o painel: ${t}` : t);

  /* ----- o voo: a confirmação sai do celular, passa pelo ROBÔ (ele processa) e só então cai no painel ----- */
  // arco de um ponto a outro (curva de Bézier), mudando o tamanho do "cartão" no caminho
  function arco(v, de, ate, { dur, alto, w0, w1, h1 }) {
    const p = { t: 0 }, ctrl = { x: (de.x + ate.x) / 2, y: Math.min(de.y, ate.y) - alto };
    return new Promise((ok) => gsap.to(p, {
      t: 1, duration: dur, ease: "power2.inOut", onComplete: ok,
      onUpdate() {
        const t = p.t, u = 1 - t;
        const x = u * u * de.x + 2 * u * t * ctrl.x + t * t * ate.x, y = u * u * de.y + 2 * u * t * ctrl.y + t * t * ate.y;
        const sx = (w0 + (w1 - w0) * t) / w0, sy = h1 ? 1 + (h1 / v.offsetHeight - 1) * t : sx;
        gsap.set(v, { x, y, scaleX: sx, scaleY: sy, rotation: Math.sin(t * Math.PI) * -5 });
      },
    }));
  }
  async function voar(origem, txt) {
    const cel = celular();
    const deRect = origem.getBoundingClientRect();
    if (!temGsap || reduz) {
      if (cel) mostrarDono(true);
      return;
    }
    const v = document.createElement("div");
    v.className = "voo";
    v.innerHTML = `<b>✓</b>${txt}`;
    document.body.append(v);
    const w = Math.min(deRect.width, 220);
    gsap.set(v, { left: 0, top: 0, width: w, x: deRect.left, y: deRect.top });
    // 1) do celular pro visor do robô: a mensagem "entra" nele
    const r = $(".robo-incl", robo).getBoundingClientRect();
    const visor = { x: r.left + r.width * 0.53 - w * 0.2, y: r.top + r.height * 0.36 };
    pose(robo, "pensando");
    await arco(v, { x: deRect.left, y: deRect.top }, visor, { dur: cel ? 0.7 : 0.85, alto: cel ? 40 : 90, w0: w, w1: w * 0.4 });
    gsap.to(v, { opacity: 0, duration: 0.15 });
    robo.classList.add("processa");
    await esperar(650);
    robo.classList.remove("processa");
    pose(robo, "comemora");
    // 2) do robô pro painel (no celular, primeiro troca pro celular do dono)
    if (cel) { mostrarDono(true); await esperar(550); }
    const caixa = cel || palcoDemo.dataset.ver === "cel" ? painelDono : painelNote;
    const alvo = $("[data-alvo].nova, [data-alvo='card'], [data-alvo='contrato']", caixa) || $(".nova", caixa);
    if (!alvo) { v.remove(); return; }
    const ate = alvo.getBoundingClientRect();
    gsap.set(alvo, { opacity: 0 });
    gsap.set(v, { opacity: 1 });
    await arco(v, visor, { x: ate.left, y: ate.top }, { dur: cel ? 0.8 : 0.95, alto: cel ? 30 : 60, w0: w, w1: ate.width, h1: ate.height });
    gsap.to(v, { opacity: 0, duration: 0.25, onComplete: () => v.remove() });
    gsap.fromTo(alvo, { opacity: 0.4, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out", clearProps: "transform,opacity" });
  }

  /* ----- fluxos por molde ----- */
  async function fluxoAgenda(tk) {
    const n = nicho, vivo = () => tk === token;
    if (!(await robôDiz(n.saudacao, tk, 600))) return;
    falarDica(`Toque numa resposta no celular ${setaChat()}`);
    const s = n.servicos[await escolher(n.servicos.map((x) => x.nome), tk)];
    if (!vivo()) return;
    // veterinário: o Biel já conhece os pets desse número e pergunta pra qual deles é
    let quem = n.cliente, art = "o";
    if (n.pets) {
      if (!(await robôDiz(`${s.nome}, ótimo! É pra qual dos seus pets?`, tk))) return;
      const p = await escolher(n.pets, tk);
      quem = n.pets[p].replace(/\s.*$/, ""); art = n.petsArt[p];
      if (!vivo()) return;
    }
    estado.quem = quem; estado.art = art;
    const pro = art === "a" ? "Pra" : "Pro", doPet = art === "a" ? "da" : "do";
    falarDica("Isso! Olha o painel mudando junto.");
    montarDias();
    let d, h, pergunta = n.pets ? `${pro} ${quem}, qual dia?` : `${s.nome}, ótimo! Pra qual dia?`;
    // escolhe dia e horário; se no fim quiser trocar, volta pra cá
    for (;;) {
      if (!(await robôDiz(pergunta, tk))) return;
      d = await escolher(DIAS.map((x) => x.rot), tk);
      if (!vivo()) return;
      estado.dia = d;
      desenharPainel();
      const livres = HORAS.filter((x, k) => !ocupado(d, k) && (!DIAS[d].hoje || horaNum(x) >= DIAS[d].minimo)).slice(0, 4);
      if (!(await robôDiz(`${maiusc(DIAS[d].em)} tenho estes horários livres:`, tk))) return;
      h = livres[await escolher(livres, tk)];
      if (!vivo()) return;
      if (s.sinal) break;
      if (!(await robôDiz(`Confirmo: <b>${s.nome}</b>${n.pets ? ` ${doPet} ${quem}` : ""}, ${DIAS[d].em} às ${h}?`, tk))) return;
      if ((await escolher(["Confirmar ✓", "Trocar horário"], tk)) === 0) break;
      if (!vivo()) return;
      pergunta = "Sem problema! Qual dia fica melhor?";
    }
    const dia = DIAS[d], ag = new Date(), perto = dia.hoje && horaNum(h) < ag.getHours() + ag.getMinutes() / 60 + 2;
    const lembra = perto ? "Te espero daqui a pouco!" : dia.hoje ? "Te lembro 1 hora antes." : "Te lembro na véspera.";
    const txt = `${quem} · ${s.nome.toLowerCase()}`;
    if (s.sinal) {
      const pedido = await robôDiz(`Pra garantir ${dia.em} às ${h}, tem sinal de <b>${s.sinal}</b> no Pix. Seguro o horário pra você por 15 minutos 👇<span class="pix"><code>00020126…br.gov.bcb.pix…6304A1F2</code></span>`, tk);
      if (!pedido) return;
      // o horário vai pro painel como RESERVADO, ainda não confirmado
      estado.marcado = { dia: d, hora: h, txt, tag: "aguardando Pix · 15 min", reserva: true };
      desenharPainel();
      await voar(pedido, `${h} · reservado · aguardando Pix`);
      if (!vivo()) return;
      toast("Horário reservado por 15 min · aguardando Pix");
      falarDica(noPainel("Reservado, mas ainda não confirmado: só confirma quando o Pix cair."));
      // no celular, volta pro celular do cliente pra ele pagar
      if (celular()) { await esperar(reduz ? 0 : 2200); if (!vivo()) return; mostrarDono(false); falarDica("De volta ao cliente: pague o sinal 👆"); }
      await escolher([`Pagar ${s.sinal} no app do banco`], tk);
      if (!vivo()) return;
      if (celular()) mostrarDono(false);
      const ok = await robôDiz(`Recebi o Pix de ${s.sinal} ✓<br>Confirmado: ${dia.em} às ${h}. ${lembra}`, tk, 1300);
      if (!ok) return;
      estado.marcado.tag = "sinal pago ✓";
      estado.marcado.reserva = false;
      desenharPainel();
      if (celular()) { await esperar(reduz ? 0 : 700); mostrarDono(true); }
      const alvo = $(".pn-l.nova", celular() || palcoDemo.dataset.ver === "cel" ? painelDono : painelNote);
      if (alvo && temGsap && !reduz) gsap.fromTo(alvo, { scale: 1.05 }, { scale: 1, duration: 0.6, ease: "power2.out", clearProps: "transform" });
      toast(`Pix de ${s.sinal} recebido · horário confirmado ✓`);
      falarDica(noPainel("O Pix caiu e o horário confirmou sozinho ✓ Ninguém precisou atender."));
    } else {
      const fim = await robôDiz(`Pronto! ${maiusc(dia.em)} às ${h} <b>✓</b><br>${lembra}`, tk);
      if (!fim) return;
      estado.marcado = { dia: d, hora: h, txt, tag: "novo" };
      desenharPainel();
      await voar(fim, `${h} · ${txt}`);
      if (!vivo()) return;
      toast(`Nova marcação pelo Biel · ${dia.rot.toLowerCase()} ${h}`);
      falarDica(noPainel("Caiu na agenda do painel! ✓ Ninguém precisou atender."));
    }
    pose(robo, "comemora");
    // marcou pra daqui a pouco: não tem lembrete (seria agora mesmo)
    if (!perto) { estado.lembrete = () => lembreteAgenda(tk, s, d, h); mostrarExtra(dia.hoje ? "Ver o lembrete" : "Ver o lembrete da véspera"); }
    setTimeout(() => vivo() && pose(robo, "oi"), 2600);
  }
  async function lembreteAgenda(tk, s, d, h) {
    mostrarDono(false);
    chat.innerHTML = "";
    const hoje = DIAS[d].hoje;
    divisor(hoje ? `Hoje · ${String(horaNum(h) - 1).padStart(2, "0")}:00` : "Na véspera · 18:00");
    const c = estado.quem || nicho.cliente, neg = nicho.negocio, quando = hoje ? "Daqui a 1 hora" : "Amanhã";
    const txt = nicho.pets
      ? `Oi! ${quando}, às ${h}, tem ${s.nome.toLowerCase()} ${estado.art === "a" ? "da" : "do"} ${c} na ${neg} 🐾 Confirma?`
      : `Oi, ${c}! ${quando}, às ${h}, é o seu horário de ${s.nome.toLowerCase()} no ${neg} ${nicho.emoji} Confirma?`;
    if (!(await robôDiz(txt, tk, 500))) return;
    falarDica(`O lembrete sai sozinho. Responda ${setaChat()}`);
    const r = await escolher(["Confirmo ✓", "Preciso remarcar"], tk);
    if (r === 0) {
      const b = await robôDiz(hoje ? "Perfeito, te espero! ✓" : "Perfeito, te espero amanhã! ✓", tk);
      if (!b) return;
      estado.marcado.tag = "confirmado ✓";
    } else {
      const b = await robôDiz(estado.marcado.tag === "sinal pago ✓" ? "Sem problema! Liberei o horário e o seu sinal continua valendo. Quer ver outro dia?" : "Sem problema! Liberei o horário. Quer ver outro dia?", tk);
      if (!b) return;
      estado.marcado.tag = "remarcar";
    }
    desenharPainel();
    if (celular()) mostrarDono(true);
    toast(r === 0 ? "Confirmado pelo cliente ✓" : "Horário liberado pra remarcar");
    falarDica(r === 0 ? "Confirmado no painel. Menos falta, mais agenda cheia." : "O horário voltou pra agenda sozinho.");
    pose(robo, "comemora");
    esconderExtra();
  }

  // horários de visita/reunião pelo relógio DE VERDADE: "hoje" só se ainda der tempo (1 h antes do slot / antes de fechar)
  function horariosFunil(n) {
    const agora = new Date(), h = agora.getHours() + agora.getMinutes() / 60, ops = [];
    // próximo dia aberto (domingo fecha): "amanhã" ou o nome do dia ("na segunda")
    const prox = new Date(agora); prox.setDate(agora.getDate() + 1);
    let k = 1; if (prox.getDay() === 0) { prox.setDate(prox.getDate() + 1); k = 2; }
    const nomeProx = SEMANA[prox.getDay()], rotProx = k === 1 ? "Amanhã" : nomeProx, emProx = k === 1 ? "amanhã" : `${prox.getDay() === 6 ? "no" : "na"} ${nomeProx.toLowerCase()}`;
    if (agora.getDay() === 0) { /* domingo: só o próximo dia */ }
    else if (n.naHora && h < n.fecha - 1) ops.push({ rot: `Hoje, até as ${n.fecha}h`, frase: `hoje, até as ${n.fecha}h`, tag: `hoje até ${n.fecha}h`, hoje: true });
    else n.slots.filter((s) => s >= h + 1 && s < n.fecha).slice(0, 2).forEach((s) => ops.push({ rot: `Hoje ${s}h`, frase: `hoje às ${s}h`, tag: `hoje ${s}h`, hoje: true }));
    n.slots.forEach((s) => ops.length < 3 && ops.push({ rot: `${rotProx} ${s}h`, frase: `${emProx} às ${s}h`, lem: `amanhã às ${s}h`, tag: `${rotProx.toLowerCase()} ${s}h` }));
    return ops;
  }
  const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  async function fluxoFunil(tk) {
    const n = nicho, vivo = () => tk === token;
    if (!(await robôDiz(n.saudacao, tk, 600))) return;
    falarDica(`Toque numa resposta no celular ${setaChat()}`);
    const a = n.assuntos[await escolher(n.assuntos, tk)];
    if (!vivo()) return;
    if (!(await robôDiz(n.pergunta2, tk))) return;
    const r2 = await escolher(n.respostas2, tk);
    if (!vivo()) return;
    // o Biel não passa preço e não marca sozinho: oferece os horários e a PESSOA escolhe (pedido do Gabriel, 14/12)
    const ops = horariosFunil(n);
    if (!(await robôDiz(Array.isArray(n.oferta) ? n.oferta[r2] || n.oferta[0] : n.oferta, tk))) return;
    falarDica(`Escolha quando ${setaChat()}`);
    const o = ops[await escolher(ops.map((x) => x.rot), tk)];
    if (!vivo()) return;
    const fim = await robôDiz(n.fim.replace("{quando}", o.frase).replace("{Quando}", maiuscula(o.frase)), tk);
    if (!fim) return;
    const txt = `${n.cliente} · ${a.toLowerCase()}${n.noCartao ? ` · ${n.noCartao === "min" ? n.respostas2[r2].toLowerCase() : n.respostas2[r2]}` : ""}`;
    estado.card = { col: "Marcado", txt, tag: `${n.encontro.toLowerCase()} ${o.tag}` };
    desenharPainel();
    await voar(fim, txt);
    if (!vivo()) return;
    toast(`${n.encontro} marcada: ${n.cliente} · ${o.tag}`);
    falarDica(noPainel(`${n.encontro} marcada no painel, com o assunto anotado ✓`));
    estado.lembrete = () => lembreteFunil(tk, o);
    mostrarExtra(o.hoje ? "Ver o lembrete" : "Ver o lembrete da véspera");
    setTimeout(() => vivo() && pose(robo, "oi"), 2600);
  }
  async function lembreteFunil(tk, o) {
    mostrarDono(false);
    chat.innerHTML = "";
    // sem hora marcada (balcão): o lembrete sai 1 h antes de fechar; com hora: 1 h antes (hoje) ou na véspera
    divisor(o.hoje ? (nicho.naHora ? `Hoje · ${nicho.fecha - 1}:00` : "1 hora antes") : "Na véspera");
    estado.card.tag = "lembrete enviado";
    const txtLem = o.hoje && nicho.lembreteHoje ? nicho.lembreteHoje : nicho.lembrete.replace("{Quando}", maiuscula(o.lem || o.frase));
    if (!(await robôDiz(txtLem, tk, 500))) return;
    desenharPainel();
    if (celular()) mostrarDono(true);
    toast("Lembrete enviado sozinho");
    falarDica(o.hoje ? "Antes da hora o Biel lembra. Ninguém esquece." : "Na véspera o Biel lembra. Ninguém esquece a visita.");
    pose(robo, "comemora");
    esconderExtra();
  }

  async function fluxoContratos(tk) {
    const n = nicho, vivo = () => tk === token;
    divisor("Lembrete automático · 07/12");
    if (!(await robôDiz(`Oi, ${n.cliente}! Aqui é o Biel 🤖, assistente ${n.art} ${n.negocio} ${n.emoji} ${n.conta} de ${n.valor} vence ${n.vence}.`, tk, 600))) return;
    falarDica(`Você é ${n.papel}. Responda ${setaChat()}`);
    const r = await escolher(["Gerar Pix", "Já paguei"], tk);
    if (!vivo()) return;
    let fim, chip;
    if (r === 0) {
      if (!(await robôDiz(`Aqui está o Pix de ${n.valor} 👇<span class="pix"><code>00020126…br.gov.bcb.pix…6304B7C9</code></span>`, tk))) return;
      await escolher(["Paguei ✓"], tk);
      fim = await robôDiz(`Pagamento recebido ✓ Obrigado, ${n.cliente}!`, tk, 1100);
      chip = "pago ✓ (Pix)";
    } else {
      fim = await robôDiz(`Anotado! O ${n.dono} confere e marca no painel.`, tk);
      chip = "a conferir";
    }
    if (!fim) return;
    estado.pago = chip;
    desenharPainel();
    await voar(fim, `${n.cliente} · ${chip}`);
    if (!vivo()) return;
    toast(r === 0 ? "Pix confirmado pelo banco ✓" : `${n.cliente} avisou que pagou`);
    falarDica(noPainel(r === 0 ? "O Pix gerado pelo sistema avisou o painel sozinho ✓" : "Quem confere é você: o Biel só anota."));
    setTimeout(() => vivo() && pose(robo, "oi"), 2600);
  }

  function mostrarExtra(t) { extra.textContent = t; extra.hidden = false; }
  function esconderExtra() { extra.hidden = true; }
  extra.addEventListener("click", () => estado.lembrete && estado.lembrete());

  function iniciar(n) {
    nicho = n;
    token++;
    estado = {};
    clearTimeout(chamarAtencao);
    chat.innerHTML = "";
    mostrarDono(false);
    esconderExtra();
    pose(robo, "oi");
    $(".app-nome", sec).textContent = n.negocio;
    const ag = new Date(); $(".demo-cel .app-hora").textContent = `${String(ag.getHours()).padStart(2, "0")}:${String(ag.getMinutes()).padStart(2, "0")}`;
    $(".demo-cel .app-av").textContent = n.emoji;
    $(".demo-wa").href = wa(`Oi, Gabriel! Testei o Biel de ${n.nome.toLowerCase()} no site e quero ele no meu negócio.`);
    mostrarMolde(n.molde, n.id);
    falarDica(`Vamos fingir que você é <b>cliente</b> ${n.art} ${n.negocio}. Depois você vê o lado do dono.`);
    desenharPainel();
    const tk = token;
    const f = n.molde === "agenda" ? fluxoAgenda : n.molde === "funil" ? fluxoFunil : fluxoContratos;
    setTimeout(() => tk === token && f(tk), reduz ? 0 : 700);
  }

  const box = $(".demo-robo-box"), lado = $(".demo-lado"), palco = $(".demo-palco"), acoes = $(".demo-acoes");
  // o robô fica NO MEIO, entre o celular do cliente e o painel: no computador sentado em cima do notebook
  // (ou entre os dois celulares, quando o painel está no celular); no celular, ao lado do aparelho.
  if (robo.parentElement !== palco) palco.append(robo);
  function sentarRobo() {
    if (celular()) { robo.style.left = robo.style.top = ""; return; }
    const pa = palco.getBoundingClientRect(), rw = robo.offsetWidth, rh = robo.offsetHeight;
    if (palcoDemo.dataset.ver === "cel") {
      const a = $(".demo-cel-dono").getBoundingClientRect(), b = $(".demo-cel").getBoundingClientRect();
      robo.style.left = (a.right + b.left) / 2 - rw / 2 - pa.left + "px";
      robo.style.top = a.top + a.height * 0.42 - pa.top + "px";
    } else {
      const n = $(".ap-note", palco).getBoundingClientRect();
      robo.style.left = n.left + n.width * 0.7 - rw / 2 - pa.left + "px";
      robo.style.top = n.top + n.height * 0.035 - rh + 8 - pa.top + "px";
    }
  }
  function posicionarRobo() {
    if (celular()) { if (box.parentElement !== palco) palco.append(box); }
    else if (box.parentElement !== lado) lado.insertBefore(box, acoes);
    $$("[data-aparelho]", sec).forEach(encaixar);
    sentarRobo();
  }
  posicionarRobo();
  matchMedia("(max-width: 900px)").addEventListener("change", posicionarRobo);
  new ResizeObserver(sentarRobo).observe(palco);
  $$(".demo-ver button").forEach((b) => b.addEventListener("click", () => setTimeout(sentarRobo, 30)));

  // em cima os 3 moldes; embaixo os nichos do molde escolhido (a pessoa acha o tipo de negócio dela)
  $(".demo-moldes").innerHTML = MOLDES_DEMO.map((m) => `<button type="button" role="tab" data-molde="${m.id}" aria-selected="false"><span aria-hidden="true">${m.emoji}</span>${m.nome}</button>`).join("");
  $(".demo-nichos").innerHTML = NICHOS.map((n) => `<button type="button" role="tab" data-id="${n.id}" data-molde="${n.molde}" aria-selected="false"><span aria-hidden="true">${n.emoji}</span>${n.nome}</button>`).join("");
  $(".demo-nichos").insertAdjacentHTML("beforeend", '<button type="button" class="ver-todos" aria-haspopup="dialog" aria-controls="demo-todos" aria-expanded="false">+ ver todos</button>');
  let moldeAtual = null;
  function mostrarMolde(molde, id) {
    moldeAtual = molde;
    $$(".demo-moldes button").forEach((b) => b.setAttribute("aria-selected", b.dataset.molde === molde ? "true" : "false"));
    $$(".demo-nichos button[data-id]").forEach((b) => {
      b.hidden = b.dataset.molde !== molde;
      b.setAttribute("aria-selected", b.dataset.id === id ? "true" : "false");
    });
    fecharTodos();
  }
  /* "+ ver todos": lista completa de negócios do molde (os que têm demo abrem a conversa) */
  const todos = $(".demo-todos"), btTodos = $(".ver-todos");
  let yAberto = 0;
  document.body.append(todos); // solta da seção (ver abrirTodos)
  // rolou a página com a lista aberta → fecha (ela é fixa na tela e ficaria longe dos nichos)
  addEventListener("scroll", () => { if (!todos.hidden && Math.abs(scrollY - yAberto) > 60) fecharTodos(); }, { passive: true });
  function abrirTodos() {
    const m = MOLDES_DEMO.find((x) => x.id === moldeAtual);
    if (!m) return;
    $(".dt-tit", todos).textContent = `${m.emoji} ${m.nome}: serve pra`;
    $(".dt-lista", todos).innerHTML = m.todos.map((nome) => {
      const n = NICHOS.find((x) => x.nome === nome || nome.startsWith(x.nome));
      return n ? `<li><button type="button" data-id="${n.id}">▸ ${nome}</button></li>` : `<li>${nome}</li>`;
    }).join("");
    $$(".dt-lista button", todos).forEach((b) => b.addEventListener("click", () => iniciar(NICHOS.find((n) => n.id === b.dataset.id))));
    // fica solta na tela (position: fixed, filha do body): a seção da demo corta o que passa dela (overflow hidden).
    // Abre abaixo da fileira de nichos; se não couber, pra cima; se nem assim, a lista rola.
    const r = $(".demo-nichos").getBoundingClientRect();
    const topo = (document.querySelector(".topo")?.getBoundingClientRect().bottom || 72) + 8;
    todos.style.left = Math.max(12, Math.min(r.left, innerWidth - 12 - Math.min(720, innerWidth - 24))) + "px";
    todos.classList.toggle("gaveta", innerWidth <= 600);
    todos.style.maxHeight = "none"; todos.style.top = "0px"; todos.hidden = false;
    const alto = todos.offsetHeight, baixo = innerHeight - r.bottom - 20, cima = r.top - topo - 8;
    if (alto <= baixo || (alto > cima && baixo >= cima)) {
      todos.style.top = r.bottom + 8 + "px";
      todos.style.maxHeight = Math.max(160, baixo) + "px";
    } else {
      const h = Math.min(alto, cima);
      todos.style.top = r.top - 8 - h + "px";
      todos.style.maxHeight = h + "px";
    }
    yAberto = scrollY;
    todos.classList.toggle("gaveta", innerWidth <= 600);
    btTodos.setAttribute("aria-expanded", "true");
    if (temGsap && !reduz) gsap.fromTo(todos, { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" });
  }
  function fecharTodos() {
    if (!todos || todos.hidden) return;
    todos.hidden = true;
    btTodos.setAttribute("aria-expanded", "false");
  }
  btTodos.addEventListener("click", (e) => { e.stopPropagation(); todos.hidden ? abrirTodos() : fecharTodos(); });
  $(".dt-fecha", todos).addEventListener("click", fecharTodos);
  todos.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", fecharTodos);
  addEventListener("keydown", (e) => e.key === "Escape" && fecharTodos());
  $$(".demo-moldes button").forEach((b) => b.addEventListener("click", () => {
    if (b.getAttribute("aria-selected") === "true") return;
    iniciar(NICHOS.find((n) => n.molde === b.dataset.molde));
  }));
  $$(".demo-nichos button[data-id]").forEach((b) => b.addEventListener("click", () => iniciar(NICHOS.find((n) => n.id === b.dataset.id))));
  $(".demo-reset").addEventListener("click", () => iniciar(nicho));

  // começa sozinho na primeira vez que a seção aparece (o painel já fica desenhado antes)
  desenharPainel();
  $(".app-nome", sec).textContent = nicho.negocio;
  let comecou = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !comecou) { comecou = true; iniciar(nicho); }
  }, { threshold: 0.35 }).observe(sec);
  // a demo tem o próprio botão do WhatsApp: o flutuante sai da frente enquanto ela está na tela
  new IntersectionObserver(([e]) => document.body.classList.toggle("na-demo", e.isIntersecting), { threshold: 0.5 }).observe($(".demo-acoes"));
})();
