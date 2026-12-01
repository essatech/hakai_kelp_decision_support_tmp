// Question-page copy and module groups. Load after pathway-data-options.js.
// Structural split only: module wording and pathway behaviour are unchanged.
(function (window) {
  "use strict";
  const pageConfigs = {
    "mspDistribution": {
      "showDataFitness": true,
      "page": {
        "contextLabel": "Marine Spatial Planning",
        "contextHref": "msp.html",
        "breadcrumbLabel": "Kelp distribution",
        "title": "Where are canopy-forming kelps distributed?",
        "shortQuestion": "Where are canopy-forming kelps distributed?",
        "lead": "Describe where surface-canopy kelp has been detected using observations suited to the planning question. Keep unobserved areas separate from valid surveys with no detection.",
        "answer": "This pathway produces a spatial picture of where visible surface-canopy kelp has been detected. Depending on the data, it may show all canopy-forming kelp together or distinguish Bull Kelp and Giant Kelp. It describes mapped distribution—not biomass, ecosystem health, productivity, or whether a proposed action is acceptable.",
        "previewLabel": "Example: kelp distribution map",
        "supports": ["Map canopy, species or patch configuration."],
        "limitations": ["Unobserved kelp, biomass or habitat quality from canopy alone."],
        "recommended": {
          "metric": "Any-species canopy extent",
          "data": "Landsat or Planet kelp data",
          "analysis": "Spatial status summary",
          "output": "Kelp distribution map and measurements"
        },
        "decisionContextNote": "",
        "contextApplications": [],
        "relatedQuestions": [
          {
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html"
          },
          {
            "title": "How much mapped kelp is represented within protected areas?",
            "href": "msp-representation.html"
          },
          {
            "title": "Where do kelp beds overlap with uses, protected areas and potential stressors?",
            "href": "msp-overlap-stressors.html"
          }
        ]
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "speciesPresence",
            "speciesExtent"
          ],
          "recommended": "extentAny"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "landsat",
            "planet",
            "aco",
            "drone",
            "field",
            "eDNA",
            "populationGenetics"
          ],
          "recommended": "landsat"
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "status",
            "trend",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "status"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "distributionMap",
            "representation",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "distributionMap"
        }
      ]
    },
    "mspOverlapStressors": {
      "page": {
        "contextLabel": "Marine Spatial Planning",
        "contextHref": "msp.html",
        "breadcrumbLabel": "Overlap, values, and stressors",
        "title": "Where do kelp beds overlap with uses, protected areas and potential stressors?",
        "lead": "Use comparable kelp and coastal-activity layers to screen potential interactions. Exposure and ecological effects require evidence beyond mapped overlap.",
        "shortQuestion": "Where does kelp overlap with uses, protection and pressures?",
        "answer": "This pathway shows where mapped kelp coincides with coastal values, uses, or stressors. It is a screening product that can identify places needing engagement, validation, monitoring, or mitigation; spatial overlap alone does not demonstrate ecological impact or causation.",
        "previewLabel": "Placeholder image; to be replaced",
        "supports": ["Screen overlap; assess risk or response when evidence supports it."],
        "limitations": ["Ecological damage or acceptable use from overlap alone."],
        "recommended": {
          "metric": "Spatial overlap and proximity",
          "data": "Kelp layers, stressor layers, planning boundaries, and authorized local knowledge",
          "analysis": "Screening for potential exposure to multiple pressures",
          "output": "Kelp overlap map and summary"
        },
        "relatedQuestions": [
          {
            "label": "Recent and long-term change",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": ""
          },
          {
            "label": "Population connectivity",
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html",
            "summary": ""
          },
          {
            "title": "How much mapped kelp is represented within protected areas?",
            "href": "msp-representation.html"
          }
        ],
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "modules": [
            "spatialProximity",
            "extentAny",
            "speciesPresence"
          ],
          "recommended": "spatialProximity",
          "subtitle": ""
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "modules": [
            "nationKnowledge",
            "landsat",
            "planet",
            "aco",
            "drone",
            "field",
            "stressorData",
            "environmentalData"
          ],
          "recommended": "stressorData",
          "adaptive": false,
          "subtitle": ""
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "modules": [
            "overlapAnalysis",
            "status",
            "trend",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "overlapAnalysis",
          "subtitle": ""
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "modules": [
            "representation",
            "cumulativeAssessment",
            "distributionMap",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "representation",
          "subtitle": ""
        }
      ]
    },
    "mspChangeRefugia": {
      "page": {
        "contextLabel": "Marine Spatial Planning",
        "contextHref": "msp.html",
        "breadcrumbLabel": "Persistence and regional change",
        "title": "Where is kelp changing or persisting?",
        "shortQuestion": "Where is kelp changing or persisting?",
        "answer": "This pathway describes where kelp has been persistent, variable, or declining over the observed period. It supports spatial comparisons and monitoring priorities. Historical persistence alone cannot identify a future climate refugium or establish resilience.",
        "previewLabel": "Example: regional status and change map",
        "supports": ["Compare observed kelp change and repeated detections among areas."],
        "limitations": ["Future refugia or causal otter effects from persistence alone."],
        "recommended": {
          "metric": "Persistence, interannual variability, and annual maximum extent",
          "data": "Consistent coast-wide time series plus environmental and stressor context",
          "analysis": "Spatial/temporal comparison and environmental-context screening",
          "output": "Observed kelp change and repeated-detection summary"
        },
        "lead": "Compare repeated kelp detections, variation and observed change among planning areas. Environmental observations can help investigate possible explanations.",
        "decisionContextNote": "",
        "contextApplications": [],
        "relatedQuestions": [
          {
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html"
          },
          {
            "title": "Where are canopy-forming kelps distributed?",
            "href": "msp-distribution.html"
          },
          {
            "title": "Where should kelp restoration be investigated?",
            "href": "restoration-opportunity.html"
          }
        ]
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "persistence",
            "speciesExtent",
            "speciesPresence"
          ],
          "recommended": "persistence"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "landsat",
            "planet",
            "drone",
            "environmentalData",
            "stressorData",
            "field"
          ],
          "recommended": "landsat",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "trend",
            "pressureResponseAnalysis",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "trend"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "statusTrendReport",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "statusTrendReport"
        }
      ]
    },
    "mspRepresentation": {
      "page": {
        "contextLabel": "Marine Spatial Planning",
        "contextHref": "msp.html",
        "breadcrumbLabel": "Representation and MPA reporting",
        "title": "How much mapped kelp is represented within protected areas?",
        "shortQuestion": "How much mapped kelp is represented within protected areas?",
        "lead": "In addition to the kelp data sources below, this pathway requires spatial boundaries for proposed and/or established marine protected areas (MPAs). Confirm boundary provenance, designation status, dates, and the appropriate reporting scale before interpreting representation.",
        "answer": "This pathway calculates explicitly defined amounts and proportions of mapped surface canopy within proposed or established protected areas. The percentages describe representation within the stated observation coverage, not protection effectiveness or adequacy.",
        "previewLabel": "Example: protected-area representation summary",
        "supports": ["Report mapped area and percentages with explicit denominators."],
        "limitations": ["Effective or adequate protection from representation alone."],
        "recommended": {
          "metric": "Kelp extent and persistence within protected areas",
          "data": "Coast-wide Landsat or Planet kelp data plus protected-area boundaries",
          "analysis": "Representation analysis with an explicit temporal comparison where appropriate",
          "output": "Protected-area kelp map and percentages"
        },
        "relatedQuestions": [
          {
            "label": "Temporal context",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": "Check whether apparent representation changes reflect canopy changes, observation coverage, or changes to designation boundaries."
          },
          {
            "title": "Where are canopy-forming kelps distributed?",
            "href": "msp-distribution.html"
          },
          {
            "title": "Where do kelp beds overlap with uses, protected areas and potential stressors?",
            "href": "msp-overlap-stressors.html"
          }
        ],
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "speciesExtent",
            "speciesPresence",
            "persistence"
          ],
          "recommended": "extentAny"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "landsat",
            "planet",
            "aco",
            "drone",
            "field",
            "environmentalData"
          ],
          "recommended": "landsat",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "overlapAnalysis",
            "status",
            "trend",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "overlapAnalysis"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "representation",
            "statusTrendReport",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "representation"
        }
      ]
    },
    "harvestDistribution": {
      "showDataFitness": true,
      "page": {
        "contextLabel": "Wild Kelp Harvest",
        "contextHref": "harvest.html",
        "breadcrumbLabel": "Kelp distribution",
        "title": "Where is kelp in the proposed harvest area?",
        "shortQuestion": "Where is kelp in the proposed harvest area?",
        "answer": "This pathway produces a spatial picture of mapped kelp that can support early harvest planning. It can identify areas for closer review and field validation, but mapped occurrence is not the same as harvestable biomass and does not establish an allowable harvest level.",
        "previewLabel": "Example: mapped canopy and observation gaps in a harvest area",
        "supports": [
          "Map kelp and gaps within the proposed area."
        ],
        "limitations": [
          "Harvestable biomass or allowable removal from canopy alone."
        ],
        "recommended": {
          "metric": "Any-species canopy extent",
          "data": "Planet or other suitably detailed kelp data",
          "analysis": "Spatial status summary",
          "output": "Mapped kelp and survey gaps in the proposed area"
        },
        "relatedQuestions": [
          {
            "label": "Harvest suitability and amount",
            "title": "What kelp is suitable for the intended harvest, and how much is there?",
            "href": "harvest-biomass.html",
            "summary": "Assess standing biomass, consumption quality or the amount meeting explicit harvest criteria."
          },
          {
            "label": "Recent and long-term change",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": "Consider recent change and longer-term patterns, where comparable observations support them."
          },
          {
            "label": "Population connectivity",
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html",
            "summary": "Distinguish mapped spatial structure from evidence of propagule exchange or gene flow."
          }
        ],
        "lead": "Map detected surface canopy within the defined proposed harvest area. This provides distribution evidence for review; it does not establish that kelp is harvestable or available for a particular use.",
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "speciesPresence",
            "speciesExtent"
          ],
          "recommended": "extentAny"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "landsat",
            "planet",
            "aco",
            "drone",
            "field",
            "eDNA",
            "populationGenetics"
          ],
          "recommended": "landsat"
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "status",
            "trend",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "status"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "distributionMap",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "distributionMap"
        }
      ]
    },
    "harvestBiomass": {
      "page": {
        "contextLabel": "Wild Kelp Harvest",
        "contextHref": "harvest.html",
        "breadcrumbLabel": "Harvest suitability and amount",
        "title": "What kelp is suitable for the intended harvest, and how much is there?",
        "shortQuestion": "What kelp is suitable for the intended harvest, and how much is there?",
        "answer": "Assess standing biomass, kelp health and quality for consumption, or the amount meeting stated harvest criteria. Quality can be assessed without a biomass estimate. Combined estimates require suitable biomass evidence and criteria assessed at compatible places, times and sampling units.",
        "previewLabel": "Example: harvest quantity, consumption quality and evidence gaps",
        "supports": [
          "Assess standing biomass or kelp health and quality for consumption.",
          "Estimate biomass meeting explicit harvest criteria where the evidence supports it."
        ],
        "limitations": [
          "Allowable removal, authorization or food safety from these observations alone."
        ],
        "recommended": {
          "metric": "Harvestable biomass; consumption quality where relevant",
          "data": "Compatible biomass observations and stated harvest criteria",
          "analysis": "Estimate biomass and assess the relevant criteria",
          "output": "Harvest evidence with supported amounts, quality observations and gaps"
        },
        "lead": "Define the intended harvest: species, plant parts, area, season and food use where relevant. Choose quantity, consumption quality or an amount meeting explicit criteria.",
        "decisionContextNote": "",
        "relatedQuestions": [
          {
            "label": "Recent and long-term change",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": "Place a biomass estimate within recent change and longer-term patterns, where comparable observations support them."
          },
          {
            "label": "Population connectivity",
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html",
            "summary": "Consider structural and functional evidence relevant to recolonization and rebuilding."
          },
          {
            "label": "Response after harvest",
            "title": "How well do kelp beds recover following harvest?",
            "href": "harvest-change.html",
            "summary": "Use harvest records, repeated observations, and suitable comparisons to examine response."
          }
        ],
        "contextApplications": [],
        "pathwayIntro": "Choose an assessment below. Consumption quality can be assessed on its own; estimating an amount that meets harvest criteria also needs representative biomass evidence."
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "biomass",
            "harvestableBiomass",
            "density",
            "extentAny",
            "kelpConsumptionQuality",
            "bryozoanCover"
          ],
          "recommended": "harvestableBiomass"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "fieldBiomass",
            "field",
            "drone",
            "planet",
            "aco",
            "landsat",
            "nationKnowledge",
            "pastInterventions",
            "eDNA",
            "environmentalData",
            "stressorData"
          ],
          "recommended": "fieldBiomass",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "biomassRelationship",
            "status",
            "trend",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "biomassRelationship"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "biomassSummary",
            "harvestRecommendation",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "biomassSummary"
        }
      ]
    },
    "harvestChange": {
      "page": {
        "contextLabel": "Wild Kelp Harvest",
        "contextHref": "harvest.html",
        "breadcrumbLabel": "Response and rebuilding after harvest",
        "title": "How well do kelp beds recover following harvest?",
        "shortQuestion": "How well do kelp beds recover following harvest?",
        "answer": "This pathway describes post-harvest changes in canopy or other directly monitored indicators. Temporal and spatial comparisons describe differences. A suitable BACI design can strengthen inference about the harvest contribution while accounting for background change.",
        "previewLabel": "Example: change and recovery summary",
        "supports": [
          "Describe change; assess harvest effects with a suitable design."
        ],
        "limitations": [
          "A harvest effect from an uncontrolled before/after difference."
        ],
        "recommended": {
          "metric": "Canopy extent; persistence where repeated observations support it",
          "data": "Comparable canopy observations and documented harvest records",
          "analysis": "Temporal comparison, or BACI where the complete design supports it",
          "output": "Post-harvest kelp change and uncertainty"
        },
        "lead": "Document the harvest action, then compare kelp observations over time and among suitable sites. Define recovery objectives before interpreting a return of canopy as recovery.",
        "decisionContextNote": "",
        "relatedQuestions": [
          {
            "label": "Regional context",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": "Compare post-harvest observations with short-term and long-term patterns beyond the target kelp bed."
          },
          {
            "label": "Population connectivity",
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html",
            "summary": "Consider evidence relevant to potential propagule supply, recolonization, and rebuilding."
          },
          {
            "label": "Harvest suitability and amount",
            "title": "What kelp is suitable for the intended harvest, and how much is there?",
            "href": "harvest-biomass.html",
            "summary": "Assess standing biomass, consumption quality or the amount meeting explicit harvest criteria."
          }
        ],
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "persistence",
            "extentAny",
            "biomass",
            "density"
          ],
          "recommended": "extentAny"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "landsat",
            "planet",
            "drone",
            "pastInterventions",
            "environmentalData",
            "field",
            "fieldBiomass"
          ],
          "recommended": "pastInterventions",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "trend",
            "pressureResponseAnalysis",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "trend"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "statusTrendReport",
            "cumulativeAssessment",
            "harvestRecommendation",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "statusTrendReport"
        }
      ]
    },
    "harvestFsc": {
      "page": {
        "contextLabel": "Wild Kelp Harvest",
        "contextHref": "harvest.html",
        "breadcrumbLabel": "FSC harvest",
        "title": "What evidence supports FSC kelp or spawn-on-kelp planning?",
        "shortQuestion": "What evidence supports FSC kelp or spawn-on-kelp planning?",
        "answer": "This pathway brings together Nation-authorized knowledge and mapped evidence to show where FSC access, commercial harvest, and kelp availability may interact. The result can support stewardship discussions while keeping decisions about disclosure, authority, priority, and acceptable use with the Nation.",
        "previewLabel": "Example: governance-controlled overlap brief",
        "supports": [
          "Review kelp, roe-on-kelp quality, spawning and timing evidence for Nation-led planning."
        ],
        "limitations": [
          "Resource sufficiency, access or harvest priority from a map."
        ],
        "recommended": {
          "metric": "Spatial overlap and proximity",
          "data": "Nation-authorized knowledge, kelp observations, and commercial-harvest information",
          "analysis": "Governance-appropriate overlap and proximity assessment",
          "output": "Evidence brief for Nation-led kelp or spawn-on-kelp planning"
        },
        "relatedQuestions": [
          {
            "label": "Distribution",
            "title": "Where is kelp in the proposed harvest area?",
            "href": "harvest-distribution.html",
            "summary": "Describe mapped kelp occurrence at a scale and precision appropriate to authorized use."
          },
          {
            "label": "Harvest suitability and amount",
            "title": "What kelp is suitable for the intended harvest, and how much is there?",
            "href": "harvest-biomass.html",
            "summary": "Assess standing biomass, consumption quality or the amount meeting explicit harvest criteria."
          },
          {
            "label": "Recent and long-term change",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": "Provide temporal context while respecting permissions, spatial sensitivity, and intended audiences."
          }
        ],
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "spatialProximity",
            "extentAny",
            "biomass"
          ],
          "recommended": "spatialProximity"
        },
        {
          "kind": "data",
          "title": "2. Data and knowledge",
          "subtitle": "",
          "modules": [
            "nationKnowledge",
            "pastInterventions",
            "field",
            "aco",
            "drone",
            "planet",
            "environmentalData"
          ],
          "recommended": "nationKnowledge",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "overlapAnalysis",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "overlapAnalysis"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "representation",
            "distributionMap",
            "harvestRecommendation",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "representation"
        }
      ]
    },
    "restorationOpportunity": {
      "page": {
        "contextLabel": "Restoration",
        "contextHref": "restoration.html",
        "breadcrumbLabel": "Restoration opportunity",
        "title": "Where should kelp restoration be investigated?",
        "shortQuestion": "Where should kelp restoration be investigated?",
        "answer": "This pathway combines historical and current kelp evidence with stressors (including sedimentation, sea temperature, and the presence of grazers like urchins) and local knowledge to identify candidate areas for further restoration review. The output is a screening map of opportunities, caution flags, and evidence gaps—not a final site-selection or feasibility decision.",
        "previewLabel": "Example: restoration opportunity screening map",
        "supports": ["Screen candidates and identify limiting-factor evidence."],
        "limitations": ["Present suitability from historical kelp occurrence alone."],
        "relatedQuestions": [
          {
            "label": "Related analysis",
            "title": "How is kelp changing in the area?",
            "summary": "Assess changes in kelp distribution, persistence, and other metrics through time to understand historical patterns and monitor recovery.",
            "href": "kelp-change.html"
          },
          {
            "title": "How does kelp respond following restoration?",
            "href": "restoration-monitoring.html"
          },
          {
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html"
          }
        ],
        "recommended": {
          "metric": "Historical extent, current extent, persistence, and stressor context",
          "data": "Historical evidence, current KelpExplorer layers, field observations, and local knowledge",
          "analysis": "Site-screening assessment",
          "output": "Candidate-area comparison and next checks"
        },
        "lead": "Use historical and current kelp observations to identify candidate areas, then investigate relevant present-day constraints. Add grazer measurements where grazing is a plausible constraint or a management objective.",
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "speciesPresence",
            "speciesExtent",
            "persistence"
          ],
          "recommended": "persistence"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "nationKnowledge",
            "historicalKelpEvidence",
            "landsat",
            "planet",
            "aco",
            "drone",
            "field",
            "environmentalData",
            "stressorData",
            "eDNA"
          ],
          "recommended": "historicalKelpEvidence",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "siteSuitabilityScreening",
            "trend",
            "pressureResponseAnalysis",
            "overlapAnalysis",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "siteSuitabilityScreening"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "candidateSiteMap",
            "monitoringPlanBrief",
            "distributionMap",
            "statusTrendReport",
            "powerReport"
          ],
          "recommended": "candidateSiteMap"
        }
      ]
    },
    "restorationMonitoring": {
      "page": {
        "contextLabel": "Restoration",
        "contextHref": "restoration.html",
        "breadcrumbLabel": "Restoration monitoring",
        "title": "How does kelp respond following restoration?",
        "shortQuestion": "How does kelp respond following restoration?",
        "lead": "Document restoration locations, timing, methods, and intensity. Choose indicators that match the objective, then examine change using an explicit monitoring design.",
        "answer": "Track kelp change following restoration. The current best approach is a 'before-after-control-impact' design, which compares change at restored sites with change at similar untreated sites, helping assess whether restoration contributed to the kelp response. Historical imagery may extend the canopy record; grazers and other stressors come from field observations.",
        "previewLabel": "Example: restoration response dashboard",
        "supports": ["Measure the selected response against a stated baseline/design."],
        "limitations": ["Complete ecological recovery from canopy area alone."],
        "relatedQuestions": [
          {
            "label": "Background change",
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html",
            "summary": "Examine regional patterns and observation history alongside the focal restoration site."
          },
          {
            "label": "Site evidence",
            "title": "Where should kelp restoration be investigated?",
            "href": "restoration-opportunity.html",
            "summary": "Review possible limiting factors and whether conditions can support the intended outcomes."
          },
          {
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html"
          }
        ],
        "recommended": {
          "metric": "Canopy extent; persistence where repeat observations support it",
          "data": "Comparable canopy monitoring and restoration activity records",
          "analysis": "Temporal comparison, or before-after-control-impact (BACI) where the design supports it",
          "output": "Observed restoration response and suitable site comparisons"
        },
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "speciesPresence",
            "density",
            "biomass",
            "persistence"
          ],
          "recommended": "extentAny"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "field",
            "planet",
            "aco",
            "drone",
            "landsat",
            "environmentalData",
            "stressorData",
            "fieldBiomass",
            "eDNA",
            "pastInterventions"
          ],
          "recommended": "field",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "pressureResponseAnalysis",
            "trend",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "trend"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "statusTrendReport",
            "cumulativeAssessment",
            "monitoringPlanBrief",
            "distributionMap",
            "powerReport"
          ],
          "recommended": "monitoringPlanBrief"
        }
      ]
    },
    "aquacultureSiting": {
      "page": {
        "contextLabel": "Kelp Aquaculture",
        "contextHref": "aquaculture.html",
        "breadcrumbLabel": "Aquaculture siting",
        "title": "Which proposed aquaculture areas need closer review?",
        "shortQuestion": "Which proposed aquaculture areas need closer review?",
        "answer": "This pathway screens proposed kelp aquaculture locations relative to mapped wild kelp, relevant planning constraints, and potential interactions. It identifies questions for further review without determining suitability, cultivation performance, ecological risk, or approval.",
        "previewLabel": "Example: aquaculture review screening map",
        "supports": ["Screen and compare sites; identify further assessment needs."],
        "limitations": ["Site approval, engineering or complete ecological suitability."],
        "recommended": {
          "metric": "Spatial proximity and overlap",
          "data": "Kelp layers, planning boundaries, stressor layers, and local knowledge",
          "analysis": "Site-screening assessment",
          "output": "Candidate-area comparison and next checks"
        },
        "lead": "Before using this pathway, supply the proposed kelp aquaculture site location and, for distance or overlap assessment, an authoritative footprint or clearly labelled preliminary boundary. Record its source, coordinate system, date, and version; a location point alone cannot define farm-edge distances.",
        "decisionContextNote": "",
        "contextApplications": [],
        "relatedQuestions": [
          {
            "title": "How close is a proposed farm to mapped wild kelp?",
            "href": "aquaculture-wild-bed-proximity.html"
          },
          {
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html"
          },
          {
            "title": "Where do kelp beds overlap with uses, protected areas and potential stressors?",
            "href": "msp-overlap-stressors.html"
          }
        ]
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "spatialProximity",
            "extentAny",
            "speciesPresence"
          ],
          "recommended": "spatialProximity"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "nationKnowledge",
            "landsat",
            "planet",
            "aco",
            "drone",
            "field",
            "stressorData",
            "environmentalData"
          ],
          "recommended": "planet",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "siteSuitabilityScreening",
            "overlapAnalysis",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "siteSuitabilityScreening"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "candidateSiteMap",
            "cumulativeAssessment",
            "distributionMap",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "candidateSiteMap"
        }
      ]
    },
    "aquacultureWildBedProximity": {
      "page": {
        "contextLabel": "Kelp Aquaculture",
        "contextHref": "aquaculture.html",
        "breadcrumbLabel": "Wild-bed proximity",
        "title": "How close is a proposed farm to mapped wild kelp?",
        "shortQuestion": "How close is a proposed farm to mapped wild kelp?",
        "answer": "This pathway measures distance and overlap between the supplied proposed kelp aquaculture footprint and mapped wild kelp beds. Review-buffer scenarios can clarify spatial relationships; they do not establish an acceptable setback or quantify genetic, disease, or other ecological risks.",
        "previewLabel": "Example: wild-kelp proximity and buffer map",
        "supports": ["Measure overlap, distance or explicit buffer scenarios."],
        "limitations": ["A safe setback or biological exchange from distance alone."],
        "recommended": {
          "metric": "Spatial proximity to wild kelp beds",
          "data": "Mapped wild kelp, proposed site boundary, and relevant local evidence",
          "analysis": "Overlap and proximity analysis",
          "output": "Footprint-to-kelp distances or overlap summary"
        },
        "lead": "Before using this pathway, supply the proposed kelp aquaculture site location and, for distance or overlap assessment, an authoritative footprint or clearly labelled preliminary boundary. Record its source, coordinate system, date, and version; a location point alone cannot define farm-edge distances.",
        "relatedQuestions": [
          {
            "label": "Connectivity evidence",
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html",
            "summary": "Distinguish simple distance from predicted transport or genetic evidence relevant to potential interactions."
          },
          {
            "title": "Which proposed aquaculture areas need closer review?",
            "href": "aquaculture-siting.html"
          },
          {
            "title": "Where do kelp beds overlap with uses, protected areas and potential stressors?",
            "href": "msp-overlap-stressors.html"
          }
        ],
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "spatialProximity",
            "extentAny",
            "speciesPresence"
          ],
          "recommended": "spatialProximity"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "nationKnowledge",
            "planet",
            "aco",
            "drone",
            "field",
            "landsat"
          ],
          "recommended": "planet",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "overlapAnalysis",
            "siteSuitabilityScreening",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "overlapAnalysis"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "monitoringPlanBrief",
            "candidateSiteMap",
            "distributionMap",
            "representation",
            "powerReport"
          ],
          "recommended": "representation"
        }
      ]
    },
    "sharedChange": {
      "page": {
        "contextLabel": "Supporting questions and analyses",
        "contextHref": null,
        "breadcrumbLabel": "Change through time",
        "title": "How is kelp changing in the area?",
        "shortQuestion": "How is kelp changing in the area?",
        "lead": "Describe status, a difference between dates, or a trajectory according to the observations actually available. Recent and longer periods provide context; calendar duration alone does not establish an adequate trend record.",
        "answer": "This pathway describes observed kelp status and change, with uncertainty and coverage limits. One observation period supports status; two support an observed difference; an adequate repeated record may support a trend. Use the intervention-specific pathways to assess harvest or restoration effects.",
        "previewLabel": "Example: recent and long-term kelp-change summary",
        "supports": ["Separate observed differences, trends and coverage gaps."],
        "limitations": ["Causes or future trajectories from observed change alone."],
        "relatedQuestions": [
          {
            "label": "Population connectivity",
            "title": "How are kelp beds connected?",
            "href": "kelp-connectivity.html",
            "summary": "Add structural or functional connectivity evidence where it affects interpretation."
          },
          {
            "label": "Response after harvest",
            "title": "How well do kelp beds recover following harvest?",
            "href": "harvest-change.html",
            "summary": "Separate background trends from change associated with a documented harvest event."
          },
          {
            "label": "Response after restoration",
            "title": "How does kelp respond following restoration?",
            "href": "restoration-monitoring.html",
            "summary": "Track post-restoration response using site-specific field monitoring and comparable spatial observations where available."
          }
        ],
        "recommended": {
          "metric": "Canopy extent, persistence, and interannual variability",
          "data": "Comparable repeated observations matched to the selected time period",
          "analysis": "Recent comparison or long-term trend analysis",
          "output": "Observed kelp change, uncertainty and survey gaps"
        },
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "extentAny",
            "persistence",
            "speciesExtent",
            "biomass",
            "density"
          ],
          "recommended": "extentAny"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "planet",
            "landsat",
            "aco",
            "drone",
            "field",
            "environmentalData",
            "pastInterventions"
          ],
          "recommended": "planet",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "pressureResponseAnalysis",
            "trend",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "trend"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "statusTrendReport",
            "distributionMap",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "statusTrendReport"
        }
      ]
    },
    "sharedConnectivity": {
      "page": {
        "contextLabel": "Supporting questions and analyses",
        "contextHref": null,
        "breadcrumbLabel": "Kelp-bed connectivity",
        "title": "How are kelp beds connected?",
        "shortQuestion": "How are kelp beds connected?",
        "lead": "Use spatial configuration, oceanographic modelling, genetics, and field evidence to estimate structural and/or functional population connectivity.",
        "answer": "This pathway can describe how close a focal bed is to other mapped beds and, where suitable evidence exists, evaluate potential propagule exchange or genetic connectivity. Different evidence types operate at different spatial and temporal scales. Mapped proximity alone does not demonstrate resilience, rebuilding, or recovery after harvest.",
        "previewLabel": "Example: kelp-bed connectivity evidence map",
        "supports": ["Assess mapped configuration, potential dispersal or genetic patterns."],
        "limitations": ["Successful recruitment from mapped proximity alone."],
        "relatedQuestions": [
          {
            "label": "Distribution",
            "title": "Where is kelp in the proposed harvest area?",
            "href": "harvest-distribution.html",
            "summary": "Establish the mapped-bed configuration used by structural connectivity analyses."
          },
          {
            "title": "How is kelp changing in the area?",
            "href": "kelp-change.html"
          },
          {
            "title": "How close is a proposed farm to mapped wild kelp?",
            "href": "aquaculture-wild-bed-proximity.html"
          }
        ],
        "recommended": {
          "metric": "Neighbouring kelp-bed area and network position",
          "data": "Mapped kelp-bed extent at an appropriate spatial resolution",
          "analysis": "Structural connectivity analysis with sensitivity testing",
          "output": "Available connectivity evidence and its limits"
        },
        "decisionContextNote": "",
        "contextApplications": []
      },
      "moduleGroups": [
        {
          "kind": "metric",
          "title": "1. Metrics",
          "subtitle": "",
          "modules": [
            "spatialProximity",
            "predictedPropaguleExchange",
            "geneticConnectivityMetric"
          ],
          "recommended": "spatialProximity"
        },
        {
          "kind": "data",
          "title": "2. Data sources",
          "subtitle": "",
          "modules": [
            "planet",
            "aco",
            "drone",
            "field",
            "environmentalData",
            "populationGenetics"
          ],
          "recommended": "planet",
          "adaptive": false
        },
        {
          "kind": "analysis",
          "title": "3. Analyses",
          "subtitle": "",
          "modules": [
            "overlapAnalysis",
            "dispersalModel",
            "geneticConnectivityAnalysis",
            "status",
            "uncertaintyAnalysis",
            "powerAnalysis"
          ],
          "recommended": "overlapAnalysis"
        },
        {
          "kind": "output",
          "title": "4. Outputs",
          "subtitle": "",
          "modules": [
            "connectivitySummary",
            "monitoringPlanBrief",
            "powerReport"
          ],
          "recommended": "connectivitySummary"
        }
      ]
    }
  };

  const content = window.kelpContent || (window.kelpContent = {});
  content.pageConfigs = pageConfigs;
  content.getPageConfig = function (key) { return pageConfigs[key]; };
})(window);
