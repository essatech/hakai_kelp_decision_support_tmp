function getDrawerModules() {
  const sources = [
    window.kelpContent && window.kelpContent.modules,
    window.modules,
    window.responsibleModule,
    window.responsibleContent && window.responsibleContent.responsibleModule
  ].filter(Boolean);

  return Object.assign({}, ...sources);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function defaultModuleIcon(kind) {
  if (kind === "data") {
    return "satellite_alt";
  }

  if (kind === "analysis") {
    return "query_stats";
  }

  if (kind === "output") {
    return "table_view";
  }

  return "straighten";
}

// Render both Material Design and the larger iconify library of icons
function renderModuleIcon(module) {
  const icon = module.icon || defaultModuleIcon(module.kind);

  if (!icon) {
    return "";
  }

  if (icon.includes(":")) {
    return `<iconify-icon
      class="module-title-icon"
      icon="${escapeHtml(icon)}"
      aria-hidden="true"
    ></iconify-icon>`;
  }

  return `<span class="material-symbols-outlined module-title-icon"
    aria-hidden="true">${escapeHtml(icon)}</span>`;
}

function buildDrawerFacts(module) {
  const factsSource = module.facts || {
    cost: module.cost ? { label: "Cost", symbol: module.cost } : null,
    capacity: module.capacity ? { label: "Capacity", symbol: module.capacity } : null,
    logistics: module.logistics ? { label: "Logistics", symbol: module.logistics } : null,
    readiness: module.readiness ? { label: "Readiness", symbol: module.readiness } : null
  };

  const facts = [
    factsSource.cost,
    factsSource.capacity,
    factsSource.logistics,
    factsSource.readiness
  ].filter(Boolean);

  if (!facts.length) {
    return "";
  }

  return `
    <div class="drawer-facts">
      ${facts
      .map(fact => `
          <div class="drawer-fact">
            <div class="drawer-fact-label">${escapeHtml(fact.label)}</div>
            <div class="drawer-fact-symbol">${escapeHtml(fact.symbol || "")}</div>
          </div>
        `)
      .join("")}
    </div>
  `;
}

function buildDrawerIndicatorLegend(module) {
  if (!module.facts || typeof window.renderIndicatorLegend !== "function") {
    return "";
  }

  return `<strong class="eyebrow" style="color:var(--teal)">Cost and feasibility rating:</strong>${window.renderIndicatorLegend({ context: "drawer" })}`;
}


function buildDrawerIndicatorRatingRef(module) {
  if (!module.facts || typeof window.renderIndicatorLegend !== "function") {
    return "";
  }

  return `${module.ratingBasis ? `<p class="rating-basis"><strong>About this rating:</strong> ${escapeHtml(module.ratingBasis)}</p>` : ""}`;
}


function buildDrawerDecision(module) {
  if (!module.decision) {
    return "";
  }

  return `
    <div class="drawer-section drawer-decision">
      <h3>${escapeHtml(module.decision.label)}</h3>
      <p>${escapeHtml(module.decision.text)}</p>
    </div>
  `;
}

// Add supplementary references to the existing Read more paragraph.
// Module text stays in modules.js; no separate resource box is rendered.
function mergeReadMoreLinks(body, moduleId) {
  const resources = ((window.coastConnectResources || {})[moduleId] || [])
    .filter(resource => typeof resource.url === "string" && resource.url.trim());
  if (!resources.length) return body;

  const template = document.createElement("template");
  template.innerHTML = body;
  const normalize = url => {
    try { return new URL(url, document.baseURI).href; }
    catch { return String(url).trim(); }
  };
  const seen = new Set([...template.content.querySelectorAll("a[href]")]
    .map(anchor => normalize(anchor.getAttribute("href"))));
  const extra = resources.filter(resource => {
    const url = normalize(resource.url);
    if (seen.has(url)) return false;
    seen.add(url);
    return true;
  });
  if (!extra.length) return body;

  let readMore = [...template.content.querySelectorAll("p")].find(paragraph =>
    [...paragraph.children].some(element => element.tagName === "STRONG"
      && /^read\s+more\s*:?$/i.test(element.textContent.trim())));
  if (!readMore) {
    readMore = document.createElement("p");
    // const label = document.createElement("strong");
    // label.className = "eyebrow";
    // label.textContent = "Read more";
    // readMore.append(label);
    // template.content.append(readMore);
  }

  for (const resource of extra) {
    readMore.append(document.createTextNode(readMore.querySelector("a[href]") ? "; " : " "));
    const anchor = document.createElement("a");
    anchor.href = resource.url;
    anchor.textContent = resource.title || resource.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    readMore.append(anchor);
  }
  return template.innerHTML;
}

function harmonizeModuleBody(body) {
  const fieldLabels = [
    "Definition", "Best for", "Data requirements", "Derived from",
    "Suitable data sources available from KelpExplorer", "Complementary data sources",
    "Interpretation considerations", "Data snapshot", "Limitations",
    "Metadata records by year", "Requirements", "Can generate", "Interpret carefully",
    "Common uses", "Interpretation concerns", "Use with", "Use carefully", "Important",
    "Include", "Governance requirements", "Purpose", "Required data inputs",
    "Optional data inputs", "Processing steps and analytical considerations", "Generated outputs",
    "Limitations and interpretation", "Output snapshot"
  ];
  const escaped = fieldLabels.map(label => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const pattern = new RegExp(`<strong(?:\\s+[^>]*)?>\\s*(${escaped})\\s*:?\\s*</strong>`, "gi");

  return String(body || "").replace(pattern, (_match, label) =>
    `<strong class="drawer-field-title">${escapeHtml(label)}</strong>`
  );
}

// Resolve output-link labels from their IDs so renamed outputs stay consistent.
function syncOutputReferenceTitles(body) {
  const template = document.createElement("template");
  template.innerHTML = String(body || "");
  const modules = getDrawerModules();
  let changed = false;
  for (const button of template.content.querySelectorAll("button.module-reference-link[data-module-link]")) {
    const target = modules[button.dataset.moduleLink];
    if (target?.kind !== "output" || !target.title || button.children.length) continue;
    if (button.textContent.trim() !== target.title) {
      button.textContent = target.title;
      changed = true;
    }
  }
  return changed ? template.innerHTML : body;
}

// The shared content dictionary is the sole source of module prose.
function renderStructuredModuleBody(module, moduleId) {
  const intro = syncOutputReferenceTitles(harmonizeModuleBody(mergeReadMoreLinks(module.body)));
  if (!Array.isArray(module.topics)) return intro;
  const modules = getDrawerModules();
  const cards = module.topics.map(id => {
    const topic = modules[id];
    if (!topic) return "";
    return `<details class="responsible-topic-card" data-guidance-topic="${escapeHtml(id)}"><summary>${escapeHtml(topic.title)}</summary><div class="responsible-topic-content">${harmonizeModuleBody(topic.body)}</div></details>`;
  }).join("");
  return `${intro}<div class="responsible-topic-cards">${cards}</div>`;
}

function renderModulePanel(module, moduleId) {
  return `
    <div class="drawer-tag">${escapeHtml(module.tag)}</div>
    <div class="drawer-title-row">
      ${renderModuleIcon(module)}
      <h2>${escapeHtml(module.title)}</h2>
    </div>
    ${module.summary ? `<p class="drawer-summary">${escapeHtml(module.summary)}</p>` : ""}
    ${buildDrawerIndicatorLegend(module)}
    ${buildDrawerFacts(module)}
    ${buildDrawerIndicatorRatingRef(module)}
    ${buildDrawerDecision(module)}
    <div class="drawer-module-body">${renderStructuredModuleBody(module, moduleId)}</div>
  `;
}

function openDrawer(id) {
  const modules = getDrawerModules();
  const module = modules[id];

  if (!module) {
    console.warn(`No drawer module found for: ${id}`);
    return;
  }

  const drawerContent = document.getElementById("drawerContent");
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("overlay");

  if (!drawerContent || !drawer || !overlay) {
    console.warn("Drawer elements were not found in the page.");
    return;
  }

  if (!drawer.classList.contains("open")) window.lastDrawerTrigger = document.activeElement;
  drawerContent.innerHTML = renderModulePanel(module, id);

  document.body.classList.add("drawer-lock");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  drawer.querySelector(".drawer-close")?.focus();
}

function ensurePopupShell() {
  let overlay = document.getElementById("popupOverlay");
  let drawer = document.getElementById("popupDrawer");
  let content = document.getElementById("popupContent");

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "popupOverlay";
    overlay.className = "overlay popup-overlay";
    overlay.addEventListener("click", closePopup);
    document.body.appendChild(overlay);
  }

  if (!drawer) {
    drawer = document.createElement("aside");
    drawer.id = "popupDrawer";
    drawer.className = "drawer popup";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.innerHTML = `
      <button type="button" class="drawer-close" aria-label="Close popup details">×</button>
      <div id="popupContent"></div>
    `;
    drawer.querySelector(".drawer-close").addEventListener("click", closePopup);
    document.body.appendChild(drawer);
    content = drawer.querySelector("#popupContent");
  }

  if (!content && drawer) {
    content = drawer.querySelector("#popupContent");
  }

  return { overlay, drawer, content };
}

function openModulePopup(id) {
  const modules = getDrawerModules();
  const module = modules[id];

  if (!module) {
    console.warn(`No drawer module found for: ${id}`);
    return;
  }

  const { overlay, drawer, content } = ensurePopupShell();

  if (!overlay || !drawer || !content) {
    console.warn("Popup elements were not found in the page.");
    return;
  }

  if (!drawer.classList.contains("open")) window.lastPopupTrigger = document.activeElement;
  content.innerHTML = renderModulePanel(module, id);
  drawer.setAttribute("aria-label", module.title);
  drawer.setAttribute("aria-hidden", "false");
  drawer.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add("popup-lock");
  drawer.querySelector(".drawer-close")?.focus();
}

function closeDrawer() {
  document.body.classList.remove("drawer-lock");
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("overlay");

  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }

  if (overlay) {
    overlay.classList.remove("show");
  }

  if (window.lastDrawerTrigger instanceof HTMLElement) {
    window.lastDrawerTrigger.focus();
    window.lastDrawerTrigger = null;
  }
}

function closePopup() {
  const drawer = document.getElementById("popupDrawer");
  const overlay = document.getElementById("popupOverlay");

  if (drawer) {
    drawer.classList.remove("open");
  }

  if (overlay) {
    overlay.classList.remove("show");
  }

  document.body.classList.remove("popup-lock");
  drawer?.setAttribute("aria-hidden", "true");
  window.lastPopupTrigger?.focus?.();
  window.lastPopupTrigger = null;
}

document.addEventListener("keydown", event => {
  if (event.key === "Tab") {
    const popup = document.getElementById("popupDrawer");
    const panel = popup?.classList.contains("open") ? popup : document.getElementById("drawer");
    if (panel?.classList.contains("open")) {
      const controls = [...panel.querySelectorAll("button, summary, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter(el => !el.disabled && el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
  }
  if (event.key === "Escape") {
    closeDrawer();
    closePopup();
  }
});

const drawer = document.getElementById("drawer");
if (drawer) {
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-label", "Decision-support details");
  drawer.setAttribute("aria-hidden", "true");
}

window.openModulePopup = openModulePopup;
window.closeModulePopup = closePopup;
