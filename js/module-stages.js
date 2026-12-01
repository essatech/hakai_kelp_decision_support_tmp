
(function () {
  const esc = v => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  // Render icons: 
  function renderModuleIcon(module) {
    const icon = String(module.icon || "layers");

    if (icon.includes(":")) {
      return `<iconify-icon
      class="module-title-icon"
      icon="${esc(icon)}"
      aria-hidden="true"
    ></iconify-icon>`;
    }

    return `<span
    class="material-symbols-outlined module-title-icon"
    aria-hidden="true"
  >${esc(icon)}</span>`;
  }
  function card(id, module, recommended) {
    const facts = module.facts || {}, values = [facts.cost, facts.capacity, facts.logistics, facts.readiness].filter(Boolean);
    return `<div class="guided-option${recommended ? " recommended " + (module.kind === "analysis" ? "analyses" : module.kind) : ""}" data-module-id="${esc(id)}" data-module-kind="${esc(module.kind)}" role="button" tabindex="0"><div class="guided-option-title"><span class="guided-option-title-main">${renderModuleIcon(module)}<span class="guided-option-title-text">${esc(module.title)}</span></span></div>${values.length ? `<div class="guided-indicators">${values.map(f => `<div class="guided-indicator" title="${esc(f.label)}"><span class="guided-indicator-symbol">${esc(f.symbol)}</span></div>`).join("")}</div>` : ""}</div>`;
  }
  class KelpModuleStage extends HTMLElement {
    constructor() { super(); this.onChange = this.onChange.bind(this); }
    get kind() { return this.getAttribute("kind") || "metric"; }
    get moduleIds() { return (this.getAttribute("modules") || "").split(",").filter(Boolean); }
    connectedCallback() { this.ids = [this.getAttribute("recommended") || this.moduleIds[0]].filter(Boolean); this.render(); document.addEventListener("data-fitness-change", this.onChange); }
    disconnectedCallback() { document.removeEventListener("data-fitness-change", this.onChange); }
    onChange(event) { const profile = this.closest("#pathwayPage")?.querySelector("data-fitness")?.getAttribute("profile"); if (profile && event.detail?.profileKey !== profile) return; const requested = event.detail?.recommendedModules?.[this.kind] || []; this.ids = (Array.isArray(requested) ? requested : [requested]).filter(id => this.moduleIds.includes(id)); this.render(); }
    render() {
      const modules = window.kelpContent?.modules || {}, open = this.querySelector("details")?.open;
      const selected = this.ids.filter(id => modules[id]), others = this.moduleIds.filter(id => !selected.includes(id) && modules[id]);
      this.innerHTML = `<div class="stage-number">${esc(this.getAttribute("title"))}</div>${selected.map(id => card(id, modules[id], true)).join("")}${others.length ? `<details class="stage-other-options"${open ? " open" : ""}><summary>Also consider (${others.length})</summary><div>${others.map(id => card(id, modules[id], false)).join("")}</div></details>` : ""}`;
      this.querySelectorAll(".guided-option").forEach(node => { const activate = () => { if (typeof window.openDrawer === "function") window.openDrawer(node.dataset.moduleId); }; node.addEventListener("click", activate); node.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } }); });
    }
  }
  if (!customElements.get("kelp-module-stage")) customElements.define("kelp-module-stage", KelpModuleStage);
  if (!customElements.get("kelp-data-stage")) customElements.define("kelp-data-stage", class extends KelpModuleStage { });
})();
