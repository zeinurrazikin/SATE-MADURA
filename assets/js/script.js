const CONFIG = Object.freeze({
  whatsappNumber: "6282232722066",
  googleMapsUrl: "https://maps.app.goo.gl/mvhoPVJVBwhurYvQ9",
});

const WHATSAPP_MESSAGES = Object.freeze({
  general: "Halo Sate Madura Tegaldlimo, saya ingin memesan menu. Boleh info ketersediaan hari ini?",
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

const whatsappFloat = document.querySelector(".whatsapp-float");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (window.location.hash === "#menu") {
  try {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  } catch {
    // file:// previews can reject replaceState; the hash is harmless there.
  }
}

document.querySelectorAll("[data-scroll]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
  });
});

const siteHeader = document.querySelector(".site-header");
const siteNav = document.querySelector("#site-nav");
const navToggle = document.querySelector(".site-nav-toggle");
const desktopNav = window.matchMedia("(min-width: 1001px)");

function setNavOpen(open) {
  siteHeader.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => {
  setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setNavOpen(false);
  }
});

desktopNav.addEventListener("change", (event) => {
  if (event.matches) {
    setNavOpen(false);
  }
});

function setupScrollSpy() {
  const links = [...siteNav.querySelectorAll("a[href^='#']")];
  const targets = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || targets.length === 0) {
    return;
  }

  const visibleTargets = new Set();
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleTargets.add(entry.target);
        } else {
          visibleTargets.delete(entry.target);
        }
      });

      links.forEach((link) => link.removeAttribute("aria-current"));
      const activeTarget = targets.find((target) => visibleTargets.has(target));

      if (!activeTarget) {
        return;
      }

      links
        .find((link) => link.getAttribute("href") === `#${activeTarget.id}`)
        ?.setAttribute("aria-current", "location");
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );

  targets.forEach((target) => spy.observe(target));
}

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

function updateWhatsAppFloat() {
  whatsappFloat.hidden = window.scrollY < 400;
}

window.addEventListener("scroll", updateWhatsAppFloat, { passive: true });
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) {
    revealEverything();
  }
});
updateWhatsAppFloat();
setupScrollSpy();
setupScrollReveal();
