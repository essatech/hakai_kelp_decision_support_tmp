(function (window) {
  const esc = v => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  const items = v => (v || []).map(s => `<li>${esc(s)}</li>`).join("");
  function renderPage(key) {
    const root = document.getElementById("pathwayPage"), config = window.kelpContent?.getPageConfig(key), page = config?.page;
    if (!root || !page) return;
    root.classList.add("reviewed-question-page");
    root.innerHTML = `<section class="question" id="question">
      <div class="breadcrumb"><a href="index.html">Decision Support</a>${page.contextHref ? ` › <a href="${esc(page.contextHref)}">${esc(page.contextLabel)}</a>` : ""} › ${esc(page.breadcrumbLabel || page.title)}</div>
      <hr><div class="section"><div class="eyebrow">Management question</div><h1>${esc(page.title)}</h1>${page.pathwayIntro ? `<p class="pathway-intro">${esc(page.pathwayIntro)}</p>` : ""}
      <section class="answer-inline" aria-label="Scope of this pathway"><div class="answer-preview-visual" aria-hidden="true"><div class="preview-map"><span class="preview-coast"></span><span class="preview-kelp preview-kelp-one"></span><span class="preview-kelp preview-kelp-two"></span><span class="preview-boundary"></span></div><div class="preview-caption">${esc(page.previewLabel || "Illustrative output")}</div></div>
      <div class="pathway-support-grid"><div><div class="eyebrow">Can support</div><ul>${items(page.supports)}</ul></div><div><div class="eyebrow">Does not determine</div><ul>${items(page.limitations)}</ul></div></div></section></div>
      <data-fitness profile="${esc(key)}"></data-fitness>
      <section class="recommended-pathway-section" aria-labelledby="pathwayHeading"><h2 id="pathwayHeading">Suggested pathway</h2><p id="pathwayStatus" class="pathway-evidence-status" role="spatSummary" hidden></p>
      <div class="guided-pathway recommended-four-stages">${Object.values(window.kelpContent.pathwayStages).map(({ kind, label }) => `<div class="step most-justified ${kind}"><h3 class="eyebrow">${label}</h3><strong id="recommended${kind[0].toUpperCase() + kind.slice(1)}Label">${esc(page.recommended?.[kind])}</strong></div>`).join("")}</div>
      <div id="pathwayInterpretation" class="fit-summary"></div></section>
      <div class="other-pathways-heading"><div><h2>Explore the methods and evidence</h2><p class="legend">Open a card for requirements, limits and tools.</p></div><indicator-legend context="pathway"></indicator-legend></div>
      <div id="moduleStageGrid" class="guided-pathway"></div>
      <div class="eyebrow related-heading">Related questions</div><nav class="related-question-strip" aria-label="Related questions">${(page.relatedQuestions || []).map(q => `<a class="card context-card shared-question-card" href="${esc(q.href)}"><h3>${esc(q.title)}</h3></a>`).join("")}</nav>
      </section><prototype-footer></prototype-footer>`;
    root.querySelector("#moduleStageGrid").innerHTML = window.moduleTemplate.renderModuleGroups(config);
    // One listener per renderer, scoped by profile; stages receive the same event.
    if (root._fitnessListener) document.removeEventListener("data-fitness-change", root._fitnessListener);
    root._fitnessListener = event => {
      if (event.detail?.profileKey !== key) return;
      for (const kind of ["metric", "data", "analysis", "output"]) { const target = root.querySelector(`#recommended${kind[0].toUpperCase() + kind.slice(1)}Label`); target.textContent = event.detail.recommended[kind]; }
    };
    document.addEventListener("data-fitness-change", root._fitnessListener);
  }
  window.renderPathwayPage = renderPage;
})(window);
