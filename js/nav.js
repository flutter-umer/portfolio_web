/**
 * nav.js — Navigation: sticky scroll, hamburger menu, scroll spy
 */

const NavManager = (() => {
  let lastScrollY = 0;

  const init = () => {
    initStickyNav();
    initHamburger();
    initScrollSpy();
    initSmoothScroll();
  };

  // ── Sticky nav with scroll-aware background ──────────────
  const initStickyNav = () => {
    const nav = document.getElementById("navbar");
    if (!nav) return;

    const onScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 60) {
        nav.classList.add("nav-scrolled");
      } else {
        nav.classList.remove("nav-scrolled");
      }
      lastScrollY = scrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on load
  };

  // ── Hamburger menu ───────────────────────────────────────
  const initHamburger = () => {
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileOverlay = document.getElementById("mobile-overlay");

    if (!hamburger || !mobileMenu) return;

    const openMenu = () => {
      mobileMenu.classList.add("menu-open");
      mobileMenu.classList.remove("menu-closed");
      mobileOverlay?.classList.remove("hidden");
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };

    const closeMenu = () => {
      mobileMenu.classList.remove("menu-open");
      mobileMenu.classList.add("menu-closed");
      mobileOverlay?.classList.add("hidden");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    hamburger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("menu-open");
      isOpen ? closeMenu() : openMenu();
    });

    mobileOverlay?.addEventListener("click", closeMenu);

    // Close on nav link click
    mobileMenu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("menu-open")) {
        closeMenu();
      }
    });
  };

  // ── Scroll spy — highlight active nav link ───────────────
  const initScrollSpy = () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              link.classList.toggle("nav-active", href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  };

  // ── Smooth scroll for all anchor links ──────────────────
  const initSmoothScroll = () => {
    document.querySelectorAll("a[href^='#']").forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href").slice(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          const navHeight = document.getElementById("navbar")?.offsetHeight || 72;
          const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top, behavior: "smooth" });
        }
      });
    });
  };

  return { init };
})();
