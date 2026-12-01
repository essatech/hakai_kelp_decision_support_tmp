// Metric, data, analysis and output modules, plus shared reference URLs.
// Source-specific data, analysis and output detail restored. Metric source blocks are unchanged.
(function (window) {
  "use strict";
  const modules = {
    "extentAny": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "straighten",
      "title": "Any-species canopy extent",
      "summary": "Area of visible surface canopy, combining kelp species.",
      "metricOption": "combined",
      "body": `<p><strong class="eyebrow">Definition:</strong> The mapped area of surface-canopy kelp, reported in m² or hectares for a stated observation period.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Mapping the overall surface-canopy footprint without separating kelp species.</li><li>Reporting how much mapped canopy occurs within management units or protected areas.</li><li>Tracking canopy gains and losses through time using comparable observations.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Classified kelp observations within a defined, surveyed area.</p>
<p><strong class="eyebrow">Data requirements:</strong> Georeferenced observations and a consistent rule for defining canopy and selecting dates.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Landsat-derived canopy maps</li><li>PlanetScope-derived canopy maps</li><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> State whether the result is a single observation, annual maximum or another summary. Tides, currents, season, data masks and processing affect mapped area. Report missing coverage separately. Canopy area does not directly measure biomass, species composition or ecological condition.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="persistence" data-guidance-module="persistence" aria-haspopup="dialog">Persistence</button></li><li><button type="button" class="module-reference-link" data-module-link="patchiness" data-guidance-module="patchiness" aria-haspopup="dialog">Kelp bed patchiness</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.3389/fenvs.2024.1338483" target="_blank" rel="noopener noreferrer">Timmer et al. (2024), BC</a></p>`
    },
    "speciesPresence": {
      "kind": "metric",
      "tag": "Metric",
      "title": "Species presence / absence",
      "icon": "check_box",
      "summary": "Detection or non-detection of a specified kelp species.",
      "metricOption": "specific",
      "body": `<p><strong class="eyebrow">Definition:</strong> Whether a specified kelp species was detected in a defined sampling unit and observation period.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Documenting where particular canopy-forming kelp species have been detected.</li><li>Investigating apparent colonization or local loss using repeated, suitable surveys.</li><li>Identifying where species verification is needed before species-specific planning.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Species-identified observations.</p>
<p><strong class="eyebrow">Data requirements:</strong> An identification method suited to the species, with survey effort and detection conditions recorded.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field observations</li><li>Environmental DNA</li><li>Nation-held knowledge and stewardship observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> Non-detection does not establish absence. Check identification errors and survey coverage. The combined-species satellite products described here cannot establish species identity. eDNA can support detection, but transported DNA does not delineate a local bed.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="speciesExtent" data-guidance-module="speciesExtent" aria-haspopup="dialog">Species-specific extent</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf" target="_blank" rel="noopener noreferrer">MaPP field methods</a></p>`
    },
    "speciesExtent": {
      "kind": "metric",
      "tag": "Metric",
      "title": "Species-specific extent",
      "summary": "Area of visible surface canopy identified by kelp species.",
      "metricOption": "specific",
      "body": `<p><strong class="eyebrow">Definition:</strong> The mapped surface-canopy area of each identified kelp species, in m² or hectares for a stated period.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Quantifying the mapped canopy area of bull kelp and giant kelp separately.</li><li>Tracking species-specific gains, losses and distribution shifts through time.</li><li>Comparing species representation within protected areas, management units or proposed project areas.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Canopy boundaries classified by species.</p>
<p><strong class="eyebrow">Data requirements:</strong> Species-capable mapping, validation and comparable survey conditions.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field observations</li><li>Nation-held knowledge and stewardship observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> Species differ in morphology and detectability. Document uncertain classifications, missing coverage and survey conditions. Combined-species satellite canopy maps and eDNA detections alone cannot supply species-specific boundaries.</p>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.3389/fenvs.2024.1338483" target="_blank" rel="noopener noreferrer">Timmer et al. (2024), BC</a></p>`,
      "icon": "straighten"
    },
    "density": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "scatter_plot",
      "title": "Kelp density",
      "summary": "Kelp counts per unit surveyed area.",
      "body": `<p><strong class="eyebrow">Definition:</strong> The number of kelp individuals or specified structures per m². State whether counts represent holdfasts, bull-kelp bulbs, stipes or giant-kelp fronds.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Measuring local abundance where individual plants or specified structures can be counted.</li><li>Monitoring changes at restoration sites or harvested and comparison beds.</li><li>Supporting biomass estimates when counts are paired with suitable size or mass measurements.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Counts within a measured sampling area.</p>
<p><strong class="eyebrow">Data requirements:</strong> A consistent counting unit, sampling design, surveyed area and season.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> Structures are not interchangeable with individuals; several fronds may belong to one giant-kelp plant. Imagery is suitable only where the counting unit can be resolved and validated. A canopy-area product is not a density estimate. Counts require an appropriate mass conversion to estimate biomass.</p>
<p><strong class="eyebrow">References:</strong> <a href="https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf" target="_blank" rel="noopener noreferrer">MaPP counting methods</a></p>`
    },
    "biomass": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "scale",
      "title": "Kelp biomass",
      "summary": "Wet or dry mass of kelp in a defined area.",
      "body": `<p><strong class="eyebrow">Definition:</strong> Measured or estimated kelp mass, reported as a total or mass per unit area. Specify wet or dry mass and the plant parts included.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Estimating how much standing kelp mass is present within a defined survey area.</li><li>Comparing abundance among sites or periods using consistent mass units and plant parts.</li><li>Providing a standing-stock estimate for harvest review or monitoring.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Field mass measurements, or a validated relationship between mass and suitable mapped predictors.</p>
<p><strong class="eyebrow">Data requirements:</strong> Representative sampling or paired calibration data, with an appropriate estimator and uncertainty.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Landsat-derived canopy maps</li><li>PlanetScope-derived canopy maps</li><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field biomass measurements</li><li>Field observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> KelpExplorer canopy maps are possible model inputs; they do not directly provide biomass. Relationships vary with species, season, site and sensor. Validate transfer and show unsupported areas. Standing stock alone does not establish allowable harvest.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="harvestableBiomass" data-guidance-module="harvestableBiomass" aria-haspopup="dialog">Harvestable biomass</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.1002/eap.1484" target="_blank" rel="noopener noreferrer">Krumhansl et al. (2017), Central Coast BC</a></p>`
    },
    "harvestableBiomass": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "scale",
      "title": "Harvestable biomass",
      "summary": "Estimated kelp mass meeting the stated harvest criteria.",
      "body": `<p><strong class="eyebrow">Definition:</strong> The portion of standing biomass meeting explicit criteria for the proposed harvest, including species, plant parts, condition, season and authorized area.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Estimating the portion of standing stock meeting the criteria for a particular harvest proposal.</li><li>Comparing proposals with different species, plant parts, seasons or eligible areas.</li><li>Documenting biomass excluded for ecological constraints, access or priority uses, including roe on kelp.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> A biomass estimate and documented ecological, practical and governance criteria.</p>
<p><strong class="eyebrow">Data requirements:</strong> Suitable biomass evidence, consumption-quality observations where relevant, and Nation-defined priorities and constraints.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Landsat-derived canopy maps</li><li>PlanetScope-derived canopy maps</li><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field biomass measurements</li><li>Field observations</li><li>Past interventions (harvest, restoration, and other known events)</li><li>Nation-held knowledge and stewardship observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> KelpExplorer supplies canopy context, not harvestable mass. State which constraints are applied and avoid counting excluded biomass. Consider kelp needed for herring spawning and roe-on-kelp uses. Eligible mass is not a sustainable quota or authorization to harvest.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="kelpConsumptionQuality" data-guidance-module="kelpConsumptionQuality" aria-haspopup="dialog">Quality for consumption</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.1002/eap.1484" target="_blank" rel="noopener noreferrer">Central Coast harvest study</a>, <a href="https://doi.org/10.1002/pan3.70049" target="_blank" rel="noopener noreferrer">BC kelp and spawn-on-kelp context</a></p>`
    },
    "persistence": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "history",
      "title": "Persistence",
      "summary": "Frequency of kelp detection across comparable observation periods.",
      "body": `<p><strong class="eyebrow">Definition:</strong> The proportion of valid observation periods in which kelp was detected within a defined spatial unit, using a stated detection rule.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Distinguishing consistently detected canopy from intermittent detections over the observed period.</li><li>Providing historical context for restoration, harvest and protection planning.</li><li>Identifying where a recent canopy loss differs from a record of repeated detections.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Repeated kelp detections and valid surveyed non-detections.</p>
<p><strong class="eyebrow">Data requirements:</strong> Comparable observations, a defined time unit and spatial unit, and valid-observation counts.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Landsat-derived canopy maps</li><li>PlanetScope-derived canopy maps</li><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Repeated field observations</li><li>Historical kelp observations</li><li>Environmental and oceanographic data</li><li>Past interventions (harvest, restoration, and other known events)</li><li>Nation-held knowledge and stewardship observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> Exclude unobserved periods from the denominator and report them. Two detections in two surveys provide less evidence than twenty in twenty. Survey effort, season and processing can mimic change. Presence in a large unit can shift among patches; annual canopy presence does not imply survival of the same plants. Historical persistence is not future resilience.</p>
<p><strong class="eyebrow">References:</strong> <a href="https://dnr.wa.gov/aquatics/aquatic-science/nearshore-habitat-program/kelp-monitoring" target="_blank" rel="noopener noreferrer">Washington monitoring methods</a>, <a href="https://doi.org/10.1038/s43247-025-03134-y" target="_blank" rel="noopener noreferrer">California canopy-persistence study</a></p>`
    },
    "geneticConnectivityMetric": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "genetics",
      "title": "Genetic connectivity indicators",
      "summary": "Genetic evidence of similarity, differentiation or exchange among populations.",
      "body": `<p><strong class="eyebrow">Definition:</strong> Population-genetic measures, such as genetic differentiation, used to investigate connections among sampled kelp populations.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Describing genetic similarity and differentiation among sampled kelp populations.</li><li>Testing whether mapped proximity or predicted transport agrees with genetic patterns.</li><li>Informing further investigation of restoration or aquaculture source populations alongside environmental evidence.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Genetic variation in tissue samples from multiple individuals and locations.</p>
<p><strong class="eyebrow">Data requirements:</strong> Representative samples, suitable markers, laboratory quality control and population-genetic analysis.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>None directly</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Population genetics</li><li>Environmental and oceanographic data</li><li>Field observations</li><li>Nation-held knowledge and stewardship observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> Patterns can reflect historical and contemporary processes. Genetic similarity does not directly measure current spore supply, recruitment or recovery potential, and does not by itself justify moving seed stock. KelpExplorer maps provide spatial context only.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="predictedPropaguleExchange" data-guidance-module="predictedPropaguleExchange" aria-haspopup="dialog">Predicted propagule exchange</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.1016/j.cub.2024.12.025" target="_blank" rel="noopener noreferrer">Bemmels et al. (2025), BC/WA</a></p>`
    },
    "spatialProximity": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "near_me",
      "title": "Spatial proximity and overlap",
      "summary": "Distance or mapped intersection between kelp and another feature.",
      "body": `<p><strong class="eyebrow">Definition:</strong> Distance in metres, intersecting area, or proportional overlap between mapped kelp and a specified feature, including other beds, uses, potential stressors or protected areas.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Quantifying mapped overlap with uses, protected areas and potential stressors.</li><li>Measuring the spacing of kelp beds or their distance from a proposed activity.</li><li>Comparing buffer scenarios and documenting which beds fall within each scenario.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Distance, intersection or buffer calculations on mapped features.</p>
<p><strong class="eyebrow">Data requirements:</strong> Suitable boundaries, dates, a coordinate system and an explicit distance rule or percentage denominator.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Landsat-derived canopy maps</li><li>PlanetScope-derived canopy maps</li><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Uses, protected areas and potential stressors</li><li>Field observations</li><li>Past interventions (harvest, restoration, and other known events)</li><li>Nation-held knowledge and stewardship observations</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> State edge-to-edge or other distance rules, denominators and positional uncertainty. Straight-line proximity does not demonstrate biological exchange. Overlap does not establish exposure, ecological effect, effective protection, access or acceptable use.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="predictedPropaguleExchange" data-guidance-module="predictedPropaguleExchange" aria-haspopup="dialog">Predicted propagule exchange</button></li><li><button type="button" class="module-reference-link" data-module-link="geneticConnectivityMetric" data-guidance-module="geneticConnectivityMetric" aria-haspopup="dialog">Genetic connectivity indicators</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://dnr.wa.gov/aquatics/aquatic-science/nearshore-habitat-program/kelp-monitoring" target="_blank" rel="noopener noreferrer">Washington kelp monitoring</a></p>`
    },
    "predictedPropaguleExchange": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "waves",
      "title": "Predicted propagule exchange",
      "summary": "Modelled potential transport of kelp propagules among locations.",
      "body": `<p><strong class="eyebrow">Definition:</strong> A modelled transport probability or relative exchange estimate between specified source and receiving locations.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Comparing potential source and receiving locations under a stated transport model.</li><li>Exploring directional exchange under different circulation or release-timing assumptions.</li><li>Identifying transport hypotheses and locations where field or genetic validation would help.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> A circulation and propagule-transport model.</p>
<p><strong class="eyebrow">Data requirements:</strong> Currents, source locations, release timing and propagule assumptions at suitable scales.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Landsat-derived canopy maps</li><li>PlanetScope-derived canopy maps</li><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Environmental and oceanographic data</li><li>Field observations</li><li>Population genetics</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> KelpExplorer canopy maps supply potential source locations, not transport estimates. State assumptions about release, survival and settlement. Predicted transport does not demonstrate recruitment, establishment or genetic exchange. Transfer from a California model requires local evaluation.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="geneticConnectivityMetric" data-guidance-module="geneticConnectivityMetric" aria-haspopup="dialog">Genetic connectivity indicators</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.1002/ecy.4270" target="_blank" rel="noopener noreferrer">Wanner et al. (2024), California</a></p>`
    },

    "patchiness": {
      "kind": "metric",
      "tag": "Metric",
      "icon": "waves",
      "title": "Kelp bed patchiness",
      "summary": "Mapped canopy edge length relative to canopy area.",
      "body": `<p><strong class="eyebrow">Definition:</strong> Total mapped canopy perimeter (m) divided by total mapped canopy area (m²), reported as m⁻¹. Sum across patches before dividing.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Comparing mapped canopy configuration among beds using consistent mapping rules.</li><li>Tracking changes in canopy edge relative to canopy area through time.</li><li>Describing canopy configuration alongside extent, rather than treating area alone as a complete description.</li></ul>
<p><strong class="eyebrow">Derived from:</strong> Mapped canopy boundaries and areas.</p>
<p><strong class="eyebrow">Data requirements:</strong> Maps resolving canopy patches, with consistent resolution, delineation rules and assessment boundaries.</p>
<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p><ul><li>Drone imagery and canopy maps</li><li>Aircraft/ACO imagery and canopy maps</li><li>PlanetScope-derived canopy maps</li></ul>
<p><strong class="eyebrow">Complementary data sources:</strong></p><ul><li>Field observations</li><li>Independent imagery</li><li>Environmental and oceanographic data</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong> Higher ratios can reflect smaller patches, irregular boundaries or subdivision; interpret alongside extent. Document internal gaps, clipped edges and missing coverage. Compare season, tides and mapping methods. Landsat is generally too coarse for fine-scale edges. The ratio is undefined without mapped canopy and does not establish ecological connectivity or habitat quality.</p>
<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="extentAny" data-guidance-module="extentAny" aria-haspopup="dialog">Any-species canopy extent</button></li></ul>
<p><strong class="eyebrow">References:</strong> <a href="https://doi.org/10.1038/s43247-025-03134-y" target="_blank" rel="noopener noreferrer">Cavanaugh et al. (2026), California</a>, <a href="https://fragstats.org/index.php/fragstats-metrics/patch-based-metrics/area-and-edge-metrics" target="_blank" rel="noopener noreferrer">FRAGSTATS definitions</a></p>`
    },


    "kelpConsumptionQuality": {
      "title": "Quality for consumption",
      "summary": "Observed kelp and roe-on-kelp characteristics assessed against criteria defined with the Nation and harvesters.",
      "body": `<p><strong class="eyebrow">Definition:</strong> A set of characteristics used to assess whether sampled kelp or roe-on-kelp meets criteria for the intended food use. Relevant characteristics may include taste, texture, colour, tissue condition and, for roe-on-kelp, egg coverage and condition.</p>

<p><strong class="eyebrow">Best for:</strong></p>
<ul>
  <li>Assessing whether sampled kelp meets qualities defined with the Nation and harvesters.</li>
  <li>Comparing food-use characteristics among sampled sites, seasons or harvest periods.</li>
  <li>Identifying locations or periods that warrant further assessment before harvest.</li>
</ul>

<p><strong class="eyebrow">Derived from:</strong> Harvester assessments, field observations and suitable measurements of sampled kelp or roe-on-kelp.</p>

<p><strong class="eyebrow">Data requirements:</strong> A defined food use, agreed assessment criteria and a documented method for recording each characteristic. Retain species, location, sampling date and the plant parts assessed. Where encrustation is relevant, use the separate <strong>Bryozoan cover</strong> metric and assess the result against the intended-use criteria.</p>

<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p>
<ul>
  <li>High-resolution drone imagery, for visible characteristics where interpretation has been validated.</li>
</ul>

<p><strong class="eyebrow">Complementary data sources:</strong></p>
<ul>
  <li>Field observations</li>
  <li>Nation-held knowledge and stewardship observations</li>
</ul>

<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong></p>
<ul>
  <li>Define desirable qualities with the Nation and harvesters. Criteria may differ among food uses and seasons.</li>
  <li>Record each characteristic separately. This card does not define a validated composite quality score.</li>
  <li>Bryozoan cover is one characteristic that may inform suitability; low cover alone does not establish good quality.</li>
  <li>Drone imagery may support assessments of visible characteristics where validated, but cannot supply taste or texture.</li>
  <li>These observations do not establish food safety or overall kelp-forest health.</li>
  <li>No ready-made quality layer in KelpExplorer has been verified.</li>
</ul>

<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="bryozoanCover" data-guidance-module="bryozoanCover" aria-haspopup="dialog">Bryozoan cover</button></li></ul>
<p><strong class="eyebrow">References:</strong></p>
<ul>
  <li><a href="https://doi.org/10.1002/pan3.70049" target="_blank" rel="noopener noreferrer">Denley et al. (2025), BC</a></li>
</ul>`,
      "kind": "metric",
      "tag": "Metric",
      "icon": "akar-icons:star"
    },

    "bryozoanCover": {
      "title": "Bryozoan cover",
      "summary": "Extent of bryozoan encrustation on sampled kelp.",
      "body": `<p><strong class="eyebrow">Definition:</strong> The percentage of a specified kelp surface covered by bryozoans, or the coverage category recorded using a documented field protocol.</p>

<p><strong class="eyebrow">Best for:</strong></p>
<ul>
  <li>Tracking the amount and seasonal timing of encrustation on sampled kelp.</li>
  <li>Providing a measured characteristic for the separate <strong>Quality for the intended food use</strong> assessment.</li>
  <li>Monitoring encrustation on restored or naturally occurring kelp alongside other response measures.</li>
</ul>

<p><strong class="eyebrow">Derived from:</strong> Field observations or validated high-resolution image interpretation.</p>

<p><strong class="eyebrow">Data requirements:</strong> A defined sampled surface, survey date, species, sampling method and coverage scale. Record which plant parts were assessed and retain the original percentages or coverage categories.</p>

<p><strong class="eyebrow">Suitable data sources available from KelpExplorer:</strong></p>
<ul>
  <li>High-resolution drone imagery, where encrustation can be reliably identified and the mapped quantity is clearly defined.</li>
</ul>

<p><strong class="eyebrow">Complementary data sources:</strong></p>
<ul>
  <li>Field observations</li>
  <li>Environmental and oceanographic data, for investigating conditions associated with observed cover.</li>
</ul>

<p><strong class="eyebrow" style="color:var(--gold)">Interpretation considerations:</strong></p>
<ul>
  <li>Keep field coverage categories distinct from measured percentages. Comparisons require compatible sampling methods, plant parts and coverage scales.</li>
  <li>Drone-classified encrusted canopy area is a different quantity from blade-surface cover. Validate image interpretation and report the area visible to the sensor.</li>
  <li>Retain the cover measurement separately from any food-use judgement. Its suitability for harvest depends on the criteria defined with the Nation and harvesters.</li>
  <li>Cover alone does not establish tissue damage or restoration failure. The BC outplant study observed fouling but did not isolate its effect.</li>
  <li>Availability of a derived bryozoan layer in KelpExplorer is unverified.</li>
</ul>

<p><strong class="drawer-field-title">Explore related metrics</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="kelpConsumptionQuality" data-guidance-module="kelpConsumptionQuality" aria-haspopup="dialog">Quality for consumption</button></li></ul>
<p><strong class="eyebrow">References:</strong></p>
<ul>
  <li><a href="https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf" target="_blank" rel="noopener noreferrer">MaPP bryozoan coverage protocol</a></li>
  <li><a href="https://doi.org/10.1002/pan3.70049" target="_blank" rel="noopener noreferrer">Central Coast BC study</a></li>
  <li><a href="https://doi.org/10.1111/jpy.70232" target="_blank" rel="noopener noreferrer">BC restoration outplant study</a></li>
  <li><a href="https://uvicspectral.com/keb" target="_blank" rel="noopener noreferrer">UVic research project</a></li>
</ul>`,
      "kind": "metric",
      "tag": "Metric",
      "icon": "f7:circle-grid-hex"
    },


    //
    // DATA
    //

    "landsat": {
      "kind": "data",
      "tag": "Data",
      "icon": "satellite_alt",
      "title": "Landsat",
      "summary": "A long satellite record of surface-canopy kelp.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "Free"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Surface-canopy products derived from Landsat 5, 7, 8 and 9 imagery. The long record supports regional comparisons and historical context for local monitoring; current classification methods and image quality cannot distinguish between bull and giant kelp or resolve nearshore areas and small, fringing beds.</p>
<p><strong class="eyebrow">Resolution:</strong> 30 m pixels; small, sparse and fringing beds may be missed.</p>
<p><strong class="eyebrow">Coverage:</strong> Coast-wide in BC; Landsat imagery is available for free globally.</p>
<p><strong class="eyebrow">Available years and frequency:</strong> Annual data from 1985-present. Each Landsat instrument has a 16-day repeat cycle; usable observations are irregular and vary with clouds and sensor availability.</p>
<p><strong class="eyebrow">Data format:</strong> GeoTIFF rasters. A percent-detection pixel summarizes valid observations; it is not a mapped polygon of an individual bed.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Long-term canopy patterns where species separation is unnecessary.</li><li>Regional and coast-wide comparisons using suitable, consistently observed layers.</li><li>Historical context to complement finer-resolution drone, aircraft or field surveys.</li></ul>
<p><strong class="eyebrow">Access and processing:</strong> Explore layers in <a href="https://kelpexplorer.hakai.org/" target="_blank" rel="noopener noreferrer">KelpExplorer</a> and inspect the <a href="https://catalogue.hakai.org/dataset/ca-cioos_7cafde4f-bdd5-4b95-a41d-7939ddcf08c6" target="_blank" rel="noopener noreferrer">product metadata</a>. <a href="https://github.com/SCCWRP/KelpAreaIndicator" target="_blank" rel="noopener noreferrer">KelpAreaIndicator</a> provides reporting tools; match its input and summary assumptions to the selected product.</p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Classified Landsat images come with data masks in nearshore and low-tide areas, cannot identify species, and may omit kelp within about one pixel (30 m) of shore. Clouds, season, tides, data masks and changes in observation frequency can leave gaps in the record. Do not substitute satellite revisit frequency for usable observations or treat missing coverage as no kelp.</p>
<p><strong class="eyebrow">References and tools:</strong> <ul><li><a href="https://doi.org/10.21966/xc7x-9207" target="_blank" rel="noopener noreferrer">Hakai's Landsat Imagery Metadata Record for Central Coast Observations</a></li><li><a href="https://doi.org/10.1021/acs.est.5c07501" target="_blank" rel="noopener noreferrer">Frieder et al. (2025)'s Status and Trends Assessment for the U.S. West Coast (this reporting method uses Landsat data)</a></li></ul></p>`,
      "ratingBasis": "Kelp-classified Landsat data are freely available on KelpExplorer. This rating assumes you will be reusing kelp layers already generated, and will not need to run the classification algorithms yourself on raw satellite images."
    },

    "planet": {
      "kind": "data",
      "tag": "Data",
      "title": "PlanetScope",
      "icon": "satellite_alt",
      "summary": "Fine-scale satellite mapping of visible kelp canopy.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "Free*"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> PlanetScope imagery supports finer regional canopy mapping than Landsat and can reveal smaller nearshore beds. A classified canopy product and the imagery used to create it are different resources.</p>
<p><strong class="eyebrow">Resolution:</strong> Planet imagery on KelpExplorer has a 3 m resolution; other imagery products from Planet are as fine as 30 cm resolution. </p>
<p><strong class="eyebrow">Coverage:</strong> Coast-wide in BC, with imagery available for purchase globally.</p>
<p><strong class="eyebrow">Available years and frequency:</strong> 2020-present. Each Planet instrument has a near-daily repeat cycle; usable observations are irregular and vary with clouds and sensor availability (data on KelpExplorer reflect only summer imagery with clear, cloud-free scenes between July 1 and September 30).</p>
<p><strong class="eyebrow">Data format:</strong> Raster imagery and classified canopy tiles; inspect the layer metadata for units, data masks and any temporal aggregation.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Mapping nearshore and smaller / fringing beds.</li><li>Recent regional comparisons and seasonal monitoring where suitable observations exist.</li><li>Connecting local field, drone or aircraft surveys to broader canopy patterns.</li><li>Validating coarser-scale satellite imagery, including Landsat.</li></ul>
<p><strong class="eyebrow">Access and processing:</strong> PlanetScope derived kelp area calculations are available on <a href="https://kelpexplorer.hakai.org/" target="_blank" rel="noopener noreferrer">KelpExplorer</a>; if you need to classify additional images, you can use <a href="https://habitat-mapper.readthedocs.io/en/latest/">Habitat-Mapper</a> models (where imagery and model are compatible). Wherever possible, validate the algorithm’s classifications with field observations.</p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> PlanetScope’s shorter record (compared to Landsat and other satellite products) limits long-term comparisons. Clouds, glint, tides, data masks and classification error affect detection; fine pixels do not guarantee detection of every narrow bed or gap. The classified images do not establish species identity. Confirm current access terms, layer years and validation.</p>
<p><strong class="eyebrow">References and tools:</strong><ul><li> <a href="https://kelpexplorer.hakai.org/" target="_blank" rel="noopener noreferrer">KelpExplorer</a></li><li><a href="https://doi.org/10.1038/s43247-025-03134-y" target="_blank" rel="noopener noreferrer">Cavanaugh et al. (2026), an example of mapping Planet-derived kelp extent in California</a></p></li><li><a href="https://habitat-mapper.readthedocs.io/en/stable/models/kelp-satellite/" target="_blank" rel="noopener noreferrer">Habitat-Mapper: satellite model documentation</a></li></ul>`,
      "ratingBasis": "This rating assumes you will use available classified PlanetScope data on KelpExplorer, and will not be buying or re-classifying satellite images. Buying additional imagery from Planet can cost several thousand of dollars, and require considerable capacity to run classification algorithms."
    },


    "aco": {
      "kind": "data",
      "tag": "Data",
      "title": "Aircraft/ACO imagery",
      "icon": "flight",
      "summary": "High-resolution observations within aircraft survey footprints.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "Free*"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Fixed-wing surveys provide detailed canopy mapping over more coastline than a typical drone survey. Available imagery from the Central Coast delineates bull and giant kelp and bridges local detail with satellite coverage.</p>
<p><strong class="eyebrow">Resolution:</strong> The linked 2020–2024 Central Coast surveys used approximately 10 cm imagery; derived boundary accuracy also depends on delineation and validation.</p>
<p><strong class="eyebrow">Coverage:</strong> Regional coastal surveys. On KelpExplorer, ACO data are available from selected Central Coast survey areas, with footprints varying by year.</p>
<p><strong class="eyebrow">Available years:</strong> Central Coast records are linked separately for 2020–2022, 2023 and 2024. These are surveyed locations and years, not continuous coast-wide annual coverage.</p>
<p><strong class="eyebrow">Data format:</strong>Geodatabase files are available upon request from the Hakai Institute.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Detailed coastline and bed-boundary mapping within survey footprints.</li><li>Species-specific extent where classifications are validated.</li><li>Checking or complementing satellite-derived canopy maps.</li></ul>
<p><strong class="eyebrow">Access and processing:</strong> Check the year-specific metadata available here: <a href="https://catalogue.hakai.org/en/dataset/ca-cioos_e8343aa0-dbea-4267-9f78-662bec08d4bc" target="_blank" rel="noopener noreferrer">2020–2022</a>, <a href="https://catalogue.hakai.org/dataset/ca-cioos_f7a867ce-0f18-43f6-8148-775235d800b6" target="_blank" rel="noopener noreferrer">2023</a>, <a href="https://catalogue.hakai.org/dataset/ca-cioos_34a20547-cb60-4ecf-901b-f4ca52eae451" target="_blank" rel="noopener noreferrer">2024</a>. These data require permission for use; contact the data holders. </p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Survey footprints, dates and survey methods differ between years and ACO programs. Check season, tide, image quality and classification approaches before comparing years. </p>
<p><strong class="eyebrow">References and tools:</strong> <ul><li>Central Coast Metadata: <a href="https://doi.org/10.21966/kqzp-f639" target="_blank" rel="noopener noreferrer">2020-2022</a>, <a href="https://doi.org/10.21966/qs1b-g693" target="_blank" rel="noopener noreferrer">2023</a>, <a href="https://doi.org/10.21966/w08z-zk15" target="_blank" rel="noopener noreferrer">2024</a></li><li>North Coast metadata: <a href="https://catalogue.hakai.org/en/dataset/ca-cioos_132cecdf-de8a-4b17-b610-0e2b3a343812" target="_blank" rel="noopener noreferrer">2024</a></li></ul></p>`,
      "ratingBasis": "Ratings describe access and interpretation of existing aerial observations and do not represent the costs associated with a new aircraft survey."
    },


    "drone": {
      "kind": "data",
      "tag": "Data",
      "title": "Drone imagery",
      "icon": "drone",
      "summary": "Detailed imagery of specific kelp bed sites.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$-$$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Very fine-resolution imagery that can be processed to create orthomosaics and classified canopy maps. Drone observations can support repeated local monitoring; the appropriate sensor depends on the intended observation.</p>
<p><strong class="eyebrow">Resolution:</strong> Up to centimeter scale, depending on the drone’s sensor and flight design. </p>
<p><strong class="eyebrow">Coverage:</strong> Existing surveys cover snapshots of individual sites, not continuous coast-wide coverage.</p>
<p><strong class="eyebrow">Available years and frequency:</strong> Survey-specific. Hakai's <a href="https://catalogue.hakai.org/dataset/ca-cioos_291b98a4-d868-462c-852a-d6cf79ecf6ce" target="_blank" rel="noopener noreferrer">Central Coast Drone time series</a> includes annual surveys from 2015-2016 at long-term monitoring sites frin July/August during low tide.</p>
<p><strong class="eyebrow">Data format:</strong> <a href="https://catalogue.hakai.org/dataset/ca-cioos_291b98a4-d868-462c-852a-d6cf79ecf6ce" target="_blank" rel="noopener noreferrer">The Central Coast Drone time series</a> provides polygon features of canopy kelp in each year and the area of interest</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Mapping individual beds, narrow fringes and detailed canopy boundaries.</li><li>Species-level mapping where imagery and validation support it.</li><li>Site-level monitoring (e.g., related to harvest and restoration).</li><li>Validation of other imagery</li><li>Estimating bryozoan coverage on kelps where an appropriate image-based method has been validated.</li></ul>
<p><strong class="eyebrow">Designing new programs:</strong> If not using existing imagery, designing and implementing new drone surveys require trained staff, permissions, equipment, flight planning, repeatable footprints, processing and field validation. Plan around weather, tides and image quality; record the sensor, ground resolution, dates, footprint and flight conditions. See CoastConnect's <a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/planning" target="_blank" rel="noopener noreferrer">planning</a>, <a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/collection" target="_blank" rel="noopener noreferrer">collection</a> and <a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/processing" target="_blank" rel="noopener noreferrer">processing</a> guidance.</p>
<p><strong class="eyebrow">Processing:</strong> Generate and check orthomosaics, classify canopy, review errors and prepare analysis-ready boundaries. <a href="https://habitat-mapper.readthedocs.io/en/stable/" target="_blank" rel="noopener noreferrer">Habitat-Mapper</a> supports image classification. </p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Check the total image footprint collected during drone surveys, in addition to the kelp footprint. Note that different sensors, like RGB and hyperspectral, may not be interchangeable. Species and bryozoan assessments can be developed from drone imagery, but require suitable image resolution and validation.</p>
<p><strong class="drawer-field-title">Explore related data</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="field" data-guidance-module="field" aria-haspopup="dialog">Field observations</button></li><li><button type="button" class="module-reference-link" data-module-link="fieldBiomass" data-guidance-module="fieldBiomass" aria-haspopup="dialog">Field biomass measurements</button></li></ul>
<p><strong class="eyebrow">References and tools:</strong> <ul><li>CoastConnect's drone program guidance about <a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/planning" target="_blank" rel="noopener noreferrer">planning</a>, <a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/collection" target="_blank" rel="noopener noreferrer">collecting</a> and <a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/processing" target="_blank" rel="noopener noreferrer">processing</a> drone imagery.</li><li><a href="https://uvicspectral.com/keb" target="_blank" rel="noopener noreferrer">Research at UVic exploring methods to identify bryozoans from RGB and multispectral band drone imagery</a></li></p>`,
      "ratingBasis": "These ratings assume you are starting a new drone survey program. Reusing a suitable existing processed layer (e.g. from KelpExplorer), can reduce cost and field effort."
    },


    "field": {
      "kind": "data",
      "tag": "Data",
      "title": "Field observations",
      "icon": "scuba_diving",
      "summary": "Direct measurements and observations at surveyed locations.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$$-$$$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "~"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Direct observations from vessel, dive, snorkel, quadrat, transect, drop-camera or ROV surveys. Records may include direct observations of kelp, kelp-associated species, plant dimensions and density, habitat information, bryozoan cover, tissue collection and quality checks, taste/texture assessments and other relevant information (e.g., the presence of herring roe on kelp).</p>
<p><strong class="eyebrow">Resolution and data types:</strong> Observations represent sampled points, transects, quadrats, stations or beds. Formats include survey tables, GPS records, photographs, video and metadata. Vessel surveys can map local bed extent; underwater methods observe conditions hidden from surface imagery.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Measuring kelp attributes that cannot be determined by remote sensing, including kelp density, observations to inform biomass calculations, below-canopy conditions, genetics, and localized site conditions.</li><li>Recording bryozoan cover, health and kelp quality characteristics, and associated species observations like herring roe, fish communities, etc.</li></ul>
<p><strong class="eyebrow">Collection requirements:</strong> When planning sampling, think about site accessibility, travel time, vessel time, staff capacity and training, and equipment requirements. Before collecting data, be sure you understand and conform with Nation-defined site and data access, interpretation and disclosure requirements.</p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Extrapolating field-based observations beyond sampled areas requires a defensible sampling design or model.</p>
<p><strong class="eyebrow">References and tools:</strong> <ul>
<li><a href="https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf" target="_blank" rel="noopener noreferrer">MaPP field sampling protocols</a></li>
<li><a href="https://open.canada.ca/data/en/dataset/d892511c-d851-4f85-a0ec-708bc05d2810" target="_blank" rel="noopener noreferrer">DFO: herring-spawn records</a></li></ul></p>`,
      "ratingBasis": "Ratings describe collecting, checking, processing, and preparing field-based information. Costs, logistic burden, and method maturity vary depending on the type of data you are collecting."
    },


    "eDNA": {
      "kind": "data",
      "tag": "Data",
      "title": "Environmental DNA",
      "icon": "genetics",
      "summary": "Species detections from DNA in environmental samples.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓*"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> DNA collected from water or other environmental samples and matched to reference baseline genetic sequences. Species-detection records complement visual surveys, including for understorey, cryptic and kelp-associated species that surface imagery may miss.</p>
<p><strong class="eyebrow">Resolution:</strong> Point-based samples. Coordinated programs can cover larger regions. Currents and DNA persistence both affect the spatial area that may be represented by a DNA sample.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Complementing visual detection of kelp and associated species represented in reference libraries.</li><li>Investigating understorey, cryptic or encrusting organisms, including bryozoans where suitable assays exist.</li></ul>
<p><strong class="eyebrow">Sampling and processing:</strong> Define target species or community, sample locations, seasonal timing and repeat frequency before setting out. Document collection, preservation, controls, laboratory methods, reference sequences and detection criteria. Time series are often limited; retrospective analysis of stored samples depends on preservation and method suitability. Quantitative eDNA may support relative-abundance questions with suitable calibration. Population-genetic applications require specialist markers, sequencing and sampling (tissue-based sampling is generally used for population-level analysis; see the <strong>"Population genetics"</strong> data card for more details).</p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Currents, DNA degradation, sample contamination and incomplete genetic reference libraries affect your ability to detect species of interest. A negative sample does not establish absence; a positive sample does not necessarily reflect abundance. Establish arrangements for sample handling, interpretation and further use with relevant Nations and data holders.</p>
<p><strong class="drawer-field-title">Explore related data</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="populationGenetics" data-guidance-module="populationGenetics" aria-haspopup="dialog">Population genetics</button></li></ul>
<p><strong class="eyebrow">References and tools:</strong> <ul><li><a href="https://coastconnect.ca/monitoring-methods/environmental-dna" target="_blank" rel="noopener noreferrer">CoastConnect environmental DNA methods</a></li></ul></p>`,
      "ratingBasis": "Ratings describe collecting, preparing, and processing eDNA samples (including sending to a lab for processing). *While eDNA sampling is a mature method, it depends on having reliable genetic baseline data for the species you want."
    },


    "populationGenetics": {
      "kind": "data",
      "tag": "Data",
      "title": "Population genetics",
      "icon": "genetics",
      "summary": "Genetic variation within and between populations as measured in sampled kelp individuals.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$$$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓*"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Tissue-linked genetic observations from individual kelp, used to investigate genetic diversity, differences between populations, and spatial structure of populations across regions. Unlike eDNA species detection, these records link genetic information to sampled individuals and places.</p>
<p><strong class="eyebrow">Resolution:</strong> Tissue samples are from point locations; coordinated sampling can span local to coast-wide questions.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Characterizing variation within and among sampled populations.</li><li>Investigating genetic structure, exchange or possible barriers to gene flow.</li><li>Informing genetically appropriate seed sources for aquaculture and restoration (alongside habitat conditions, stewardship, and other objectives).</li><li>Investigating evidence of  local adaptation to environmental conditions.</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Results depend on sample size, sampling coverage, genetic markers used for comparison, and the number of samples across time. Genetic similarity does not prove that a genetic lineage of kelp can thrive in a given ecosystem. Agree on permissions, ownership, control, access, sample storage, interpretation, and further use of samples and derived data with relevant Nations before collection.</p>
<p><strong class="eyebrow">References and tools:</strong> <ul><li><a href="https://doi.org/10.1016/j.cub.2024.12.025" target="_blank" rel="noopener noreferrer">Bemmels et al. (2025)'s recent population genomics work in BC and Washington</a></li></ul></p>`,
      "ratingBasis": "Ratings describe acquiring or collecting, checking, and preparing the information. Existing suitable processed data can have lower cost and effort; the card is not a project budget."
    },

    "nationKnowledge": {
      "kind": "data",
      "tag": "Data and knowledge",
      "icon": "diversity_3",
      "title": "Nation-held knowledge and stewardship observations",
      "summary": "Place-based knowledge under Nation-defined authority.",
      "body": `<p><strong class="eyebrow">Why this card is not rated:</strong> Availability and appropriate use are determined through Nation-led authority, relationships, protocols and consent. Generic cost, capacity, logistics and readiness scores are not assigned.</p>
<p><strong class="eyebrow">Data snapshot:</strong> Nation-held knowledge and stewardship observations can inform kelp use, access, historical conditions, culturally important species, change and appropriate management responses. This contribution may shape the question or interpretation without becoming a digitized dataset.</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Defining stewardship priorities, culturally important values and locally relevant questions.</li><li>Interpreting maps and change alongside place-based knowledge and experience.</li><li>Determining what information may be collected, combined, held, interpreted or shared.</li></ul>
<p><strong class="eyebrow">Process requirements:</strong> Establish your research purpose, authority, consent, ownership, control, access, interpretation, storage and disclosure with the relevant Nation and knowledge holders. Appropriate use follows their direction.</p>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> Publicly available data does not mean that any use of that data is appropriate. Respect limits on interpretation, further use and sharing as directed by Nations and other stewards.</p>
<p><strong class="eyebrow">References and tools:</strong> <ul><li><a href="https://fnigc.ca/ocap-training/" target="_blank" rel="noopener noreferrer">First Nations principles of OCAP®</a></li></ul></p>`
    },



    "fieldBiomass": {
      "kind": "data",
      "tag": "Data",
      "icon": "scale",
      "title": "Field biomass measurements",
      "summary": "Measured kelp mass in the field (and other kelp measurements which may be used to estimate biomass at the same site in the future)",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Measured wet or dry mass of kelp from a documented bed. Density and canopy extent can then be used to estimate biomass in the future, given a validated statistical relationship with biomass.
</p>
<p><strong class="eyebrow">Best for:</strong></p><ul><li>Estimating biomass within a kelp bed area during field sampling.</li><li>Calibrating or validating statistical relationships between biomass and predictors of biomass (bed area, plant density, and stipe size, for example).</li></ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> <ul><li>Opportunistic or accessible samples may not represent the bed across all seasons.</li><li>The relationship between biomass and bed attributes may not be transferrable across beds and regions</li><li>Relationships between kelp density, bed size, and biomass differ by species and can underestimate submerged biomass.</li><li> During analysis, retain the uncertainty estimated from any statistical regression to give upper and lower boundaries on potential biomass in the bed. </li></ul></p>
<p><strong class="eyebrow">References and tools:</strong> <ul><li><a href="https://doi.org/10.1002/eap.1484" target="_blank" rel="noopener noreferrer">Central Coast harvest study</a></li><li><a href="https://storymaps.arcgis.com/stories/78945b1d95ec4b9fab5142670088174f">A StoryMap highlighting MaPP's ongoing work to develop relationships between kelp stipe width and total plant biomass</a></li></ul></p>`,
      "ratingBasis": "Estimated cost and feasibility reflect a new program that will establish a relationship between physical kelp characteristics (e.g. density) with bed-wide biomass. This reflects a specific type of field sampling."
    },


    "environmentalData": {
      "kind": "data",
      "tag": "Data",
      "icon": "water",
      "title": "Environmental and oceanographic data",
      "summary": "Physical, chemical and climate conditions relevant to kelp.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "Free-$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Observed or modelled temperature, salinity, currents, waves, depth, substrate, light, turbidity, nutrients, climate and marine-heatwave conditions. These can be derived from field observations, models, remotely sensed products and other sources. Depending on the source, they can range from snapshots at a single location to continuous records at selected sites or multi-decade datasets available coast-wide.</p>

<p><strong class="eyebrow">Best for:</strong></p>
<ul>
  <li>Investigating environmental conditions associated with kelp distribution, growth and persistence.</li>
  <li>Screening restoration or aquaculture constraints and possible continuing pressures.</li>
  <li>Identifying gradients or potential refugia hypotheses for further investigation.</li>
</ul>

<p><strong class="eyebrow">Example data collection methods/sources:</strong></p>
<ul>
  <li><strong>Local measurements:</strong> Temperature/CTD loggers, water clarity readings with Secchi discs, light measurements and nutrient samples. <a href="https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf" target="_blank" rel="noopener noreferrer">MaPP's Kelp Monitoring protocol</a> deploys loggers about 1.5 m below the surface; choose depth and timing for the question rather than treating this as a universal design.</li>
  <li><strong>Existing networks:</strong> <a href="https://www.dfo-mpo.gc.ca/science/data-donnees/lightstations-phares/index-eng.html" target="_blank" rel="noopener noreferrer">DFO BC shore-station temperature/salinity records</a>, Hakai oceanographic observations and data from Ocean Networks Canada.</li>
  <li><strong>Satellite products:</strong> Surface-temperature and other environmental layers including chlorophyll concentration. <a href="https://podaac.jpl.nasa.gov/MEaSUREs-MUR" target="_blank" rel="noopener noreferrer">NASA MUR SST</a> provides daily estimates on an approximately 1 km grid from 2002. Landsat thermal imagery can provide finer-scale surface-temperature information, with the caveat that reliability is lower in nearshore areas.</li>
  <li><strong>Spatial models:</strong> Bathymetry, shoreline, currents, coastline fetch, <a href="https://ouvert.canada.ca/data/dataset/9bcdc2c8-1b32-4433-97d0-a98fc2ea2e51" target="_blank" rel="noopener noreferrer">depth-attenuated wave exposure</a> and <a href="https://open.canada.ca/data/dataset/b100cf6c-7818-4748-9960-9eab2aa6a7a0" target="_blank" rel="noopener noreferrer">DFO's 20 m shallow-substrate model</a>. These estimate different conditions; evaluate their support for local decisions.</li>
</ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> <ul><li>Remotely sensed information may not reflect what small-scale conditions are like within a kelp bed. Surface conditions may not describe conditions below the surface that are important to kelp.</li><li>Narrow channels, freshwater influence, coastal land contamination and model resolution can limit suitability, particularly for satellite-derived salinity.</li><li>Equipment loss, biofouling, calibration and deployment differences introduce gaps/errors. Short series or averages can miss extremes; align seasons, depths and lags.</li><li>Correlations with kelp trends do not establish causes of those trends.</li> <li>Follow Nation-defined ownership, access, use, interpretation and disclosure arrangements.</p>`,
      "ratingBasis": "Some variables like sea surface temperature, air temperature, salinity, fetch, and other variables are available on large scales through modelling and remote sensing; other variables like nutrient loading are most reliably collected in the field."
    },


    "stressorData": {
      "kind": "data",
      "tag": "Data",
      "icon": "warning",
      "title": "Human uses, spatial protections, and potential pressures",
      "summary": "Mapped activities, management boundaries and potential pressures relevant to kelp planning.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "Free+"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙+"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄+"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Diverse data that inform spatial trends and patterns, and can be used in analyses like cumulative effects mapping. This can include information about protected and proposed tenure areas, harvest areas, coastal development, docks, outfalls, log handling, vessel activity, spills and shoreline modification (as well as their intensity). These can be used in addition to biological, environmental and oceanographic data to contextualize kelp observations. </p>

<p><strong class="eyebrow">Best for:</strong></p>
<ul>
  <li>Assessing how much mapped kelp falls within established or proposed protected areas.</li>
  <li>Identifying where kelp overlaps with human uses or may be exposed to human and environmental pressures.</li>
  <li>Informing site selection and prioritizing field sites, monitoring sites, or places that deserve detailed assessment.</li>
</ul>

<p><strong class="eyebrow">Example data collection methods/sources:</strong></p>
<ul>
  <li><strong>Planning and administrative records:</strong> Protected-area boundaries, marine-use plans, tenures, licences and development records maintained by Nations and government agencies. Examples include the <a href="https://www.canada.ca/en/environment-climate-change/services/national-wildlife-areas/protected-conserved-areas-database.html" target="_blank" rel="noopener noreferrer">Canadian Protected and Conserved Areas Database</a> and <a href="https://catalogue.data.gov.bc.ca/dataset/tantalis-crown-tenures" target="_blank" rel="noopener noreferrer">BC's TANTALIS Crown Tenures</a>, which includes current Land Act tenures and applications. Check each record's status and which activities are permitted.</li>

  <li><strong>Vessel activity and release records:</strong> Vessel tracking, harvest records, discharge monitoring and spill reports. These may describe the location, timing and intensity of an activity, depending on how the records were collected. The <a href="https://www.canada.ca/en/environment-climate-change/services/national-pollutant-release-inventory/tools-resources-data/exploredata.html" target="_blank" rel="noopener noreferrer">National Pollutant Release Inventory</a> provides facility-reported pollutant releases, including releases to water. Reported quantities do not directly describe concentrations reaching kelp habitat.</li>

  <li><strong>Local mapping and field observations:</strong> Surveys, imagery and stewardship monitoring can document docks, shoreline modification, log handling and other activities. Field sampling can also measure environmental contamination: <a href="https://ocean.org/pollution-plastics/pollution-tracker-map/" target="_blank" rel="noopener noreferrer">Ocean Wise's Pollution Tracker</a> provides mapped results for contaminants measured in mussels and nearshore sediments along the BC coast.</li>

  <li><strong>Modelled activity, exposure and impacts:</strong> Models can help estimate activity patterns or how pressures may reach kelp habitat. For example, <a href="https://open.canada.ca/data/en/dataset/fed5f00f-7b17-4ac2-95d6-f1a73858dac0" target="_blank" rel="noopener noreferrer">DFO's Recreational Vessel Traffic Model for British Columbia</a> estimates recreational boating patterns, while <a href="https://open.canada.ca/data/en/dataset/8a08603a-a60c-4ca5-aab8-614ed14bc68f" target="_blank" rel="noopener noreferrer">DFO's Pacific Canada cumulative-impact dataset</a> provides regional estimates of relative cumulative impacts. These products represent different stages between activity and ecological effect; neither directly measures exposure or damage at a particular kelp bed.</li>
</ul>
<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong></p>
<ul>
  <li>Overlap with a protected area describes representation within its boundaries. It does not establish whether kelp is effectively protected from relevant pressures.</li>
  <li>The location of an activity does not necessarily describe the area exposed to its effects. Timing, intensity, duration and environmental conditions influence exposure.</li>
  <li>Spatial overlap alone does not demonstrate an effect on kelp. Use it to identify questions for further investigation.</li>
  <li>Check the source, date, status, coverage and positional accuracy of each layer. Missing records do not establish that an activity or pressure is absent.</li>
  <li>Mapped uses and designations do not, by themselves, establish rights, permission or access. Follow Nation-defined ownership, access, use and disclosure arrangements, including restrictions on sensitive locations.</li>
</ul>`,
      "ratingBasis": "Existing spatial records may be freely available and require relatively little preparation. Filling gaps through field surveys or estimating exposure through modelling can require substantially more time, expertise and resources."
    },

    "pastInterventions": {
      "title": "Past interventions (harvest, restoration, and other known events)",
      "summary": "Dated records of actions and events relevant to kelp change.",
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Records of harvest, restoration and other documented actions or events. Keep event types distinct and align their footprints/timing with ecological observations.</p>
      <p><strong class="eyebrow">Best for:</strong></p><ul><li>Defining before/after periods for change monitoring.</li><li>Understanding potential drivers of observed change.</li><li>Interpreting patterns and distinguishing natural variability from responses to human activities and ecosystem change.</li></ul>
  <p><strong class="eyebrow">Examples of information to collect: </strong><ul><li><strong>Harvest:</strong> location, dates, species, plant parts, method, effort and reported quantity; distinguish commercial/FSC records and roe-on-kelp uses.</li><li><strong>Restoration:</strong> treatment boundary, dates, target species, method, material provenance, effort and quantities deployed/removed; retain maintenance and treatment changes.</li><li><strong>Other known events (like heatwaves, otter reintroductions, urchin population growth, etc.):</strong> type, footprint, date, intensity where known.</li></ul> Record the data sources you use and any associated uncertainties.</p>`,
      "kind": "data",
      "tag": "Data",
      "icon": "satellite_alt",
      "contentStatus": "New content for review",
      "ratingBasis": "Unassigned (?): scope, existing-data availability and any new collection or specialist work need review."
    },

    //     "associatedSpecies": {
    //       "title": "Associated species and biodiversity observations",
    //       "summary": "Records of kelp-associated species, including otters, grazers, herring and other species..",
    //       "body": `<p><strong class="eyebrow">Data snapshot:</strong> Dated observations of sea otters, grazers, herring/spawn and kelp-associated below-canopy species. Keep the original species, methods and effort within this shared source group.</p>
    // <p><strong class="eyebrow">Information to retain:</strong></p><ul><li>Otters: repeated surveys, documented arrival/occupation dates, range changes, effort and uncertainty; present range is not occupation history.</li><li>Grazers: species, counts or density, habitat, size/depth where recorded, and survey effort; abundance is not a measured grazing rate.</li><li>Herring: spawning locations/dates, egg occurrence or deposition, substrate, method and effort. Keep current egg coverage and consumption-quality estimates under Field observations.</li><li>Other associated species: taxonomic identification, observation unit, habitat, method and effort, including below-canopy surveys.</li></ul>
    // <p><strong class="eyebrow">Best for:</strong></p><ul><li>Comparing kelp trajectories with otter/grazer histories.</li><li>Reviewing documented herring spawning use and planning current verification.</li><li>Providing biodiversity context and designing local monitoring.</li></ul>
    // <p><strong class="eyebrow">Requirements:</strong> Align species records with kelp dates and analytical units. Retain non-detection, missing coverage and changes in survey effort separately; obtain authorization for the intended use.</p>
    // <p><strong class="eyebrow">KelpExplorer sources:</strong></p><ul><li>No dedicated associated-species layer verified</li></ul>
    // <p><strong class="eyebrow">Complementary sources:</strong></p><ul><li>Field observations</li><li>Sea otter surveys</li><li>DFO herring spawn records</li><li>Environmental DNA</li><li>Nation-held knowledge and stewardship observations</li></ul>
    // <p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong> An archived spawn index does not establish current eggs, harvest availability or quality. Missing records do not prove no spawning or no animals. Otter–urchin–kelp relationships vary among places; co-occurrence does not demonstrate cause. Survey and genetic methods are not interchangeable. Follow Nation-defined interpretation, access and disclosure requirements.</p>
    // <p><strong class="eyebrow">References and tools:</strong> <a href="https://www.usgs.gov/publications/dynamic-and-context-dependent-keystone-species-effects-kelp-forests" target="_blank" rel="noopener noreferrer">Regional otter research</a>, <a href="https://open.canada.ca/data/en/dataset/d892511c-d851-4f85-a0ec-708bc05d2810" target="_blank" rel="noopener noreferrer">DFO spawn-index data</a>, <a href="https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf" target="_blank" rel="noopener noreferrer">MaPP field methods</a></p>`,
    //       "kind": "data",
    //       "tag": "Data",
    //       "icon": "satellite_alt",
    //       "contentStatus": "New content for review",
    //       "facts": {
    //         "cost": {
    //           "label": "Cost",
    //           "symbol": "?"
    //         },
    //         "capacity": {
    //           "label": "Capacity",
    //           "symbol": "?"
    //         },
    //         "logistics": {
    //           "label": "Logistics",
    //           "symbol": "?"
    //         },
    //         "readiness": {
    //           "label": "Method maturity",
    //           "symbol": "?"
    //         }
    //       },
    //       "ratingBasis": "Unassigned (?): scope, existing-data availability and any new collection or specialist work need review."
    //     },


    "historicalKelpEvidence": {
      "kind": "data",
      "tag": "Data",
      "icon": "history",
      "title": "Historical kelp observations",
      "summary": "Earlier records of kelp occurrence and extent that provide context beyond recent mapping.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙-⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="eyebrow">Data snapshot:</strong> Historical charts, photographs, aerial imagery, surveys, harvest records and monitoring observations that document earlier kelp conditions. Local and Nation-held observations may also provide historical context (where their use is authorized).</p>

<p><strong class="eyebrow">Best for:</strong></p>
<ul>
  <li>Identifying where kelp was previously documented and investigating possible long-term losses or gains.</li>
  <li>Supporting persistence assessments by combining documented historical occurrence with more recent observations.</li>
  <li>Providing historical context to support analysis, monitoring, and setting recovery targets.</li>
</ul>

<p><strong class="eyebrow">Example data collection methods/sources:</strong></p>
<ul>
  <li><strong>Historical charts:</strong> Digitized kelp observations from navigation charts and hydrographic surveys. BC examples include <a href="https://open.canada.ca/data/en/dataset/bac83470-bc8f-4065-8ef3-bf76463c4ef2" target="_blank" rel="noopener noreferrer">kelp observations from British Admiralty charts, 1858–1956</a> and <a href="https://open.canada.ca/data/en/dataset/9a6f8163-3ee5-4dd0-acf4-4c8fde4126a3" target="_blank" rel="noopener noreferrer">Canadian Hydrographic Service source records, 1904–2004</a>. Check how kelp was represented in each source before comparing it with modern maps.</li>
  <li><strong>Archived photographs and aerial imagery:</strong> Earlier images may show visible kelp canopy where image quality and viewing conditions are suitable. <a href="https://a100.gov.bc.ca/pub/wimsi/" target="_blank" rel="noopener noreferrer">GeoBC's Imagery Finder</a> provides a way to locate aerial photographs and historical flight indices. Image availability does not guarantee that kelp can be reliably mapped.</li>
  <li><strong>Earlier surveys and monitoring:</strong> Research surveys, bed maps and monitoring records can document past occurrence, extent or species composition. <a href="https://dnr.wa.gov/aquatics/aquatic-science/nearshore-habitat-program/kelp-monitoring" target="_blank" rel="noopener noreferrer">Washington DNR's kelp-monitoring resources</a> include examples of historical sources used alongside more recent observations.</li>
  <li><strong>Harvest records and place-based observations:</strong> Harvest logs, stewardship records, photographs and authorized accounts from local observers or Nation knowledge holders may document earlier kelp conditions. Access and interpretation follow the direction of the people and organizations holding those records.</li>
</ul>

<p><strong class="eyebrow" style="color:var(--gold)">Interpretation notes:</strong></p>
<ul>
  <li>Retain the observation date and season, original purpose, collection method, geographic precision and surveyed coverage. A chart's publication date may differ from the date kelp was observed.</li>
  <li>Distinguish records of kelp presence from mapped canopy boundaries or bed extent. The British Admiralty dataset represents kelp presence; its polygon areas should not be interpreted as measured bed areas.</li>
  <li>Repeated observations at the same location support an assessment of persistence, but do not demonstrate uninterrupted presence between observations. Include historical records in calculations of detection frequency only where survey coverage and methods are sufficiently comparable.</li>
  <li>Missing records do not necessarily indicate that kelp was absent. Treat them as unknown unless survey coverage and methods support interpreting them as absences. Mapping conventions, image quality and observation conditions can also create apparent differences between periods.</li>
  <li>Use historical records for context and screening unless their methods and comparability support quantitative estimates of change.</li>
  <li>Historical occurrence does not establish current habitat suitability or a feasible recovery target.</li>
  <li>Follow Nation-defined interpretation, access, use and disclosure arrangements for Nation-held information.</li>
</ul>

<p><strong class="drawer-field-title">Explore related data</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="landsat" data-guidance-module="landsat" aria-haspopup="dialog">Landsat</button></li></ul>
<p><strong class="eyebrow">References and tools:</strong></p>
<ul>
  <li><a href="https://doi.org/10.1093/aob/mcad149" target="_blank" rel="noopener noreferrer">Hollarsmith et al. (2024): comparing historical and modern kelp surveys in the Gulf of Alaska</a></li>
</ul>`,
      "ratingBasis": "Ratings describe finding, checking and preparing existing historical records. Digitized datasets may require relatively little effort; locating archives, georeferencing images or digitizing observations can require additional time and expertise."
    },


    //
    // ANALYSIS MODULES
    //

    "status": {
      "kind": "analysis",
      "tag": "Analysis",
      "title": "Spatial summaries and comparisons",
      "icon": "",
      "summary": "Summarize kelp measurements and compare places using compatible observations.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Calculate the selected metric for defined areas and periods, then compare places where the observations support it.</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Describing canopy extent, species occurrence, density or another selected metric by bed or reporting area.</li><li>Comparing locations, or placing current canopy in a chosen historical context.</li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> Suitable mapped or field observations, reporting boundaries, dates, valid coverage, metric units and similar data from a reference period if you want to compare across time.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol><li><strong>Define a comparable assessment.</strong> Choose the metric, assessment boundaries, dates and units. Decide whether you need a total, an average or a proportion, and state what any percentage is a share of. Use matching seasons and comparable methods when comparing places.</li>
<li><strong>Calculate the values you need.</strong> Choose the route matching your observations:<ul><li><strong>Canopy maps.</strong> For canopy maps, calculate area with <a href="https://rspatial.github.io/terra/reference/zonal.html" target="_blank" rel="noopener noreferrer">terra::zonal()</a> or ArcGIS <a href="https://pro.arcgis.com/en/pro-app/latest/tool-reference/spatial-analyst/zonal-statistics-as-table.htm" target="_blank" rel="noopener noreferrer">Zonal Statistics as Table</a> for rasters, or <a href="https://r-spatial.github.io/sf/reference/geos_measures.html" target="_blank" rel="noopener noreferrer">sf::st_area()</a> for polygons. Convert kelp pixel counts or cover fractions to area using pixel areas; retain surveyed coverage.</li><li><strong>Field samples.</strong> Account for how locations were selected and the area each sample represents; do not simply add sampled values and call them a bed-wide total.</li></ul><p><strong>Optional historical comparison:</strong> For example, express current canopy area as a percentage of the median area during a chosen reference period, as in the <a href="https://doi.org/10.1021/acs.est.5c07501" target="_blank" rel="noopener noreferrer">West Coast kelp indicator</a>. Explain the choice and compare alternatives; a zero reference cannot be used as a divisor.</p></li>
<li><strong>Show the result and its limits.</strong> Present a map or table with the underlying amounts, percentages and survey coverage. Include uncertainty where it can be estimated, and identify areas where comparisons are unsupported.</li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Keep valid non-detections distinct from areas where there are no observations (and areas with false negatives). Any differences between places and times does not establish meaningful change or potential causes of change.</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="distributionMap" data-guidance-module="distributionMap" aria-haspopup="dialog">Kelp distribution and configuration map</button></li><li><button type="button" class="module-reference-link" data-module-link="biomassSummary" data-guidance-module="biomassSummary" aria-haspopup="dialog">Biomass maps and bed comparisons</button></li></ul>
    <p><strong class="drawer-field-title">Read more</strong> <a href="https://doi.org/10.1021/acs.est.5c07501" target="_blank" rel="noopener noreferrer">Frieder et al. (2025): West Coast floating kelp status and change example</a></p><ul><li><a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/analysis" target="_blank" rel="noopener noreferrer">CoastConnect: analysis guidance</a></li></ul>`,
      "ratingBasis": "These ratings cover summaries from existing, usable maps or field records. Standard GIS and basic data-handling methods are well established and usually need little additional expenditure or coordination. Unequal sampling, historical comparisons or combining incompatible records may need specialist support. New surveys and image classification are additional."
    },

    "trend": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "bar_chart",
      "title": "Change, trends and recovery",
      "summary": "Describe differences, persistence, trajectories and progress toward recovery.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Use comparable observations to describe change between periods or estimate a temporal pattern. Define recovery against a stated baseline or target.</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Tracking canopy extent, species-specific extent, density, biomass, patchiness or other selected measurements.</li><li>Distinguishing persistent detections, gains and losses, and reviewing post-harvest or restoration recovery.</li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> Dated observations, comparable spatial coverage, valid surveyed non-detections, missing-period records and a chosen comparison window. Trend models additionally need enough information to estimate change and uncertainty.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol><li><strong>Choose comparable observations.</strong> Use the same assessment areas and similar survey seasons, mapping methods and coverage through time. If several observations are available each year, choose a consistent summary—for example, maximum observed canopy area to track peak extent. Missing observations are not evidence that kelp was absent.</li>
<li><strong>Summarize kelp for each area and time period.</strong> Calculate canopy area or your chosen metric within the same boundaries each year. Tools include <a href="https://rspatial.github.io/terra/reference/zonal.html" target="_blank" rel="noopener noreferrer">terra::zonal()</a> in R and <a href="https://pro.arcgis.com/en/pro-app/latest/tool-reference/spatial-analyst/zonal-statistics-as-table.htm" target="_blank" rel="noopener noreferrer">Zonal Statistics as Table</a> in ArcGIS. For rasters, convert kelp pixel counts or cover fractions to area using pixel areas. Record how much of each area was successfully surveyed.</li>
<li><strong>Estimate whether kelp is increasing or decreasing, and by how much.</strong> Plot the observations first. Where change follows a roughly straight path, use <a href="https://search.r-project.org/R/refmans/stats/html/lm.html" target="_blank" rel="noopener noreferrer">stats::lm()</a> to estimate average change per year. <a href="https://search.r-project.org/CRAN/refmans/Kendall/html/MannKendall.html" target="_blank" rel="noopener noreferrer">Mann–Kendall</a> tests for a general upward or downward pattern.</li>
<li><strong>Check what might influence the result.</strong> Does one unusual year drive the conclusion? Does choosing different start and end years, annual summaries or assessment areas change the answer? If neighbouring years tend to be similar, methods such as <a href="https://search.r-project.org/CRAN/refmans/nlme/html/gls.html" target="_blank" rel="noopener noreferrer">nlme::gls()</a> or <a href="https://search.r-project.org/CRAN/refmans/modifiedmk/html/mmkh.html" target="_blank" rel="noopener noreferrer">modified Mann–Kendall</a> can account for this when appropriately applied.</li>
<li><strong>Show the change and how certain it is.</strong> Present observations alongside the estimated trend. Report the change per year, its uncertainty, the years covered and the number of observations. “No detectable trend” does not necessarily mean kelp is stable, and a trend alone does not explain what caused the change.</li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Kelp, especially Bull Kelp, are variable across time. This natural variability can mask real change or can indicate change that is within the natural range of variation. As a result, a non-significant slope does not establish no meaningful change, and significant change doesn’t mean ecologically meaningful change.</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="statusTrendReport" data-guidance-module="statusTrendReport" aria-haspopup="dialog">Kelp change, persistence and recovery summary</button></li></ul>
    <p><strong class="drawer-field-title">Explore related analyses</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="pressureResponseAnalysis" data-guidance-module="pressureResponseAnalysis" aria-haspopup="dialog">Understanding what affects kelp</button></li></ul>
<p><strong class="drawer-field-title">Read more</strong><ul> 
<li><a href="https://doi.org/10.1021/acs.est.5c07501" target="_blank" rel="noopener noreferrer">Frieder et al. (2025): West Coast status and change example</a></li>
<li><a href="https://kelpforestalliance.com/kelp-forest-ecosystem-monitoring/2-0-principles-of-monitoring-and-reporting/" target="_blank" rel="noopener noreferrer">Kelp Forest Alliance: monitoring and BACI, section 2.4</a></li><li><a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/analysis" target="_blank" rel="noopener noreferrer">CoastConnect: analysis guidance</a></li></ul></p>`,
      "ratingBasis": "These ratings cover analysis of an existing, comparable time series. Standard differences, regression and trend tests are well established, but checking assumptions and uncertainty needs statistical skills. More complex models or reconciling inconsistent records can raise capacity, cost and processing effort. Collecting repeat observations is additional."
    },

    "biomassRelationship": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "function",
      "title": "Biomass estimation and modelling",
      "summary": "Turn suitable field observations or calibrated predictors into biomass estimates.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓*"
        }
      },
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Estimate biomass for a defined area from representative field measurements, or create new biomass estimates using a pre-established statistical relationship with kelp biomass predictors. (Collection methods are not described here; see the “Field biomass measurements” data card).</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Estimating standing stock and its uncertainty within a surveyed area.</li><li>
Mapping biomass estimates in beds where you don’t have biomass samples using an established relationship. </li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> Wet or dry mass, along with predictors you want to use to create new estimates (including stipe diameter, for example). Harvestable amounts need additional criteria on what part(s) of the plant should be harvested. You should use field-collected data that are representative of the species, area, and type of information you’d like to use later when estimating biomass in new beds.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p>
<ol>
  <li><strong>Define what the estimate includes.</strong>
    State the species, plant parts, wet or dry weight, area and season.
    Distinguish surface-canopy biomass from whole-plant biomass.
  </li>

  <li><strong>Estimate biomass using an appropriate approach.</strong>
    <ul>
      <li><strong>Measured mass.</strong>
        Use representative field samples to estimate biomass per square metre.
        Multiply by the area represented; calculate separate totals for habitat
        groups where needed.
        <a href="https://search.r-project.org/CRAN/refmans/survey/html/svydesign.html"
           target="_blank" rel="noopener noreferrer">survey::svydesign()</a>
        and
        <a href="https://r-survey.r-forge.r-project.org/survey/html/surveysummary.html"
           target="_blank" rel="noopener noreferrer">survey::svymean()</a>
        can account for sampling weights and grouped samples where the design supports them.
      </li>

      <li><strong>Plant measurements.</strong>
        Use a tested size-to-biomass relationship. For example, the MaPP approach
        estimates individual bull-kelp biomass from the widest stipe diameter,
        then combines these estimates with bulb density and bed area.
        Apply the relationship to individual measurements before averaging.
        If developing a new relationship, use paired size and mass measurements;
        <a href="https://search.r-project.org/R/refmans/stats/html/lm.html"
           target="_blank" rel="noopener noreferrer">stats::lm()</a>
        may be suitable, depending on the relationship.
      </li>

      <li><strong>Mapped predictions.</strong>
        To estimate biomass beyond field samples, pair field estimates with imagery
        covering matching places and dates. Include samples spanning the range of
        kelp densities and patch conditions. Test predictions against observations
        not used to fit the relationship, including other sites or dates if
        applying it more broadly.
      </li>
    </ul>
  </li>

  <li><strong>Check and report the result.</strong>
    Report the estimate and uncertainty from sampling, biomass relationships and
    area measurements, as applicable. Show where and when field samples were
    collected, where predictions were tested, and which areas remain unsupported.
  </li>
</ol>

<p><strong class="drawer-field-title" style="color:var(--gold)">
  Interpretation considerations:</strong>
  Size-to-biomass relationships may differ among species, areas, seasons and plant
  conditions. For imagery-based estimates, patch
  structure, submerged tissue and mismatches between field samples and imagery
  can affect results; accurately mapping canopy does not guarantee an accurate
  biomass estimate. Keep whole-plant and surface-canopy estimates distinct.
  Total biomass is not harvestable biomass: only some plant parts or plants may
  meet the intended harvest criteria.
</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="biomassSummary" data-guidance-module="biomassSummary" aria-haspopup="dialog">Biomass and harvestable amount summary</button></li><li><button type="button" class="module-reference-link" data-module-link="harvestQuantQual" data-guidance-module="harvestQuantQual" aria-haspopup="dialog">Harvest quantity and quality profiles</button></li></ul>
    <p><strong class="drawer-field-title">Read more</strong> <a href="https://kelpforestalliance.com/kelp-forest-ecosystem-monitoring/4-0-kelp-forest-variables/" target="_blank" rel="noopener noreferrer">Kelp Forest Alliance: field biomass methods, section 4.3</a>; <a href="https://doi.org/10.3389/fenvs.2022.690963" target="_blank" rel="noopener noreferrer">McPherson &amp; Kudela (2022): field/UAV biomass study, California</a></p><ul><li><a href="https://doi.org/10.1002/eap.1484" target="_blank" rel="noopener noreferrer">Central Coast BC: biomass and harvest study</a></li></ul>`,
      "ratingBasis": "These ratings emphasize the calibrated-mapping route using existing field and imagery inputs. Matching observations, fitting models and testing predictions require specialist skills and coordination. Field-based estimation is established and can be simpler; mapping biomass remains conditional on a suitable species-, season- and site-specific relationship."
    },

    "overlapAnalysis": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "layers",
      "title": "Spatial overlap and proximity",
      "summary": "Calculate intersections between kelp and other features and calculate distances.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },

      "body": `<p><strong class="drawer-field-title">Purpose</strong> Measure the spatial relationship between kelp, neighbouring beds, protected areas, uses or potential pressures.</p>
<p><strong class="drawer-field-title">Best for</strong></p>
<ul>
  <li>Reporting kelp representation within protected areas or management boundaries.</li>
  <li>Comparing proposed activity areas to see where they overlap with kelp and / or how close they are.</li>
  <li>Identifying where kelp may encounter multiple pressures—a screening step within cumulative effects assessment that helps focus further investigation.</li>
</ul>    <p><strong class="drawer-field-title">Inputs</strong> Spatial data on kelp, relevant management boundary layers, and other layers that you want to overlay with kelp data.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol><li><strong>Prepare compatible maps.</strong> Check dates, positional accuracy and whether boundaries are proposed or established. Use a coordinate system suited to measuring local areas and distances, and remove duplicate features that would cause double counting.</li>
<li><strong>Calculate the spatial relationship needed.</strong> Select the relevant comparison; these are options rather than a required sequence:<ul><li><strong>Measure shared areas.</strong> Use <a href="https://r-spatial.github.io/sf/reference/geos_binary_ops.html" target="_blank" rel="noopener noreferrer">sf::st_intersection()</a> to identify where kelp and another layer overlap, then <a href="https://r-spatial.github.io/sf/reference/geos_measures.html" target="_blank" rel="noopener noreferrer">sf::st_area()</a> to calculate the shared area. GIS intersection functions provide GIS-based alternatives to R functions. Combine overlapping protected-area designations before calculating a total protected kelp area.</li><li><strong>Measure distances or test buffers.</strong> Use <a href="https://r-spatial.github.io/sf/reference/geos_measures.html" target="_blank" rel="noopener noreferrer">sf::st_distance()</a> for distances between mapped features and <a href="https://r-spatial.github.io/sf/reference/geos_unary.html" target="_blank" rel="noopener noreferrer">sf::st_buffer()</a> to compare stated buffer widths. Specify whether distance is measured between edges or centres; straight-line distance may cross land.</li><li><strong>Calculate the percent overlap if needed.</strong> For the share of regional kelp inside protected areas, divide protected kelp area by total mapped regional kelp area. For kelp cover within a protected area, divide by that protected area’s assessed area. State survey gaps for both.</li></ul></li>
<li><strong>Show the amounts behind the percentages.</strong> Report hectares, distances, dates and survey coverage alongside percentages. Check whether plausible mapping errors or alternative buffer widths change the conclusion.</li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Overlap does not demonstrate exposure, ecological effects or protection effectiveness. Distance and buffers do not establish biological connectivity or a universally safe setback. </p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="overlapMaps" data-guidance-module="overlapMaps" aria-haspopup="dialog">Kelp overlap and distance maps</button></li><li><button type="button" class="module-reference-link" data-module-link="connectivitySummary" data-guidance-module="connectivitySummary" aria-haspopup="dialog">Connectivity evidence summary</button></li></ul></p>`,
      "ratingBasis": "These ratings assume existing, usable kelp and boundary layers. Intersections, areas, distances and buffers are established GIS operations with low additional cost and logistical effort. Difficult geometry, conflicting boundaries or extensive data preparation can raise the work required. The rating concerns spatial calculations, not proof of ecological effects or effective protection."
    },
    "siteSuitabilityScreening": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "fact_check",
      "title": "Site screening and prioritization",
      "summary": "Screen and compare candidate areas using explicit criteria and evidence.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `
    <p><strong class="drawer-field-title">Purpose</strong>
      Identify promising areas for restoration or kelp aquaculture and prioritize
      further investigation based on agreed objectives, ecological requirements
      and practical constraints.
    </p>

    <p><strong class="drawer-field-title">Best for</strong></p>
    <ul>
      <li>Shortlisting areas using kelp history, present habitat, potential pressures and practical constraints.</li>
      <li>Comparing the strengths, limitations and information gaps of candidate sites.</li>
      <li>Identifying which criteria or assumptions most influence the shortlist.</li>
    </ul>

    <p><strong class="drawer-field-title">Inputs</strong>
      Current and historical kelp observations, habitat and pressure information, available field observations, and understanding of practical considerations to site selection like accessibility.
    </p>

    <p><strong class="drawer-field-title">Main steps</strong></p>
    <ol>
      <li><strong>Agree on what makes a candidate worth investigating.</strong>
        Define the restoration or aquaculture objectives, necessary conditions,
        exclusions and preferences with the relevant decision-makers and project
        partners.
      </li>

      <li><strong>Compare candidates using the available evidence.</strong>
        For each candidate, record the evidence for each criterion. If you are choosing a site for restoration, consider whether the proposed action
        could address the conditions limiting kelp.
        <p>
          A comparison table may be sufficient. If a scored map would help,
          weighted overlay in GIS is one option. Choose an approach suited to
          the criteria and available evidence. If combining scores, explain
          their scales and weights. Apply necessary exclusions separately so
          a high score elsewhere cannot cancel them out.
        </p>
      </li>

      <li><strong>Test whether the shortlist changes.</strong>
        Repeat the comparison using reasonable alternative weights, thresholds
        and assumptions about missing information. Show which candidates remain
        promising and which depend on uncertain evidence or particular preferences.
      </li>

      <li><strong>Identify what needs checking on site.</strong>
        Use the shortlist to target field verification and further assessments.
        Report unresolved ecological and practical questions alongside the
        candidate comparison.
      </li>
    </ol>

    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong>
      Kelp being present at a site historically does not prove that the site is suitable now. Rankings reflect the criteria, weights and evidence used; missing information should remain visible. Also consider consent, biosecurity and genetic risks, engineering realities, and site permitting and authorization in your decision-making.
    </p>

    <p><strong class="drawer-field-title">Linked outputs</strong></p>
    <ul>
      <li><button type="button" class="module-reference-link" data-module-link="candidateSiteMap" data-guidance-module="candidateSiteMap" aria-haspopup="dialog">Candidate-area comparison</button></li>
      <li><button type="button" class="module-reference-link" data-module-link="monitoringPlanBrief" data-guidance-module="monitoringPlanBrief" aria-haspopup="dialog">Evidence gaps and monitoring plan</button></li>
    </ul>

    <p><strong class="drawer-field-title">Read more</strong></p>
    <ul>
      <li><a href="https://kelpforestalliance.com/kelp-restoration-guidebook/4-0-getting-started-with-restoration/" target="_blank" rel="noopener noreferrer">Kelp Forest Alliance: restoration objectives (section 4.1) and site selection (section 4.4)</a></li>
      <li><a href="https://pro.arcgis.com/en/pro-app/latest/tool-reference/spatial-analyst/weighted-overlay.htm" target="_blank" rel="noopener noreferrer">Weighted overlay: an ArcGIS implementation example for scored comparisons</a></li>
    </ul>`,
      "ratingBasis": "These ratings cover preliminary site screening using existing evidence and criteria. Screening and comparison methods are established, but assembling evidence, choosing criteria and coordinating review require moderate effort. Field verification, engineering and permitting require additional effort."
    },

    "geneticConnectivityAnalysis": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "genetics",
      "title": "Population genetic analysis",
      "summary": "Compare genetic diversity and differences among kelp populations and investigate evidence of exchange.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$+"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `
    <p><strong class="drawer-field-title">Purpose</strong>
      Understand genetic variation within and among kelp populations, investigate
      evidence of exchange or isolation, and inform conservation and restoration planning.
    </p>

    <p><strong class="drawer-field-title">Best for</strong></p>
    <ul>
      <li>Comparing genetic diversity and identifying genetically distinct populations.</li>
      <li>Investigating whether populations show evidence of exchange or isolation.</li>
      <li>Informing which populations warrant further assessment as sources of restoration material.</li>
    </ul>

    <p><strong class="drawer-field-title">Inputs</strong>
      Existing genetic data or tissue samples from the kelp populations of interest,
      with species, sampling locations, dates and collection methods recorded.
      New sampling requires a field plan and laboratory arrangements for preserving
      samples, extracting DNA and measuring genetic variation. Bed locations,
      environmental information and transport models can provide complementary evidence.
    </p>

    <p><strong class="drawer-field-title">Main steps</strong></p>
    <ol>
      <li><strong>Define the question and sampling needs.</strong>
        Decide whether you need to describe diversity within populations,
        differences among populations, or evidence of exchange. With a genetics
        specialist, check whether existing samples and data can answer the question
        and identify where additional sampling is needed.
      </li>

      <li><strong>Plan and collect additional samples where needed.</strong>
        Agree with the laboratory on the genetic measurements, sample numbers,
        collection locations and preservation requirements before fieldwork.
        Plan how to sample different individuals across each bed and avoid
        repeatedly sampling the same plant. Record sample identifiers, species,
        locations and dates. Establish permissions and arrangements for sample
        storage, data access and further use before collection.
      </li>

      <li><strong>Prepare and check the genetic data.</strong>
        Arrange laboratory processing where needed. Review species identification,
        missing data, laboratory errors and closely related or repeated individuals.
        Confirm that the genetic measurements and kelp life stage are appropriate
        for the analysis.
      </li>

      <li><strong>Describe diversity and differences.</strong>
        For suitable genetic-marker data,
        <a href="https://search.r-project.org/CRAN/refmans/hierfstat/html/basic.stats.html"
           target="_blank" rel="noopener noreferrer">hierfstat::basic.stats()</a>
        can summarize diversity, while
        <a href="https://search.r-project.org/CRAN/refmans/hierfstat/html/pairwise.WCfst.html"
           target="_blank" rel="noopener noreferrer">hierfstat::pairwise.WCfst()</a>
        estimates genetic differences between population pairs. These are examples;
        select methods suited to the question and data. Genome-wide analyses may
        require additional processing and specialist methods.
      </li>

      <li><strong>Check how much the sampling affects the answer.</strong>
        Estimate uncertainty and test whether conclusions change with sample
        numbers, related individuals or the genetic markers included.
        Investigating the timing or direction of exchange requires additional
        analysis; genetic similarity alone does not answer these questions.
      </li>

      <li><strong>Compare lines of evidence.</strong>
        Consider genetic results alongside bed locations, environmental conditions
        and transport predictions. Explain where they agree or differ, which
        populations remain unsampled, and what further evidence would help.
      </li>
    </ol>

    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong>
      Results depend on which populations, individuals and genetic markers were
      sampled. Genetic patterns can reflect past as well as recent exchange;
      similarity does not demonstrate present-day propagule transport.
      Genetic differences alone do not establish local adaptation, and these
      analyses do not by themselves establish suitable restoration source material.
      Follow agreed arrangements for samples and derived data, including applicable
      Nation-defined requirements for holding, access, interpretation and further use.
    </p>

    <p><strong class="drawer-field-title">Linked outputs</strong></p>
    <ul>
      <li><button type="button" class="module-reference-link" data-module-link="connectivitySummary" data-guidance-module="connectivitySummary" aria-haspopup="dialog">Connectivity evidence summary</button></li>
    </ul>

    <p><strong class="drawer-field-title">Read more</strong></p>
    <ul>
      <li><a href="https://doi.org/10.1016/j.cub.2024.12.025" target="_blank" rel="noopener noreferrer">Bemmels et al. (2025): bull and giant kelp population genomics in BC/WA, including sampling and laboratory methods</a></li>
    </ul>`,
      "ratingBasis": "These ratings assume new tissue collection, laboratory processing and specialist analysis. Costs depend on the number of sites and samples, access requirements and the genetic measurements used. Existing suitable data can substantially reduce effort. Population genetic methods are well established, but sampling design, laboratory coordination, data checks and interpretation require specialist expertise. Genome-wide sequencing and analysis can increase costs and computing needs."
    },


    "canopyConfig": {
      "kind": "analysis",
      "tag": "Analysis",
      "title": "Canopy configuration",
      "summary": "Compare mapped canopy edge relative to canopy area to reflect kelp bed fragmentation.",
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Calculate and compare the canopy edge-to-area metric using consistent delineation and boundary rules.</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Describing different canopy configurations where beds have similar mapped extent.</li><li>Tracking whether edge increases or decreases relative to canopy area, alongside extent and local observations.</li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> Canopy maps resolving the relevant edges and extents of the canopies you are interested in, along with valid observation footprints.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol>
<li><strong>Measure canopy area and edge.</strong> Use <a href="https://r-spatial.github.io/sf/reference/geos_measures.html" target="_blank" rel="noopener noreferrer">sf::st_area()</a> for polygon area and <a href="https://r-spatial.github.io/sf/reference/geos_measures.html" target="_blank" rel="noopener noreferrer">sf::st_length()</a> on <a href="https://r-spatial.github.io/sf/reference/geos_unary.html" target="_blank" rel="noopener noreferrer">sf::st_boundary()</a> for perimeter. Identify edges created when the spatial data are clipped to assessment boundaries and handle them consistently.</li>
<li><strong>Calculate edge relative to area.</strong> Add the included canopy perimeter within each assessment area, then divide by total canopy area. Report both measurements and the ratio in consistent units, such as metres of edge per square metre of canopy.</li>
<li><strong>Check the mapping choices and explain the result.</strong> Repeat the calculation with reasonable alternative gap or boundary rules, or mapping resolutions (as a form of sensitivity test). Missing survey coverage must not be counted as an observed gap in the kelp. Show whether a changed ratio reflects more mapped edge, less canopy area, or both. </li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Zero mapped canopy means that the edge-to-area ratio will be undefined. Edge-to-area describes configuration; ecological connectivity or habitat effects require additional evidence.</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="distributionMap" data-guidance-module="distributionMap" aria-haspopup="dialog">Kelp distribution and configuration map</button></li></ul>
    <p><strong class="drawer-field-title">Read more</strong> <a href="https://fragstats.org/index.php/fragstats-metrics/patch-based-metrics/area-and-edge-metrics" target="_blank" rel="noopener noreferrer">FRAGSTATS: area and edge definitions</a></p><ul><li><a href="https://doi.org/10.1038/s43247-025-03134-y" target="_blank" rel="noopener noreferrer">California: canopy edge-to-area study</a></li></ul>`,
      "icon": "query_stats",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "ratingBasis": "These ratings assume suitable canopy extent polygons already exist. Area and perimeter calculations are established and inexpensive; matching patch rules, handling map boundaries and checking sensitivity to model choices need GIS work."
    },

    "pressureResponseAnalysis": {
      "kind": "analysis",
      "tag": "Analysis",
      "title": "Understanding what affects kelp",
      "summary": "Investigate potential pressures, kelp relationships and intervention effects.",
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Assess how environmental conditions and human activities may affect kelp, individually or together. This can help identify pressures to address, compare management options, and evaluate whether restoration, harvest or other interventions contributed to observed changes.</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Exploring kelp patterns alongside temperature, otter occupation, grazers, human uses or multiple pressures.</li><li>Assessing expected consequences or testing whether harvest, restoration or another intervention contributed to change.</li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> Kelp measurements, such as extent, density or biomass, and records of environmental conditions or human activities from matching locations and periods. Assessing potential effects also requires evidence of where and when kelp encounters a pressure and how it may respond. Evaluating an intervention requires records of what was done, where and when, plus observations and comparisons that help distinguish its effects from other changes—for example, surveys before and after the action at both intervention and comparison sites.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol><li><strong>Define what you want to understand.</strong> Choose the kelp measure, place, period and possible influences. Sketch how temperature, grazers, harvest, restoration or other factors might affect kelp; distinguish expected effects from changes already observed.</li>
<li><strong>Choose the approach that answers the question.</strong> These routes answer different questions; you do not need to complete all three:<ul><li><strong>Expected effects.</strong> Identify where and when kelp encounters a pressure, its intensity and what studies indicate about kelp responses. Where useful, apply a documented framework such as <a href="https://storage.googleapis.com/releases.naturalcapitalproject.org/invest-userguide/latest/en/habitat_risk_assessment.html" target="_blank" rel="noopener noreferrer">InVEST Habitat Risk Assessment</a>. Explain scores and evidence gaps; mapped overlap alone is not a measured effect.</li><li><strong>Observed relationships.</strong> Match kelp measurements with environmental or activity records from suitable places and periods. Use <a href="https://search.r-project.org/R/refmans/stats/html/lm.html" target="_blank" rel="noopener noreferrer">stats::lm()</a> for suitable straight-line relationships, or <a href="https://search.r-project.org/CRAN/refmans/mgcv/html/gam.html" target="_blank" rel="noopener noreferrer">mgcv::gam()</a> for different types of curve-shaped relationships. Consider other explanations and delayed responses, and test predictions with data not used to fit the model.</li><li><strong>Intervention effects.</strong> A <a href="https://kelpforestalliance.com/kelp-restoration-guidebook/6-0-monitoring-and-evaluation/" target="_blank" rel="noopener noreferrer">Before–After–Control–Impact (BACI) design</a> compares change at treated or affected sites with change at comparable untreated sites. Use repeated observations before and after, with multiple independent sites where feasible. <a href="https://search.r-project.org/CRAN/refmans/nlme/html/lme.html" target="_blank" rel="noopener noreferrer">nlme::lme()</a> or <a href="https://search.r-project.org/CRAN/refmans/glmmTMB/html/glmmTMB.html" target="_blank" rel="noopener noreferrer">glmmTMB::glmmTMB()</a> can estimate that comparison while accounting for repeated measurements when correctly specified.</li></ul></li>
<li><strong>Check other explanations and assumptions.</strong> Account for sampling season, other changing conditions and similarities among nearby sites or successive years. Test sensitivity to the sites, periods and assumptions chosen.</li>
<li><strong>Report the finding and its limits.</strong> Keep expected risks, observed relationships and evidence of intervention effects distinct. Where an effect is estimated, report its size and uncertainty; state what the design cannot establish.</li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> <strong>It is very hard to establish causal relationships in natural settings.</strong> Correlation is not causation; risk scores are not measured damage or loss probabilities. Additive scores do not prove that different pressures actually interact with each other or with kelp.</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="kelpPressurePathways" data-guidance-module="kelpPressurePathways" aria-haspopup="dialog">Evidence on what affects kelp</button></li><li><button type="button" class="module-reference-link" data-module-link="statusTrendReport" data-guidance-module="statusTrendReport" aria-haspopup="dialog">Kelp change, persistence and recovery summary</button></li><li><button type="button" class="module-reference-link" data-module-link="monitoringPlanBrief" data-guidance-module="monitoringPlanBrief" aria-haspopup="dialog">Evidence gaps and monitoring plan</button></li></ul>
<p><strong class="drawer-field-title">Read more</strong></p>
<ul>
  <li><a href="https://publications.gc.ca/collections/collection_2024/mpo-dfo/fs70-5/Fs70-5-2024-024-eng.pdf" target="_blank" rel="noopener noreferrer">DFO (2024): cumulative-impact mapping framework</a></li>
  <li><a href="https://www.pugetsoundinstitute.org/kelp-eelgrass-risk-assessment/" target="_blank" rel="noopener noreferrer">Puget Sound: InVEST kelp risk assessment</a></li>
  <li><a href="https://doi.org/10.3389/fmars.2025.1537498" target="_blank" rel="noopener noreferrer">Man et al. (2025): kelp–environment study, Broughton Archipelago</a></li>
  <li><a href="https://kelpforestalliance.com/kelp-forest-ecosystem-monitoring/2-0-principles-of-monitoring-and-reporting/" target="_blank" rel="noopener noreferrer">Kelp Forest Alliance: monitoring and BACI, section 2.4</a></li>
  <li><a href="https://cschwarz-stat-sfu-ca.github.io/Stat-Ecology-Chapters-html/" target="_blank" rel="noopener noreferrer">Carl Schwarz: BACI study design and analysis, with R examples</a></li>
  <li><a href="https://doi.org/10.1002/eap.1484" target="_blank" rel="noopener noreferrer">Krumhansl et al. (2017): BC harvest-response study</a></li>
<li><a href="https://www.usgs.gov/publications/dynamic-and-context-dependent-keystone-species-effects-kelp-forests" target="_blank" rel="noopener noreferrer">Regional sea-otter and kelp study</a></li></ul>`,
      "icon": "query_stats",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "ratingBasis": "These ratings cover modelling or intervention assessment using existing, matched observations. Regression, BACI and established risk frameworks are established, but need specialist skills for statistical analysis. Coordinating multiple datasets adds effort; a simple exposure review can be easier. "
    },
    "dispersalModel": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "query_stats",
      "title": "Propagule-transport modelling",
      "summary": "Estimate where kelp spores may travel and which areas could supply or receive them.",
      "contentStatus": "New content for review",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓*"
        }
      },
      "body": `
    <p><strong class="drawer-field-title">Purpose</strong>
      Estimate how currents may carry kelp spores between beds or toward other
      areas. This can inform restoration planning and identify potential
      connections to investigate through monitoring or genetic studies.
    </p>

    <p><strong class="drawer-field-title">Best for</strong></p>
    <ul>
      <li>Investigating which beds could supply spores to other beds or candidate restoration areas.</li>
      <li>Comparing potential connections among areas, including directional (one-way) connections.</li>
      <li>Exploring how transport may vary among release periods, years or ocean conditions.</li>
    </ul>

    <p><strong class="drawer-field-title">Inputs</strong>
      Ocean-current model outputs covering the locations, depths and periods
      of interest; mapped source beds and receiving areas; and information
      on spore release timing, survival and how long spores remain capable of
      settling. Include observations that can help check the currents and
      biological assumptions. Estimates of spore production are needed if
      comparing the numbers supplied by different beds.
    </p>

    <p><strong class="drawer-field-title">Main steps</strong></p>
    <ol>
      <li><strong>Define the question and areas to compare.</strong>
        Choose the kelp species, source beds, possible receiving areas and
        release periods. Decide whether the question concerns transport
        between existing beds, delivery to restoration areas or another
        clearly defined comparison.
      </li>

      <li><strong>Check whether the current model is suitable.</strong>
        With an oceanographic specialist, assess whether your oceanographic model represents what you need it to (for example, nearshore currents, depths and time periods). Additional current measurements or model development may be needed.
      </li>

      <li><strong>Set the biological assumptions.</strong>
        Specify when and where spores are released, their transport duration, survival and any sinking or settlement behaviour represented. Define what counts as arrival at a receiving area. Decide whether source beds are assigned equal release “strength” or if releases differ by source point (for example, based on kelp bed size).
      </li>

      <li><strong>Simulate transport.</strong>
        Release virtual particles representing spores from the source beds and track their movement through the modelled currents. Include relevant release dates and ocean conditions that can represent changing conditions. 
      </li>

      <li><strong>Summarize potential connections.</strong>
Calculate the proportion of released particles reaching each receiving area within the stated time and according to your arrival rules. Report direction, travel time and variation among release periods. Distinguish these proportions from estimated numbers of spores arriving, which also depend on source production and survival.      </li>

      <li><strong>Check how assumptions affect the results.</strong>
        Repeat simulations using reasonable alternative release dates,
        transport durations and biological assumptions. Identify connections
        that remain consistent and those that change substantially.
        Compare with available field and genetic evidence, recognizing that
        these describe different parts of the dispersal process.
      </li>
    </ol>

    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong>
      Simulated arrival does not demonstrate settlement, survival, recruitment or genetic exchange. Results depend on how well currents and kelp biology are represented, particularly near shore. Modelled connections alone do not establish suitable restoration source material or guarantee recovery. State the locations, periods and conditions represented, and where predictions remain untested.
    </p>

    <p><strong class="drawer-field-title">Linked outputs</strong></p>
    <ul>
      <li><button type="button" class="module-reference-link" data-module-link="connectivitySummary" data-guidance-module="connectivitySummary" aria-haspopup="dialog">Connectivity evidence summary</button></li>
    </ul>

    <p><strong class="drawer-field-title">Read more</strong></p>
    <ul>
      <li><a href="https://doi.org/10.1002/ecy.4270" target="_blank" rel="noopener noreferrer">Wanner et al. (2024): Giant kelp dispersal modelling in California</a></li>
      <li><a href="https://docs.oceanparcels.org/en/latest/index.html" target="_blank" rel="noopener noreferrer">Parcels: a Python framework for particle tracking using ocean-circulation model outputs</a></li>
    </ul>`,
      "ratingBasis": "These ratings cover setting up and testing a kelp-transport simulation using existing ocean-current model outputs. Particle tracking is an established method, but kelp applications require specialist expertise and checks of currents and biological assumptions. Developing or refining the oceanographic model, or collecting new field data, adds cost and effort."
    },

    "uncertaintyAnalysis": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "game-icons:uncertainty",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "ratingBasis": "These ratings cover a moderate statistical review using existing data or model results. Uncertainty analyses range from simple checks of alternative assumptions to complex simulations needing specialist skills and more computing time. Many methods are well established, but their suitability depends on the data and question. Field effort is usually low; new validation surveys are additional.",
      "title": "Uncertainty and sensitivity analysis",
      "summary": "Test how evidence limitations and analytical choices affect the answer.",
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Quantify supported uncertainty and assess whether reasonable alternative assumptions change the conclusion.</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Assessing uncertainty in mapped area, biomass, differences or trends.</li><li>Comparing reference periods, thresholds, spatial units, masks, weights or model choices.</li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> The selected estimate and its inputs, available validation or sampling information, model assumptions and plausible alternatives. Retain dependencies among observations and error sources where known.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol><li><strong>Identify what could change the answer.</strong> List important sources of uncertainty, such as incomplete surveys, mapping errors, biomass conversions and model estimates. Separate these from choices such as assessment boundaries or reference periods.</li>
<li><strong>Estimate uncertainty using a suitable method.</strong> Use the sampling design for field estimates, model-based intervals for fitted relationships, or independent map-validation samples for mapped area estimates. Report important gaps that cannot be quantified rather than assigning arbitrary error ranges.<p><strong>Resampling, where suitable:</strong> For suitable data, <a href="https://search.r-project.org/CRAN/refmans/boot/html/boot.html" target="_blank" rel="noopener noreferrer">boot::boot()</a> can repeatedly resample independent sampling units, such as sites. For time series, <a href="https://search.r-project.org/CRAN/refmans/boot/html/tsboot.html" target="_blank" rel="noopener noreferrer">boot::tsboot()</a> can resample blocks of observations. Preserve relevant grouping and dependence, and recalculate the full result each time; these functions do not choose the design for you.</p></li>
<li><strong>Test your analytical choices explicitly.</strong> Consider rerunning your analysis using alternative thresholds, spatial masks, reference periods, spatial units or model choices. Compare the results and whether they would support a different decision.</li>
<li><strong>Explain what the uncertainty covers.</strong> Show the range of estimates and which choices matter most. Distinguish uncertainty in an average from uncertainty when predicting a new location, and identify sources of uncertainty you could not include in your calculations.</li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Kelp can be highly variable across time. This natural variability can mask real change or can indicate change that is within the natural range of variation. As a result, a non-significant slope does not establish no meaningful change, and significant change doesn’t mean ecologically meaningful change.</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="statusTrendReport" data-guidance-module="statusTrendReport" aria-haspopup="dialog">Kelp history and change maps</button></li><li><button type="button" class="module-reference-link" data-module-link="biomassSummary" data-guidance-module="biomassSummary" aria-haspopup="dialog">Biomass maps and bed comparisons</button></li></ul>
    <p><strong class="drawer-field-title">Read more</strong><ul>
    <li><a href="https://doi.org/10.1016/j.rse.2014.02.015" target="_blank" rel="noopener noreferrer">Olofsson et al. (2014): map accuracy and area uncertainty; general methods</a></li>
    <li><a href="https://doi.org/10.3389/fmars.2025.1537498" target="_blank" rel="noopener noreferrer">Man et al. (2025): comparability of area across different Landsat image methods</a></li>
    <li><a href="https://doi.org/10.1021/acs.est.5c07501" target="_blank" rel="noopener noreferrer">Frieder et al. (2025): West Coast status and change example</a></li></ul></p>`
    },

    "powerAnalysis": {
      "kind": "analysis",
      "tag": "Analysis",
      "icon": "query_stats",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "ratingBasis": "These ratings cover a simulation-based review using existing observations or models. Power and precision methods are established, but representing the sampling design, realistic variation and repeated observations requires advanced statistical skills. Large simulations can increase computing effort and specialist cost. Simple designs may need less capacity.",
      "title": "Change detectability and power analysis",
      "summary": "Assess what changes a proposed or existing monitoring design could detect.",
      "body": `<p><strong class="drawer-field-title">Purpose</strong> Evaluate precision or statistical power—the probability that a statistical hypothesis test detects a true effect when one actually exists (80% is a common target). Statistical power is defined by an explicitly amount of change you want to detect in some kelp metric under realistic assumptions about observation effort and analysis.</p>
    <p><strong class="drawer-field-title">Best for</strong></p><ul><li>Designing a monitoring program to determine the number of sites, repeat visits, sampling effort, or monitoring effort might be needed to detect a meaningful change.</li><li>Assessing whether a change of interest is likely to be distinguishable from variability.</li></ul>
    <p><strong class="drawer-field-title">Inputs</strong> A target metric and change to detect with your data, a proposed comparison or model, variance/dependence estimates from suitable observations or justified scenarios, and the proposed sampling design.Define the decision rule and desired statistical power where a test is used.</p>
    <p><strong class="drawer-field-title">Main steps</strong></p><ol><li><strong>Define the change worth detecting.</strong> Specify the metric, size and timing of change—for example, a 10% decline in kelp canopy over ten years. Choose the analysis and the rule for calling a change detectable. Agree on the desired chance of detecting that change.</li>
<li><strong>Describe realistic monitoring scenarios.</strong> Compare feasible numbers of independent sites, repeat visits and years of monitoring. Use pilot surveys or existing data to estimate typical variability. If you’re not sure, calculate across several plausible values of natural variability.</li>
<li><strong>Generate many example datasets for each scenario.</strong> Include the proposed change and realistic variation. <a href="https://stat.ethz.ch/R-manual/R-devel/library/stats/html/simulate.html" target="_blank" rel="noopener noreferrer">stats::simulate()</a> can generate observations from supported fitted models; more complex designs require a simulation tailored to their sampling and dependence. Set the proposed change explicitly rather than simply reproducing the observed trend.</li>
<li><strong>Apply the proposed analysis to every example.</strong> Calculate how often you can detect the specified change in your simulated data: this is estimated power. Also simulate no change and check how often the method incorrectly reports one. Count failed model fits and report how they were handled.</li>
<li><strong>Compare what each design could achieve.</strong> Show the expected detection rate or estimate precision alongside effort and monitoring duration. Repeat the comparison under alternative variability assumptions; report what remains uncertain rather than prescribing a universal sample size.</li></ol>
    <p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> There is no universal minimum number of years or samples. Power depends on the effect, variability, design and test. A non-significant result does not establish no change; assess detectability using a specified effect rather than the observed p-value. The Channel Islands study illustrates the approach, not a transferable kelp-canopy sample requirement.</p>
    <p><strong class="drawer-field-title">Linked outputs</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="powerReport" data-guidance-module="powerReport" aria-haspopup="dialog">Monitoring options and detectable change</button></li><li><button type="button" class="module-reference-link" data-module-link="monitoringPlanBrief" data-guidance-module="monitoringPlanBrief" aria-haspopup="dialog">Evidence gaps and monitoring plan</button></li></ul>
    <p><strong class="drawer-field-title">Read more</strong> <a href="https://doi.org/10.36967/2294207" target="_blank" rel="noopener noreferrer">Broms &amp; Lincome-Hatfield (2022): Channel Islands monitoring power analysis</a></p>`
    },

    // 
    // OUTPUTS
    //

    "distributionMap": {
      "kind": "output",
      "tag": "Output",
      "icon": "map",
      "title": "Kelp distribution and bed-pattern maps",
      "summary": "Map where kelp occurs and show differences in species, density or bed configuration where observations support them.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> A map of kelp observations for the area of interest. Depending on the question, it could show species locations, canopy extent, density observations or kelp canopy outlines that make patchiness visible.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Locate kelp relative to a planning area, proposed activity or restoration site.</li><li>Compare bed configuration alongside extent, or show where species and measured densities differ.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> Processed kelp maps or field locations, survey coverage and dates. Include density or edge-to-area results where assessed.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li><strong>Distribution.</strong> Use species layers or symbols where species were identified. Distinguish surveyed non-detections from places without observations.</li><li><strong>Density.</strong> Show measurements at their sampled locations or within the areas they represent. Use a continuous density map only where spatial estimates are supported.</li><li><strong>Bed pattern.</strong> Place comparable bed outlines or dates side by side, with canopy area and edge-to-area values. Keep map scale and mapping rules consistent; where alternatives were tested, show whether mapping choices change the pattern.</li></ul>

<figure class="output-example" data-output-preview="distribution"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Compare canopy area and bed pattern. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Compare canopy area and bed pattern</strong><p>Two maps at the same scale, each paired with its canopy area and edge-to-area value. Mark areas without observations.</p></div><figcaption>An optional layout for patchiness comparisons. Species or density maps may be more useful for other questions. Put supporting values, units and survey coverage beside the map.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Mapped edges and gaps depend on resolution and delineation rules. Edge-to-area does not establish habitat quality or biological connectivity. Surface-canopy maps may miss submerged kelp. Use the location detail permitted for the audience, including applicable Nation-defined requirements.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://kelpexplorer.hakai.org/" target="_blank" rel="noopener noreferrer">KelpExplorer: examples of kelp maps from drone, aircraft and satellite observations</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="status" data-guidance-module="status" aria-haspopup="dialog">Spatial summaries and comparisons</button></li><li><button type="button" class="module-reference-link" data-module-link="canopyConfig" data-guidance-module="canopyConfig" aria-haspopup="dialog">Canopy configuration</button></li></ul>`,
      "ratingBasis": "These ratings cover communicating existing mapped observations. Cartographic methods are established, with generally low additional cost and field effort. New mapping, field checks and interactive web development are additional."
    },

    "overlapMaps": {
      "kind": "output",
      "tag": "Output",
      "icon": "activity_zone",
      "title": "Kelp overlap and distance maps",
      "summary": "Show where kelp intersects a boundary or proposed use, stressors, and other spatial data.",
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> An annotated map of kelp and any protection boundaries or activities being considered, paired with metrics and buffer distances if spatial layers do not overlap. Alternative footprints or review buffers can be shown side by side where assessed.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Compare kelp representation within protected areas or management units.</li><li>See which beds overlap a proposed activity or lie nearby, and compare alternative footprints.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> Completed overlap or distance results.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li>•	Make kelp canopy, protected-area designations, proposed footprints and buffers visually distinct.</li><li>Where alternative spatial footprints or buffer distances were assessed, keep the map extent and measurement basis consistent between maps. If you are comparing several places, consider using paired charts as well as maps.</li></ul>

<figure class="output-example" data-output-preview="overlap"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Kelp overlap maps.</strong><p>Show kelp with alternative activity footprints or protected-area boundaries. Place the calculated overlap percentages, areas, or buffer distances beside each comparison.</p></div><figcaption>Choose the comparison relevant to the question.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Overlap is one input to an effects assessment; it does not prove that kelp will be exposed to stressors or that they are vulnerable to those stressors. Keep observation gaps visible.</p>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="overlapAnalysis" data-guidance-module="overlapAnalysis" aria-haspopup="dialog">Spatial overlap and proximity</button></li><li><button type="button" class="module-reference-link" data-module-link="status" data-guidance-module="status" aria-haspopup="dialog">Spatial summaries and comparisons</button></li><li><button type="button" class="module-reference-link" data-module-link="pressureResponseAnalysis" data-guidance-module="pressureResponseAnalysis" aria-haspopup="dialog">Understanding what affects kelp</button></li></ul>

<p><strong class="drawer-field-title">Explore related outputs</strong></p>
<ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="kelpPressurePathways" data-guidance-module="kelpPressurePathways" aria-haspopup="dialog">Kelp pressures and response pathways</button></li></ul>`,
      "ratingBasis": "These ratings cover presenting existing spatial results. Standard mapping and reporting methods are established and usually require little additional field effort."
    },

    "biomassSummary": {
      "kind": "output",
      "tag": "Output",
      "icon": "table_view",
      "title": "Biomass maps and bed comparisons",
      "summary": "Compare estimated kelp mass among beds or periods, with uncertainty and mapped predictions where available.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> A chart of biomass estimates for the beds or periods of interest, with uncertainty ranges. A map can show spatial predictions where available; a separate comparison can show biomass per unit area.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul>
<li>Identify beds that hold a large share of estimated biomass when reviewing protection or harvest options.</li>
<li>Compare potential harvest areas.</li>
<li>Review biomass gains or losses after harvest or restoration where comparable estimates are available from repeated surveys.</li>
<li>Target locations for additional surveys where uncertain biomass estimates could affect site comparisons or harvest planning.</li>
</ul>

<p><strong class="drawer-field-title">Inputs</strong> Completed biomass estimates, their species, plant parts, mass units, dates and areas, with uncertainty where available.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li>For comparisons, show each estimate with its uncertainty range on a common scale. Explain whether ranges describe bed-wide estimates or predictions at particular locations. Keep total biomass and biomass per unit area in separate views.</li><li>Where a map is available, distinguish sampled locations from mapped predictions and areas without supported estimates. Where alternative biomass relationships were tested, show whether they change the comparison.</li><li>•	Label the plant parts and whether the biomass estimate was from wet or dry mass when you report your results. Include a harvestable portion only where it was assessed on a comparable basis.</li></ul>

<figure class="output-example" data-output-preview="biomass"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Total biomass and biomass per unit area. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Total biomass and biomass per unit area</strong><p>Two aligned charts compare the same beds or periods: one for total mass and one for mass per unit area, each with available uncertainty ranges.</p></div><figcaption>Use one estimate where only one bed is being assessed. Add a biomass map or harvestable portion only where supported.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> A bed-wide estimate does not show biomass variation within the bed. Relationships used to predict biomass may not transfer across species, seasons or areas. Total biomass does not establish harvestable biomass; a few quality observations do not establish a bed-wide harvestable share.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://doi.org/10.3389/fenvs.2022.690963" target="_blank" rel="noopener noreferrer">McPherson &amp; Kudela (2022): field and UAV biomass estimates, California</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="biomassRelationship" data-guidance-module="biomassRelationship" aria-haspopup="dialog">Biomass estimation and modelling</button></li><li><button type="button" class="module-reference-link" data-module-link="uncertaintyAnalysis" data-guidance-module="uncertaintyAnalysis" aria-haspopup="dialog">Uncertainty and sensitivity analysis</button></li></ul>

<p><strong class="drawer-field-title">Explore related outputs</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="harvestQuantQual" data-guidance-module="harvestQuantQual" aria-haspopup="dialog">Harvest quantity and quality profiles</button></li></ul>`,
      "ratingBasis": "These ratings cover communicating existing biomass estimates. Charts and maps are established, but choosing comparable quantities and explaining uncertainty needs technical understanding."
    },

    "harvestQuantQual": {
      "kind": "output",
      "tag": "Output",
      "icon": "rule",
      "title": "Harvest quantity and quality profiles",
      "summary": "Compare the observed quantities and qualities relevant to a proposed kelp or spawn-on-kelp harvest.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> Profiles of the places or survey dates being considered for harvest. Pair relevant quantity estimates with photographs and observations of kelp health and quality for consumption.  For spawn-on-kelp harvest questions, include egg coverage, diameter, and condition where observed.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Compare observations against the intended use and harvester preferences.</li><li>See where quantity, visible condition and other valued qualities differ or remain unassessed.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> The intended use, dated observations, harvester assessments and relevant completed analyses. Include assessed quantities and applicable criteria where available.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li>Use the same labelled fields across profiles so readers can compare places or dates. State which qualities were observed and which were not assessed.</li><li>Photographs can show visible condition, including bryozoan cover where assessed. Use harvester descriptions for taste and texture; keep those observations distinct from image-based evidence.</li><li>For spawn-on-kelp, show egg coverage and condition separately from kelp condition. Clearly distinguish current observations from historical spawning records.</li></ul>

<figure class="output-example" data-output-preview="harvest"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Compare harvest qualities by place and date. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Compare harvest qualities by place and date</strong><p>A profile pairs a dated photograph with the relevant quantity estimate, kelp condition, harvester observations and, where relevant, herring egg observations. Mark unassessed attributes.</p></div><figcaption>Choose fields for the intended harvest. A quality comparison does not always require a biomass estimate.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Quality depends on the intended use and harvester preferences; it does not establish food safety. Avoid combining distinct attributes into an unexplained overall score. Respect applicable access, decision-making and disclosure arrangements; profiles do not authorize harvest.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://doi.org/10.1002/pan3.70049" target="_blank" rel="noopener noreferrer">Denley et al. (2025): bryozoan impacts and adaptive kelp-harvest management, BC</a></li><li><a href="https://open.canada.ca/data/en/dataset/d892511c-d851-4f85-a0ec-708bc05d2810" target="_blank" rel="noopener noreferrer">DFO: herring-spawn records</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="biomassRelationship" data-guidance-module="biomassRelationship" aria-haspopup="dialog">Biomass estimation and modelling</button></li><li><button type="button" class="module-reference-link" data-module-link="overlapAnalysis" data-guidance-module="overlapAnalysis" aria-haspopup="dialog">Spatial overlap and proximity</button></li><li><button type="button" class="module-reference-link" data-module-link="trend" data-guidance-module="trend" aria-haspopup="dialog">Change, trends and recovery</button></li><li><button type="button" class="module-reference-link" data-module-link="pressureResponseAnalysis" data-guidance-module="pressureResponseAnalysis" aria-haspopup="dialog">Understanding what affects kelp</button></li></ul>`,
      "ratingBasis": "These ratings cover presenting existing observations and estimates in comparable harvest profiles. The presentation methods are established, but interpreting qualities and reviewing them with harvesters and relevant decision-makers require coordination."
    },

    "statusTrendReport": {
      "kind": "output",
      "tag": "Output",
      "icon": "summarize",
      "title": "Kelp history and change maps",
      "summary": "Show where kelp has changed and place current conditions within the observation history.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> An observation-history plot paired with a map of change where spatial results are available. Include current status relative to a chosen reference, repeated detections or recovery against a stated target where these were assessed.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Locate gains and losses that a regional total may mask.</li><li>See recent improvement alongside current conditions that may remain below a reference level.</li><li>Track repeated canopy detections or progress towards a stated recovery target.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> Completed status, change, persistence or recovery results, the observation record, and any reference period or target used.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li><strong>History and status.</strong> Plot observations with dates, missing periods and any assessed reference or trend. Show status and direction of change separately, with supporting values and uncertainty where estimated. Where alternative reference periods or spatial units were tested, show whether they change the conclusion; Frieder et al. illustrates reference-period sensitivity.</li><li><strong>Spatial change.</strong> Where assessed, map gains, losses and areas without comparable observations. Use the same scale for paired maps.</li><li><strong>Persistence or recovery.</strong> Show detections alongside valid observation periods, or plot the selected measure against its stated recovery target. Pair with an intervention comparison when the question concerns an action’s contribution.</li></ul>

<figure class="output-example" data-output-preview="change"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Observation history alongside mapped gains and losses. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Observation history alongside mapped gains and losses</strong><p>Pair a time-series plot with a change map for the same assessment area. Mark any chosen reference, the periods being compared and gaps in observation.</p></div><figcaption>Persistence histories and recovery-target plots are alternatives where they better answer the question.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> A reference period is not automatically a recovery target or a definition of ecosystem health. Two dates show a difference, not a sustained trend. No detectable trend does not establish stability. Canopy return does not establish recovery of other values or an intervention’s effect.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://hakaiinstitute.github.io/kelp-drone-report-card/kelp-drone-report-card-methods/" target="_blank" rel="noopener noreferrer">Hakai: examples of site and regional status-and-trend report cards</a></li><li><a href="https://doi.org/10.1021/acs.est.5c07501" target="_blank" rel="noopener noreferrer">Frieder et al. (2025): reporting floating-kelp status and trends across large areas</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="status" data-guidance-module="status" aria-haspopup="dialog">Spatial summaries and comparisons</button></li><li><button type="button" class="module-reference-link" data-module-link="trend" data-guidance-module="trend" aria-haspopup="dialog">Change, trends and recovery</button></li><li><button type="button" class="module-reference-link" data-module-link="pressureResponseAnalysis" data-guidance-module="pressureResponseAnalysis" aria-haspopup="dialog">Understanding what affects kelp</button></li><li><button type="button" class="module-reference-link" data-module-link="uncertaintyAnalysis" data-guidance-module="uncertaintyAnalysis" aria-haspopup="dialog">Uncertainty and sensitivity analysis</button></li></ul>

<p><strong class="drawer-field-title">Explore related outputs</strong></p>
<ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="kelpPressurePathways" data-guidance-module="kelpPressurePathways" aria-haspopup="dialog">Kelp pressures and response pathways</button></li></ul>`,
      "ratingBasis": "These ratings cover explaining existing status and change results. Reporting methods are established, but interpreting reference choices and uncertainty requires statistical understanding. New status calculations, trend models and monitoring are additional."
    },

    "candidateSiteMap": {
      "kind": "output",
      "tag": "Output",
      "icon": "map",
      "title": "Candidate-site map and criteria",
      "summary": "Show why sites remain under consideration and which conditions need checking before selection.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> A map of candidate restoration or kelp aquaculture sites linked to a comparison grid. For each site, show the evidence against agreed criteria, necessary exclusions and unknown conditions. Include a shortlist where supported.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>See the reasons for progressing, questioning or excluding a site.</li><li>Target a field visit or specialist check at the uncertainty most relevant to site selection.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> The completed site-screening comparison, candidate locations, agreed criteria and supporting evidence.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li>Give sites matching labels on the map and grid. Distinguish conditions met, conditions not met and conditions not assessed, using the agreed criteria.</li><li>Make necessary conditions and exclusions visible alongside any preferences or scores. With few sites, short map callouts may replace a large grid.</li><li>Where alternative priorities, weights or assumptions were tested, show which sites remain on the shortlist and which depend on those choices. Identify the specific next check for each unresolved candidate.</li></ul>

<figure class="output-example" data-output-preview="candidates"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Where are the options, and what needs checking?. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Where are the options, and what needs checking?</strong><p>Match each site on the map to a row in a criteria grid. Show the main strength, unresolved condition and next check without hiding them inside a total score.</p></div><figcaption>Scores are optional. Use labels whose meanings follow the agreed criteria.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong>:  A site may score well overall and still fail to meet an essential requirement. Missing information may warrant further assessment before ruling a site in or out. Historical kelp presence does not confirm that conditions remain suitable. Consent, tenure, biosecurity and engineering requirements also need to be considered.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://kelpforestalliance.com/kelp-restoration-guidebook/4-0-getting-started-with-restoration/" target="_blank" rel="noopener noreferrer">Kelp Forest Alliance: restoration objectives (section 4.1) and site selection (section 4.4)</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="siteSuitabilityScreening" data-guidance-module="siteSuitabilityScreening" aria-haspopup="dialog">Site screening and prioritization</button></li><li><button type="button" class="module-reference-link" data-module-link="uncertaintyAnalysis" data-guidance-module="uncertaintyAnalysis" aria-haspopup="dialog">Uncertainty and sensitivity analysis</button></li></ul>

<p><strong class="drawer-field-title">Explore related outputs</strong></p><ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="monitoringPlanBrief" data-guidance-module="monitoringPlanBrief" aria-haspopup="dialog">Monitoring locations and schedule</button></li></ul>`,
      "ratingBasis": "These ratings cover communicating and reviewing an existing site comparison. The methods are established, but explaining trade-offs and information gaps requires technical input and coordination. New site assessments and field visits are additional."
    },

    "monitoringPlanBrief": {
      "kind": "output",
      "tag": "Output",
      "icon": "assignment",
      "title": "Monitoring locations and schedule",
      "summary": "Link priority information gaps to proposed survey locations and timing.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> A map of proposed monitoring locations linked to a survey calendar and work schedule. Connect each task to the question it would address and when the information is needed.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Coordinate observations needed before and after harvest, restoration or another intervention.</li><li>Distinguish targeted checks from continuing monitoring and identify timing or resource dependencies.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> Priority information gaps, proposed observations or analyses, any assessed monitoring designs, and available timing and resource information.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li>Use matching location or task labels across the map and schedule. Distinguish existing observation sites from new proposed locations.</li><li>Show survey windows, repeat visits and dependencies where defined, especially observations needed before an intervention. Include laboratory or analytical tasks where relevant.</li><li>Name the responsible role, expected effort where known, and the question each task addresses. Include arrangements for data holding, access, interpretation and sharing.</li></ul>

<div class="output-table-wrap"><table class="output-example-table"><caption>Example layout: tasks linked to locations and timing. No results are shown.</caption><thead><tr><th scope="col">Location or task</th><th scope="col">Question addressed</th><th scope="col">Timing and dependency</th><th scope="col">Responsibility and effort</th></tr></thead><tbody><tr><td>[Site or task label]</td><td>[Priority gap and proposed work]</td><td>[Survey window or preceding task]</td><td>[Responsible role and effort, where known]</td></tr></tbody></table></div>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> A proposed location or schedule is not a validated sampling design. Use the monitoring effort comparison where a design has been assessed. Leave unresolved access, resource and timing needs visible. More observations will not resolve every uncertainty.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/planning" target="_blank" rel="noopener noreferrer">CoastConnect: kelp drone-mapping planning guide and template (adapt to the chosen methods)</a></li><li><a href="https://cschwarz-stat-sfu-ca.github.io/Stat-Ecology-Chapters-html/" target="_blank" rel="noopener noreferrer">Carl Schwarz: planning and analysing BACI studies, with R examples</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="powerAnalysis" data-guidance-module="powerAnalysis" aria-haspopup="dialog">Change detectability and power analysis</button></li><li><button type="button" class="module-reference-link" data-module-link="uncertaintyAnalysis" data-guidance-module="uncertaintyAnalysis" aria-haspopup="dialog">Uncertainty and sensitivity analysis</button></li></ul>`,
      "ratingBasis": "These ratings cover preparing a plan from an existing evidence review. Planning methods are established, but prioritization and coordination require technical input and discussion. Detailed design studies, pilot surveys and carrying out the work are additional."
    },

    "connectivitySummary": {
      "kind": "output",
      "tag": "Output",
      "icon": "summarize",
      "title": "Kelp connectivity maps and comparisons",
      "summary": "Show predicted transport or genetic patterns among kelp beds/populations.",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "body": `<p><strong class="drawer-field-title">What it shows</strong> Two alternative products: maps of predicted transport among source and receiving beds, or maps and comparisons of genetic patterns among sampled populations. Either can stand alone depending on your goals and what results you have available.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Identify potential genetic source and receiving areas, considering predicted transport pathways and genetic patterns separately. </li><li>See genetic groupings or differences relevant to conservation and further assessment of restoration source material.</li>
<li>Identify potential restoration seed source material.</li>
</ul>

<p><strong class="drawer-field-title">Inputs</strong> Completed transport or genetic analyses, their locations and periods, and available uncertainty. Bed-spacing results can provide context.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li><strong>Transport results.</strong> Use a directional map or a grid with source beds in rows and receiving beds in columns. Define the mapped quantity; show differences among release periods or biological assumptions where tested.</li><li><strong>Genetic results.</strong> Show sampled populations and genetic groupings where identified. A paired comparison can show genetic differences between populations or variation within them, with uncertainty where estimated. Keep unsampled areas visible.</li><li>Where both genetic and model-based evidence types are available, describe where they agree, differ or address different processes. Use the location detail permitted for the audience.</li></ul>

<figure class="output-example" data-output-preview="transport"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Option 1 · predicted transport between beds. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Option 1 · predicted transport between beds</strong><p>Map estimated transport direction and relative strength, or use a source-by-receiving-bed grid. Label the release period and the quantity represented.</p></div><figcaption>Use with transport-model results. Do not present virtual-particle arrivals as observed recruitment.</figcaption></figure>

<figure class="output-example" data-output-preview="genetics"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: Option 2 · genetic patterns among populations. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>Option 2 · genetic patterns among populations</strong><p>Map sampled populations and any identified groupings. Pair the map with a comparison of genetic differences or within-population variation.</p></div><figcaption>Use with population-genetic results. This example is an alternative to the transport view, not a required second analysis.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Simulated arrivals do not establish recruitment or establishment. Genetic similarity alone does not establish current exchange or its direction, and nearby beds need not exchange spores. These findings do not by themselves establish suitable restoration source material.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://doi.org/10.1016/j.cub.2024.12.025" target="_blank" rel="noopener noreferrer">Bemmels et al. (2025): population genetic patterns in bull and giant kelp, BC/WA</a></li><li><a href="https://doi.org/10.1002/ecy.4270" target="_blank" rel="noopener noreferrer">Wanner et al. (2024): simulated dispersal and giant-kelp dynamics, California</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="overlapAnalysis" data-guidance-module="overlapAnalysis" aria-haspopup="dialog">Spatial overlap and proximity</button></li><li><button type="button" class="module-reference-link" data-module-link="canopyConfig" data-guidance-module="canopyConfig" aria-haspopup="dialog">Canopy configuration</button></li><li><button type="button" class="module-reference-link" data-module-link="dispersalModel" data-guidance-module="dispersalModel" aria-haspopup="dialog">Propagule-transport modelling</button></li><li><button type="button" class="module-reference-link" data-module-link="geneticConnectivityAnalysis" data-guidance-module="geneticConnectivityAnalysis" aria-haspopup="dialog">Population genetic analysis</button></li></ul>`,
      "ratingBasis": "These ratings cover communicating existing spatial, transport or genetic findings. Mapping methods are established, but interpreting different evidence types and periods requires specialist input."
    },

    "kelpPressurePathways": {
      "kind": "output",
      "tag": "Output",
      "title": "Kelp pressures and response pathways",
      "summary": "Show how activities and environmental conditions may affect kelp, the evidence for those pathways and where actions could intervene.",
      "body": `<p><strong class="drawer-field-title">What it shows</strong>An evidence-informed pathway diagram linking activities or environmental conditions to kelp, directly or through other species and processes. A pressure map or intervention-effect comparison may be more useful where those assessments were completed, but a belief network diagram can be built from expert knowledge and does not require a fitted statistical model.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>See how several influences could contribute to the observed kelp response.</li><li>Identify which part of a pathway a proposed action could address and which influences would remain.</li><li>Locate an uncertain relationship where further evidence could change the interpretation.</li></ul>

<p><strong class="drawer-field-title">Inputs</strong> Your management question or problem, selected kelp metrics, existing evidence for proposed relationships and any completed pressure or intervention analyses. Include appropriately shared knowledge under applicable arrangements.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li><strong>Pathway diagram.</strong> Label the activities, conditions, intermediate processes and kelp measure. Explain what arrows mean, link proposed relationships to evidence and distinguish locally assessed links from hypotheses or evidence from elsewhere.</li><li><strong>Pressure map.</strong> Where risk or exposure was assessed, show its spatial pattern and explain the quantity or score. Identify the pressures included and any treatment of their combined effects.</li><li><strong>Intervention comparison.</strong> Where assessed, show observations before and after at intervention and comparison sites, alongside the estimated difference in their changes and its uncertainty. Pair with the kelp history plot where useful.</li></ul>

<figure class="output-example" data-output-preview="effects"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: How could these influences affect kelp?. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>How could these influences affect kelp?</strong><p>Arrange activities or environmental conditions, intermediate processes and the selected kelp measure as connected nodes. Mark where a proposed action would act and where evidence is missing.</p></div><figcaption>A layout for a conceptual, evidence-informed diagram; no model fit is required. Estimated relationships can be added where an appropriate analysis was completed.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> A diagram does not establish cause. Be clear about uncertainties, and identify important influences not assessed in your analysis. The strongest statistical relationship is not automatically the highest management priority.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://www.pugetsoundinstitute.org/kelp-eelgrass-risk-assessment/" target="_blank" rel="noopener noreferrer">Puget Sound Institute: kelp and eelgrass risk maps and reporting</a></li><li><a href="https://publications.gc.ca/collections/collection_2024/mpo-dfo/fs70-5/Fs70-5-2024-024-eng.pdf" target="_blank" rel="noopener noreferrer">DFO (2024): cumulative-impact mapping framework and examples</a></li><li><a href="https://doi.org/10.1002/eap.1484" target="_blank" rel="noopener noreferrer">Krumhansl et al. (2017): assessing kelp-harvest effects, BC</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="overlapAnalysis" data-guidance-module="overlapAnalysis" aria-haspopup="dialog">Spatial overlap and proximity</button></li><li><button type="button" class="module-reference-link" data-module-link="pressureResponseAnalysis" data-guidance-module="pressureResponseAnalysis" aria-haspopup="dialog">Understanding what affects kelp</button></li><li><button type="button" class="module-reference-link" data-module-link="uncertaintyAnalysis" data-guidance-module="uncertaintyAnalysis" aria-haspopup="dialog">Uncertainty and sensitivity analysis</button></li></ul>

<p><strong class="drawer-field-title">Explore related outputs</strong></p>
<ul class="module-links"><li><button type="button" class="module-reference-link" data-module-link="statusTrendReport" data-guidance-module="statusTrendReport" aria-haspopup="dialog">Kelp history and change maps</button></li></ul>`,
      "icon": "summarize",
      "facts": {
        "cost": {
          "label": "Cost",
          "symbol": "$$"
        },
        "capacity": {
          "label": "Capacity",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "symbol": "⇄⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "symbol": "✓"
        }
      },
      "ratingBasis": "These ratings cover presenting existing evidence in a pathway diagram, pressure map or intervention comparison. Diagramming and mapping methods are established; selecting defensible links and explaining uncertainty needs technical input and review. New evidence reviews, risk assessments, modelling and intervention studies are additional."
    },

    "powerReport": {
      "kind": "output",
      "tag": "Output",
      "icon": "description",
      "title": "Monitoring effort and detection curves",
      "summary": "Show how additional sites, visits or years are expected to improve detection or estimate precision.",
      "body": `<p><strong class="drawer-field-title">What it shows</strong> Curves or paired comparisons showing expected monitoring performance as effort increases. Depending on the analysis, you can show the chance of detecting a specified change or the expected precision of an estimate under a current or proposed monitoring program.</p>

<p><strong class="drawer-field-title">Uses</strong></p>
<ul><li>Compare what additional monitoring effort is expected to achieve.</li><li>Identify designs worth considering within the available time and resources.</li><li>Explain why a proposed number of sites, visits or years is needed for your analysis. </li></ul>

<p><strong class="drawer-field-title">Inputs</strong> Completed monitoring-design evaluation (including power analysis), the change you want to detect and precision that you want to achieve with your sampling, and effort or cost estimates where available.</p>

<p><strong class="drawer-field-title">Showing your findings</strong></p>
<ul><li>Label the monitoring effort on one axis and the expected detection probability or precision on the other. Use separate curves or panels for the designs being compared.</li><li>Show an agreed performance objective only where one was set. Where alternative variability assumptions were tested, show whether they change the design comparison. Label ranges across assumptions separately from statistical uncertainty.</li><li>Place practical requirements beside the curves: sites, visits, years, access and costs where estimated. Carry selected design options into the monitoring locations and schedule.</li></ul>

<figure class="output-example" data-output-preview="power"><div class="output-placeholder" role="img" aria-label="Graphic placeholder: What does additional monitoring achieve?. No results are shown."><span class="output-placeholder-label">Graphic placeholder · no results shown</span><strong>What does additional monitoring achieve?</strong><p>Plot expected detection probability against sites, visits or years, with separate curves for the assessed designs. For precision analyses, show how the expected uncertainty range changes instead.</p></div><figcaption>State the change being tested and any agreed objective. No performance target, costs or results are supplied by this placeholder.</figcaption></figure>

<p><strong class="drawer-field-title"><span style="color:var(--gold)">Interpretation considerations</span></strong> Expected performance depends on the specified change, natural variability, study design and analysis. A change you can detect statistically is not automatically ecologically important. A high-performing design may be infeasible, and there is no universal minimum number of sites or years.</p>

<p><strong class="drawer-field-title">Read more</strong></p>
<ul><li><a href="https://irma.nps.gov/DataStore/FileSource/Get/2294207?filename=MEDN_CHIS_Kelp_Forest_Power_Analysis.pdf" target="_blank" rel="noopener noreferrer">Broms &amp; Lincome-Hatfield (2022): comparing monitoring precision and power, Channel Islands, California</a></li></ul>

<p><strong class="drawer-field-title">Explore related analyses</strong></p><ul><li><button type="button" class="module-reference-link" data-module-link="powerAnalysis" data-guidance-module="powerAnalysis" aria-haspopup="dialog">Change detectability and power analysis</button></li></ul>`,
      "facts": {
        "cost": {
          "label": "Cost",
          "icon": "payments",
          "symbol": "$"
        },
        "capacity": {
          "label": "Capacity",
          "icon": "settings",
          "symbol": "⚙⚙"
        },
        "logistics": {
          "label": "Logistics",
          "icon": "sync_alt",
          "symbol": "⇄"
        },
        "readiness": {
          "label": "Method maturity",
          "icon": "check_circle",
          "symbol": "✓"
        }
      },
      "ratingBasis": "These ratings cover presenting the results of power analysis. Reporting methods are well established, but requires statistical understanding. New simulations, pilot surveys and implementation of monitoring are not included."
    }
  };

  window.kelpGuideSources = {
    "explorer": "https://kelpexplorer.hakai.org/",
    "timmer": "https://doi.org/10.3389/fenvs.2024.1338483",
    "mapp": "https://mappocean.org/wp-content/uploads/2021/07/MaPP_Kelp_Monitoring_Methods_2021.pdf",
    "bryo": "https://doi.org/10.1002/pan3.70049",
    "outplant": "https://doi.org/10.1111/jpy.70232",
    "bryoProject": "https://uvicspectral.com/keb",
    "patch": "https://doi.org/10.1038/s43247-025-03134-y",
    "edge": "https://fragstats.org/index.php/fragstats-metrics/patch-based-metrics/area-and-edge-metrics",
    "genetics": "https://doi.org/10.1016/j.cub.2024.12.025",
    "geneticsPDF": "https://owensgl.github.io/papers/Bemmels2025.pdf",
    "dispersal": "https://doi.org/10.1002/ecy.4270",
    "harvest": "https://doi.org/10.1002/eap.1484",
    "landsat": "https://catalogue.hakai.org/dataset/ca-cioos_7cafde4f-bdd5-4b95-a41d-7939ddcf08c6",
    "droneData": "https://catalogue.hakai.org/dataset/ca-cioos_291b98a4-d868-462c-852a-d6cf79ecf6ce",
    "acoData": "https://catalogue.hakai.org/en/dataset/ca-cioos_e8343aa0-dbea-4267-9f78-662bec08d4bc",
    "acoNorth": "https://catalogue.hakai.org/en/dataset/ca-cioos_132cecdf-de8a-4b17-b610-0e2b3a343812",
    "monitoring": "https://kelpforestalliance.com/kelp-forest-ecosystem-monitoring/2-0-principles-of-monitoring-and-reporting/",
    "restoration": "https://kelpforestalliance.com/kelp-restoration-guidebook/4-0-getting-started-with-restoration/",
    "reporting": "https://doi.org/10.1021/acs.est.5c07501",
    "reportingCode": "https://github.com/SCCWRP/KelpAreaIndicator",
    "planning": "https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/planning",
    "collection": "https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/collection",
    "processing": "https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/processing",
    "analysis": "https://coastconnect.ca/monitoring-methods/kelp-drone-mapping/analysis",
    "habitat": "https://habitat-mapper.readthedocs.io/en/stable/",
    "satellite": "https://habitat-mapper.readthedocs.io/en/stable/models/kelp-satellite/",
    "postprocess": "https://habitat-mapper.readthedocs.io/en/stable/guides/post-process-kelp-drone/",
    "risk": "https://publications.gc.ca/collections/collection_2024/mpo-dfo/fs70-5/Fs70-5-2024-024-eng.pdf",
    "kelpRisk": "https://www.pugetsoundinstitute.org/kelp-eelgrass-risk-assessment/",
    "otters": "https://www.usgs.gov/publications/dynamic-and-context-dependent-keystone-species-effects-kelp-forests",
    "spawn": "https://open.canada.ca/data/en/dataset/d892511c-d851-4f85-a0ec-708bc05d2810",
    "wa": "https://dnr.wa.gov/aquatics/aquatic-science/nearshore-habitat-program/kelp-monitoring",
    "ocap": "https://fnigc.ca/ocap-training/",
    "alaska": "https://doi.org/10.1093/aob/mcad149",
    "edna": "https://coastconnect.ca/monitoring-methods/environmental-dna"
  };
  window.kelpGuideMappings = ["drone", "planet", "landsat", "aco"];

  const content = window.kelpContent || (window.kelpContent = {});
  content.modules = modules;
  content.getModule = function (id) { return modules[id]; };
  window.modules = modules;
})(window);
