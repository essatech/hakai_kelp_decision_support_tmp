// This file contains reusable information about financial cost,
// technical capacity, logistics, and readiness.
//
// Keeping these definitions here allows the same legend to be used
// in guided pathways and module drawers.

const guidanceLabels = {
    recommendation: "",

    indicators: {
        cost: {
            symbol: "$",
            range: "$ / $$ / $$$",
            label: "Financial cost",
            description:
                "Direct financial costs associated with acquiring, collecting, processing, or analyzing the data.",
            levels: [
                {
                    symbol: "$",
                    label: "Lower",
                    text:
                        "Open or low-cost data and limited additional expenditures."
                },
                {
                    symbol: "$$",
                    label: "Moderate",
                    text:
                        "Some paid data, fieldwork, laboratory work, or contracted support may be required."
                },
                {
                    symbol: "$$$",
                    label: "Higher",
                    text:
                        "Commercial data, extensive field or laboratory work, or substantial specialist support may be required."
                }
            ]
        },

        capacity: {
            symbol: "⚙",
            range: "⚙ / ⚙⚙ / ⚙⚙⚙",
            label: "Technical capacity",
            description:
                "The technical skills, software, equipment, and specialist expertise needed to produce or use the information.",
            levels: [
                {
                    symbol: "⚙",
                    label: "Lower",
                    text:
                        "Basic data handling or standard GIS skills."
                },
                {
                    symbol: "⚙⚙",
                    label: "Moderate",
                    text:
                        "Specialized processing, interpretation, or quality-control skills."
                },
                {
                    symbol: "⚙⚙⚙",
                    label: "Higher",
                    text:
                        "Advanced remote-sensing, modelling, laboratory, or bioinformatics expertise."
                }
            ]
        },

        logistics: {
            symbol: "⇄",
            range: "⇄ / ⇄⇄ / ⇄⇄⇄",
            label: "Logistics",
            description:
                "The effort required for access, acquisition, fieldwork, coordination, processing, and implementation.",
            levels: [
                {
                    symbol: "⇄",
                    label: "Lower",
                    text:
                        "Existing data are readily accessible, with little or no field coordination."
                },
                {
                    symbol: "⇄⇄",
                    label: "Moderate",
                    text:
                        "Planned acquisition, coordination, or limited field effort is required."
                },
                {
                    symbol: "⇄⇄⇄",
                    label: "Higher",
                    text:
                        "Extensive field access, equipment, permitting, coordination, or processing is required."
                }
            ]
        },

        readiness: {
            symbol: "✓",
            range: "✕ / ✓* / ✓",
            label: "Method maturity",
            description:
                "How established the method is under its stated conditions; this does not certify local data availability or suitability.",
            levels: [
                {
                    symbol: "✕",
                    label: "Not operational",
                    text:
                        "Research-stage or not currently ready for routine use."
                },
                {
                    symbol: "✓*",
                    label: "Operational with constraints",
                    text:
                        "Can be used now, but important access, coverage, validation, or implementation constraints apply."
                },
                {
                    symbol: "✓",
                    label: "Operational",
                    text:
                        "Established and ready for routine use when its stated assumptions and limitations are met."
                }
            ]
        }
    }
};


/**
 * Escape text before inserting it into generated HTML.
 */
function escapeGuidanceHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}


/**
 * Generate the reusable indicator legend.
 *
 * The collapsed state shows only:
 * "What do the symbols mean?"
 *
 * The summary blocks and detailed definitions appear inside
 * the dropdown when it is expanded.
 */
function renderIndicatorLegendContent() {
    const indicators = Object.values(
        guidanceLabels.indicators
    );

    return `
        <p class="indicator-legend-note">
            A question mark (?) in any indicator means unassigned and needing review. These symbols provide qualitative, relative ratings for financial cost, technical capacity,
            logistics, and readiness. They are not precise cost estimates or guarantees of feasibility. Check the rating reference in each data card: using an existing processed layer can require much less effort than collecting or processing new observations. Readiness describes method maturity under stated conditions, not confirmed data availability, permission, or sufficiency for your decision.
        </p>
        <div class="indicator-legend-grid">
                    ${indicators.map(indicator => `
                        <section class="indicator-definition">
                            <h4>
                                ${escapeGuidanceHtml(indicator.label)}
                            </h4>

                            <p>
                                ${escapeGuidanceHtml(indicator.description)}
                            </p>

                            <dl>
                                ${indicator.levels.map(level => `
                                    <div class="indicator-level">
                                        <dt>
                                            <span class="indicator-level-symbol">
                                                ${escapeGuidanceHtml(level.symbol)}
                                            </span>

                                            <span class="indicator-level-label">
                                                ${escapeGuidanceHtml(level.label)}
                                            </span>
                                        </dt>

                                        <dd>
                                            ${escapeGuidanceHtml(level.text)}
                                        </dd>
                                    </div>
                                `).join("")}
                            </dl>
                        </section>
                    `).join("")}
        </div>
    `;
}

function renderIndicatorLegend({ context = "pathway" } = {}) {
    return `
        <div class="help-link-line indicator-legend--${escapeGuidanceHtml(context)}">
            <span class="help-question-icon" aria-hidden="true">?</span>
            <button type="button" class="help-text-link indicator-help-trigger" style="color:var(--grey)">
                What do the symbols mean?
            </button>
        </div>
    `;
}


/**
 * Custom HTML element used by the pathway template.
 *
 * Example:
 * <indicator-legend context="pathway"></indicator-legend>
 */
class IndicatorLegend extends HTMLElement {
    connectedCallback() {
        this.innerHTML = renderIndicatorLegend({
            context:
                this.getAttribute("context") ||
                "pathway"
        });
    }
}

if (!customElements.get("indicator-legend")) {
    customElements.define(
        "indicator-legend",
        IndicatorLegend
    );
}

window.renderIndicatorLegendContent = renderIndicatorLegendContent;

// The legend can be rendered either as a custom element on pathway pages or
// injected later as raw HTML inside a module drawer. Delegation makes the same
// trigger work in both locations.
document.addEventListener("click", event => {
    const trigger = event.target.closest(".indicator-help-trigger");
    if (!trigger || typeof window.openHelpPanel !== "function") return;

    window.openHelpPanel({
        title: "What do the symbols mean?",
        html: renderIndicatorLegendContent(),
        trigger
    });
});


/**
 * Apply short guidance labels to any elements that use
 * data-guidance-label or data-indicator attributes.
 */
function applyGuidanceLabels(root = document) {
    root
        .querySelectorAll(
            "[data-guidance-label='recommendation']"
        )
        .forEach(element => {
            element.textContent =
                guidanceLabels.recommendation;
        });

    root
        .querySelectorAll("[data-indicator]")
        .forEach(element => {
            const indicatorName =
                element.dataset.indicator;

            const indicator =
                guidanceLabels.indicators[
                indicatorName
                ];

            if (!indicator) {
                return;
            }

            element.textContent =
                indicator.symbol;

            element.setAttribute(
                "aria-label",
                indicator.label
            );

            element.setAttribute(
                "title",
                indicator.label
            );
        });
}


document.addEventListener(
    "DOMContentLoaded",
    () => {
        applyGuidanceLabels();
    }
);


// Make the definitions and renderer available to other scripts.
window.guidanceLabels = guidanceLabels;
window.renderIndicatorLegend =
    renderIndicatorLegend;
