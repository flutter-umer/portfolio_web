/**
 * projects.js — Dynamic Project Card Generation + Accessible Modal
 */

const ProjectsManager = (() => {
  let lastFocusedElement = null;

  const init = () => {
    renderProjects();
    bindModalEvents();
  };

  const renderProjects = () => {
    const grid = document.getElementById("projects-grid");
    if (!grid || !CONFIG.projects) return;

    grid.innerHTML = "";
    CONFIG.projects.forEach((project, index) => {
      const card = createProjectCard(project, index);
      grid.appendChild(card);
    });
  };

  const createProjectCard = (project, index) => {
    const card = document.createElement("article");
    card.className = "project-card animate-on-scroll";
    card.dataset.delay = index * 80;

    const techTags = project.technologies
      .map(tech => `<span class="tech-tag">${tech}</span>`)
      .join("");

    const githubBtn = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-outline" aria-label="View ${project.title} on GitHub">
            <i class="fab fa-github" aria-hidden="true"></i> GitHub
         </a>`
      : "";

    const liveDemoBtn = project.liveDemo
      ? `<a href="${project.liveDemo}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-primary" aria-label="View live demo of ${project.title}">
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo
         </a>`
      : "";

    const featuredBadge = project.featured
      ? `<span class="project-featured-badge">Featured</span>`
      : "";

    card.innerHTML = `
      <div class="project-image-wrapper">
        <img
          src="${project.image}"
          alt="${project.title} screenshot"
          class="project-image"
          loading="lazy"
        />
        <div class="project-image-overlay">
          <div class="project-overlay-content">
            <p class="project-category">${project.category}</p>
          </div>
        </div>
        <div class="project-placeholder-content">
          <div class="project-placeholder-icon">
            <i class="fas fa-mobile-screen" aria-hidden="true"></i>
          </div>
          <span class="project-placeholder-label">${project.category}</span>
        </div>
      </div>
      <div class="project-body">
        <div class="project-header-row">
          <span class="project-category-badge">${project.category}</span>
          ${featuredBadge}
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-tags">${techTags}</div>
        <div class="project-actions">
          ${githubBtn}
          ${liveDemoBtn}
          <button type="button" class="project-btn project-btn-ghost" data-project-index="${index}" aria-label="View details of ${project.title}">
            <i class="fas fa-eye" aria-hidden="true"></i> Details
          </button>
        </div>
      </div>
    `;

    const img = card.querySelector(".project-image");
    if (img) {
      img.addEventListener("error", () => {
        img.parentElement.classList.add("project-img-fallback");
        img.style.display = "none";
      });
    }

    const detailsBtn = card.querySelector("[data-project-index]");
    if (detailsBtn) {
      detailsBtn.addEventListener("click", () => openModal(index, detailsBtn));
    }

    return card;
  };

  const openModal = (index, triggerEl = null) => {
    const project = CONFIG.projects[index];
    if (!project) return;

    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-content");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !modalContent) return;

    lastFocusedElement = triggerEl || document.activeElement;

    const featureList = project.features
      ? project.features.map(f => `<li class="modal-feature-item"><i class="fas fa-check mt-1 text-xs" style="color:var(--orange-vibrant)" aria-hidden="true"></i><span>${f}</span></li>`).join("")
      : "";

    const techTags = project.technologies
      .map(t => `<span class="tech-tag">${t}</span>`)
      .join("");

    const githubBtn = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-outline">
            <i class="fab fa-github" aria-hidden="true"></i> GitHub
         </a>`
      : "";

    const liveDemoBtn = project.liveDemo
      ? `<a href="${project.liveDemo}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-primary">
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo
         </a>`
      : "";

    modalContent.innerHTML = `
      <div class="modal-image-wrapper">
        <img
          src="${project.image}"
          alt="${project.title}"
          class="modal-image"
        />
        <div class="project-placeholder-content modal-placeholder">
          <div class="project-placeholder-icon">
            <i class="fas fa-mobile-screen" aria-hidden="true"></i>
          </div>
          <span class="project-placeholder-label">${project.category}</span>
        </div>
      </div>
      <div class="modal-body">
        <span class="project-category-badge">${project.category}</span>
        <h2 class="modal-title" id="modal-project-title">${project.title}</h2>
        <p class="modal-desc">${project.description}</p>
        ${featureList ? `<ul class="modal-features">${featureList}</ul>` : ""}
        <div class="project-tags mt-4">${techTags}</div>
        ${(githubBtn || liveDemoBtn) ? `<div class="project-actions mt-4">${githubBtn}${liveDemoBtn}</div>` : ""}
      </div>
    `;

    const modalImg = modalContent.querySelector(".modal-image");
    if (modalImg) {
      modalImg.addEventListener("error", () => {
        modalImg.parentElement.classList.add("project-img-fallback");
        modalImg.style.display = "none";
      });
    }

    modal.classList.remove("modal-hidden");
    modal.classList.add("modal-visible");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    const modal = document.getElementById("project-modal");
    if (!modal || !modal.classList.contains("modal-visible")) return;
    modal.classList.remove("modal-visible");
    modal.classList.add("modal-hidden");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  const bindModalEvents = () => {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  };

  return { init, openModal, closeModal };
})();
