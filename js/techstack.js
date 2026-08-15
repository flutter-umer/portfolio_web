/**
 * techstack.js — Dynamic Tech Stack Tile Generation
 */

const TechStackManager = (() => {

  const init = () => {
    renderTechStack();
    renderCoreSkills();
    renderCertifications();
  };

  const renderCoreSkills = () => {
    const grid = document.getElementById("core-skills-grid");
    if (!grid || !CONFIG.coreSkills) return;

    CONFIG.coreSkills.forEach((skill, index) => {
      const item = document.createElement("div");
      item.className = "skill-block animate-on-scroll";
      item.dataset.delay = index * 60;

      item.innerHTML = `
        <div class="skill-block-icon">
          <i class="fas ${skill.icon}"></i>
        </div>
        <span class="skill-block-label">${skill.label}</span>
      `;

      grid.appendChild(item);
    });
  };

  const renderTechStack = () => {
    const grid = document.getElementById("tech-stack-grid");
    if (!grid || !CONFIG.techStack) return;

    CONFIG.techStack.forEach((tech, index) => {
      const tile = createTechTile(tech, index);
      grid.appendChild(tile);
    });
  };

  const createTechTile = (tech, index) => {
    const tile = document.createElement("div");
    tile.className = "tech-tile animate-on-scroll";
    tile.dataset.delay = index * 40;
    tile.title = tech.name;

    let iconHtml = "";

    if (tech.icon) {
      // devicon class
      iconHtml = `<i class="${tech.icon} tech-tile-icon devicon-icon"></i>`;
    } else if (tech.faIcon) {
      // Font Awesome fallback
      iconHtml = `<i class="fas ${tech.faIcon} tech-tile-icon fa-icon"></i>`;
    }

    tile.innerHTML = `
      ${iconHtml}
      <span class="tech-tile-name">${tech.name}</span>
    `;

    return tile;
  };

  // ── Certifications renderer ─────────────────────────────────
  const renderCertifications = () => {
    const grid = document.getElementById("certifications-grid");
    if (!grid || !CONFIG.certifications) return;

    CONFIG.certifications.forEach((cert, index) => {
      const card = createCertCard(cert, index);
      grid.appendChild(card);
    });
  };

  const createCertCard = (cert, index) => {
    const card = document.createElement("div");
    card.className = "cert-card animate-on-scroll";
    card.dataset.delay = index * 80;

    // Build icon HTML: prefer devicon class, fall back to Font Awesome
    const iconHtml = cert.iconClass
      ? `<i class="${cert.iconClass} cert-icon" aria-hidden="true" style="color:${cert.color}"></i>`
      : `<i class="${cert.faPrefix ?? 'fas'} ${cert.faFallback} cert-icon" aria-hidden="true" style="color:${cert.color}"></i>`;

    // Issuer icon: small branded dot next to issuer name
    const issuerIconMap = {
      "HackerRank": "fa-terminal",
      "Coursera":   "fa-graduation-cap"
    };
    const issuerIcon = issuerIconMap[cert.issuer] || "fa-certificate";

    card.innerHTML = `
      <div class="cert-icon-wrapper" style="--cert-color:${cert.color}">
        ${iconHtml}
      </div>
      <div class="cert-body">
        <h4 class="cert-title">${cert.title}</h4>
        <div class="cert-issuer">
          <i class="fas ${issuerIcon}" aria-hidden="true"></i>
          <span>${cert.issuer}</span>
        </div>
        <div class="cert-verified-badge">
          <i class="fas fa-circle-check" aria-hidden="true"></i>
          <span>Verified Credential</span>
        </div>
      </div>
      <a
        href="${cert.verificationUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="cert-link"
        aria-label="Verify ${cert.title} credential on ${cert.issuer}"
      >
        View Credential
        <i class="fas fa-arrow-up-right-from-square cert-link-icon" aria-hidden="true"></i>
      </a>
    `;

    return card;
  };

  return { init };
})();

