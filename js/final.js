/* Biel · final: o robô que a pessoa joga pro lado (14/12, pedido do Gabriel: "um robô que você pode girar, jogar
   pro lado, algo interativo"; o relógio de 24 h que ficava aqui foi pro 22:14).
   Arrasta e solta com força: ele sai rodando, quica nas bordas da seção, fica tonto e volta voando pro lugar,
   comemorando ("Eu sempre volto. E respondo."). Toque rápido: dá um giro. Teclado (Enter/Espaço): é jogado.
   Só transform (x, y, rotation) no botão .fi-jogo; o .fi-robo dentro dele é do "chegar voando" do main.js. */
(() => {
  "use strict";
  const jogo = document.querySelector(".fi-jogo");
  if (!jogo) return;
  const sec = document.querySelector(".final"), casa = document.querySelector(".fi-casa");
  const robo = jogo.querySelector(".fi-robo"), balao = document.querySelector(".fi-balao");
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const temGsap = typeof gsap !== "undefined";
  const pose = (p) => (robo.dataset.pose = p);
  let nFala = 0, tBalao = 0;
  function falar(txt, ms = 2800) {
    clearTimeout(tBalao);
    balao.textContent = txt;
    balao.classList.add("on");
    tBalao = setTimeout(() => balao.classList.remove("on"), ms);
  }
  const proxFala = () => FALAS_VOLTA[nFala++ % FALAS_VOLTA.length];

  // sem animação: o toque só troca a pose e ele fala
  if (!temGsap || reduz) {
    jogo.addEventListener("click", () => { pose("comemora"); falar(proxFala()); setTimeout(() => pose("oi"), 1500); });
    return;
  }

  const st = { x: 0, y: 0, r: 0 };
  const aplicar = () => gsap.set(jogo, { x: st.x, y: st.y, rotation: st.r });
  let estado = "parado"; // parado · segurando · voando · voltando
  let amostras = [], vx = 0, vy = 0, w = 0, ini = null, voo = null, tVolta = 0;

  // limites: a seção inteira (o robô pode passar por cima do título enquanto voa; ele sempre volta pro lugar)
  function limites() {
    const s = sec.getBoundingClientRect(), c = casa.getBoundingClientRect(), j = jogo.getBoundingClientRect();
    const ox = j.left - st.x - c.left, oy = j.top - st.y - c.top; // onde o robô fica com x=y=0
    const x0 = c.left + ox, y0 = c.top + oy;
    return { minX: s.left + 8 - x0, maxX: s.right - 8 - j.width - x0, minY: s.top + 8 - y0, maxY: s.bottom - 8 - j.height - y0 };
  }

  /* ----- arrastar ----- */
  jogo.addEventListener("pointerdown", (e) => {
    if (estado === "voltando" && voo) voo.kill();
    gsap.killTweensOf(jogo);
    st.x = gsap.getProperty(jogo, "x"); st.y = gsap.getProperty(jogo, "y"); st.r = gsap.getProperty(jogo, "rotation");
    clearTimeout(tVolta);
    gsap.ticker.remove(voar);
    estado = "segurando";
    jogo.setPointerCapture(e.pointerId);
    ini = { px: e.clientX, py: e.clientY, x: st.x, y: st.y, t: performance.now(), moveu: false };
    amostras = [{ x: e.clientX, y: e.clientY, t: ini.t }];
    jogo.classList.add("pego");
    pose("comemora");
  });
  jogo.addEventListener("pointermove", (e) => {
    if (estado !== "segurando") return;
    const dx = e.clientX - ini.px, dy = e.clientY - ini.py;
    if (Math.hypot(dx, dy) > 6) ini.moveu = true;
    const L = limites();
    st.x = Math.max(L.minX, Math.min(L.maxX, ini.x + dx));
    st.y = Math.max(L.minY, Math.min(L.maxY, ini.y + dy));
    const t = performance.now();
    amostras.push({ x: e.clientX, y: e.clientY, t });
    while (amostras.length > 2 && t - amostras[0].t > 90) amostras.shift();
    // inclina pro lado que está sendo puxado
    const a = amostras[0], dt = Math.max(16, t - a.t);
    st.r += (((e.clientX - a.x) / dt) * 14 - st.r) * 0.25;
    aplicar();
  });
  function soltar(e) {
    if (estado !== "segurando") return;
    jogo.classList.remove("pego");
    const t = performance.now(), a = amostras[0];
    const dt = Math.max(16, t - a.t) / 1000;
    vx = (e.clientX - a.x) / dt; vy = (e.clientY - a.y) / dt;
    if (!ini.moveu && t - ini.t < 350) return girar(); // toque rápido: dá um giro
    if (Math.hypot(vx, vy) < 250) return voltar(false); // soltou devagar: só volta pro lugar
    jogar();
  }
  jogo.addEventListener("pointerup", soltar);
  jogo.addEventListener("pointercancel", (e) => { if (estado === "segurando") { jogo.classList.remove("pego"); voltar(false); } });
  // teclado (Enter/Espaço chegam como click com detail 0): é jogado pra um lado
  jogo.addEventListener("click", (e) => {
    if (e.detail !== 0 || estado !== "parado") return;
    const lado = Math.random() < 0.5 ? -1 : 1;
    vx = lado * 1600; vy = -700;
    pose("comemora");
    jogar();
  });

  /* ----- toque: um giro ----- */
  function girar() {
    estado = "voltando";
    pose("comemora");
    voo = gsap.timeline({ onComplete: () => { estado = "parado"; st.r = 0; gsap.set(jogo, { rotation: 0 }); pose("oi"); } })
      .to(jogo, { rotation: "+=360", duration: 0.8, ease: "power2.out" })
      .to(jogo, { y: -26, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, 0);
    falar("Weee! 🤖", 1400);
  }

  /* ----- voar solto: inércia, quica nas bordas, gira conforme a velocidade ----- */
  let tVoo = 0, ultimo = 0;
  function jogar() {
    estado = "voando";
    vx = Math.max(-3200, Math.min(3200, vx)); vy = Math.max(-3200, Math.min(3200, vy));
    w = vx * 0.45 + (Math.random() - 0.5) * 120; // graus por segundo
    tVoo = 0; ultimo = performance.now();
    pose("comemora");
    gsap.ticker.add(voar);
  }
  function voar() {
    const agora = performance.now(), dt = Math.min(0.05, (agora - ultimo) / 1000);
    ultimo = agora; tVoo += dt;
    const L = limites(), atrito = Math.pow(0.18, dt); // perde ~82% da velocidade por segundo
    vx *= atrito; vy = vy * atrito + 900 * dt; // um pouco de "gravidade"
    w *= Math.pow(0.35, dt);
    st.x += vx * dt; st.y += vy * dt; st.r += w * dt;
    const quica = 0.62;
    if (st.x < L.minX) { st.x = L.minX; vx = Math.abs(vx) * quica; w = -w * 0.8; }
    if (st.x > L.maxX) { st.x = L.maxX; vx = -Math.abs(vx) * quica; w = -w * 0.8; }
    if (st.y < L.minY) { st.y = L.minY; vy = Math.abs(vy) * quica; }
    if (st.y > L.maxY) { st.y = L.maxY; vy = -Math.abs(vy) * quica; vx *= 0.85; }
    aplicar();
    if ((Math.hypot(vx, vy) < 90 && tVoo > 0.5) || tVoo > 2.6) {
      gsap.ticker.remove(voar);
      tonto();
    }
  }

  /* ----- tonto e volta pro lugar ----- */
  function tonto() {
    estado = "voltando";
    pose("pensando");
    falar("Ui… 😵‍💫", 1100);
    voo = gsap.timeline()
      .to(jogo, { rotation: st.r + 12, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 3 })
      .add(() => voltar(true));
  }
  function voltar(comemora) {
    estado = "voltando";
    gsap.ticker.remove(voar);
    const meio = { y: Math.min(st.y, 0) - 90 };
    // volta num arco: sobe um pouco e pousa no lugar, endireitando
    voo = gsap.timeline({
      onComplete: () => {
        estado = "parado"; st.x = st.y = st.r = 0;
        if (comemora) { pose("comemora"); falar(proxFala()); tVolta = setTimeout(() => pose("oi"), 1800); } else pose("oi");
      },
    })
      .to(jogo, { x: 0, duration: 0.9, ease: "power2.inOut" }, 0)
      .to(jogo, { y: meio.y, duration: 0.45, ease: "power2.out" }, 0)
      .to(jogo, { y: 0, duration: 0.45, ease: "power2.in" }, 0.45)
      .to(jogo, { rotation: Math.round(st.r / 360) * 360, duration: 0.9, ease: "power2.inOut" }, 0)
      .set(jogo, { rotation: 0 });
  }
})();
