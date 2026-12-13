/* Biel · Dúvidas: o Biel pensa ("?") e, quando a pessoa clica numa pergunta, ele "programa" a resposta
   numa telinha AO LADO dele (computador): digita o comando, depois a resposta, depois "pronto ✓".
   Nunca por cima do rosto. No celular a resposta abre embaixo da pergunta e o robô só reage. */
(() => {
  "use strict";
  const caixa = document.querySelector(".duv-robo");
  if (!caixa) return;
  const robo = caixa.querySelector(".duv-r");
  const cmd = caixa.querySelector(".dt-cmd"), txt = caixa.querySelector(".dt-txt"), ok = caixa.querySelector(".dt-ok");
  const itens = [...document.querySelectorAll(".faq details")];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = () => matchMedia("(max-width: 900px)").matches;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let vez = 0;

  // pedaços coloridos [tag, texto]; mostra os primeiros n caracteres
  const pinta = (partes, n) => partes.map(([tag, t]) => {
    const v = t.slice(0, Math.max(0, n)); n -= t.length;
    return v ? (tag ? `<${tag}>${esc(v)}</${tag}>` : esc(v)) : "";
  }).join("");

  function digitar(el, partes, passo, pausa, meu) {
    const total = partes.reduce((s, [, t]) => s + t.length, 0);
    return new Promise((fim) => {
      if (reduz) { el.innerHTML = pinta(partes, total); return fim(true); }
      el.classList.add("digita");
      let i = 0;
      const anda = () => {
        if (meu !== vez) return fim(false);
        i = Math.min(total, i + passo);
        el.innerHTML = pinta(partes, i);
        if (i < total) setTimeout(anda, pausa);
        else { el.classList.remove("digita"); fim(true); }
      };
      anda();
    });
  }
  const espera = (ms, meu) => new Promise((r) => setTimeout(() => r(meu === vez), reduz ? 0 : ms));

  function limpar() {
    [cmd, txt, ok].forEach((el) => { el.innerHTML = ""; el.classList.remove("digita"); });
  }
  function ocioso() {
    limpar();
    cmd.innerHTML = '<b>›</b> esperando sua pergunta';
    cmd.classList.add("digita");
  }

  async function responder(det) {
    const meu = ++vez;
    itens.forEach((d) => d.classList.toggle("ativa", d === det));
    caixa.classList.add("resp-on");
    robo.dataset.pose = "pensando";
    limpar();
    const pergunta = det.querySelector("summary").textContent.trim();
    const resposta = det.querySelector(".resp").textContent.trim();
    if (!(await digitar(cmd, [["b", "› "], ["em", "biel.responder"], ["", "("], ["u", `"${pergunta}"`], ["", ")"]], 2, 14, meu))) return;
    if (!(await espera(280, meu))) return;
    robo.dataset.pose = "oi";
    robo.classList.remove("processa"); void robo.offsetWidth; robo.classList.add("processa");
    if (!(await digitar(txt, [["", resposta]], 2, 18, meu))) return;
    ok.innerHTML = "// pronto ✓";
  }
  function calar() {
    vez++;
    itens.forEach((d) => d.classList.remove("ativa"));
    robo.dataset.pose = "pensando";
    caixa.classList.remove("resp-on");
    ocioso();
  }

  ocioso();
  itens.forEach((det) => {
    det.querySelector("summary").addEventListener("click", (e) => {
      if (celular()) {
        // celular: deixa abrir/fechar como sempre; o robô reage
        setTimeout(() => (robo.dataset.pose = itens.some((d) => d.open) ? "oi" : "pensando"), 0);
        return;
      }
      e.preventDefault();
      if (det.classList.contains("ativa")) calar(); else responder(det);
    });
  });
})();
