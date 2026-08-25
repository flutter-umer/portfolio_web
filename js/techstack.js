const TechStackManager = (() => {

  const init = () => {
    renderTechStack();
    renderCoreSkills();
    renderCertifications();
  };

  // ── Core Skills renderer ─────────────────────────────────────
  const renderCoreSkills = () => {
    const grid = document.getElementById("core-skills-grid");

    if (!grid || !CONFIG.coreSkills) return;

    // Prevent duplicate rendering if init() is called more than once.
    grid.innerHTML = "";

    CONFIG.coreSkills.forEach((skill, index) => {
      const item = document.createElement("div");

      item.className = "skill-block animate-on-scroll";
      item.dataset.delay = index * 60;

      item.innerHTML = `
        <div class="skill-block-icon">
          <i
            class="fas ${skill.icon}"
            aria-hidden="true"
          ></i>
        </div>

        <span class="skill-block-label">
          ${skill.label}
        </span>
      `;

      grid.appendChild(item);
    });
  };

  // ── Tech Stack renderer ──────────────────────────────────────
  const renderTechStack = () => {
    const grid = document.getElementById("tech-stack-grid");

    if (!grid || !CONFIG.techStack) return;

    // Prevent duplicate rendering.
    grid.innerHTML = "";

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

    // 1. Devicon
    if (tech.icon) {
      iconHtml = `
        <i
          class="${tech.icon} tech-tile-icon devicon-icon"
          aria-hidden="true"
        ></i>
      `;
    }

    // 2. Font Awesome
    else if (tech.faIcon) {
      iconHtml = `
        <i
          class="fas ${tech.faIcon} tech-tile-icon fa-icon"
          aria-hidden="true"
        ></i>
      `;
    }

    tile.innerHTML = `
      ${iconHtml}

      <span class="tech-tile-name">
        ${tech.name}
      </span>
    `;

    return tile;
  };

  // ── Certifications renderer ─────────────────────────────────
  const renderCertifications = () => {
    const grid = document.getElementById("certifications-grid");

    if (!grid || !CONFIG.certifications) return;

    // Prevent duplicate rendering.
    grid.innerHTML = "";

    CONFIG.certifications.forEach((cert, index) => {
      const card = createCertCard(cert, index);
      grid.appendChild(card);
    });
  };

  // ── Certification icon builder ──────────────────────────────
  const buildCertificationIcon = (cert) => {

    /*
     * Priority:
     *
     * 1. Custom image/SVG asset
     * 2. Devicon
     * 3. Font Awesome fallback
     */

    // 1. Custom SVG / PNG / image asset
    if (cert.iconAsset) {
      return `
        <img
          src="${cert.iconAsset}"
          alt=""
          class="cert-icon cert-icon-image"
          aria-hidden="true"
          loading="lazy"
        >
      `;
    }

    // 2. Devicon
    if (cert.iconClass) {
      return `
        <i
          class="${cert.iconClass} cert-icon"
          aria-hidden="true"
          style="color:${cert.color || "currentColor"}"
        ></i>
      `;
    }

    // 3. Font Awesome
    if (cert.faFallback) {
      const prefix = cert.faPrefix || "fas";

      return `
        <i
          class="${prefix} ${cert.faFallback} cert-icon"
          aria-hidden="true"
          style="color:${cert.color || "currentColor"}"
        ></i>
      `;
    }

    // Nothing configured
    return `
      <i
        class="fas fa-certificate cert-icon"
        aria-hidden="true"
        style="color:${cert.color || "currentColor"}"
      ></i>
    `;
  };

  // ── Certification card ───────────────────────────────────────
  const createCertCard = (cert, index) => {
    const card = document.createElement("div");

    card.className = "cert-card animate-on-scroll";
    card.dataset.delay = index * 80;

    const iconHtml = buildCertificationIcon(cert);

    // Small issuer icon next to issuer name
    const issuerIconMap = {
      "HackerRank": "fa-terminal",
      "Coursera": "fa-graduation-cap",
      "Forage": "fa-briefcase"
    };

    const issuerIcon =
      issuerIconMap[cert.issuer] || "fa-certificate";

    card.innerHTML = `
      <div
        class="cert-icon-wrapper"
        style="--cert-color:${cert.color || "currentColor"}"
      >
        ${iconHtml}
      </div>

      <div class="cert-body">
        <h4 class="cert-title">
          ${cert.title}
        </h4>

        <div class="cert-issuer">
          <i
            class="fas ${issuerIcon}"
            aria-hidden="true"
          ></i>

          <span>
            ${cert.issuer}
          </span>
        </div>

        <div class="cert-verified-badge">
          <i
            class="fas fa-circle-check"
            aria-hidden="true"
          ></i>

          <span>
            Verified Credential
          </span>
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

        <i
          class="fas fa-arrow-up-right-from-square cert-link-icon"
          aria-hidden="true"
        ></i>
      </a>
    `;

    return card;
  };

  return {
    init
  };

})();