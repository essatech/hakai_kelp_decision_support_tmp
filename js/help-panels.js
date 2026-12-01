(function (window) {
  let lastTrigger = null;

  function ensureShell() {
    let overlay = document.getElementById("helpOverlay");
    let panel = document.getElementById("helpPanel");

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "helpOverlay";
      overlay.className = "help-overlay";
      overlay.addEventListener("click", closeHelpPanel);
      document.body.appendChild(overlay);
    }

    if (!panel) {
      panel = document.createElement("aside");
      panel.id = "helpPanel";
      panel.className = "help-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      panel.setAttribute("aria-labelledby", "helpPanelTitle");
      panel.setAttribute("aria-hidden", "true");
      panel.innerHTML = `
        <div class="help-panel-header">
          <h2 id="helpPanelTitle"></h2>
          <button type="button" class="help-panel-close" aria-label="Close help">×</button>
        </div>
        <div id="helpPanelContent" class="help-panel-content"></div>
      `;
      panel.querySelector(".help-panel-close").addEventListener("click", closeHelpPanel);
      document.body.appendChild(panel);
    }

    return { overlay, panel };
  }

  function openHelpPanel({ title, html, trigger } = {}) {
    const { overlay, panel } = ensureShell();
    const heading = panel.querySelector("#helpPanelTitle");
    const content = panel.querySelector("#helpPanelContent");

    lastTrigger = trigger || document.activeElement;
    heading.textContent = title || "More information";
    content.innerHTML = html || "";
    overlay.classList.add("show");
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("help-panel-lock");
    panel.querySelector(".help-panel-close").focus();
  }

  function closeHelpPanel() {
    const overlay = document.getElementById("helpOverlay");
    const panel = document.getElementById("helpPanel");
    overlay?.classList.remove("show");
    panel?.classList.remove("open");
    panel?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("help-panel-lock");

    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeHelpPanel();
    if (event.key === "Tab") {
      const panel = document.getElementById("helpPanel");
      if (!panel?.classList.contains("open")) return;
      const focusable = [...panel.querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
        .filter(element => !element.hasAttribute("disabled"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.openHelpPanel = openHelpPanel;
  window.closeHelpPanel = closeHelpPanel;
})(window);
