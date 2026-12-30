/**
 * main.js — Application Entry Point
 * Initializes all modules and handles contact form logic.
 */

document.addEventListener("DOMContentLoaded", () => {

  // ── Initialize Core Modules ────────────────────────────
  ThemeManager.init();
  NavManager.init();

  // ── Populate ALL Dynamic Sections FIRST ────────────────
  // AnimationManager must run AFTER these so that dynamically
  // created .animate-on-scroll elements exist in the DOM
  // before the IntersectionObserver queries for them.
  ServicesManager.init();
  TechStackManager.init();
  ProjectsManager.init();
  populatePersonalData();
  initContactForm();
  initServicesCTA();

  // ── Initialize Animations LAST ─────────────────────────
  // Hero animations are CSS-driven so they are unaffected
  // by this ordering. Scroll animations need all cards
  // present in the DOM before observing.
  AnimationManager.init();

});

// ── Populate personal data from CONFIG ──────────────────
function populatePersonalData() {
  // Name fields
  document.querySelectorAll("[data-config='name']").forEach(el => {
    if (el.classList.contains("hero-name")) {
      const parts = CONFIG.name.split(" ");
      const first = parts.shift() || "";
      el.innerHTML = `${first} <span class="hero-name-highlight">${parts.join(" ")}</span>`;
    } else {
      el.textContent = CONFIG.name;
    }
  });
  document.querySelectorAll("[data-config='shortName']").forEach(el => el.textContent = CONFIG.shortName);
  document.querySelectorAll("[data-config='title']").forEach(el => el.textContent = CONFIG.title);
  document.querySelectorAll("[data-config='subtitle']").forEach(el => el.textContent = CONFIG.subtitle);
  document.querySelectorAll("[data-config='bio']").forEach(el => el.textContent = CONFIG.bio);

  // Links
  document.querySelectorAll("[data-config='github']").forEach(el => {
    el.href = CONFIG.github || "#";
    if (!CONFIG.github) el.classList.add("opacity-60", "pointer-events-none");
  });
  document.querySelectorAll("[data-config='linkedin']").forEach(el => {
    if (CONFIG.linkedin) {
      el.href = CONFIG.linkedin;
    } else {
      el.href = "#";
      el.setAttribute("aria-label", "LinkedIn (link to be added)");
      el.setAttribute("title", "LinkedIn link coming soon");
      el.classList.add("social-link-pending");
    }
  });
  document.querySelectorAll("[data-config='email']").forEach(el => {
    el.href = `mailto:${CONFIG.email}`;
    if (el.tagName === "SPAN" || el.tagName === "P") el.textContent = CONFIG.email;
  });
  document.querySelectorAll("[data-config='email-text']").forEach(el => {
    el.textContent = CONFIG.email;
  });
  document.querySelectorAll("[data-config='cv']").forEach(el => {
    el.href = CONFIG.cvPath || "#";
  });

  // Profile image
  const profileImg = document.getElementById("profile-image");
  if (profileImg && CONFIG.profileImage) {
    profileImg.src = CONFIG.profileImage;
    profileImg.alt = `${CONFIG.name} profile photo`;
    profileImg.onerror = () => {
      profileImg.style.display = "none";
      const placeholder = document.getElementById("profile-placeholder");
      if (placeholder) placeholder.classList.remove("hidden");
    };
  }

  // Experience section
  const expContainer = document.getElementById("experience-timeline");
  if (expContainer && CONFIG.experience) {
    CONFIG.experience.forEach((exp, i) => {
      const responsibilities = exp.responsibilities
        ? exp.responsibilities.map(r => `<li class="timeline-resp-item"><i class="fas fa-angle-right timeline-resp-icon" aria-hidden="true"></i>${r}</li>`).join("")
        : "";
      const item = document.createElement("div");
      item.className = "timeline-item animate-on-scroll";
      item.dataset.delay = i * 100;
      item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-badge">Work</span>
            <span class="timeline-period">${exp.period}</span>
          </div>
          <h3 class="timeline-role">${exp.role}</h3>
          <p class="timeline-company">${exp.company}</p>
          <p class="timeline-desc">${exp.description}</p>
          ${responsibilities ? `<ul class="timeline-resp">${responsibilities}</ul>` : ""}
        </div>
      `;
      expContainer.appendChild(item);
    });
  }

  // Education section
  const eduContainer = document.getElementById("education-timeline");
  if (eduContainer && CONFIG.education) {
    CONFIG.education.forEach((edu, i) => {
      const item = document.createElement("div");
      item.className = "timeline-item animate-on-scroll";
      item.dataset.delay = i * 100;
      item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <span class="timeline-badge edu-badge">Education</span>
            <span class="timeline-period">${edu.period}</span>
          </div>
          <h3 class="timeline-role">${edu.degree}</h3>
          <p class="timeline-company">${edu.institution}</p>
          <p class="timeline-desc">${edu.description}</p>
        </div>
      `;
      eduContainer.appendChild(item);
    });
  }
}

// ── Contact Form ────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("form-name");
  const emailInput = document.getElementById("form-email");
  const messageInput = document.getElementById("form-message");
  const submitBtn = document.getElementById("form-submit");
  const formStatus = document.getElementById("form-status");

  const showError = (input, message) => {
    const errorEl = document.getElementById(`${input.id}-error`);
    input.classList.add("input-error");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove("hidden");
    }
  };

  const clearError = (input) => {
    const errorEl = document.getElementById(`${input.id}-error`);
    input.classList.remove("input-error");
    if (errorEl) errorEl.classList.add("hidden");
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = () => {
    let valid = true;
    if (!nameInput.value.trim()) { showError(nameInput, "Please enter your name."); valid = false; } else { clearError(nameInput); }
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) { showError(emailInput, "Please enter a valid email address."); valid = false; } else { clearError(emailInput); }
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) { showError(messageInput, "Please enter a message (at least 10 characters)."); valid = false; } else { clearError(messageInput); }
    return valid;
  };

  // Live validation on blur
  [nameInput, emailInput, messageInput].forEach(input => {
    if (!input) return;
    input.addEventListener("blur", () => {
      if (input === nameInput && !input.value.trim()) showError(input, "Please enter your name.");
      else if (input === emailInput && (!input.value.trim() || !validateEmail(input.value.trim()))) showError(input, "Please enter a valid email address.");
      else if (input === messageInput && (!input.value.trim() || input.value.trim().length < 10)) showError(input, "Please enter a message (at least 10 characters).");
      else clearError(input);
    });
    input.addEventListener("input", () => clearError(input));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i> Sending...`;

    // Simulate a brief delay, then show the info message
    setTimeout(() => {
      formStatus.innerHTML = `
        <div class="form-success-msg">
          <i class="fas fa-circle-info form-success-icon" aria-hidden="true"></i>
          <div>
            <p class="font-semibold mb-1">Message received — almost!</p>
            <p class="text-sm opacity-90">This form is currently frontend-only. To send your message directly, email me at <a href="mailto:${CONFIG.email}" class="form-success-link">${CONFIG.email}</a>. Backend email integration can be added on request.</p>
          </div>
        </div>
      `;
      formStatus.classList.remove("hidden");
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Send Message <i class="fas fa-paper-plane ml-2"></i>`;
      form.reset();
    }, 1200);
  });
}

// ── Services Section CTA ────────────────────────────────
function initServicesCTA() {
  const ctaBtn = document.getElementById("services-cta-btn");
  if (!ctaBtn) return;
  ctaBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const contact = document.getElementById("contact");
    if (contact) {
      const navHeight = document.getElementById("navbar")?.offsetHeight || 72;
      const top = contact.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
}
