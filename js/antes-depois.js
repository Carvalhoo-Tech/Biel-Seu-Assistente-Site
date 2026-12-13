/* Biel · 22:14 antes e depois em 2 cards. A mesma mensagem chega às 22:14:
   no "antes" ninguém responde (o relógio do card corre até 22:47 e o cliente desiste);
   no "depois" o Biel responde na hora e marca. Toca sozinho toda vez que a seção aparece. */
(() => {
  "use strict";
  const ad = document.querySelector(".ad");
  if (!ad) return;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || !("IntersectionObserver" in window)) return; // sem animação: tudo já aparece pronto
  const cards = [...ad.querySelectorAll(".ad-card")];

  ad.classList.add("toca");
  const timers = new Map();
  function tocar(card) {
    (timers.get(card) || []).forEach(clearTimeout);
    const meus = []; timers.set(card, meus);
    {
      const hora = card.querySelector(".ad-hora");
      card.classList.remove("perdeu");
      card.querySelectorAll(".ad-dig").forEach((d) => d.remove());
      hora.textContent = "22:14";
      card.querySelectorAll("[data-t]").forEach((el) => {
        el.classList.remove("vis");
        const t = +el.dataset.t * 1000, dig = +(el.dataset.dig || 0) * 1000;
        if (dig) {
          // "digitando…" antes da resposta do Biel
          meus.push(setTimeout(() => {
            const d = document.createElement("div");
            d.className = "bolha digitando ad-dig vis";
            d.innerHTML = "<i></i><i></i><i></i>";
            // por cima do lugar da resposta (fora do fluxo): a altura do card nunca muda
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
  }

  // cada card toca quando aparece (no computador os dois aparecem juntos; no celular, um depois do outro)
  const dentro = new Set();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !dentro.has(e.target)) tocar(e.target);
    e.isIntersecting ? dentro.add(e.target) : dentro.delete(e.target);
  }), { threshold: 0.55 });
  cards.forEach((c) => io.observe(c));
})();
