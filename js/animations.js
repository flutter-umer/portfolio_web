/**
 * animations.js — Scroll-triggered animations via IntersectionObserver
 */

const AnimationManager = (() => {

  const init = () => {
    initScrollAnimations();
    initScrollProgress();
    initBackToTop();
    initHeroAnimations();
  };

  // ── Scroll Progress Bar ──────────────────────────────────
  const initScrollProgress = () => {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${progress}%`;
    }, { passive: true });
  };

  // ── Back to Top ──────────────────────────────────────────
  const initBackToTop = () => {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        btn.classList.add("btt-visible");
      } else {
        btn.classList.remove("btt-visible");
      }
    }, { passive: true });

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  // ── Scroll Animations ────────────────────────────────────
  const initScrollAnimations = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      document.querySelectorAll(".animate-on-scroll").forEach((el) => {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || 0;
          setTimeout(() => {
            el.classList.add("is-visible");
          }, parseInt(delay));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px 0px 0px" });

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      // If the element is already in the viewport (e.g. on page load),
      // make it visible immediately without waiting for a scroll event.
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add("is-visible"), parseInt(delay));
      } else {
        observer.observe(el);
      }
    });
  };

  // ── Hero Entrance Animations ─────────────────────────────
  const initHeroAnimations = () => {
    const elements = document.querySelectorAll(".hero-animate");
    elements.forEach((el, i) => {
      el.style.animationDelay = `${i * 0.12}s`;
      el.classList.add("hero-visible");
    });
  };

  return { init };
})();
