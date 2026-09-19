(() => {
  const WHATSAPP_NUMBER = "553134112122";

  const MESSAGES = {
    geral: "Olá! Gostaria de um orçamento de peça. Placa/veículo: ",
    motor: "Olá! Preciso de orçamento de peça de MOTOR. Placa/veículo: ",
    lataria: "Olá! Preciso de orçamento de peça de LATARIA. Placa/veículo: ",
    mecanica: "Olá! Preciso de orçamento de peça de MECÂNICA. Placa/veículo: ",
  };

  function slug(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // Guarda os UTMs da primeira visita da sessão
  (function captureUtm() {
    try {
      const p = new URLSearchParams(window.location.search);
      if (!sessionStorage.getItem("utm") && (p.get("utm_source") || p.get("utm_campaign"))) {
        sessionStorage.setItem(
          "utm",
          JSON.stringify({
            source: p.get("utm_source") || "",
            campaign: p.get("utm_campaign") || "",
          })
        );
      }
    } catch (e) {}
  })();

  function buildTag(base) {
    let utm = {};
    try {
      utm = JSON.parse(sessionStorage.getItem("utm") || "{}");
    } catch (e) {}
    const parts = [slug(base), slug(utm.source), slug(utm.campaign)].filter(Boolean);
    return parts.join("_").slice(0, 40);
  }

  function waLink(msg, base) {
    const fullMsg = `[${buildTag(base)}] ${msg}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMsg)}`;
  }

  document.querySelectorAll("[data-wa]").forEach((el) => {
    const key = el.getAttribute("data-wa-msg") || "geral";
    const tag = el.getAttribute("data-wa-tag") || "site-hero";
    el.setAttribute("href", waLink(MESSAGES[key] || MESSAGES.geral, tag));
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

  const waFab = document.querySelector(".wa-fab");
  const hero = document.getElementById("topo");
  if (waFab && hero) {
    if ("IntersectionObserver" in window) {
      const fabIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            waFab.classList.toggle("is-visible", !entry.isIntersecting);
          });
        },
        { threshold: 0 }
      );
      fabIo.observe(hero);
    } else {
      waFab.classList.add("is-visible");
    }
  }

  const STOCK_ITEMS = [
    { type: "video", src: "images/video-estoque-1.mp4", caption: "Estoque em vídeo", tilt: -5, rise: 0 },
    { type: "image", src: "images/estoque-cdf.jpeg", alt: "Estoque de peças CDF", caption: "Estoque CDF", tilt: 3, rise: 22 },
    { type: "image", src: "images/cdf-motor-1.jpeg", alt: "Peças de motor no estoque", caption: "Motor", tilt: -3, rise: 0 },
    { type: "video", src: "images/video-estoque-2.mp4", caption: "Estoque — continuação", tilt: 5, rise: 26 },
    { type: "image", src: "images/rodas-e-pneus-cdf.jpeg", alt: "Rodas e pneus em estoque", caption: "Rodas & Pneus", tilt: -4, rise: 0 },
    { type: "image", src: "images/pecas-novas-e-seminovas.jpeg", alt: "Peças novas e seminovas organizadas", caption: "Novas & Seminovas", tilt: 4, rise: 20 },
    { type: "video", src: "images/video-estoque-mecanica.mp4", caption: "Estoque & Mecânica", tilt: -6, rise: 0 },
    { type: "image", src: "images/galpao-cdf-jota.jpeg", alt: "Galpão de peças CDF e Jota", caption: "Galpão CDF & Jota", tilt: 2, rise: 24 },
    { type: "image", src: "images/motor-2.jpeg", alt: "Motor em estoque", caption: "Motor", tilt: -3, rise: 0 },
    { type: "image", src: "images/fiat-500.jpeg", alt: "Peças Fiat 500 em estoque", caption: "Fiat 500", tilt: 5, rise: 18 },
  ];

  function buildStockCard(item) {
    const card = document.createElement("figure");
    card.className = "stock-card blueprint";
    card.style.setProperty("--tilt", `${item.tilt}deg`);
    card.style.setProperty("--rise", `${item.rise}px`);

    ["tl", "tr", "bl", "br"].forEach((pos) => {
      const corner = document.createElement("i");
      corner.className = `corner ${pos}`;
      card.appendChild(corner);
    });

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      card.appendChild(video);

      const badge = document.createElement("span");
      badge.className = "play-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>';
      card.appendChild(badge);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || item.caption;
      img.loading = "lazy";
      card.appendChild(img);
    }

    const caption = document.createElement("figcaption");
    caption.textContent = item.caption;
    card.appendChild(caption);

    return card;
  }

  const stockTrack = document.getElementById("stock-track");
  if (stockTrack) {
    [0, 1].forEach((setIndex) => {
      const set = document.createElement("div");
      set.className = "stock-set";
      if (setIndex === 1) set.setAttribute("aria-hidden", "true");
      STOCK_ITEMS.forEach((item) => set.appendChild(buildStockCard(item)));
      stockTrack.appendChild(set);
    });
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
