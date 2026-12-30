/**
 * services.js — Dynamic Service Card Generation
 */

const ServicesManager = (() => {

  const init = () => {
    renderServices();
    renderWhatIBuild();
  };

  const renderServices = () => {
    const grid = document.getElementById("services-grid");
    if (!grid || !CONFIG.services) return;

    CONFIG.services.forEach((service, index) => {
      const card = createServiceCard(service, index);
      grid.appendChild(card);
    });
  };

  const createServiceCard = (service, index) => {
    const card = document.createElement("div");
    card.className = "service-card animate-on-scroll";
    card.dataset.delay = index * 80;

    const capabilityTags = service.capabilities
      .map(cap => `<span class="capability-tag">${cap}</span>`)
      .join("");

    card.innerHTML = `
      <div class="service-card-inner">
        <div class="service-card-top">
          <div class="service-icon-wrapper">
            <i class="${service.iconFamily} ${service.icon} service-icon" aria-hidden="true"></i>
          </div>
          <span class="service-category-badge">${service.category}</span>
        </div>
        <h3 class="service-title">${service.title}</h3>
        <p class="service-desc">${service.description}</p>
        <div class="service-capabilities">${capabilityTags}</div>
        <a href="#contact" class="service-cta">
          Discuss a Project <i class="fas fa-arrow-right text-xs" aria-hidden="true"></i>
        </a>
      </div>
    `;

    return card;
  };

  const renderWhatIBuild = () => {
    const grid = document.getElementById("what-i-build-grid");
    if (!grid || !CONFIG.whatIBuild) return;

    CONFIG.whatIBuild.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "build-card animate-on-scroll";
      card.dataset.delay = index * 80;

      card.innerHTML = `
        <div class="build-icon-wrapper">
          <i class="fas ${item.icon} build-icon"></i>
        </div>
        <h3 class="build-title">${item.title}</h3>
        <p class="build-desc">${item.description}</p>
      `;

      grid.appendChild(card);
    });
  };

  return { init };
})();
