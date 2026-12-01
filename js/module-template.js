(function (window) {
  function escapeAttr(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }
  // This allows for inter-operable modules
  function renderModuleStage(stage) {
    const tagName = stage.kind === "data" && stage.adaptive !== false
      ? "kelp-data-stage"
      : "kelp-module-stage";
    const sharedStage = window.kelpContent.pathwayStages[stage.kind];
    const attrs = [
      `class="guided-stage ${escapeAttr(stage.kind)}"`,
      `kind="${escapeAttr(stage.kind)}"`,
      `title="${escapeAttr(sharedStage?.title || stage.title)}"`,
      `subtitle="${escapeAttr(stage.subtitle || "")}"`,
      `modules="${escapeAttr((stage.modules || []).join(","))}"`
    ];

    if (stage.recommended) {
      attrs.push(`recommended="${escapeAttr(stage.recommended)}"`);
    }

    return `<${tagName} ${attrs.join(" ")}></${tagName}>`;
  }

  function renderModuleGroups(groupsOrConfig) {
    const config = Array.isArray(groupsOrConfig)
      ? { moduleGroups: groupsOrConfig }
      : (groupsOrConfig || {});
    const groups = config.moduleGroups || [];
    return groups.map(renderModuleStage).join("");
  }

  window.moduleTemplate = {
    renderModuleStage,
    renderModuleGroups
  };
})(window);
