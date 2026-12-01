// Question-specific pathway suggestions. Selections describe needs and observations,
// not certification of data quality, model validity, access or permissions.
(function (window) {
    "use strict";
    const content = window.kelpContent;
    const fieldSets = content.pathwayDataOptions;
    const profiles = {
        mspDistribution: { family: "distribution" }, harvestDistribution: { family: "distribution" },
        harvestBiomass: { family: "biomass" }, harvestChange: { family: "monitoring", focus: "harvest" },
        restorationMonitoring: { family: "monitoring", focus: "restoration" }, harvestFsc: { family: "fsc" },
        mspOverlapStressors: { family: "overlap" }, mspChangeRefugia: { family: "regional" },
        restorationOpportunity: { family: "restorationSite" }, aquacultureSiting: { family: "aquacultureSite" },
        aquacultureWildBedProximity: { family: "proximity" }, mspRepresentation: { family: "representation" },
        sharedChange: { family: "change" }, sharedConnectivity: { family: "connectivity" }
    };
    const arr = v => Array.isArray(v) ? v : v ? [v] : [];
    const unique = ids => [...new Set(arr(ids))];
    const esc = v => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
    const opts = (f, v) => typeof f.options === "function" ? f.options(v) : f.options;
    const fieldLabel = (f, v) => typeof f.label === "function" ? f.label(v) : f.label;
    const fieldsFor = key => fieldSets[profiles[key].family];
    const names = content.canopySourceLabels;
    const title = id => content.getModule(id)?.title || id;
    const titles = ids => unique(ids).map(title).join("; ");
    const sourceIds = (v, candidates = ["landsat", "planet", "drone", "aco"]) => names[v.source] ? [v.source] : v.source === "not_used" ? [] : candidates;
    const sourceName = v => names[v.source] || "Canopy source options";
    function clean(key, values) {
        const out = {};
        for (const f of fieldsFor(key)) {
            const choices = opts(f, { ...values, ...out });
            out[f.id] = choices.some(o => o[0] === values[f.id]) ? values[f.id] : choices[0][0];
        }
        return out;
    }
    function resolve(profileKey, raw = {}) {
        const key = profiles[profileKey] ? profileKey : "mspDistribution";
        const v = clean(key, raw), family = profiles[key].family;
        const r = {
            labels: { metric: "Surface-canopy extent", data: sourceName(v), analysis: "Spatial summaries and comparisons", output: "Kelp distribution map and measurements" },
            ids: { metric: ["extentAny"], data: sourceIds(v), analysis: ["status"], output: ["distributionMap"] },
            state: "conditional", notes: [], sourceKeys: []
        };
        const i = r.ids, l = r.labels;
        const note = s => { if (s && !r.notes.includes(s)) r.notes.push(s); };
        // An explicit input gap highlights the plan; possible later products remain in Also consider.
        const plan = () => { i.output = ["monitoringPlanBrief"]; r.state = "gap"; };
        const fine = ["drone", "aco"].includes(v.source);
        const unknownSource = !names[v.source];
        const mapPeriod = () => {
            if (v.period === "historical") {
                i.data.push("historicalKelpEvidence");
                l.data += " + historical kelp observations";
                note("Use observations dated to the period of interest; a historical distribution map is not a change estimate.");
            } else if (v.period === "chosen") {
                l.data += " from the selected year or season";
                note("Select observations for the year or season the result should represent.");
            } else if (v.period === "recent") note("Report the actual observation dates represented by the result.");
        };
        // This helper is used only by pages that explicitly ask about temporal patterns.
        const temporal = (record, persistence = false) => {
            if (record === "snapshot") {
                i.analysis = ["status"];
                l.analysis = "Summarize the observed period";
                l.output = "Observed kelp values and survey coverage";
                i.output = ["distributionMap"];
                note("One period describes observed conditions; repeat observations are needed to assess change or persistence.");
            } else if (record === "two") {
                i.analysis = ["trend"];
                l.analysis = "Compare the two observation periods";
                i.output = ["statusTrendReport"];
                l.output = persistence ? "Detections across two periods and any supported difference" : "Two-period differences and uncertainty";
                note("Two periods describe a difference, not a sustained trend or its cause.");
            } else {
                i.analysis = ["trend"];
                l.analysis = persistence ? "Assess repeated detection and temporal patterns" : "Assess change and temporal patterns";
                i.output = ["statusTrendReport"];
                l.output = persistence ? "Repeated-detection summary and observed change" : "Observed change and uncertainty";
                if (record === "none") { plan(); l.output = "Monitoring plan for a future change assessment"; }
                // Not sure retains this possible route; requirements stay in the cards.
                if (record === "series") note("Choose a comparison or model supported by the observation record; repeated dates alone do not establish a trend.");
            }
        };

        if (family === "distribution") {
            if (v.focus === "species" || v.focus === "presence") {
                const presence = v.focus === "presence";
                i.metric = [presence ? "speciesPresence" : "speciesExtent"];
                i.data = sourceIds(v, ["drone", "aco", "field"]);
                i.data.push("field");
                if (presence) i.data.push("eDNA");
                l.metric = presence ? "Species presence / absence" : "Species-specific canopy extent";
                l.data = presence ? "Species-identification observations and mapping context" : "Species-capable mapping and field observations";
                if (!fine && !unknownSource) note("The selected satellite canopy product supplies context; species identity needs additional observations.");
            } else if (v.focus === "fringing") {
                i.data = sourceIds(v, ["drone", "aco", "field"]); i.data.push("field");
                l.metric = "Surface-canopy extent of small or fringing beds";
                l.data = "Fine-resolution canopy observations and local field checks";
                note("Check that the observations resolve the beds of interest; pixel size alone does not establish detectability.");
            } else if (v.focus === "patches") {
                i.metric = ["patchiness", "extentAny"];
                i.analysis = ["fragmentationAnalysis"];
                i.data = sourceIds(v, ["drone", "aco", "planet"]);
                i.output = ["distributionMap"];
                l.metric = "Canopy edge-to-area ratio and canopy extent";
                l.analysis = "Describe mapped canopy configuration";
                l.output = "Canopy configuration map and ratio summary";
                if (v.source === "landsat") { i.data.push("drone", "aco"); note("Fine-scale canopy edges need finer observations than the Landsat canopy record."); }
            } else if (v.focus === "unsure") {
                l.metric = "Explore combined-canopy and species-level mapping";
                i.metric = ["extentAny", "speciesExtent", "speciesPresence"];
            }
            mapPeriod();
            r.sourceKeys = ["processing", "analysis"];
            // Intentionally no temporal-report branch on a distribution question.
        } else if (family === "representation") {
            const occupancy = v.denominator === "occupancy", species = v.denominator === "species";
            i.metric = species ? ["speciesExtent", "extentAny"] : ["extentAny"];
            i.data.push("stressorData"); i.analysis = ["overlapAnalysis"]; i.output = ["representation"];
            l.metric = occupancy ? "Mapped kelp / protected-area assessment area (%)" : species ? "Regional mapped-kelp representation, by species (%)" : "Kelp inside protected areas / regional mapped kelp (%)";
            l.data = sourceName(v) + " + protected-area boundaries and dates";
            l.analysis = occupancy ? "Calculate protected-area occupancy" : "Calculate regional kelp representation";
            l.output = "Protected-area kelp map and percentage summary";
            if (species) { i.data.push("field"); if (unknownSource) i.data.push("drone", "aco"); note("Species-specific reporting needs species-capable observations."); }
            if (v.denominator === "unsure") { l.metric = "Explore representation and protected-area occupancy"; l.analysis = "Choose and state the percentage denominator"; }
            mapPeriod();
            note("Representation is not protection effectiveness; keep kelp changes separate from boundary changes.");
            r.sourceKeys = ["reporting"];
        } else if (family === "change" || family === "regional") {
            const persistence = family === "regional" && ["persistence", "both"].includes(v.focus);
            if (persistence) { i.metric = v.focus === "persistence" ? ["persistence"] : ["extentAny", "persistence"]; l.metric = v.focus === "persistence" ? "Persistence of kelp detections" : "Canopy extent and persistence"; }
            temporal(v.record, persistence);
            if (persistence && v.record === "snapshot") {
                i.analysis = ["trend"]; plan();
                l.analysis = "Plan a repeated-detection assessment"; l.output = "Plan for the repeat observations needed to assess persistence";
            }
            if (family === "change" && ["long", "both"].includes(v.period)) {
                i.data.push("historicalKelpEvidence"); l.data += " + historical context";
            }
            if (family === "change" && v.period === "both") note("Use explicit recent and historical windows; the user chooses the comparison periods.");
            if (persistence) note("Use valid comparable observation periods; missing surveys are not non-detections.");
            r.sourceKeys = ["reporting", "analysis"];
        } else if (family === "monitoring") {
            const action = profiles[key].focus === "harvest" ? "harvest" : "restoration";
            i.data.push("pastInterventions");
            l.data += " + dated " + action + " records";
            if (v.outcome === "density") { i.metric = ["density", "extentAny"]; i.data.push("field"); l.metric = "Kelp density and canopy extent"; }
            if (v.outcome === "grazing") { i.metric = ["extentAny", "density"]; i.data.push("field", "environmentalData"); l.metric = "Kelp extent/density alongside grazer observations"; }
            if (v.outcome === "bryozoans") { i.metric = ["bryozoanCover", "extentAny"]; i.data.push("field"); l.metric = "Bryozoan cover and canopy extent"; }
            temporal(v.design);
            if (v.design === "baci") {
                i.analysis = ["pressureResponseAnalysis", "trend"];
                i.output = ["cumulativeAssessment", "statusTrendReport"];
                l.analysis = "Evaluate intervention-site change against untreated-site change";
                l.output = "Comparison of changes at intervention and untreated sites";
                note("Before/after observations at both site types provide a possible BACI route; use the design requirements in the analysis card.");
            } else if (v.design === "snapshot") {
                l.analysis = "Summarize the selected response at one period";
                l.output = "Observed kelp values; repeat observations needed to assess recovery";
            }
            if (["two", "series"].includes(v.design)) note("Track observed recovery against a stated baseline or target; change alone does not establish the intervention’s contribution.");
            if (["density", "grazing", "bryozoans"].includes(v.outcome)) l.data += " + field observations of the selected response";
            r.sourceKeys = ["monitoring"];
        } else if (family === "biomass") {
            r.sourceKeys = ["planning"];
            if (v.purpose === "quality") {
                const visible = v.method === "quality_visible", roe = v.method === "quality_roe";
                i.metric = visible ? ["kelpConsumptionQuality", "bryozoanCover"] : ["kelpConsumptionQuality"];
                i.data = visible ? ["drone", "field", "nationKnowledge"] : ["field", "nationKnowledge"];
                i.analysis = []; i.output = ["harvestRecommendation"];
                l.metric = visible ? "Visible consumption-quality characteristics" : title("kelpConsumptionQuality");
                l.data = visible ? "Drone imagery and field/harvester observations" : roe ? "Current egg/kelp observations and harvester assessments" : "Field and harvester observations";
                l.analysis = "Summarize separate observations against intended-use criteria";
                l.output = roe ? "Roe-on-kelp evidence brief" : "Consumption-quality evidence brief";
                if (v.evidence === "none") { plan(); l.output = "Plan for quality observations and intended-use criteria"; }
                if (visible) note("Imagery can support visible attributes where the method allows; taste and texture need field or harvester observations.");
                if (roe) { note("Historical spawning records do not establish current eggs or quality."); r.sourceKeys.push("spawn"); }
                note("Quality observations do not establish food safety or harvest authorization.");
            } else if (v.purpose === "unsure") {
                i.metric = ["biomass", "harvestableBiomass", "kelpConsumptionQuality"];
                i.data = ["field", "fieldBiomass", "nationKnowledge"];
                i.analysis = ["biomassRelationship"]; i.output = ["biomassSummary", "harvestRecommendation"];
                l.metric = "Explore quantity, food quality and harvest criteria";
                l.data = "Field measurements and Nation/harvester-defined criteria";
                l.analysis = "Choose whether a quantity estimate is needed";
                l.output = "Quantity summary or intended-use evidence brief";
            } else {
                const model = v.method.startsWith("model_"), eligible = v.purpose === "eligible";
                const source = model ? v.method.slice(6) : null;
                i.metric = eligible ? ["harvestableBiomass", "biomass", "kelpConsumptionQuality"] : ["biomass"];
                i.data = model ? [source, "fieldBiomass"] : ["fieldBiomass"];
                if (v.method === "unsure") i.data = ["fieldBiomass", "drone", "aco", "planet", "landsat"];
                if (eligible) i.data.push("field", "nationKnowledge");
                i.analysis = ["biomassRelationship"]; i.output = eligible ? ["biomassSummary", "harvestRecommendation"] : ["biomassSummary"];
                l.metric = eligible ? "Biomass meeting explicit harvest criteria" : "Standing biomass in stated mass units and plant parts";
                l.data = model ? names[source] + " + field mass/calibration observations" : "Field biomass measurements";
                if (eligible) l.data += " + harvest criteria and relevant quality observations";
                l.analysis = model ? "Estimate biomass using a supported calibrated model" : "Estimate biomass using an estimator suited to the field design";
                if (v.method === "unsure") { l.analysis = "Explore field-based and calibrated-model estimation"; l.data = "Field measurements and possible mapped predictors"; }
                l.output = eligible ? "Standing stock and supported amount meeting criteria" : "Biomass estimate and uncertainty";
                if (v.evidence === "none") { plan(); l.output = "Plan for the observations needed to estimate biomass"; }
                else if (v.evidence === "imagery") note("Canopy imagery alone does not provide biomass; the model route needs field calibration and validation.");
                else if (v.evidence === "dimensions") note("Converting counts or dimensions to mass needs a supported size–mass relationship.");
                if (eligible && ["criteria", "mass", "estimate", "paired", "imagery"].includes(v.evidence)) {
                    l.output = ["mass", "estimate", "paired", "imagery"].includes(v.evidence) ? "Biomass inputs or estimates; harvest criteria still to apply" : "Harvest criteria and quality evidence; biomass observations still needed";
                }
                if (v.evidence === "imagery") { plan(); l.output = "Plan for field calibration before biomass estimation"; }
                if (eligible && v.evidence === "criteria") { plan(); i.output.push("harvestRecommendation"); }
                if (v.evidence === "dimensions") l.output = "Biomass estimate after checking the size–mass relationship";
                note(eligible ? "Apply criteria only where observations support the relevant amount; eligible biomass is not a quota or authorization." : "An available estimate or model still needs the checks described in the analysis card.");
            }
        } else if (family === "overlap") {
            i.metric = ["spatialProximity"]; i.data.push("stressorData");
            i.analysis = ["overlapAnalysis"]; i.output = ["representation"];
            const feature = { uses: "human uses and activity areas", protection: "protected-area boundaries", pressures: "potential pressure layers", all: "uses, protection and potential pressures" }[v.features] || "selected mapped features";
            l.data = sourceName(v) + " + " + feature;
            l.metric = v.result === "percent" ? "Kelp/feature intersection as a share of mapped kelp (%)" : v.result === "area" ? "Mapped intersection area" : "Mapped kelp/feature intersections";
            l.analysis = v.result === "percent" ? "Calculate overlap using an explicit kelp-area denominator" : "Calculate mapped intersections";
            l.output = v.result === "map" ? "Overlap map and coverage" : "Overlap map and spatial summary";
            note("Mapped overlap does not establish exposure or effects; protection boundaries are designations, not stressors.");
            r.sourceKeys = ["analysis"];
        } else if (family === "proximity") {
            i.metric = ["spatialProximity"]; i.analysis = ["overlapAnalysis"]; i.output = ["representation"];
            i.data.push("stressorData"); l.data += " + proposed footprint boundaries";
            l.metric = v.focus === "distance" ? "Distance from the proposed footprint to mapped kelp" : v.focus === "buffers" ? "Mapped overlap under stated buffer distances" : "Footprint/kelp intersection";
            l.analysis = v.focus === "distance" ? "Measure a defined footprint-to-kelp distance" : v.focus === "buffers" ? "Compare explicit buffer scenarios" : "Calculate mapped intersection";
            l.output = "Spatial relationship map and summary";
            if (["footprint", "kelp", "none"].includes(v.geometry)) { plan(); l.output = "Plan to obtain the boundaries needed for the comparison"; }
            note("State the distance rule and positional uncertainty. Buffers are scenarios, not universally safe setbacks.");
            r.sourceKeys = ["processing"];
        } else if (family === "restorationSite" || family === "aquacultureSite") {
            const restoration = family === "restorationSite";
            i.metric = restoration ? ["extentAny", "persistence"] : ["spatialProximity", "extentAny"];
            i.data.push("historicalKelpEvidence", "environmentalData");
            i.analysis = ["siteSuitabilityScreening"]; i.output = ["candidateSiteMap"];
            l.metric = restoration ? "Current/historical kelp extent and persistence where supported" : "Kelp distribution and proposed-area spatial relationships";
            l.data += " + habitat and historical context";
            l.analysis = restoration ? "Screen restoration opportunities and compare candidates" : "Screen proposed aquaculture areas and compare candidates";
            l.output = "Candidate-area comparison and remaining evidence needs";
            if (restoration) {
                if (v.focus === "grazing") { i.metric.push("density"); i.data.push("field"); l.data += " + grazer and kelp observations"; }
                if (v.focus === "pressures") { i.data.push("stressorData"); l.data += " + mapped activities and potential pressures"; }
                if (v.focus === "bryozoans") { i.metric.push("bryozoanCover"); i.data.push("field"); l.data += " + field encrustation observations"; }
                if (["current", "both"].includes(v.evidence)) i.data.push("field");
                if (v.evidence === "history") { i.output.push("monitoringPlanBrief"); l.output = "Candidate comparison from historical context; current-site checks needed"; }
            } else {
                i.data.push("stressorData");
                if (["field", "both"].includes(v.evidence)) i.data.push("field");
                if (v.stage === "compare") l.analysis = "Compare candidates against explicit criteria";
                if (v.stage === "design") { i.output = ["monitoringPlanBrief", "candidateSiteMap"]; l.output = "Site-assessment plan linked to the candidate comparison"; }
            }
            if (v.evidence === "none") { plan(); l.output = "Plan for the site information needed to compare candidates"; }
            note("A screen or shortlist does not establish final suitability or authorization; historical kelp does not establish current conditions.");
            r.sourceKeys = ["planning", "monitoring"];
        } else if (family === "fsc") {
            i.data.push("nationKnowledge"); i.output = ["harvestRecommendation"];
            l.output = "Evidence brief for Nation-led planning";
            if (v.focus === "kelp") {
                i.metric = ["biomass"]; i.data.push("fieldBiomass"); i.analysis = ["biomassRelationship"];
                l.metric = "Standing biomass where mass evidence supports it"; l.data += " + field mass measurements"; l.analysis = "Summarize supported standing-stock evidence";
            } else if (v.focus === "spawn") {
                i.metric = ["kelpConsumptionQuality", "spatialProximity"]; i.data.push("field"); i.analysis = [];
                l.metric = "Roe-on-kelp characteristics and mapped spawning context";
                l.data = "Dated spawning records, field/harvester observations and authorized context";
                l.analysis = "Summarize spawning and intended-use observations";
            } else if (v.focus === "uses") {
                i.metric = ["spatialProximity"]; i.data.push("pastInterventions", "stressorData"); i.analysis = ["overlapAnalysis"];
                l.metric = "Mapped kelp/use overlap"; l.data += " + authorized use-area and harvest records"; l.analysis = "Calculate spatial overlap for the planning question";
            } else {
                i.metric = ["biomass", "kelpConsumptionQuality", "spatialProximity"]; i.data.push("field");
                i.analysis = []; l.metric = "Explore quantity, roe-on-kelp and spatial-use questions"; l.analysis = "Choose the evidence needed for the planning question";
            }
            if (["season", "today"].includes(v.timing)) { i.data.push("field"); l.data += " + observations for the relevant season/current conditions"; }
            if (v.timing === "today") note("Historical records and this guide do not establish current local availability; obtain current observations.");
            if (v.timing === "history") note("Keep historical spawning evidence separate from current egg coverage or consumption quality.");
            note("Evidence does not determine FSC sufficiency, priority, access or authorization. Follow Nation-defined use and disclosure arrangements.");
            r.sourceKeys = [v.focus === "spawn" ? "spawn" : "planning"];
        } else if (family === "connectivity") {
            i.output = ["connectivitySummary"];
            l.output = "Connectivity evidence and uncertainty";
            if (v.evidence === "dispersal") {
                i.metric = ["predictedPropaguleExchange"]; i.data.push("environmentalData", "field"); i.analysis = ["dispersalModel"];
                l.metric = "Potential propagule transport"; l.data = "Current fields, source-bed locations and biological observations"; l.analysis = "Model potential transport under explicit assumptions";
                if (["currents", "sources", "none"].includes(v.coverage)) { plan(); l.output = "Plan to obtain the missing transport-model inputs"; }
            } else if (v.evidence === "genetic") {
                i.metric = ["geneticConnectivityMetric"]; i.data = ["populationGenetics", "field", "nationKnowledge"]; i.analysis = ["geneticConnectivityAnalysis"];
                l.metric = "Population-genetic indicators"; l.data = "Genetic records or tissue samples and sampling metadata"; l.analysis = "Analyze population genetic patterns";
                if (["samples", "none"].includes(v.coverage)) { plan(); l.output = v.coverage === "samples" ? "Plan for laboratory and genetic analysis of the samples" : "Plan for genetic sampling and analysis"; }
            } else if (v.evidence === "structure") {
                i.metric = ["spatialProximity", "patchiness"]; i.analysis = ["overlapAnalysis", "fragmentationAnalysis"];
                l.metric = "Bed spacing and canopy edge-to-area ratio"; l.analysis = "Describe mapped configuration and spacing";
                if (v.coverage === "maps_field") i.data.push("field");
                if (v.coverage === "none") { plan(); l.output = "Plan for the bed maps needed to describe configuration"; }
            } else {
                i.metric = ["spatialProximity", "predictedPropaguleExchange", "geneticConnectivityMetric"];
                i.data = ["field", "environmentalData", "populationGenetics"];
                i.analysis = ["overlapAnalysis", "dispersalModel", "geneticConnectivityAnalysis"];
                l.metric = "Explore spatial, transport and genetic evidence";
                l.data = "Different observations are needed for each connectivity question";
                l.analysis = "Choose the connectivity mechanism of interest";
            }
            note("Mapped proximity, potential transport and genetic patterns answer different questions; none alone establishes recruitment or suitable seed stock.");
            r.sourceKeys = ["monitoring"];
        }
        for (const kind of Object.keys(i)) i[kind] = unique(i[kind]);
        r.note = r.notes.join(" ");
        r.shortNote = r.notes[0] || "Requirements and interpretation are in the module cards.";
        return r;
    }

    // Keep all configured options in Also consider; selections change highlights only.
    for (const key of Object.keys(profiles)) {
        const kinds = { metric: new Set(), data: new Set(), analysis: new Set(), output: new Set() };
        const fields = fieldsFor(key);
        function visit(n, values) {
            if (n === fields.length) {
                const result = resolve(key, values);
                for (const kind of Object.keys(kinds)) for (const id of result.ids[kind]) {
                    if (content.getModule(id)) kinds[kind].add(id);
                    else console.warn("Missing pathway module:", id);
                }
                return;
            }
            for (const [value] of opts(fields[n], values)) visit(n + 1, { ...values, [fields[n].id]: value });
        }
        visit(0, {});
        const config = content.getPageConfig(key), initial = resolve(key, {});
        config.page.recommended = { ...initial.labels };
        for (const group of config.moduleGroups) {
            group.modules = unique([...(group.modules || []), ...kinds[group.kind]]);
            if (group.kind === "data") group.modules = unique([...group.modules, "nationKnowledge"]);
            group.recommended = initial.ids[group.kind][0] || group.modules[0];
            group.adaptive = false;
        }
    }

    class DataFitness extends HTMLElement {
        connectedCallback() {
            if (this.dataset.ready) return;
            this.dataset.ready = "true";
            this.profileKey = profiles[this.getAttribute("profile")] ? this.getAttribute("profile") : "mspDistribution";
            this.fields = fieldsFor(this.profileKey);
            const values = clean(this.profileKey, {}), prefix = "fit-" + this.profileKey;
            this.innerHTML = `<section class="fit-section" aria-labelledby="${prefix}-heading"><div class="eyebrow" id="${prefix}-heading">Tailor the pathway</div><div class="fit-panel"><div class="fit-grid">${this.fields.map(f => `<div><label class="fit-label" for="${prefix}-${f.id}">${esc(fieldLabel(f, values))}</label><select id="${prefix}-${f.id}" data-fit-field="${f.id}">${opts(f, values).map(([value, label]) => `<option value="${esc(value)}">${esc(label)}</option>`).join("")}</select></div>`).join("")}</div></div></section>`;
            this.querySelectorAll("select").forEach(select => select.addEventListener("change", () => this.updateFit()));
            this.updateFit();
            queueMicrotask(() => { if (this.isConnected) this.updateFit(); });
        }
        currentValues() {
            return clean(this.profileKey, Object.fromEntries([...this.querySelectorAll("select")].map(select => [select.dataset.fitField, select.value])));
        }
        updateFit() {
            const values = this.currentValues();
            for (const f of this.fields) {
                const select = this.querySelector(`[data-fit-field="${f.id}"]`), choices = opts(f, values);
                const label = this.querySelector(`label[for="${select.id}"]`);
                if (label) label.textContent = fieldLabel(f, values);
                if ([...select.options].map(o => o.value).join("|") !== choices.map(o => o[0]).join("|")) select.innerHTML = choices.map(([value, text]) => `<option value="${esc(value)}">${esc(text)}</option>`).join("");
                select.value = values[f.id]; select.disabled = choices.length < 2;
                select.title = select.selectedOptions[0]?.textContent || "";
            }
            const result = resolve(this.profileKey, values), summary = document.getElementById("pathwayInterpretation");
            if (summary) {
                summary.innerHTML = `<button type="button" class="btn responsible-pathway-button" aria-haspopup="dialog" style="background:var(--gold-bg);color:var(--ink);border:1px solid var(--gold)">Responsible interpretation and use</button>`;
                summary.querySelector("button").addEventListener("click", () => {
                    const open = window.openModulePopup || window.openDrawer;
                    if (typeof open === "function") open("responsible");
                });
            }
            const status = document.getElementById("pathwayStatus");
            if (status) { status.hidden = result.state !== "gap"; status.textContent = result.state === "gap" ? "Next step: obtain the observations needed for this pathway." : ""; }
            this.dispatchEvent(new CustomEvent("data-fitness-change", { bubbles: true, detail: { profileKey: this.profileKey, values, recommended: result.labels, recommendedModules: result.ids, state: result.state } }));
        }
    }
    if (!customElements.get("data-fitness")) customElements.define("data-fitness", DataFitness);
    window.kelpSuitabilityProfiles = profiles;
    window.kelpSuitabilityFieldSets = fieldSets;
    window.kelpSuitabilityResolve = resolve;
    window.kelpSuitabilityOptions = opts;
    window.kelpSuitabilityFieldVisible = () => true;
})(window);
