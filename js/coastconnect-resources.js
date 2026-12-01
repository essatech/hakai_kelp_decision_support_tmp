// Related tools and primary references; module prose remains in the shared catalogue.
(function (window) {
  const u = window.kelpGuideSources;
  const entries = {
    "drone": [
      [
        "planning",
        "CoastConnect: planning"
      ],
      [
        "processing",
        "CoastConnect: processing"
      ],
      [
        "bryoProject",
        "BC bryozoan research"
      ]
    ],
    "planet": [
      [
        "satellite",
        "Habitat-Mapper satellite models"
      ],
      [
        "explorer",
        "KelpExplorer"
      ]
    ],
    "field": [
      [
        "mapp",
        "MaPP field protocol"
      ],
      [
        "collection",
        "CoastConnect: collection"
      ]
    ],
    "fieldBiomass": [
      [
        "harvest",
        "Central Coast BC harvest research"
      ]
    ],
    "biomassRelationship": [
      [
        "harvest",
        "Central Coast BC biomass and harvest research"
      ]
    ],
    "spatSummary": [
      [
        "analysis",
        "CoastConnect: analysis"
      ],
      [
        "reporting",
        "West Coast status/trend method"
      ]
    ],
    "trend": [
      [
        "analysis",
        "CoastConnect: analysis"
      ],
      [
        "reporting",
        "West Coast status/trend method"
      ]
    ],
    "baselineComparison": [
      [
        "monitoring",
        "Monitoring design"
      ]
    ],
    "fragmentationAnalysis": [
      [
        "patch",
        "California edge/area research"
      ],
      [
        "edge",
        "FRAGSTATS definitions"
      ]
    ],
    "otterTrendAnalysis": [
      [
        "otters",
        "Regional otter research"
      ]
    ],
    "siteSuitabilityScreening": [
      [
        "restoration",
        "Kelp restoration planning"
      ],
      [
        "bryoProject",
        "BC bryozoan research"
      ]
    ],
    "qualityAssessment": [
      [
        "bryo",
        "Central Coast bryozoan research"
      ],
      [
        "mapp",
        "MaPP field protocol"
      ]
    ],
    "spawnReview": [
      [
        "spawn",
        "DFO spawn records"
      ]
    ]
  };
  window.coastConnectResources = Object.fromEntries(Object.entries(entries).map(([id, links]) => [id, links.map(([key, title]) => ({ title, url: u[key], note: "" }))]));
})(window);
