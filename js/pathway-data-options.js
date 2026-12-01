// Three question-specific choices per page. Answers describe objectives or known observations.
(function (window) {
    "use strict";
    const F = (id, label, options) => ({ id, label, options, help: "" });
    const unsure = ["unsure", "Not sure yet"];
    const source = F("source", "Canopy source to use or explore", [
        ["drone", "Drone imagery"], ["planet", "PlanetScope imagery"],
        ["landsat", "Landsat imagery"], ["aco", "Aircraft/ACO imagery"], unsure
    ]);
    const mapPeriods = [
        ["recent", "Recent conditions"], ["historical", "An earlier period"],
        ["chosen", "A particular year or season"], unsure
    ];
    const records = [
        ["snapshot", "One observation period"], ["two", "Two observation periods"],
        ["series", "Several observation periods"], ["none", "Observations not yet assembled"], unsure
    ];
    const designs = [
        ["snapshot", "One observation period"],
        ["two", "Before and after at intervention sites"],
        ["series", "Repeated observations at intervention sites"],
        ["baci", "Before and after at intervention and untreated sites"],
        ["none", "Observations not yet assembled"], unsure
    ];
    const pathwayDataOptions = {
        distribution: [source,
            F("focus", "What do you need to map?", [
                ["canopy", "Combined canopy extent"], ["species", "Species-specific canopy extent"],
                ["presence", "Species occurrence"], ["fringing", "Small or fringing beds"],
                ["patches", "Canopy patch configuration"], unsure
            ]), F("period", "What period should the map represent?", mapPeriods)
        ],
        representation: [source,
            F("denominator", "What do you want to report?", [
                ["regional", "Share of regional kelp inside protected areas"],
                ["occupancy", "Share of protected-area assessment area occupied by kelp"],
                ["species", "Regional kelp representation, by species"], unsure
            ]), F("period", "What period should the result represent?", mapPeriods)
        ],
        change: [source,
            F("period", "What period interests you?", [
                ["recent", "Recent change"], ["long", "Longer-term change"],
                ["both", "Recent change in a longer historical context"], unsure
            ]), F("record", "What observations do you have?", records)
        ],
        regional: [source,
            F("focus", "What pattern interests you?", [
                ["change", "Where canopy has increased or decreased"],
                ["persistence", "Where kelp is repeatedly detected"],
                ["both", "Change and repeated detection"], unsure
            ]), F("record", "What observations do you have?", records)
        ],
        monitoring: [source,
            F("outcome", "What response interests you?", [
                ["canopy", "Surface-canopy extent"], ["density", "Kelp density and canopy"],
                ["grazing", "Kelp patterns alongside grazer observations"],
                ["bryozoans", "Bryozoan cover and canopy"], unsure
            ]), F("design", "Where and when were observations collected?", designs)
        ],
        biomass: [
            F("purpose", "What do you need to assess?", [
                ["eligible", "Amount meeting harvest criteria"],
                ["stock", "Standing biomass"],
                ["quality", "Quality for consumption or roe-on-kelp"], unsure
            ]),
            F("method", v => v.purpose === "quality" ? "Which observations will you use?" : "Which biomass approach interests you?",
                v => v.purpose === "quality" ? [
                    ["quality_food", "Field or harvester observations of kelp"],
                    ["quality_roe", "Field or harvester observations of roe-on-kelp"],
                    ["quality_visible", "Visible characteristics in drone imagery"], unsure
                ] : [
                    ["field", "Estimates from field measurements"],
                    ["model_drone", "A model using drone imagery"],
                    ["model_aco", "A model using aircraft imagery"],
                    ["model_planet", "A model using PlanetScope imagery"],
                    ["model_landsat", "A model using Landsat imagery"], unsure
                ]),
            F("evidence", "What is available now?", v => {
                if (v.purpose === "quality") return v.method === "quality_visible" ? [
                    ["imagery_field", "Drone imagery and field/harvester observations"],
                    ["imagery", "Drone imagery"], ["none", "Observations not yet collected"], unsure
                ] : [
                    ["observations", "Observations and intended-use criteria"],
                    ["partial", "Some observations or criteria"],
                    ["none", "Observations not yet collected"], unsure
                ];
                const model = (v.method || "").startsWith("model_");
                if (v.purpose === "eligible") return model ? [
                    ["estimate_criteria", "A biomass estimate/model and harvest criteria"],
                    ["estimate", "A biomass estimate or model"],
                    ["paired", "Imagery and field mass measurements"],
                    ["criteria", "Harvest criteria or quality observations"],
                    ["imagery", "Canopy imagery"], ["none", "Observations not yet collected"], unsure
                ] : [
                    ["mass_criteria", "Field mass measurements and harvest criteria"],
                    ["mass", "Field mass measurements"],
                    ["criteria", "Harvest criteria or quality observations"],
                    ["none", "Observations not yet collected"], unsure
                ];
                return model ? [
                    ["estimate", "A biomass estimate or model"],
                    ["paired", "Imagery and field mass measurements"],
                    ["imagery", "Canopy imagery"], ["none", "Observations not yet collected"], unsure
                ] : [
                    ["mass", "Field mass measurements"],
                    ["dimensions", "Plant counts or dimensions"],
                    ["none", "Observations not yet collected"], unsure
                ];
            })
        ],
        overlap: [source,
            F("features", "Which features do you want to compare with kelp?", [
                ["uses", "Human uses and activity areas"], ["protection", "Protected-area boundaries"],
                ["pressures", "Potential pressure layers"], ["all", "Several of these"], unsure
            ]),
            F("result", "What spatial result do you need?", [
                ["map", "Locations of mapped overlap"], ["area", "Area of mapped overlap"],
                ["percent", "Share of mapped kelp overlapping a feature"], unsure
            ])
        ],
        proximity: [source,
            F("focus", "What spatial relationship interests you?", [
                ["overlap", "Intersection with mapped kelp"],
                ["distance", "Distance to mapped wild kelp"],
                ["buffers", "Overlap under different buffer distances"], unsure
            ]),
            F("geometry", "Which boundaries do you have?", [
                ["both", "Proposed footprint and kelp boundaries"],
                ["footprint", "Proposed footprint only"], ["kelp", "Kelp boundaries only"],
                ["none", "Boundaries not yet assembled"], unsure
            ])
        ],
        restorationSite: [source,
            F("focus", "What do you want to investigate?", [
                ["habitat", "Habitat and historical kelp"], ["grazing", "Grazers and kelp"],
                ["pressures", "Environmental conditions and activities"],
                ["bryozoans", "Bryozoan encrustation"], unsure
            ]),
            F("evidence", "What site information do you have?", [
                ["history", "Historical records or context maps"],
                ["current", "Current site observations"],
                ["both", "Historical/context records and current observations"],
                ["none", "Site information not yet assembled"], unsure
            ])
        ],
        aquacultureSite: [source,
            F("stage", "What planning task are you working on?", [
                ["screen", "Identify candidate areas"], ["compare", "Compare candidate areas"],
                ["design", "Plan further site assessments"], unsure
            ]),
            F("evidence", "What site information do you have?", [
                ["maps", "Context maps"], ["field", "Field observations"],
                ["both", "Maps and field observations"], ["none", "Site information not yet assembled"], unsure
            ])
        ],
        fsc: [source,
            F("focus", "What is the planning topic?", [
                ["kelp", "Kelp quantity and availability"],
                ["spawn", "Herring spawn-on-kelp"], ["uses", "Overlap with uses or harvest areas"], unsure
            ]),
            F("timing", "What time frame matters?", [
                ["history", "Historical or longer-term context"],
                ["season", "This season"], ["today", "Current local conditions"], unsure
            ])
        ],
        connectivity: [
            F("evidence", "Which connectivity question interests you?", [
                ["structure", "Mapped configuration and spacing"],
                ["dispersal", "Potential propagule transport"],
                ["genetic", "Population-genetic patterns"], unsure
            ]),
            F("coverage", "What relevant information do you have?", v => v.evidence === "dispersal" ? [
                ["currents_sources", "Current fields and mapped source beds"],
                ["currents", "Current fields"], ["sources", "Mapped source beds"],
                ["none", "Information not yet assembled"], unsure
            ] : v.evidence === "genetic" ? [
                ["results", "Genetic results or sequence data"], ["samples", "Tissue samples"],
                ["none", "Information not yet assembled"], unsure
            ] : [
                ["maps_field", "Bed maps and field observations"], ["maps", "Bed maps"],
                ["none", "Information not yet assembled"], unsure
            ]),
            F("source", v => v.evidence === "genetic" ? "Canopy context, if used" : "Canopy source to use or explore",
                v => v.evidence === "genetic" ? [["not_used", "No canopy maps being used"], ...source.options] : source.options)
        ]
    };
    const canopySourceLabels = {
        drone: "Drone imagery and canopy maps", planet: "PlanetScope canopy maps",
        landsat: "Landsat canopy record", aco: "Aircraft/ACO imagery and maps"
    };
    const pathwayStages = {
        metric: { kind: "metric", title: "1. Metrics", label: "Metric" },
        data: { kind: "data", title: "2. Data sources", label: "Data" },
        analysis: { kind: "analysis", title: "3. Analyses", label: "Analysis" },
        output: { kind: "output", title: "4. Outputs", label: "Output" }
    };
    const content = window.kelpContent;
    content.pathwayDataOptions = pathwayDataOptions;
    content.pathwayStages = pathwayStages;
    content.canopySourceLabels = canopySourceLabels;
    content.getPathwayDataOption = key => pathwayDataOptions[key];
    window.pathwayDataOptions = pathwayDataOptions;
})(window);
