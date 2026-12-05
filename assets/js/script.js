const CONFIG = Object.freeze({
  whatsappNumber: "6282232722066",
  googleMapsUrl: "https://maps.app.goo.gl/mvhoPVJVBwhurYvQ9",
});

const WHATSAPP_MESSAGES = Object.freeze({
  general: "Halo Sate Madura Tegaldlimo, saya ingin memesan menu. Boleh info ketersediaan hari ini?",
  "sate-ayam": "Halo Sate Madura Tegaldlimo, saya mau pesan *Sate Ayam*. Mohon infonya.",
  "sate-kambing": "Halo Sate Madura Tegaldlimo, saya mau pesan *Sate Kambing*. Mohon infonya.",
  "gulai-kambing": "Halo Sate Madura Tegaldlimo, saya mau pesan *Gulai Kambing*. Mohon infonya.",
  event: "Halo Sate Madura Tegaldlimo, saya ingin tanya/konsultasi untuk *pesanan acara/partai besar*.",
});

function createWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const message = WHATSAPP_MESSAGES[link.dataset.whatsapp];

  if (message) {
    link.href = createWhatsAppUrl(message);
  }
});

document.querySelectorAll("[data-map]").forEach((link) => {
  link.href = CONFIG.googleMapsUrl;
});

const backToTop = document.querySelector(".back-to-top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealElements = document.querySelectorAll("[data-reveal]");
let revealObserver;

function revealEverything() {
  document.body.classList.remove("motion-ready");
  revealElements.forEach((element) => element.classList.add("is-visible"));
  revealObserver?.disconnect();
}

function setupScrollReveal() {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealEverything();
    return;
  }

  document.body.classList.add("motion-ready");
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8%", threshold: 0.12 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

function updateBackToTop() {
  backToTop.hidden = window.scrollY < 400;
}

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reducedMotion.matches ? "auto" : "smooth",
  });
});

window.addEventListener("scroll", updateBackToTop, { passive: true });
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) {
    revealEverything();
  }
});
updateBackToTop();
setupScrollReveal();
