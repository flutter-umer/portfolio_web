/**
 * projects.js — Dynamic Project Card Generation + Modal
 */

const ProjectsManager = (() => {

  const init = () => {
    renderProjects();
  };

  const renderProjects = () => {
    const grid = document.getElementById("projects-grid");
    if (!grid || !CONFIG.projects) return;

    CONFIG.projects.forEach((project, index) => {
      const card = createProjectCard(project, index);
      grid.appendChild(card);
    });
  };

  const createProjectCard = (project, index) => {
    const card = document.createElement("div");
    card.className = "project-card animate-on-scroll";
    card.dataset.delay = index * 80;

    const techTags = project.technologies
      .map(tech => `<span class="tech-tag">${tech}</span>`)
      .join("");

    const githubBtn = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-outline" aria-label="View ${project.title} on GitHub">
            <i class="fab fa-github"></i> GitHub
         </a>`
      : "";

    const liveDemoBtn = project.liveDemo
      ? `<a href="${project.liveDemo}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-primary" aria-label="View live demo of ${project.title}">
            <i class="fas fa-arrow-up-right-from-square"></i> Live Demo
         </a>`
      : "";

    card.innerHTML = `
      <div class="project-image-wrapper">
        <img
          src="${project.image}"
          alt="${project.title} screenshot"
          class="project-image"
          loading="lazy"
          onerror="this.parentElement.classList.add('project-img-fallback'); this.style.display='none';"
        />
        <div class="project-image-overlay">
          <div class="project-overlay-content">
            <p class="project-category">${project.category}</p>
          </div>
        </div>
        <div class="project-placeholder-content">
          <i class="fas fa-mobile-screen text-4xl mb-2 text-cyan-400"></i>
          <span class="text-sm font-medium">${project.category}</span>
        </div>
      </div>
      <div class="project-body">
        <span class="project-category-badge">${project.category}</span>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-tags">${techTags}</div>
        <div class="project-actions">
          ${githubBtn}
          ${liveDemoBtn}
          <button class="project-btn project-btn-ghost" onclick="ProjectsManager.openModal(${index})" aria-label="View details of ${project.title}">
            <i class="fas fa-eye"></i> Details
          </button>
        </div>
      </div>
    `;

    return card;
  };

  const openModal = (index) => {
    const project = CONFIG.projects[index];
    if (!project) return;

    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-content");
    if (!modal || !modalContent) return;

    const featureList = project.features
      ? project.features.map(f => `<li class="modal-feature-item"><i class="fas fa-check text-cyan-400 mr-2 text-sm"></i>${f}</li>`).join("")
      : "";

    const techTags = project.technologies
      .map(t => `<span class="tech-tag">${t}</span>`)
      .join("");

    const githubBtn = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-outline">
            <i class="fab fa-github"></i> GitHub
         </a>`
      : "";

    const liveDemoBtn = project.liveDemo
      ? `<a href="${project.liveDemo}" target="_blank" rel="noopener noreferrer" class="project-btn project-btn-primary">
            <i class="fas fa-arrow-up-right-from-square"></i> Live Demo
         </a>`
      : "";

    modalContent.innerHTML = `
      <div class="modal-image-wrapper">
        <img
          src="${project.image}"
          alt="${project.title}"
          class="modal-image"
          onerror="this.parentElement.classList.add('project-img-fallback'); this.style.display='none';"
        />
        <div class="project-placeholder-content modal-placeholder">
          <i class="fas fa-mobile-screen text-5xl mb-3 text-cyan-400"></i>
          <span class="font-medium">${project.category}</span>
        </div>
      </div>
      <div class="modal-body">
        <span class="project-category-badge">${project.category}</span>
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-desc">${project.description}</p>
        ${featureList ? `<ul class="modal-features">${featureList}</ul>` : ""}
        <div class="project-tags mt-4">${techTags}</div>
        <div class="project-actions mt-4">
          ${githubBtn}
          ${liveDemoBtn}
        </div>
      </div>
    `;

    modal.classList.remove("modal-hidden");
    modal.classList.add("modal-visible");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    const modal = document.getElementById("project-modal");
    if (!modal) return;
    modal.classList.remove("modal-visible");
    modal.classList.add("modal-hidden");
    document.body.style.overflow = "";
  };

  // Close modal on backdrop click
  document.addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  return { init, openModal, closeModal };
})();
