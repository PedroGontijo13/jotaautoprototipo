(() => {
  const WHATSAPP_NUMBER = "553134112122";

  const MESSAGES = {
    geral: "Olá! Gostaria de um orçamento de peça. Placa/veículo: ",
    motor: "Olá! Preciso de orçamento de peça de MOTOR. Placa/veículo: ",
    lataria: "Olá! Preciso de orçamento de peça de LATARIA. Placa/veículo: ",
    mecanica: "Olá! Preciso de orçamento de peça de MECÂNICA. Placa/veículo: ",
  };

  function waLink(msg) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll("[data-wa]").forEach((el) => {
    const key = el.getAttribute("data-wa-msg") || "geral";
    el.setAttribute("href", waLink(MESSAGES[key] || MESSAGES.geral));
  });

  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.setAttribute("data-in", ""));
  }

  const ratingEl = document.getElementById("rating-value");
  const reviewsEl = document.getElementById("reviews-value");
  const RATING_TARGET = 4.9;
  const REVIEWS_TARGET = 62;
  const DURATION = 1600;
  const start = performance.now();

  function tick(now) {
    const p = Math.min(1, (now - start) / DURATION);
    const eased = 1 - Math.pow(1 - p, 3);
    if (ratingEl) ratingEl.textContent = (RATING_TARGET * eased).toFixed(1).replace(".", ",");
    if (reviewsEl) reviewsEl.textContent = String(Math.round(REVIEWS_TARGET * eased));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
