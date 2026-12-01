// Shared guidance: authority, disclosure and decision relevance.
(function (window) {
  "use strict";

  const responsibleModule = {
    guidanceAuthority: {
      tag: "Shared guidance",
      title: "Who can determine how this information is used?",
      body: `<p>Using information beyond its agreed purpose can undermine First Nations’ control over their information. Establish the permitted purpose, responsibilities for holding and interpreting information, and review of derived outputs with the relevant Nation and other source authorities. Revisit these arrangements when the purpose or audience changes. Access to data does not itself establish decision-making authority.</p>
<p>Follow Nation-defined protocols and interpretations of the <a href="https://fnigc.ca/ocap-training/" target="_blank" rel="noopener noreferrer">First Nations principles of OCAP®</a>.</p>
<p><small>OCAP® is a registered trademark of the First Nations Information Governance Centre.</small></p>`
    },
    guidanceDisclosure: {
      tag: "Shared guidance",
      title: "What could sharing the result reveal?",
      body: `<p>Maps, comparisons and combined datasets may reveal sensitive beds or activities even when raw records are withheld. This matters because publishing a location can expose information beyond the intended audience or purpose. Agree what each audience may see before release. Detailed internal products and broader public products may need different content and spatial detail.</p>`
    },
    guidanceDecision: {
      tag: "Shared guidance",
      title: "Does the evidence address what matters for this decision?",
      body: `<p>Each output represents selected measures, places and periods. A regional pattern may conceal local conditions, and an ecological measure may leave important stewardship values unaddressed. Interpret findings alongside relevant knowledge and experience. Explain which parts of the decision the evidence informs, what remains unresolved, and whether those gaps could change the proposed action.</p>`
    }
  };

  const topicIds = ["guidanceAuthority", "guidanceDisclosure", "guidanceDecision"];
  const intro = "Technical suitability, permission to use information and authority to make a decision are separate considerations.";
  const escapeHtml = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

  // Native details cards also work with drawer versions that only render body.
  responsibleModule.responsible = {
    tag: "Shared guidance",
    title: "Responsible interpretation and use",
    body: `<p>${intro}</p><div class="responsible-topic-cards">${topicIds.map(id => {
      const topic = responsibleModule[id];
      return `<details class="responsible-topic-card" data-guidance-topic="${id}"><summary>${escapeHtml(topic.title)}</summary><div class="responsible-topic-content">${topic.body}</div></details>`;
    }).join("")}</div>`
  };

  window.responsibleModule = responsibleModule;
  window.responsibleContent = {
    responsibleModule,
    getModule(id) { return responsibleModule[id]; }
  };

  // Preserve the existing linked-card event contract throughout the guide.
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-guidance-module]");
    if (trigger && typeof window.openDrawer === "function") {
      window.openDrawer(trigger.dataset.guidanceModule);
    }
  });

  class ResponsibleGuidance extends HTMLElement {
    connectedCallback() {
      const variant = this.getAttribute("variant");
      if (variant === "compact") {
        this.innerHTML = `<button type="button" class="responsible-inline-link responsible-guidance-trigger" aria-haspopup="dialog"><span aria-hidden="true">(!)</span><span class="responsible-inline-label">Responsible interpretation and use</span></button>`;
      } else if (variant === "brief") {
        this.innerHTML = `<p class="responsible-guidance-inline">Consider authority, disclosure and how the evidence informs the decision. <a href="#drawer" class="responsible-guidance-trigger" aria-haspopup="dialog">Read the shared guidance</a></p>`;
      } else if (variant === "main") {
        this.innerHTML = `<aside class="responsible-use-callout" aria-label="Responsible interpretation and use"><div class="responsible-use-icon" aria-hidden="true">!</div><div><h2>Responsible interpretation and use</h2><p>${intro}</p><button type="button" class="responsible-guidance-button responsible-guidance-trigger" aria-haspopup="dialog">Read the guidance</button></div></aside>`;
      } else {
        this.innerHTML = `<div class="section callout"><p><strong>Responsible interpretation:</strong> Consider authority, disclosure and how the evidence informs the decision.</p><button type="button" class="responsible-guidance-button responsible-guidance-trigger" aria-haspopup="dialog">Read the shared guidance</button></div>`;
      }
      this.querySelector(".responsible-guidance-trigger").addEventListener("click", event => {
        event.preventDefault();
        const open = window.openModulePopup || window.openDrawer;
        if (typeof open === "function") open("responsible");
      });
    }
  }

  if (!customElements.get("responsible-guidance")) {
    customElements.define("responsible-guidance", ResponsibleGuidance);
  }
})(window);
