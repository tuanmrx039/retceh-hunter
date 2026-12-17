import { animate, inView, hover, stagger } from "https://cdn.jsdelivr.net/npm/motion@11/+esm";

const prefersReducedMotion =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   1. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SYNC
   ========================================================= */
let lenisInstance = null;

function initLenis() {
  if (prefersReducedMotion || typeof window.Lenis === "undefined") return;

  lenisInstance = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  });

  window.RETCEH_LENIS = lenisInstance;

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    lenisInstance.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (time) => {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  // Smooth anchor navigation with Lenis (offset for sticky navbar)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      lenisInstance.scrollTo(targetEl, { offset: -74 });
    });
  });

  // Pause Lenis while a modal overlay is open
  const syncModalScroll = () => {
    const hasOpenModal = Boolean(document.querySelector(".overlay.open"));
    if (hasOpenModal) lenisInstance.stop();
    else lenisInstance.start();
  };

  document.querySelectorAll(".overlay").forEach((overlay) => {
    new MutationObserver(syncModalScroll).observe(overlay, {
      attributes: true,
      attributeFilter: ["class"],
    });
  });
}

/* =========================================================
   2. GSAP + SCROLLTRIGGER — WORD-BY-WORD HEADING REVEAL
   ========================================================= */
let headingTriggers = [];

function splitElementIntoWords(el) {
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue;
      if (!text || !text.trim()) return;
      const frag = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement("span");
          mask.className = "word-mask";
          const inner = document.createElement("span");
          inner.className = "word-inner";
          inner.textContent = part;
          mask.appendChild(inner);
          frag.appendChild(mask);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE && !node.classList.contains("word-mask")) {
      Array.from(node.childNodes).forEach(walk);
    }
  };
  Array.from(el.childNodes).forEach(walk);
  return el.querySelectorAll(".word-inner");
}

function initHeadingReveal() {
  if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Clean up previous triggers on language change
  headingTriggers.forEach((st) => st.kill());
  headingTriggers = [];

  const headings = document.querySelectorAll(
    ".hero h1, .sec-head h2, .whop h2"
  );

  headings.forEach((heading) => {
    const words = splitElementIntoWords(heading);
    if (!words.length) return;

    const isHero = Boolean(heading.closest(".hero"));

    gsap.set(words, {
      yPercent: 115,
      opacity: 0,
      rotateX: -18,
      transformOrigin: "50% 100%",
    });

    if (isHero) {
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.78,
        stagger: 0.055,
        ease: "power3.out",
        delay: 0.12,
      });
    } else {
      const tween = gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.72,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true,
        },
      });
      if (tween.scrollTrigger) headingTriggers.push(tween.scrollTrigger);
    }
  });

  ScrollTrigger.refresh();
}

/* =========================================================
   3. MOTION — CARD ENTRANCE & SPRING HOVER ANIMATIONS
   ========================================================= */
function bindCardHover(cards) {
  cards.forEach((card) => {
    if (card.dataset.motionHoverBound === "1") return;
    card.dataset.motionHoverBound = "1";

    hover(card, () => {
      animate(
        card,
        { y: -7, scale: 1.018 },
        { type: "spring", stiffness: 360, damping: 22 }
      );
      return () => {
        animate(
          card,
          { y: 0, scale: 1 },
          { type: "spring", stiffness: 320, damping: 24 }
        );
      };
    });
  });
}

function initStaticCardsMotion() {
  if (prefersReducedMotion) return;

  const groups = [
    { container: ".feat", items: ".feat-card" },
    { container: ".steps", items: ".step" },
    { container: ".lic", items: ".lic-card" },
    { container: ".contact", items: ".contact-card" },
  ];

  groups.forEach(({ container, items }) => {
    const containerEl = document.querySelector(container);
    if (!containerEl) return;
    const cardEls = Array.from(containerEl.querySelectorAll(items));
    if (!cardEls.length) return;

    // Initial hidden state
    cardEls.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(26px) scale(0.965)";
    });

    bindCardHover(cardEls);

    inView(
      containerEl,
      () => {
        animate(
          cardEls,
          { opacity: [0, 1], y: [26, 0], scale: [0.965, 1] },
          {
            delay: stagger(0.085),
            type: "spring",
            stiffness: 240,
            damping: 22,
          }
        );
      },
      { amount: 0.15 }
    );
  });
}

function animateCatalogCards() {
  const grid = document.getElementById("grid");
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll(".card"));
  if (!cards.length) return;

  if (prefersReducedMotion) {
    cards.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  bindCardHover(cards);

  cards.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(28px) scale(0.96)";
  });

  const rect = grid.getBoundingClientRect();
  const isNearViewport = rect.top < window.innerHeight * 0.95;

  const runEntrance = () => {
    animate(
      cards,
      { opacity: [0, 1], y: [28, 0], scale: [0.96, 1] },
      {
        delay: stagger(0.065),
        type: "spring",
        stiffness: 250,
        damping: 23,
      }
    );
  };

  if (isNearViewport) {
    runEntrance();
  } else {
    inView(grid, () => runEntrance(), { amount: 0.08 });
  }
}

/* =========================================================
   EXPOSE HOOKS & BOOTSTRAP
   ========================================================= */
window.RETCEH_ANIM = {
  refreshHeadings: initHeadingReveal,
  animateCatalog: animateCatalogCards,
};

initLenis();
initHeadingReveal();
initStaticCardsMotion();
animateCatalogCards();
