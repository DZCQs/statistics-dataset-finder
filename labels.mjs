export const LABEL_REGISTRY = [
  {
    name: "missing data",
    level: "mid",
    parents: [],
    definition: "Datasets useful for studying incomplete observations, missingness mechanisms, nonresponse, or imputation workflows.",
    includeWhen: [
      "the paper or dataset foregrounds missing data, imputation, nonresponse, attrition, incomplete records, or censoring-related missingness",
      "the dataset is commonly useful for missing-data methodology even if the paper is not only about imputation"
    ],
    avoidWhen: [
      "missingness is only an incidental nuisance and not a meaningful reason to use the dataset"
    ],
    evidenceTerms: ["missing", "imputation", "nonresponse", "attrition", "incomplete", "mnar", "mar", "mcar", "censoring"]
  },
  {
    name: "multiple imputation",
    level: "low",
    parents: ["missing data"],
    definition: "Datasets useful for evaluating or teaching multiple-imputation procedures for incomplete data.",
    includeWhen: [
      "the paper or dataset directly discusses imputation, missingness masks, missing-data mechanisms, or incomplete-data analysis"
    ],
    avoidWhen: [
      "the dataset merely has occasional missing values without an imputation-oriented research use"
    ],
    evidenceTerms: ["multiple imputation", "imputation", "missingness masks", "missing data", "mice", "mcar", "mar", "mnar"]
  },
  {
    name: "nonignorable missing data",
    level: "low",
    parents: ["missing data"],
    definition: "Datasets useful for MNAR, NMAR, nonignorable nonresponse, or value-dependent missingness research.",
    includeWhen: [
      "the paper explicitly discusses MNAR, nonignorable missingness, value-dependent missingness, or missing not at random"
    ],
    avoidWhen: [
      "the paper only covers generic missing data or MAR/MCAR settings"
    ],
    evidenceTerms: ["nonignorable", "mnar", "nmar", "missing not at random", "value-dependent", "not at random"]
  },
  {
    name: "causal inference",
    level: "high",
    parents: [],
    definition: "Datasets useful for causal-effect questions, potential-outcome reasoning, experiments, observational causal designs, or policy evaluation.",
    includeWhen: [
      "the paper or dataset is directly useful for causal effect estimation, randomized or quasi-experimental designs, confounding adjustment, or heterogeneous effects",
      "a more specific causal label is also assigned and the broader causal-inference view would help users compare datasets across designs"
    ],
    avoidWhen: [
      "causality is mentioned only rhetorically and the dataset is mainly descriptive or predictive"
    ],
    evidenceTerms: ["causal inference", "causal", "potential outcomes", "counterfactual", "treatment effect", "program evaluation", "policy evaluation", "intervention"]
  },
  {
    name: "treatment effect estimation",
    level: "mid",
    parents: ["causal inference"],
    definition: "Datasets useful for estimating causal treatment effects, including average, conditional, or individual effects.",
    includeWhen: [
      "the paper studies interventions, treatments, policy changes, experiments, or potential outcomes"
    ],
    avoidWhen: [
      "the paper is only predictive or descriptive without a treatment/control interpretation"
    ],
    evidenceTerms: ["treatment effect", "causal", "potential outcomes", "counterfactual", "program evaluation", "intervention"]
  },
  {
    name: "causal mediation analysis",
    level: "low",
    parents: ["causal inference", "treatment effect estimation"],
    definition: "Datasets and replication packages useful for identifying, estimating, or stress-testing causal direct, indirect, and path-specific effects through mediators.",
    includeWhen: [
      "causal mediation effects, natural or interventional direct and indirect effects, path-specific effects, or mediator-outcome confounding are central to the paper or resource",
      "the accessible data or code supports identification, estimation, sensitivity analysis, or experimental design for a causal mediation estimand"
    ],
    avoidWhen: [
      "mediation is descriptive or associational without a causal estimand or counterfactual interpretation",
      "a mediator is mentioned only as application context and the resource is not useful for causal mediation methodology"
    ],
    evidenceTerms: ["causal mediation", "causal mediation effect", "average causal mediation effect", "natural direct effect", "natural indirect effect", "interventional direct effect", "interventional indirect effect", "path-specific effect", "mediator-outcome confounding", "natural effect model"]
  },
  {
    name: "propensity score methods",
    level: "low",
    parents: ["treatment effect estimation"],
    definition: "Datasets useful for matching, weighting, or adjustment using propensity scores.",
    includeWhen: [
      "the dataset is a standard benchmark for matching, weighting, confounding adjustment, or observational treatment comparisons"
    ],
    avoidWhen: [
      "the dataset is randomized and propensity scores are not a central use case"
    ],
    evidenceTerms: ["propensity", "matching", "weighting", "observational", "confounding", "covariate adjustment"]
  },
  {
    name: "quasi-experimental designs",
    level: "mid",
    parents: ["causal inference"],
    definition: "Datasets useful for nonrandom causal designs such as natural experiments, regression discontinuity, difference-in-differences, or instrumental variables.",
    includeWhen: [
      "the dataset has a cutoff, instrument, policy change, natural experiment, or before-after comparison"
    ],
    avoidWhen: [
      "the paper is a randomized experiment or generic observational comparison without a quasi-experimental design"
    ],
    evidenceTerms: ["quasi-experimental", "regression discontinuity", "difference-in-differences", "instrumental variables", "natural experiment", "policy change", "cutoff", "lottery"]
  },
  {
    name: "regression discontinuity designs",
    level: "low",
    parents: ["quasi-experimental designs", "treatment effect estimation"],
    definition: "Datasets useful for sharp, fuzzy, dynamic, or bias-aware regression discontinuity designs.",
    includeWhen: [
      "regression discontinuity design, electoral threshold, cutoff-based assignment, fuzzy RD, sharp RD, or dynamic RD is central to the paper or replication resource",
      "the dataset or replication package is useful for estimating or teaching causal effects at an assignment cutoff"
    ],
    avoidWhen: [
      "a cutoff is mentioned only descriptively and not used as a regression discontinuity design"
    ],
    evidenceTerms: ["regression discontinuity", "fuzzy regression discontinuity", "sharp regression discontinuity", "rd design", "cutoff", "electoral threshold"]
  },
  {
    name: "instrumental variables",
    level: "low",
    parents: ["quasi-experimental designs", "treatment effect estimation"],
    definition: "Datasets and replication packages useful for instrumental-variable identification, weak-instrument analysis, local average treatment effects, or IV-based semiparametric causal estimation.",
    includeWhen: [
      "instrumental variables, weak instruments, LATE, two-stage least squares, Abadie kappa, or partial-linear IV methods are central to the paper or replication package",
      "the dataset or code supports empirical or simulation work for IV identification or inference"
    ],
    avoidWhen: [
      "instrumental language refers to measurement instruments rather than causal/econometric instrumental variables"
    ],
    evidenceTerms: ["instrumental variables", "instrumental variable", "weak instruments", "two-stage least squares", "2sls", "local average treatment", "abadie's kappa", "partial linear instrumental"]
  },
  {
    name: "difference-in-differences",
    level: "low",
    parents: ["quasi-experimental designs", "treatment effect estimation"],
    definition: "Datasets useful for difference-in-differences designs, including staggered adoption, group-time treatment effects, doubly robust DiD, event-study variants, or policy panels with treated and comparison units.",
    includeWhen: [
      "DiD identification, staggered treatment timing, parallel trends, event-study contrasts, or group-time treatment effects are central to the paper or resource",
      "the paper/package provides accessible examples, replication data, or code for DiD estimation"
    ],
    avoidWhen: [
      "the paper only uses a before-after comparison without a DiD design",
      "difference language is descriptive rather than referring to the DiD research design"
    ],
    evidenceTerms: ["difference-in-differences", "difference in differences", "difference-in-difference", "difference in difference", "generalized difference-in-difference", "diff-in-diff", "staggered adoption", "event study", "group-time average treatment effects", "parallel trends"]
  },
  {
    name: "synthetic control methods",
    level: "low",
    parents: ["quasi-experimental designs", "treatment effect estimation"],
    definition: "Datasets and replication packages useful for synthetic-control causal designs, including donor-pool construction, treated-unit counterfactuals, spillovers, or multiple-outcome extensions.",
    includeWhen: [
      "synthetic control is central to the empirical design, method paper, or replication package",
      "the accessible data/code supports causal analysis using synthetic-control methods"
    ],
    avoidWhen: [
      "synthetic control is mentioned only as a minor robustness comparison",
      "the paper is a general policy panel without synthetic-control estimation"
    ],
    evidenceTerms: ["synthetic control", "synthetic controls", "synthetic-control", "synthetic control method", "scm"]
  },
  {
    name: "interrupted time series",
    level: "low",
    parents: ["time series analysis", "quasi-experimental designs"],
    definition: "Datasets and replication packages useful for interrupted time-series, controlled interrupted time-series, segmented regression, or intervention-effect estimation from ordered population-level series.",
    includeWhen: [
      "intervention timing, pre/post temporal structure, and segmented or interrupted time-series estimation are central",
      "the accessible resource provides data or code for fitting, validating, teaching, extracting, or synthesizing interrupted time-series designs"
    ],
    avoidWhen: [
      "the paper only has before-after data without an interrupted time-series design",
      "time series are descriptive context rather than the methodological reason to use the dataset"
    ],
    evidenceTerms: ["interrupted time series", "interrupted time-series", "controlled interrupted time series", "controlled interrupted time-series", "segmented regression", "intervention time series", "its design", "cits"]
  },
  {
    name: "heterogeneous treatment effects",
    level: "low",
    parents: ["treatment effect estimation"],
    definition: "Datasets useful for conditional, subgroup, individualized, or heterogeneous treatment-effect research.",
    includeWhen: [
      "the paper or benchmark is designed for CATE, ITE, subgroup effects, or effect heterogeneity"
    ],
    avoidWhen: [
      "the dataset only supports a simple average treatment effect use case"
    ],
    evidenceTerms: ["heterogeneous", "conditional treatment", "individual treatment", "cate", "ite", "subgroup"]
  },
  {
    name: "randomized experiments",
    level: "mid",
    parents: ["causal inference"],
    definition: "Datasets from randomized experiments, trials, lotteries, or randomized interventions.",
    includeWhen: [
      "random assignment, lottery assignment, randomized treatment, or clinical/field trial design is central"
    ],
    avoidWhen: [
      "the paper uses observational or quasi-experimental identification"
    ],
    evidenceTerms: ["randomized", "random assignment", "trial", "lottery", "experiment", "clinical trial"]
  },
  {
    name: "survey experiments",
    level: "low",
    parents: ["randomized experiments", "survey methodology"],
    definition: "Datasets and replication packages useful for survey-experimental designs, vignette experiments, information treatments, or randomized treatments embedded in surveys.",
    includeWhen: [
      "the paper or dataset centers on a survey experiment, randomized information treatment, vignette experiment, or survey-embedded experimental manipulation",
      "the accessible data/code supports design, estimation, or teaching examples for survey-experimental causal analysis"
    ],
    avoidWhen: [
      "the data are merely observational survey data without randomized treatments or experimental manipulation",
      "experiment language refers only to a laboratory or clinical experiment without a survey design"
    ],
    evidenceTerms: ["survey experiment", "survey experiments", "vignette experiment", "information treatment", "survey-embedded experiment", "randomized survey", "experimental survey"]
  },
  {
    name: "factorial experimental design",
    level: "mid",
    parents: [],
    definition: "Datasets, generated designs, simulations, and replication resources for full, fractional, blocked, split-plot, and orthogonal-array factorial experiments.",
    includeWhen: [
      "factorial structure, interactions, orthogonal arrays, blocking, split plots, or fractional-factorial construction is central",
      "the resource provides generated designs, observations, simulations, code, or package examples for designing or analyzing factorial experiments"
    ],
    avoidWhen: [
      "factorial language refers only to a generic crossed model without an experimental-design or factorial-analysis purpose",
      "optimality or power is the sole purpose and factorial structure is incidental"
    ],
    evidenceTerms: ["factorial experimental design", "factorial experiment", "factorial experiments", "factorial design", "factorial designs", "fractional factorial", "full-factorial", "full factorial", "orthogonal array", "orthogonal arrays", "split-plot design", "split plot design"]
  },
  {
    name: "optimal experimental design",
    level: "mid",
    parents: [],
    definition: "Datasets and replication packages useful for selecting experimental settings or sequential measurements to maximize statistical information or decision utility under resource constraints.",
    includeWhen: [
      "optimal, D-optimal, Bayesian, adaptive, or sequential experimental design is central to the method or empirical validation",
      "the resource contains observations, simulations, code, or design points for comparing information-efficient experimental strategies"
    ],
    avoidWhen: [
      "experimental design is mentioned generically without an optimization or information-based design problem",
      "design refers only to software, product, or visual design"
    ],
    evidenceTerms: ["optimal experimental design", "d-optimal", "bayesian experimental design", "sequential experimental design", "adaptive experimental design", "optimal design", "information per measurement", "design points"]
  },
  {
    name: "power analysis",
    level: "mid",
    parents: [],
    definition: "Datasets, simulations, package examples, and replication resources useful for statistical power analysis, sample-size determination, minimum detectable effects, or prospective study-design sensitivity calculations.",
    includeWhen: [
      "power, sample size, minimum detectable effects, or operating characteristics are a central methodological purpose of the paper or resource",
      "the accessible data, code, package, or simulation workflow supports prospective design calculations or power evaluation"
    ],
    avoidWhen: [
      "power is reported only as a secondary descriptive statistic or post hoc check",
      "computational power, electrical power, or political power is meant rather than statistical power"
    ],
    evidenceTerms: ["power analysis", "statistical power", "sample size determination", "sample size calculation", "sample size planning", "minimum detectable effect", "minimum detectable effects", "power calculation", "power calculations", "power curve", "power curves", "simr", "superpower", "longpower"]
  },
  {
    name: "global sensitivity analysis",
    level: "mid",
    parents: [],
    definition: "Datasets for attributing variation in a model's outputs to uncertain inputs across their joint distribution or a specified input range.",
    includeWhen: [
      "global sensitivity indices, distribution-based measures, or screening across a specified input space are a central purpose",
      "the data provide model inputs, model responses, sensitivity results, or analytic reference values that support that analysis"
    ],
    avoidWhen: [
      "feature importance describes a fitted predictor without defining how uncertain inputs vary",
      "the analysis varies inputs only near one fixed setting or tests sensitivity to causal identification assumptions"
    ],
    evidenceTerms: ["global sensitivity analysis", "sobol indices", "variance-based sensitivity", "distance-based generalized sensitivity analysis", "shapley effects", "morris screening"]
  },
  {
    name: "resampling methods",
    level: "mid",
    parents: [],
    definition: "Datasets and replication packages useful for bootstrap, permutation, jackknife, or other resampling-based statistical inference examples.",
    includeWhen: [
      "bootstrap, permutation, jackknife, resampling-based confidence intervals, or resampling-based uncertainty quantification are central to the paper or resource",
      "the accessible data/code lets users reproduce resampling experiments, confidence regions, or related inference procedures"
    ],
    avoidWhen: [
      "bootstrap or permutation is only a minor robustness detail rather than a meaningful reason to use the dataset"
    ],
    evidenceTerms: ["bootstrap", "resampling", "permutation test", "permutation", "jackknife", "bootstrap confidence interval", "bootstrap confidence region"]
  },
  {
    name: "statistical process control",
    level: "mid",
    parents: [],
    definition: "Datasets, package examples, and replication resources useful for statistical process control, process monitoring, control charts, process capability analysis, or detecting departures from an in-control process.",
    includeWhen: [
      "control charts, statistical process monitoring, process capability, or in-control versus out-of-control behavior are central",
      "the accessible resource provides ordered process measurements, monitoring simulations, package data, or code for evaluating process-control procedures"
    ],
    avoidWhen: [
      "quality control refers only to data cleaning, assay filtering, or administrative review without statistical process-monitoring methodology",
      "change detection is discussed without a process-control or monitoring interpretation"
    ],
    evidenceTerms: ["statistical process control", "statistical quality control", "process monitoring", "control chart", "control charts", "shewhart", "cusum chart", "cusum charts", "ewma chart", "ewma charts", "process capability", "in-control process", "out-of-control process", "qcc package", "qcr package", "spcadjust"]
  },
  {
    name: "density estimation",
    level: "mid",
    parents: [],
    definition: "Datasets, package examples, simulations, and replication resources useful for estimating probability density or distribution functions, selecting smoothing parameters, or evaluating nonparametric and semiparametric density estimators.",
    includeWhen: [
      "density estimation, distribution-function estimation, kernel density estimation, deconvolution density estimation, or density-derivative estimation is central to the paper or resource",
      "the accessible data, simulation code, package examples, or replication materials support bandwidth selection, density inference, or comparison of density estimators"
    ],
    avoidWhen: [
      "density is only an application-domain measurement such as population, traffic, material, or snow density",
      "a density appears only as an incidental model component and is not a meaningful reason to use the dataset"
    ],
    evidenceTerms: ["density estimation", "density estimator", "density estimators", "kernel density", "density function estimation", "distribution function estimation", "bandwidth selection", "density derivative", "deconvolution density", "conditional density estimation", "local polynomial density", "kde"]
  },
  {
    name: "record linkage",
    level: "mid",
    parents: [],
    definition: "Datasets, synthetic record pairs, package examples, and replication resources useful for probabilistic or deterministic record linkage, entity resolution, deduplication, blocking, and linkage-error evaluation.",
    includeWhen: [
      "record linkage, entity resolution, deduplication, linkage blocking, or probabilistic matching is central to the method or resource",
      "the accessible resource provides linked or duplicate records, known match status, simulations, administrative-data examples, package data, or replication code for evaluating linkage procedures"
    ],
    avoidWhen: [
      "linkage refers only to genetic linkage, web links, or ordinary database joins with reliable unique identifiers",
      "data integration is mentioned without uncertain identity matching or duplicate detection"
    ],
    evidenceTerms: ["record linkage", "probabilistic record linkage", "deterministic record linkage", "entity resolution", "deduplication", "duplicate detection", "fellegi-sunter", "fellegi sunter", "linkage blocking", "record matching", "fastlink", "recordlinkage", "reclin2"]
  },
  {
    name: "meta-analysis",
    level: "mid",
    parents: [],
    definition: "Datasets and replication packages useful for statistical meta-analysis, evidence synthesis, effect-size synthesis, correlated effect-size adjustment, or between-study heterogeneity modeling.",
    includeWhen: [
      "the paper or dataset provides effect-size data, study-level coding, evidence-synthesis workflows, or replication materials for meta-analysis",
      "between-study heterogeneity, dependent effect sizes, multilevel meta-analysis, or evidence synthesis is central to the resource"
    ],
    avoidWhen: [
      "meta-analysis is mentioned only in the literature review and no meta-analytic dataset or workflow is provided",
      "the paper is a generic systematic review without extractable study-level data or statistical synthesis materials"
    ],
    evidenceTerms: ["meta-analysis", "meta analysis", "meta-analytic", "evidence synthesis", "effect-size", "effect size", "between-study heterogeneity", "correlated sampling error", "systematic review"]
  },
  {
    name: "network meta-analysis",
    level: "low",
    parents: ["meta-analysis"],
    definition: "Datasets and replication packages useful for network meta-analysis, indirect treatment comparison, treatment-network consistency, rank probabilities, or multi-treatment evidence synthesis.",
    includeWhen: [
      "the paper or dataset provides arm-level, contrast-level, or study-network data for network meta-analysis",
      "the accessible code or package examples support Bayesian or frequentist network meta-analysis, inconsistency checks, treatment ranking, or indirect comparisons"
    ],
    avoidWhen: [
      "network language refers to graph/network data rather than network meta-analysis",
      "the paper only mentions network meta-analysis in background text without an accessible treatment-network dataset or workflow"
    ],
    evidenceTerms: ["network meta-analysis", "network metaanalysis", "network meta analysis", "nma", "indirect treatment comparison", "mixed treatment comparison", "treatment network", "rank probabilities", "sucra", "netmeta", "pcnetmeta", "bugsnet", "gemtc"]
  },
  {
    name: "diagnostic meta-analysis",
    level: "low",
    parents: ["meta-analysis"],
    definition: "Datasets and replication packages useful for meta-analysis of diagnostic test accuracy, including bivariate sensitivity-specificity models, HSROC/SROC models, and diagnostic small-study-effect assessment.",
    includeWhen: [
      "the resource provides diagnostic two-by-two tables, sensitivity and specificity estimates, or study-level diagnostic-accuracy data for meta-analysis",
      "the accessible code or package examples support bivariate diagnostic meta-analysis, HSROC/SROC models, or publication-bias assessment for diagnostic accuracy studies"
    ],
    avoidWhen: [
      "diagnostic accuracy is evaluated in a single study without evidence synthesis",
      "diagnostic language refers to model checking rather than diagnostic-test meta-analysis"
    ],
    evidenceTerms: ["diagnostic meta-analysis", "diagnostic test accuracy", "diagnostic accuracy studies", "dta meta-analysis", "bivariate meta-analysis", "hsroc", "sroc", "meta4diag", "bamdit", "mvpbt", "metadta"]
  },
  {
    name: "publication bias",
    level: "low",
    parents: ["meta-analysis"],
    definition: "Datasets and replication packages useful for detecting, adjusting for, or performing sensitivity analysis to publication bias and small-study effects in meta-analysis.",
    includeWhen: [
      "the paper or resource provides data and code for publication-bias tests, selection models, PET-PEESE, p-uniform methods, or bias sensitivity analysis",
      "small-study effects or selective publication are central to the statistical method and reproducible workflow"
    ],
    avoidWhen: [
      "publication bias is only mentioned as a generic limitation without an accessible analysis workflow",
      "bias refers to estimator, sampling, or measurement bias unrelated to selective publication"
    ],
    evidenceTerms: ["publication bias", "small-study effects", "small study effects", "selection model", "pet-peese", "p-uniform", "robust bayesian meta-analysis", "mvpbt"]
  },
  {
    name: "complex survey design",
    level: "mid",
    parents: ["survey methodology"],
    definition: "Datasets useful for stratification, clustering, sampling weights, design effects, or public-use survey microdata.",
    includeWhen: [
      "the dataset includes survey design variables, weights, strata, clusters, or public-use survey sampling documentation"
    ],
    avoidWhen: [
      "the data are simply collected by questionnaire without a complex sampling design"
    ],
    evidenceTerms: ["survey", "strata", "cluster", "sampling", "weights", "complex survey", "public-use microdata", "design"]
  },
  {
    name: "survey weighting",
    level: "low",
    parents: ["complex survey design"],
    definition: "Datasets useful for design weights, calibration, post-stratification, replicate weights, or weighted survey estimation.",
    includeWhen: [
      "weights, replicate weights, calibration, post-stratification, or weighted estimation are central to the dataset use"
    ],
    avoidWhen: [
      "the dataset has no documented weights or weighting use case"
    ],
    evidenceTerms: ["weights", "weighted", "survey weighting", "replicate weights", "calibration", "post-stratification"]
  },
  {
    name: "nonresponse adjustment",
    level: "mid",
    parents: ["survey methodology","missing data"],
    definition: "Datasets useful for unit nonresponse, item nonresponse, attrition adjustment, or response-bias correction.",
    includeWhen: [
      "nonresponse, attrition, response bias, or incomplete survey participation is a meaningful statistical issue"
    ],
    avoidWhen: [
      "nonresponse is not documented or not a realistic research focus"
    ],
    evidenceTerms: ["nonresponse", "non-response", "item nonresponse", "unit nonresponse", "attrition", "response bias"]
  },
  {
    name: "survey methodology",
    level: "high",
    parents: [],
    definition: "Datasets useful for survey sampling, survey weighting, nonresponse adjustment, small-area estimation, and design-based or model-assisted survey research.",
    includeWhen: [
      "the dataset has survey design, weighting, nonresponse, public-use microdata, or domain-estimation structure central to the statistical use",
      "a more specific survey label is also assigned and the broader survey-methodology view would help users compare related survey datasets"
    ],
    avoidWhen: [
      "the data were merely collected with a questionnaire but have no sampling-design or survey-methodology role"
    ],
    evidenceTerms: ["survey methodology", "survey", "sampling", "weights", "nonresponse", "small area", "design-based", "public-use microdata"]
  },
  {
    name: "small area estimation",
    level: "mid",
    parents: ["survey methodology"],
    definition: "Datasets useful for domain, subgroup, geographic, or under-sampled population estimation.",
    includeWhen: [
      "the dataset supports subgroup/domain/geographic estimates with survey data or public microdata"
    ],
    avoidWhen: [
      "the paper does not involve domains, areas, subpopulations, or geographic estimation"
    ],
    evidenceTerms: ["small area", "domain", "subgroup", "geographic", "population estimation", "under-sampled"]
  },
  {
    name: "statistical disclosure control",
    level: "low",
    parents: ["survey methodology"],
    definition: "Datasets, code, and replication resources for measuring and reducing disclosure risk when releasing microdata, tabular statistics, or synthetic public-use data.",
    includeWhen: [
      "statistical disclosure control, disclosure limitation, microdata anonymization, disclosure-risk estimation, cell suppression, noise infusion, or privacy-preserving synthetic data release is central",
      "the resource provides data, code, or worked examples for balancing confidentiality protection against statistical utility"
    ],
    avoidWhen: [
      "privacy is discussed only as a general ethical or legal concern without a statistical disclosure-control method",
      "synthetic data are generated only for augmentation or simulation and not for confidentiality-preserving release"
    ],
    evidenceTerms: ["statistical disclosure control", "disclosure control", "disclosure limitation", "disclosure risk", "microdata anonymization", "privacy loss", "noise infusion", "cell suppression", "data confidentiality", "synthetic public-use data"]
  },
  {
    name: "longitudinal data analysis",
    level: "mid",
    parents: [],
    definition: "Datasets with repeated measurements over time on individuals, households, units, or cohorts.",
    includeWhen: [
      "the same units are followed over time, or repeated measures are central to the dataset"
    ],
    avoidWhen: [
      "the data are repeated cross-sections rather than repeated measurements on units"
    ],
    evidenceTerms: ["longitudinal", "repeated measures", "cohort", "followed", "waves", "trajectories", "over time"]
  },
  {
    name: "panel data methods",
    level: "low",
    parents: ["longitudinal data analysis"],
    definition: "Datasets useful for fixed effects, repeated unit-level observations, policy panels, or household/economic panels.",
    includeWhen: [
      "panel structure or fixed-effects style repeated unit analysis is a primary use"
    ],
    avoidWhen: [
      "the data are longitudinal but not naturally analyzed as panel data"
    ],
    evidenceTerms: ["panel", "fixed effects", "household", "economic trajectories", "before-after", "establishment"]
  },
  {
    name: "joint models",
    level: "low",
    parents: ["longitudinal data analysis", "survival models"],
    definition: "Datasets and replication packages useful for joint statistical models that link repeated longitudinal outcomes with censored time-to-event outcomes through shared random effects, latent processes, or related association structures.",
    includeWhen: [
      "joint modeling of longitudinal measurements and survival or time-to-event outcomes is central to the paper or resource",
      "the accessible data or code supports estimation, diagnostics, dynamic prediction, simulation, or model comparison for linked longitudinal-event processes"
    ],
    avoidWhen: [
      "joint refers only to simultaneous estimation, a joint distribution, or a generic multivariate model without linked longitudinal and event outcomes",
      "the resource contains separate longitudinal and survival analyses but no statistical joint model connecting them"
    ],
    evidenceTerms: ["joint models for longitudinal and time-to-event", "joint modeling of survival and longitudinal data", "joint modelling of multivariate longitudinal data and time-to-event", "joint longitudinal and survival", "joint longitudinal-event models", "shared parameter model", "jmbayes", "joinerml", "jmfit", "package jsm"]
  },
  {
    name: "multilevel modeling",
    level: "mid",
    parents: [],
    definition: "Datasets useful for clustered, nested, hierarchical, random-effects, or mixed-effects models.",
    includeWhen: [
      "the dataset has nested units, clusters, schools, counties, classrooms, sites, families, or repeated measures"
    ],
    avoidWhen: [
      "there is no meaningful grouping or random-effects structure"
    ],
    evidenceTerms: ["multilevel", "hierarchical", "clustered", "nested", "random effects", "mixed effects", "school", "county", "classroom"]
  },
  {
    name: "item response theory",
    level: "mid",
    parents: [],
    definition: "Datasets and replication packages useful for item response theory, psychometric measurement models, differential item functioning, item-parameter drift, or item-level treatment-effect methods.",
    includeWhen: [
      "item response theory, latent-trait measurement, item calibration, differential item functioning, item-parameter drift, or item-level response modeling is central",
      "the resource provides item-level responses, code, simulations, or harmonized item-response data for psychometric or measurement-methodology research"
    ],
    avoidWhen: [
      "survey or questionnaire data are present but no item-level measurement model is part of the statistical use case",
      "items are generic variables rather than responses in a psychometric, educational measurement, or latent-trait model"
    ],
    evidenceTerms: ["item response theory", "item response", "irt", "psychometric", "psychometrics", "latent trait", "measurement model", "differential item functioning", "item parameter drift", "item-level", "ordinal response"]
  },
  {
    name: "computerized adaptive testing",
    level: "low",
    parents: ["item response theory"],
    definition: "Datasets, item banks, simulations, and software examples for adaptive or multistage tests that select items or modules sequentially from item-response information.",
    includeWhen: [
      "computerized adaptive testing, multidimensional adaptive testing, adaptive item selection, or computerized multistage testing is central",
      "the resource provides item banks, response patterns, simulation code, stopping rules, routing designs, or package examples for adaptive testing"
    ],
    avoidWhen: [
      "adaptive refers to an experiment, clinical intervention, optimizer, or learning system without psychometric item selection",
      "item response theory is used only to calibrate a fixed-form instrument and no adaptive or multistage testing procedure is studied"
    ],
    evidenceTerms: ["computerized adaptive testing", "computer adaptive testing", "multidimensional computerized adaptive testing", "multidimensional adaptive testing", "adaptive test", "adaptive item selection", "computerized multistage testing", "multistage testing", "catr", "mirtcat", "tmt package"]
  },
  {
    name: "test equating",
    level: "mid",
    parents: [],
    definition: "Datasets, item parameters, test forms, and replication resources for linking scores or measurement scales across different test forms or populations.",
    includeWhen: [
      "test equating, score linking, common-item linking, chain equating, observed-score equating, or IRT equating is central",
      "the resource provides multiple test forms, anchor items, item parameters, score distributions, code, or package examples for placing scores on a common metric"
    ],
    avoidWhen: [
      "equating means only algebraic equality, calibration of an unrelated instrument, or generic normalization",
      "multiple forms are mentioned but no statistical score-linking or equating procedure is provided"
    ],
    evidenceTerms: ["test equating", "score equating", "observed-score linking", "observed score linking", "observed-score equating", "irt test equating", "irt equating", "common-item linking", "chain equating", "equating coefficients", "equateirt", "equatemultiple"]
  },
  {
    name: "measurement error models",
    level: "mid",
    parents: [],
    definition: "Datasets, package examples, and replication resources useful for measurement-error correction, errors-in-variables regression, regression calibration, SIMEX/MCSIMEX, deconvolution, or misclassified-covariate methods.",
    includeWhen: [
      "measurement error, errors-in-variables, covariate error, misclassification, regression calibration, SIMEX/MCSIMEX, or deconvolution is central to the paper or resource",
      "the resource provides data, code, package examples, vignettes, or replication material for estimating, correcting, or diagnosing measurement error"
    ],
    avoidWhen: [
      "measurement error is mentioned only as generic data-quality noise without statistical correction methodology",
      "the record is mainly about psychometric measurement models rather than error-prone covariates or responses"
    ],
    evidenceTerms: ["measurement error model", "measurement error models", "measurement error correction", "measurement-error correction", "measurement-error model", "measurement-error models", "errors-in-variables", "errors in variables", "error-in-variables", "error-prone covariate", "error-prone covariates", "error-prone outcome", "error-prone outcomes", "covariate error", "misclassified covariate", "misclassification in covariates", "regression calibration", "simex", "mcsimex", "deconvolution", "calibration study"]
  },
  {
    name: "quantile regression",
    level: "mid",
    parents: [],
    definition: "Datasets and replication packages useful for modeling conditional quantiles, quantile treatment or prediction functions, censored quantile regression, Bayesian quantile regression, or package examples built around quantile-regression methods.",
    includeWhen: [
      "quantile regression, conditional quantiles, quantile GAMs, censored quantile regression, Bayesian quantile regression, or quantile-regression forests are central to the paper or data resource",
      "the resource provides data, code, package examples, vignettes, or replication material for estimating or teaching conditional quantile models"
    ],
    avoidWhen: [
      "quantiles are used only as descriptive summaries without a quantile-regression method",
      "the record mentions prediction intervals or probabilistic forecasting without a quantile-regression workflow or documented quantile-regression examples"
    ],
    evidenceTerms: ["quantile regression", "conditional quantile", "conditional quantiles", "quantile gam", "qgam", "pinball loss", "censored quantile regression", "bayesian quantile regression", "nonparametric series quantile regression", "quantile regression forest", "quantile-regression forest", "quantreg", "bayesqr"]
  },
  {
    name: "distributional regression",
    level: "mid",
    parents: [],
    definition: "Datasets, package examples, and replication resources useful for modeling multiple parameters or the full conditional response distribution, including GAMLSS, additive distributional models, transformation models, and semi-structured deep distributional regression.",
    includeWhen: [
      "distributional regression, GAMLSS, conditional transformation models, or models for multiple response-distribution parameters are central",
      "the resource provides data, code, package examples, vignettes, or replication material for fitting or evaluating full conditional-distribution models"
    ],
    avoidWhen: [
      "the paper models only the conditional mean or a single quantile without a broader distributional-regression framework",
      "distributional language refers only to an assumed error distribution rather than regression on response-distribution parameters"
    ],
    evidenceTerms: ["distributional regression", "distributional model", "distributional models", "full conditional distribution", "conditional response distribution", "location scale and shape", "location, scale and shape", "gamlss", "bamlss", "gamboostlss", "deepregression"]
  },
  {
    name: "extreme value analysis",
    level: "mid",
    parents: [],
    definition: "Datasets, package examples, and replication resources useful for statistical analysis of rare tail events, including block maxima, peaks over threshold, generalized extreme value and generalized Pareto models, return levels, tail dependence, and spatial extremes.",
    includeWhen: [
      "extreme value theory, block maxima, threshold exceedances, generalized extreme value or Pareto models, return levels, extremal dependence, or rare-event tail inference is central",
      "the resource provides data, code, package examples, vignettes, or replication material for fitting, diagnosing, or comparing extreme-value models"
    ],
    avoidWhen: [
      "extreme is used only as an application-domain adjective without statistical tail modeling",
      "the record is about generic outlier detection, anomaly detection, or rare-class prediction without extreme-value methodology"
    ],
    evidenceTerms: ["extreme value analysis", "extreme value theory", "generalized extreme value", "generalised extreme value", "generalized pareto", "generalised pareto", "peaks over threshold", "peak over threshold", "peaks-over-threshold", "peak-over-threshold", "block maxima", "return level", "return levels", "extremal index", "tail dependence", "max-stable", "spatial extremes", "threshold exceedance", "threshold exceedances", "extremes.jl", "extremes package", "evgam", "evmix", "extremefit", "thresholdmodeling", "recordtest"]
  },
  {
    name: "robust statistics",
    level: "mid",
    parents: [],
    definition: "Datasets, package examples, and replication resources useful for robust statistical estimation, robust regression or ANOVA, robust standard errors, robust multivariate analysis, contamination/outlier-resistant modeling, or robust mixed-effects workflows.",
    includeWhen: [
      "robust statistics, robust estimation, robust regression, robust ANOVA/ANCOVA, robust standard errors, robust multivariate analysis, trimmed means, M-estimators, or contamination-resistant modeling are central",
      "the resource provides data, code, package examples, vignettes, or replication material for studying robustness to outliers, contamination, or distributional departures"
    ],
    avoidWhen: [
      "robust means only stable, reliable, or well-performing in ordinary prose",
      "the paper uses robustness checks as secondary sensitivity analyses rather than robust-statistics methodology"
    ],
    evidenceTerms: ["robust statistics", "robust statistical", "robust estimation", "robust regression", "robust anova", "robust ancova", "robust standard error", "robust standard errors", "robust inference", "covariance matrix estimator", "covariance matrix estimators", "robust correlation", "robust location", "trimmed mean", "trimmed means", "m-estimator", "m-estimators", "robust multivariate", "outlier contamination", "central contamination model", "robust mixed-effects", "robust linear mixed-effects", "robustbase", "robustlmm", "wrs2"]
  },
  {
    name: "conformal prediction",
    level: "mid",
    parents: [],
    definition: "Datasets, repositories, package examples, and replication resources useful for conformal prediction, conformal inference, distribution-free predictive inference, conformalized quantile regression, split/full conformal procedures, jackknife+/CV+ intervals, or conformal risk-control workflows.",
    includeWhen: [
      "conformal prediction, conformal inference, distribution-free predictive inference, conformalized quantile regression, conformal prediction sets, or conformal prediction intervals are central to the paper or resource",
      "the resource provides data, code, package examples, notebooks, or replication material for calibration, coverage diagnostics, prediction sets, prediction intervals, conformal p-values, or risk control"
    ],
    avoidWhen: [
      "prediction intervals or uncertainty estimates are discussed without conformal methodology",
      "coverage appears only as a generic model-evaluation metric rather than a conformal calibration guarantee"
    ],
    evidenceTerms: ["conformal prediction", "conformal inference", "distribution-free predictive inference", "distribution-free prediction", "conformalized quantile regression", "split conformal", "full conformal", "jackknife+", "cv+", "cross-conformal", "mondrian conformal", "conformal risk control", "conformal p-values", "conformal predictive", "nonconformity score", "non-conformity score"]
  },
  {
    name: "mixture models",
    level: "mid",
    parents: [],
    definition: "Datasets, software examples, and replication resources useful for finite mixture models, Gaussian or t mixture models, model-based clustering/classification, mixture-of-regression workflows, latent class regression, or EM-based mixture estimation.",
    includeWhen: [
      "finite mixture models, Gaussian mixture models, multivariate t mixtures, mixture-of-regression models, latent class regression, or model-based clustering/classification are central to the paper or resource",
      "the resource provides data, code, package examples, vignettes, or replication material for fitting, selecting, diagnosing, or comparing mixture models"
    ],
    avoidWhen: [
      "mixture appears only as an application-domain phrase or generic ensemble wording",
      "pattern-mixture models are used only as a missing-data sensitivity framework rather than as mixture-model methodology"
    ],
    evidenceTerms: ["mixture models", "mixture model", "finite mixture", "finite mixtures", "gaussian mixture", "normal mixture", "multivariate t mixture", "model-based clustering", "model based clustering", "latent class regression", "latent class", "mixture-of-regression", "mixture-of-regressions", "mixtures of regressions", "mixture of generalized linear regressions", "mixture modeling", "mixture modelling", "expectation-maximization", "em algorithm", "mclust", "flexmix", "mixtools", "rmixmod", "teigen", "bgmm"]
  },
  {
    name: "clustering",
    level: "mid",
    parents: [],
    definition: "Datasets, simulation designs, software examples, and replication packages for statistical clustering methods, including partition-based, hierarchical, density-based, sparse, robust, and model-based clustering.",
    includeWhen: [
      "cluster construction, validation, stability, number-of-clusters selection, density-based clustering, hierarchical clustering, K-means, or another statistical clustering method is central",
      "the resource provides data, simulations, package examples, benchmark material, or replication code for fitting or evaluating clustering methods"
    ],
    avoidWhen: [
      "cluster refers only to clustered sampling, cluster-randomized trials, computing clusters, or correlated observations",
      "the resource fits a finite mixture model without a clustering or classification purpose"
    ],
    evidenceTerms: ["cluster analysis", "clustering", "cluster validation", "number of clusters", "k-means", "k means", "hierarchical clustering", "agglomerative clustering", "density-based clustering", "density based clustering", "dbscan", "optics", "robust clustering", "sparse clustering", "model-based clustering", "trimmed clustering", "consensus clustering", "nbclust", "clvalid", "fastcluster", "pdfcluster"]
  },
  {
    name: "latent variable models",
    level: "mid",
    parents: [],
    definition: "Datasets, software examples, and replication packages for factor analysis, structural equation models, latent growth or process models, and related measurement models with unobserved constructs.",
    includeWhen: [
      "factor analysis, structural equation modeling, latent growth or process modeling, measurement models, or latent-variable network models are central",
      "site occupancy is a latent state modeled separately from the detection process",
      "the resource provides observed indicators, covariance structures, simulations, package data, code, or replication material for estimating latent-variable models"
    ],
    avoidWhen: [
      "latent class or mixture terminology is primary and the resource is better retrieved through mixture models",
      "latent variables appear only as an implementation detail without reusable data or a latent-variable modeling workflow",
      "item response theory is the sole modeling purpose and no broader factor, structural-equation, or latent-process analysis is supported"
    ],
    evidenceTerms: ["latent variable model", "latent variable models", "factor analysis", "confirmatory factor analysis", "structural equation model", "structural equation modeling", "structural equation modelling", "measurement model", "latent growth model", "latent process", "latent network", "lavaan", "openmx", "psychonetrics", "blavaan"]
  },
  {
    name: "occupancy models",
    level: "low",
    parents: ["latent variable models"],
    definition: "Datasets for estimating latent presence or absence at a site separately from its imperfect observation or detection process.",
    includeWhen: [
      "single-season, dynamic, or multispecies occupancy is estimated separately from detection",
      "the resource provides repeat-survey or repeat-observer histories, relevant covariates, or benchmark data for an occupancy observation process"
    ],
    avoidWhen: [
      "the analysis models abundance, encounter rates, or individual capture histories without a separate latent presence or absence state",
      "presence is taken as directly observed, or occupancy refers to building use without a separate detection process"
    ],
    evidenceTerms: ["occupancy model", "occupancy-detection", "site occupancy", "multispecies occupancy"]
  },
  {
    name: "survival models",
    level: "mid",
    parents: ["survival analysis"],
    definition: "Datasets useful for time-to-event modeling, censoring, Cox models, or clinical survival examples.",
    includeWhen: [
      "time-to-event outcomes, censoring, survival time, hazards, or event histories are central"
    ],
    avoidWhen: [
      "the dataset has time stamps but no time-to-event outcome"
    ],
    evidenceTerms: ["survival", "time-to-event", "censoring", "cox", "hazard", "event histories"]
  },
  {
    name: "multi-state models",
    level: "mid",
    parents: ["survival models"],
    definition: "Datasets, panel histories, and replication resources for statistical models of transitions among multiple event or disease states over time.",
    includeWhen: [
      "multi-state, illness-death, transition-intensity, state-occupation, or continuous-time Markov modeling is central",
      "the resource provides event histories, panel-observed states, code, simulations, or package examples for estimating transition hazards or probabilities"
    ],
    avoidWhen: [
      "states refer only to geographic or administrative regions without a transition model",
      "the paper uses a generic finite-state algorithm without a statistical event-history or longitudinal modeling purpose"
    ],
    evidenceTerms: ["multi-state model", "multi-state models", "multistate model", "multistate models", "illness-death model", "transition intensity", "transition matrix", "state occupation", "package mstate", "package msm", "package etm"]
  },
  {
    name: "competing risks",
    level: "low",
    parents: ["multi-state models", "survival models"],
    definition: "Datasets and replication resources for time-to-event settings in which distinct event types preclude or alter observation of one another.",
    includeWhen: [
      "competing events, cumulative incidence, cause-specific hazards, subdistribution hazards, or Fine-Gray regression are central",
      "the resource provides event-type data, code, simulations, or software workflows for competing-risk estimation or prediction"
    ],
    avoidWhen: [
      "competition is an application-domain concept without mutually exclusive event types",
      "ordinary right-censored survival analysis is performed without competing events"
    ],
    evidenceTerms: ["competing risks", "competing risk", "cumulative incidence", "cause-specific hazard", "cause specific hazard", "subdistribution hazard", "fine-gray", "fine and gray", "timereg", "fastcmprsk"]
  },
  {
    name: "recurrent event analysis",
    level: "low",
    parents: ["survival models"],
    definition: "Datasets and replication resources for event-history settings in which each subject may experience the same or related events repeatedly during follow-up.",
    includeWhen: [
      "recurrent events, repeated failures, event rates or means, gap times, joint recurrent-terminal processes, or recurrent-event frailty models are central",
      "the resource provides repeated-event histories, simulations, code, or package examples for recurrent-event regression"
    ],
    avoidWhen: [
      "the data contain repeated measurements but no repeated event process",
      "only a subject's first event is analyzed and recurrent-event methodology is not provided"
    ],
    evidenceTerms: ["recurrent event", "recurrent events", "repeated failure", "gap time", "mean cumulative function", "recurrent terminal", "recurrent-event", "rereg", "frailtypack", "frailtyem"]
  },
  {
    name: "survival analysis",
    level: "high",
    parents: [],
    definition: "Datasets useful for statistical analysis of time-to-event outcomes, censoring, hazards, event histories, or survival prediction.",
    includeWhen: [
      "time-to-event outcomes, censoring, hazards, or event histories are central to the dataset",
      "a more specific survival label is assigned and the broader survival-analysis view would help users compare datasets"
    ],
    avoidWhen: [
      "the data have dates or follow-up time but no event-time analysis use"
    ],
    evidenceTerms: ["survival analysis", "survival", "time-to-event", "censoring", "cox", "hazard", "event history"]
  },
  {
    name: "high-dimensional statistics",
    level: "high",
    parents: [],
    definition: "Datasets useful for statistical methods with many covariates or features, including high-throughput genomics, sparse modeling, regularization, variable selection, or p-greater-than-n examples.",
    includeWhen: [
      "the dataset has many predictors, genes, molecular features, image/pathology features, or other high-dimensional covariates central to the statistical question",
      "the paper or dataset is useful for sparse modeling, regularized regression, variable selection, penalized likelihood, or p-greater-than-n methodology"
    ],
    avoidWhen: [
      "the paper merely uses ordinary machine learning, classification, or prediction language without a high-dimensional-data or regularization focus",
      "the dataset is only a generic benchmark platform without evidence that high-dimensional structure is the reason a student would search for it"
    ],
    evidenceTerms: ["high-dimensional", "high dimensional", "p >> n", "p>n", "sparse regression", "sparse modeling", "sparse model", "sparsity-inducing", "sparse precision", "lasso", "elastic net", "regularization", "regularized", "penalized", "variable selection", "genomics", "transcriptomic", "gene expression", "microarray"]
  },
  {
    name: "multiple testing",
    level: "mid",
    parents: [],
    definition: "Datasets and replication packages useful for false discovery rate control, multiple-comparison adjustment, selective inference, multiplicity correction, or large-scale testing workflows.",
    includeWhen: [
      "false discovery rate control, multiple testing, multiplicity adjustment, selective inference, or familywise/type-I error control is central to the paper or replication resource",
      "the dataset or code supports empirical or simulation work for large-scale hypothesis testing"
    ],
    avoidWhen: [
      "p-value adjustment is only a minor post-hoc reporting detail",
      "the record merely cites Benjamini-Hochberg or Bonferroni without a multiple-testing methodology use case"
    ],
    evidenceTerms: ["multiple testing", "multiple hypothesis tests", "false discovery", "false discovery rate", "fdr", "multiple comparisons", "multiplicity", "selective inference", "type i error", "familywise error"]
  },
  {
    name: "dimension reduction",
    level: "mid",
    parents: ["high-dimensional statistics"],
    definition: "Datasets useful for statistical dimension reduction, intrinsic dimension estimation, manifold learning, low-dimensional embeddings, or factor-structure examples in high-dimensional data.",
    includeWhen: [
      "dimension reduction, dimensionality reduction, intrinsic dimension estimation, manifold learning, low-dimensional embedding, PCA/factor models, or sufficient dimension-reduction methodology is central",
      "the paper or package provides accessible datasets, examples, or workflows for evaluating dimension-reduction methods"
    ],
    avoidWhen: [
      "visualization is incidental and no dimension-reduction methodology is central",
      "the paper merely uses an embedding inside a generic deep-learning system without a statistical dimension-reduction question"
    ],
    evidenceTerms: ["dimension reduction", "dimensionality reduction", "intrinsic dimension", "manifold learning", "embedding", "low-dimensional", "factor model", "principal component", "pca", "t-sne", "umap"]
  },
  {
    name: "functional data analysis",
    level: "mid",
    parents: ["high-dimensional statistics"],
    definition: "Datasets useful for statistical methods where curves, functions, images, or other high-/infinite-dimensional functional observations are modeled directly.",
    includeWhen: [
      "functional observations, function-on-function regression, scalar-on-function regression, functional principal components, Gaussian-process functional data models, or functional outlier detection are central",
      "the paper or package provides accessible examples, datasets, or workflows for functional data methods"
    ],
    avoidWhen: [
      "functional language is used informally and the data are ordinary vector predictors",
      "the paper only applies a generic model to time series without treating observations as functional data"
    ],
    evidenceTerms: ["functional data analysis", "functional regression", "function-on-function", "scalar-on-function", "functional principal components", "functional data", "functional outlier", "functional covariate", "functional observations"]
  },
  {
    name: "variable selection",
    level: "mid",
    parents: ["high-dimensional statistics"],
    definition: "Datasets useful for selecting relevant predictors or biomarkers in high-dimensional models, including sparse regression, lasso-type methods, subset selection, or Bayesian variable-selection examples.",
    includeWhen: [
      "the paper or dataset foregrounds variable selection, feature selection, biomarker selection, subset selection, lasso, sparse regression, or related high-dimensional predictor-selection methodology",
      "the dataset has accessible high-dimensional covariates or package examples specifically used to compare variable-selection procedures"
    ],
    avoidWhen: [
      "prediction is the goal but no variable-selection or sparse-modeling question is central",
      "feature importance is only a post-hoc interpretation of a generic prediction model"
    ],
    evidenceTerms: ["variable selection", "high-dimensional variable selection", "feature selection", "predictor selection", "biomarker selection", "subset selection", "variable and covariance selection", "sparse regression", "sparse", "lasso", "adaptive lasso", "elastic net", "penalized", "regularized", "spike-and-slab", "inclusion indicators", "pc-simple", "partial faithfulness", "p >> n", "p>n"]
  },
  {
    name: "best subset selection",
    level: "low",
    parents: ["variable selection", "high-dimensional statistics"],
    definition: "Datasets useful for exact or approximate best subset selection in regression, generalized linear models, Cox models, or related sparse model-selection problems.",
    includeWhen: [
      "best subset selection, L0-regularized sparse modeling, subset-size constrained regression, or related sparse model selection is central",
      "the paper or package provides accessible examples, simulations, tutorials, or datasets for best subset selection methods"
    ],
    avoidWhen: [
      "the paper only mentions selecting predictors generically without a subset-selection method",
      "the method is ordinary lasso or elastic net without a best-subset or L0-selection focus"
    ],
    evidenceTerms: ["best subset selection", "best-subset selection", "best subsets", "l0 regularization", "l0-regularized", "subset-size constrained", "l0 constrained", "L0Learn", "BeSS", "abess"]
  },
  {
    name: "graphical models",
    level: "mid",
    parents: ["high-dimensional statistics"],
    definition: "Datasets useful for probabilistic graphical models, Gaussian graphical models, Markov random fields, network-structured conditional dependence, or Bayesian graph-structure learning.",
    includeWhen: [
      "the paper or dataset centrally involves graphical models, conditional independence graphs, precision-matrix structure, Markov random fields, or Bayesian graph-structure learning",
      "the resource provides accessible examples, data, simulations, or software workflows for graph-structured statistical models"
    ],
    avoidWhen: [
      "graph language refers only to generic graph neural networks, graph databases, or visualization without a statistical graphical-model framework",
      "the paper is about application-domain networks without conditional-dependence or graphical-model methodology"
    ],
    evidenceTerms: ["graphical model", "graphical-model", "graphical models", "gaussian graphical model", "markov random field", "conditional independence", "conditional dependence", "precision matrix", "structure learning", "decomposable models", "chordal graph", "birth-death mcmc", "g-wishart", "undirected graph estimation"]
  },
  {
    name: "causal discovery",
    level: "low",
    parents: ["causal inference", "graphical models"],
    definition: "Datasets, simulations, and replication resources useful for learning causal graph structure from observational or experimental data.",
    includeWhen: [
      "causal discovery, causal structure learning, causal graph learning, or learning a causal DAG is central",
      "the resource provides accessible data, simulations, code, or benchmark workflows for evaluating causal-structure recovery"
    ],
    avoidWhen: [
      "the paper estimates effects using a known causal graph without learning its structure",
      "graph structure learning is purely probabilistic and no causal interpretation or assumptions are supported"
    ],
    evidenceTerms: ["causal discovery", "causal structure learning", "causal graph learning", "causal dag learning", "bayesian causal discovery", "causal structure recovery"]
  },
  {
    name: "compositional data analysis",
    level: "mid",
    parents: [],
    definition: "Datasets useful for statistical analysis of compositional vectors, constrained proportions, simplex-valued data, or log-ratio transformations.",
    includeWhen: [
      "compositional constraints, proportions that sum to a whole, simplex-valued outcomes, or log-ratio transformations are central",
      "the resource provides accessible data, code, simulations, or package examples for compositional-data methodology"
    ],
    avoidWhen: [
      "composition is used informally to mean a collection or mixture without a constrained-proportion statistical problem",
      "the paper is only about product categories, class proportions, or descriptive shares without a compositional-data method"
    ],
    evidenceTerms: ["compositional data", "compositional", "simplex", "log-ratio", "log ratio", "aitchison", "proportional outcomes", "proportions with synthetic controls"]
  },
  {
    name: "directional statistics",
    level: "high",
    parents: [],
    definition: "Datasets and replication resources for statistical analysis of circular, spherical, axial, toroidal, or other direction-valued observations.",
    includeWhen: [
      "directional, circular, spherical, axial, or multivariate circular observations are central to the statistical method or empirical example",
      "the resource provides accessible data, code, simulations, or package examples for directional density estimation, regression, testing, or distribution modeling"
    ],
    avoidWhen: [
      "circular is used only to describe a workflow, graph, economy, or physical shape rather than direction-valued data",
      "angles or bearings are incidental and no directional statistical method is studied"
    ],
    evidenceTerms: ["directional statistics", "directional data", "circular data", "spherical data", "axial data", "circular regression", "circular density", "multivariate circular", "von mises", "wrapped cauchy", "nonnegative trigonometric sums"]
  },
  {
    name: "circular regression",
    level: "mid",
    parents: ["directional statistics"],
    definition: "Datasets for regression in which a response or predictor is an angle on the circle and the model explicitly accounts for its periodicity.",
    includeWhen: [
      "the analysis estimates a conditional angle, angular distribution, or relationship with a circular predictor",
      "the accessible data include the angles and responses or predictors needed for a circular regression example"
    ],
    avoidWhen: [
      "the paper only estimates a marginal circular density, clusters directions, or tests directional uniformity",
      "the analysis uses geographic coordinates as locations but does not model a circular variable"
    ],
    evidenceTerms: ["circular regression", "angular regression", "circular-circular regression", "circular-linear regression", "circular response", "circular predictor"]
  },
  {
    name: "spatial statistics",
    level: "high",
    parents: [],
    definition: "Datasets useful for spatially structured statistical models, geostatistics, point processes, spatial random effects, or spatial dimension-reduction methods.",
    includeWhen: [
      "spatial location, spatial dependence, geostatistical structure, point-process events, or spatially structured latent factors are central to the statistical method",
      "the dataset supports spatial or spatio-temporal statistical modeling rather than merely containing place names or coordinates"
    ],
    avoidWhen: [
      "the paper only uses a geographic application domain without spatial statistical methodology",
      "spatial language is incidental and the dataset is mainly a generic prediction or computer-vision benchmark"
    ],
    evidenceTerms: ["spatial statistics", "geostatistics", "point process", "point processes", "point pattern", "point patterns", "spatial point pattern", "spatial point patterns", "spatial random effects", "spatial factorization", "spatial dependence", "spatialized", "gridded", "kriging", "local indicators of spatial association", "spatio-temporal point process", "spatially explicit"]
  },
  {
    name: "spatial point processes",
    level: "mid",
    parents: ["spatial statistics"],
    definition: "Datasets for modeling or testing the spatial arrangement of events or objects when their observed locations are part of the outcome.",
    includeWhen: [
      "a spatial or space-time point pattern is used to estimate intensity, study spatial interaction, or assess point-pattern fit",
      "the method models spatial sampling locations, or analyzes marks in relation to the spatial arrangement of points"
    ],
    avoidWhen: [
      "coordinates only select an area for a temporal event analysis",
      "locations are fixed inputs to a geostatistical or gridded response model and their arrangement is not modeled or tested"
    ],
    evidenceTerms: ["spatial point process", "spatial point pattern", "spatial marked point process", "spatio-temporal poisson point process", "log-gaussian cox process for the sampling locations"]
  },
  {
    name: "spatio-temporal models",
    level: "low",
    parents: ["spatial statistics", "time series analysis"],
    definition: "Datasets useful for statistical models of observations indexed jointly by location and time, including space-time covariance models, dynamic spatial random effects, spatio-temporal point processes, and spatio-temporal geostatistical interpolation.",
    includeWhen: [
      "spatial and temporal structure are both central to the model, dataset, or replication workflow",
      "the resource supports spatio-temporal point processes, dynamic spatial random effects, space-time covariance modeling, or spatio-temporal kriging/interpolation"
    ],
    avoidWhen: [
      "the paper is spatial only and has no temporal modeling component",
      "the paper is temporal only and has no spatial structure",
      "spatio-temporal language only describes an application context without statistical space-time modeling"
    ],
    evidenceTerms: ["spatio-temporal model", "spatio-temporal models", "spatiotemporal model", "spatiotemporal models", "spatio-temporal data model", "spatio-temporal data models", "spatio-temporal point process", "spatiotemporal point process", "spatio-temporal point pattern", "spatiotemporal point pattern", "space-time point pattern", "space-time point process", "spatio-temporal covariance", "space-time covariance", "spatio-temporal interpolation", "spatio-temporal kriging", "space-time kriging", "spatio-temporal geostatistics", "spatio-temporal geostatistical", "dynamic spatial random effects", "space-time inhomogeneous k-function"]
  },
  {
    name: "risk prediction",
    level: "mid",
    parents: ["survival analysis"],
    definition: "Datasets useful for prognostic modeling, risk scores, clinical prediction, or prediction of future events.",
    includeWhen: [
      "the dataset is used for predicting disease, mortality, failure, or future event risk"
    ],
    avoidWhen: [
      "prediction is incidental and not the statistical research purpose"
    ],
    evidenceTerms: ["risk prediction", "prognostic", "prediction", "risk", "mortality", "clinical prediction"]
  },
  {
    name: "spectral time series analysis",
    level: "mid",
    parents: ["time series analysis"],
    definition: "Datasets for estimating or testing how the variation or dependence of a time series is distributed across frequencies, including how that distribution changes over time.",
    includeWhen: [
      "periodograms, spectral density, cross-spectra, or coherence answer a central statistical question about temporal observations",
      "wavelet spectra or scalograms are used to identify time-varying frequencies, periodicities, or dependence"
    ],
    avoidWhen: [
      "Fourier or wavelet transforms are only preprocessing or a computational shortcut for a different task",
      "the spectrum describes a static image, network, or other object rather than repeated observations over time"
    ],
    evidenceTerms: ["periodogram", "spectral density estimation", "quantile spectra", "cross-spectral analysis", "wavelet spectrum", "wavelet scalogram", "frequency domain analysis of time series"]
  },
  {
    name: "time series forecasting",
    level: "mid",
    parents: ["time series analysis"],
    definition: "Datasets useful for forecasting future values from ordered time series.",
    includeWhen: [
      "forecasting future values is the primary use, especially competition or benchmark time-series data"
    ],
    avoidWhen: [
      "the data are longitudinal panel data rather than forecasting series"
    ],
    evidenceTerms: ["forecast", "forecasting", "time series", "competition", "future values"]
  },
  {
    name: "forecast combination",
    level: "low",
    parents: ["time series forecasting"],
    definition: "Datasets for aggregating multiple point, quantile, or distribution forecasts for the same future time-indexed target.",
    includeWhen: [
      "the analysis pools or learns weights for forecasts from multiple sources for a common target",
      "the observed series and forecast inputs support evaluating the combination rule"
    ],
    avoidWhen: [
      "the study compares, calibrates, or selects forecasts without combining them",
      "the method only enforces coherence across an aggregation hierarchy without combining alternative forecasts for the same target"
    ],
    evidenceTerms: ["forecast combination", "forecast pooling", "forecast combinations", "combining forecasts", "linear pooling"]
  },
  {
    name: "time series analysis",
    level: "high",
    parents: [],
    definition: "Datasets useful for statistical analysis of ordered observations over time, including forecasting, temporal dependence, and benchmark time-series examples.",
    includeWhen: [
      "ordered temporal series, forecasting, temporal dependence, or time-series benchmark structure is central",
      "a more specific time-series label is assigned and the broader time-series view would help users compare datasets"
    ],
    avoidWhen: [
      "the data are longitudinal individual records rather than time-series methodology examples"
    ],
    evidenceTerms: ["time series analysis", "time series", "interrupted time series", "controlled interrupted time series", "forecast", "forecasting", "temporal dependence", "autocorrelation"]
  },
  {
    name: "change point detection",
    level: "mid",
    parents: [],
    definition: "Datasets and ordered sequences useful for detecting structural changes, regime boundaries, breakpoints, or distributional shifts.",
    includeWhen: [
      "change point, changepoint, structural break, breakpoint, segmentation, or regime-shift detection is central",
      "the resource provides accessible time-series, spatial, genomic, simulated, or other ordered-sequence examples for change-point methodology"
    ],
    avoidWhen: [
      "the paper only discusses gradual trends or ordinary nonstationarity without detecting discrete changes",
      "change refers informally to an intervention or outcome difference without a change-point model"
    ],
    evidenceTerms: ["change point detection", "changepoint detection", "change point analysis", "changepoint analysis", "change-point detection", "structural break", "breakpoint detection", "optimal partitioning", "pelt algorithm"]
  },
  {
    name: "probabilistic time series forecasting",
    level: "low",
    parents: ["time series forecasting"],
    definition: "Datasets useful for estimating, reconciling, scoring, or calibrating predictive distributions for future time-indexed observations.",
    includeWhen: [
      "the study models or verifies forecast distributions, forecast ensembles, or multiple predictive quantiles that represent a distribution over future outcomes",
      "the dataset includes ordered forecast targets or forecast-observation pairs useful for distributional forecast evaluation"
    ],
    avoidWhen: [
      "the paper focuses on point forecasts or reports only a prediction interval without studying the forecast distribution",
      "the paper estimates a static conditional distribution without a time-indexed forecast target"
    ],
    evidenceTerms: ["probabilistic time series forecast", "probabilistic time series forecasting", "probabilistic forecast reconciliation", "joint probabilistic forecast", "cross-calibration of probabilistic forecasts", "probabilistic day-ahead forecasting", "wind forecast distributions", "ensemble nowcasts"]
  },
  {
    name: "forecasting competitions",
    level: "low",
    parents: ["time series forecasting"],
    definition: "Datasets from organized forecasting competitions or benchmark collections used for comparing forecasting methods.",
    includeWhen: [
      "the dataset is explicitly from a forecasting competition, benchmark challenge, or established forecasting benchmark collection"
    ],
    avoidWhen: [
      "the paper merely forecasts an outcome but is not using a competition or benchmark-collection dataset"
    ],
    evidenceTerms: ["forecasting competition", "forecast competition", "competition", "challenge", "benchmark"]
  },
  {
    name: "hierarchical forecasting",
    level: "low",
    parents: ["time series forecasting"],
    definition: "Datasets useful for coherent forecasts across grouped, aggregated, or hierarchical time series.",
    includeWhen: [
      "the dataset includes hierarchical/grouped time series or forecast reconciliation use cases"
    ],
    avoidWhen: [
      "the data are ordinary independent time series without hierarchy"
    ],
    evidenceTerms: ["hierarchical forecasting", "forecast reconciliation", "hierarchical time series", "grouped time series"]
  },
  {
    name: "time series classification",
    level: "low",
    parents: ["time series analysis"],
    definition: "Datasets useful for classifying ordered time series, including univariate or multivariate time-series classification archives and benchmark collections.",
    includeWhen: [
      "the resource provides labeled time-series classification datasets or an archive/benchmark for comparing time-series classifiers",
      "classification of ordered series, rather than forecasting future values, is central"
    ],
    avoidWhen: [
      "the dataset is mainly for forecasting, anomaly detection, or generic sequence prediction rather than classifying complete time series",
      "the paper only uses time series as application data without a time-series classification benchmark or method"
    ],
    evidenceTerms: ["time series classification", "multivariate time series classification", "univariate time series classification", "classification archive", "time-series classification", "tsc"]
  },
  {
    name: "bayesian inference",
    level: "high",
    parents: [],
    definition: "Datasets useful for posterior modeling, Bayesian hierarchical analysis, Bayesian computation, or Bayesian methodological examples with accessible data.",
    includeWhen: [
      "the paper or dataset is directly useful for Bayesian posterior inference, Bayesian hierarchical modeling, posterior simulation, or Bayesian computation",
      "a more specific Bayesian label is also assigned and the broader Bayesian-inference view would help users compare datasets across Bayesian methods"
    ],
    avoidWhen: [
      "Bayesian terminology is incidental and the dataset is not useful for Bayesian methodology"
    ],
    evidenceTerms: ["bayesian inference", "bayesian", "posterior", "prior", "mcmc", "stan", "markov chain monte carlo", "bayesian hierarchical"]
  },
  {
    name: "probabilistic programming",
    level: "mid",
    parents: ["bayesian inference"],
    definition: "Datasets, notebooks, software examples, and replication resources useful for probabilistic programming languages or frameworks used to specify Bayesian models and run automated inference.",
    includeWhen: [
      "probabilistic programming, Stan, PyMC, Turing.jl, greta, brms, BUGS-language modeling, or a closely related Bayesian model-programming framework is central to the paper or resource",
      "the resource provides package examples, notebooks, model code, replication material, or accessible datasets for Bayesian model specification and automated inference"
    ],
    avoidWhen: [
      "a paper merely uses Bayesian software as an implementation detail without reusable model code, examples, or data resources",
      "programming or software appears only as generic tooling rather than probabilistic model specification"
    ],
    evidenceTerms: ["probabilistic programming", "probabilistic programming language", "probabilistic programming framework", "stan source package", "stan program", "stan code", "stan example", "stan examples", "pymc", "turing.jl", "turinglang", "greta", "brms", "nimblesmc", "nimble package", "bugs-language", "bugs language", "automated inference"]
  },
  {
    name: "bayesian nonparametric methods",
    level: "mid",
    parents: ["bayesian inference"],
    definition: "Datasets, package examples, and replication resources for Bayesian models with random probability measures, nonparametric priors, or data-adaptive latent structure, including Dirichlet-process mixtures, profile regression, and Bayesian nonparametric density estimation.",
    includeWhen: [
      "Bayesian nonparametric priors, random probability measures, Dirichlet or Pitman-Yor processes, profile regression, or Bayesian nonparametric density estimation are central to the paper or resource",
      "the resource provides accessible data, code, package examples, simulations, or replication material for fitting or evaluating these models"
    ],
    avoidWhen: [
      "the paper is Bayesian but uses only finite-dimensional parametric models",
      "mixture modeling or clustering is central without a Bayesian nonparametric prior or data-adaptive nonparametric structure"
    ],
    evidenceTerms: ["bayesian nonparametric", "bayesian non-parametric", "nonparametric bayes", "dirichlet process", "dependent dirichlet process", "hierarchical dirichlet process", "pitman-yor", "random probability measure", "profile regression", "species sampling", "dp mixture", "dpmm", "bayesian semiparametric density"]
  },
  {
    name: "variational inference",
    level: "mid",
    parents: ["bayesian inference"],
    definition: "Datasets, simulator tasks, code, and replication resources useful for approximate posterior inference by optimizing a tractable variational family.",
    includeWhen: [
      "variational inference, variational Bayes, stochastic variational inference, mean-field or structured variational inference, or normalizing-flow posterior approximation is central to the paper or resource",
      "the resource provides examples, simulations, code, or benchmarks for ELBO optimization or for comparing variational posterior approximations"
    ],
    avoidWhen: [
      "variation or variational refers to calculus, regularization, or optimization without posterior approximation",
      "variational inference is only an incidental implementation detail and no reusable data, code, or inference example is provided"
    ],
    evidenceTerms: ["variational inference", "variational bayes", "stochastic variational inference", "mean-field variational", "structured variational inference", "evidence lower bound", "elbo", "variational posterior", "guide distribution", "normalizing flow variational inference"]
  },
  {
    name: "simulation-based inference",
    level: "mid",
    parents: ["bayesian inference"],
    definition: "Datasets, simulator tasks, software examples, and replication resources useful for likelihood-free or simulator-based Bayesian inference, including approximate Bayesian computation and neural simulation-based inference.",
    includeWhen: [
      "simulation-based inference, likelihood-free inference, simulator-based inference, approximate Bayesian computation, neural posterior/likelihood/ratio estimation, or amortized Bayesian inference is central to the paper or resource",
      "the resource provides simulator tasks, benchmark observations, reference posterior samples, package examples, notebooks, replication material, or accessible datasets for evaluating inference from simulator-generated data"
    ],
    avoidWhen: [
      "simulation is only used for a generic Monte Carlo study without likelihood-free or simulator-based inference",
      "ABC appears only as an acronym for an unrelated method, organization, or dataset"
    ],
    evidenceTerms: ["simulation-based inference", "simulation based inference", "simulator-based inference", "simulator based inference", "likelihood-free inference", "likelihood free inference", "approximate bayesian computation", "abc-smc", "smc-abc", "sequential monte carlo abc", "neural posterior estimation", "neural likelihood estimation", "neural ratio estimation", "sequential neural posterior estimation", "sbi toolkit", "sbibm", "bayesflow", "pyabc", "abcpy", "elfi", "bolfi", "bayesian optimization for likelihood-free inference", "bayesian synthetic likelihood"]
  },
  {
    name: "approximate Bayesian computation",
    level: "low",
    parents: ["simulation-based inference", "bayesian inference"],
    definition: "Datasets, simulator examples, software workflows, and replication resources useful for approximate Bayesian computation methods, including rejection ABC, ABC-SMC, population Monte Carlo ABC, adaptive thresholds, distances, and summary-statistic selection.",
    includeWhen: [
      "approximate Bayesian computation, ABC-SMC, SMC-ABC, rejection ABC, population Monte Carlo ABC, Bayesian synthetic likelihood, or BOLFI-style ABC methodology is central to the paper or resource",
      "the resource provides simulator models, observed or simulated data, examples, notebooks, package workflows, or replication material for ABC inference"
    ],
    avoidWhen: [
      "ABC is an unrelated acronym or appears without approximate Bayesian computation context",
      "the paper only uses generic simulation without an ABC or likelihood-free inference workflow"
    ],
    evidenceTerms: ["approximate bayesian computation", "abc-smc", "smc-abc", "sequential monte carlo abc", "rejection abc", "population monte carlo abc", "pmc-abc", "adaptive population monte carlo abc", "abc rejection", "bayesian synthetic likelihood", "bolfi", "pyabc", "abcpy", "elfi"]
  },
  {
    name: "mcmc diagnostics",
    level: "low",
    parents: ["bayesian inference"],
    definition: "Datasets useful for diagnosing Markov chain Monte Carlo behavior, posterior simulation quality, divergences, or sampling pathologies.",
    includeWhen: [
      "the dataset is used as a Bayesian computation example where posterior simulation, MCMC behavior, or diagnostics are central"
    ],
    avoidWhen: [
      "the paper is Bayesian but does not involve posterior simulation or computational diagnostics"
    ],
    evidenceTerms: ["mcmc", "markov chain", "posterior simulation", "diagnostics", "divergences", "stan", "sampling"]
  },
  {
    name: "stochastic-gradient MCMC",
    level: "low",
    parents: ["bayesian inference"],
    definition: "Datasets, simulations, and replication resources useful for stochastic-gradient Markov chain Monte Carlo methods, including stochastic-gradient Langevin and Hamiltonian algorithms for scalable posterior computation.",
    includeWhen: [
      "stochastic-gradient MCMC, stochastic-gradient Langevin dynamics, stochastic-gradient Hamiltonian Monte Carlo, or a closely related minibatch posterior sampler is central",
      "the resource provides accessible datasets, simulations, code, or replication workflows for evaluating stochastic-gradient posterior computation"
    ],
    avoidWhen: [
      "the paper uses ordinary full-data MCMC without stochastic or minibatch gradients",
      "stochastic gradient descent is used only for optimization rather than posterior sampling"
    ],
    evidenceTerms: ["stochastic gradient mcmc", "stochastic-gradient mcmc", "sgmcmc", "stochastic gradient langevin", "stochastic-gradient langevin", "stochastic gradient hamiltonian", "stochastic-gradient hamiltonian", "sgld", "sghmc"]
  },
  {
    name: "bayesian hierarchical models",
    level: "mid",
    parents: ["bayesian inference","multilevel modeling"],
    definition: "Datasets useful for Bayesian multilevel, partial-pooling, hierarchical, or exchangeable-parameter models.",
    includeWhen: [
      "the dataset is a standard example for Bayesian hierarchical modeling or partial pooling"
    ],
    avoidWhen: [
      "the paper is generally Bayesian but not hierarchical or multilevel"
    ],
    evidenceTerms: ["bayesian hierarchical", "partial pooling", "hierarchical bayesian", "exchangeability", "stan", "posterior"]
  },
  {
    name: "copula models",
    level: "mid",
    parents: [],
    definition: "Datasets useful for estimating, comparing, or validating multivariate dependence separately from marginal distributions using copulas.",
    includeWhen: [
      "a copula is central to the fitted joint distribution, dependence structure, or statistical method being evaluated",
      "the data support fitting or validating a copula model, including Gaussian, other elliptical, Archimedean, factor, vine, or nonparametric copulas"
    ],
    avoidWhen: [
      "the paper analyzes dependence without a copula, or mentions a copula only in background or as an incidental simulation device",
      "the resource is for quantile regression or extreme value analysis without an explicitly fitted or evaluated copula model"
    ],
    evidenceTerms: ["copula models", "copula dependence", "copula estimation", "copula density", "Gaussian copula", "Archimedean copula", "vine copula", "D-vine", "C-vine", "pair-copula", "Gumbel copula", "Frank copula", "Clayton copula"]
  },
  {
    name: "degradation modeling",
    level: "mid",
    parents: [],
    definition: "Datasets for modeling how wear, loss of performance, or other deterioration evolves with time or cumulative exposure, with or without a failure endpoint.",
    includeWhen: [
      "observed or simulated degradation trajectories support estimating a statistical path model across time, usage, or stress levels",
      "the deterioration process is modeled directly, including when it is linked to a threshold or competing failure event"
    ],
    avoidWhen: [
      "the paper deposits aging data without modeling the degradation path",
      "the analysis models only terminal lifetimes, failure labels, or shifts away from an in-control process"
    ],
    evidenceTerms: ["degradation path model", "degradation process", "gamma-process degradation model", "wiener-process degradation model", "stochastic degradation model", "degradation trajectories"]
  },
  {
    name: "statistical network models",
    level: "high",
    parents: [],
    definition: "Datasets for statistical models of networks in which ties between nodes, including their values or ranks, are outcomes of interest.",
    includeWhen: [
      "the data contain observed, reported, or simulated ties modeled by an exponential random graph, block, latent position, or other statistical network model",
      "the model estimates the occurrence, value, rank, or longitudinal evolution of ties or accounts for how tied relationships are observed"
    ],
    avoidWhen: [
      "the edges represent conditional independence inferred from nonrelational measurements",
      "a graph is only a fixed input, visualization, or description rather than an observed or modeled outcome"
    ],
    evidenceTerms: ["exponential-family random graph model", "exponential random graph model", "stochastic block model", "block models for multipartite networks", "latent position model for networks", "latent space model for networks", "latent space models for network perception"]
  }
];

export const LABEL_CANDIDATES = [
  {
    name: "selective inference",
    status: "candidate",
    proposedLevel: "mid",
    proposedParents: [],
    definition: "Datasets for valid tests, intervals, or uncertainty statements about targets chosen using the data, including selected regressors, fitted clusters, and detected change points.",
    evidenceTerms: ["selective inference", "post-selection inference", "post-selective inference", "data carving", "inference after model selection"],
    currentEvidence: [
      { paperId: "aos-lee-sun-sun-taylor-selective-lasso" },
      { paperId: "ejs-schultheiss-renaux-buhlmann-multicarving" },
      { paperId: "aos-wang-panigrahi-he-selective-quantile-natality" },
      { paperId: "jrssb-jewell-fearnhead-witten-selective-mean-changepoints" },
      { paperId: "jasa-liu-panigrahi-flow-selective-inference" },
      { paperId: "ejs-huang-pirenne-panigrahi-claeskens-randomized-group-lasso" },
      { paperId: "jcgs-chen-graph-fused-lasso-state-rates" },
      { paperId: "jscs-pirenne-adaptive-lasso-selective-inference" },
      { paperId: "jmlr-kmeans-selective-inference-mnist" },
      { paperId: "arxiv-perry-score-thinning-glasgow" },
      { paperId: "jmlr-duy-takeuchi-generalized-lasso" },
      { paperId: "jmlr-liu-panigrahi-distributed-selective" },
      { paperId: "wan-sun-xu-selective-panel-groups" },
      { paperId: "mizui-latent-cluster-selective-inference" },
      { paperId: "freidling-hsic-lasso-student-evaluations" },
      { paperId: "zhao-small-ertefaie-effect-modification" },
      { paperId: "zhu-gai-zhang-functional-selective-clustering" },
      { paperId: "neufeld-gao-witten-tree-values", note: "The Box Lunch Study file supports inference for a fitted tree, not a fixed family of pre-specified tests." },
      { paperId: "neufeld-perry-witten-conditional-selection-review", note: "The published figure workflows use a shared ExperimentHub count matrix to study inference after clustering, where the data determine the groups being compared." }
    ],
    admissionConditions: [
      "Distinguish inference for data-selected targets from multiplicity adjustment for a fixed family. A single data-selected contrast need not be a multiple-testing problem; false discovery control alone is not evidence for this label.",
      "Audit the existing multiple testing assignments and matching rule before promotion. Document examples unique to each topic and retain both labels where both methods are central.",
      "Confirm that the label remains useful across regression, clustering, and change-point examples without requiring a parent that covers only some of those applications."
    ]
  },
  {
    name: "differential item functioning",
    status: "candidate",
    proposedLevel: "low",
    proposedParents: ["item response theory"],
    definition: "Datasets used to test or estimate differences in individual item response behavior across groups or covariates after conditioning on the measured trait or a score proxy.",
    evidenceTerms: ["differential item functioning", "differential step functioning", "item-parameter invariance", "item parameter invariance", "regdif", "raschtree"],
    currentEvidence: [
      { paperId: "brm-schneider-strobl-zeileis-debelak-invariance" },
      { paperId: "brm-magis-beland-tuerlinckx-deboeck-difr" },
      { paperId: "sem-belzak-regdif-ida" },
      { paperId: "jebs-sengewald-gnambs-henninger-neps-dif" },
      { paperId: "feduc-svetina-huang-botter-multilevel-dif" },
      { paperId: "jasa-ouyang-chen-li-xu-pisa-measurement-bias" },
      { paperId: "bjmsp-debelak-pawel-strobl-merkle-map-invariance" },
      { paperId: "jss-lordif-differential-item-functioning" },
      { paperId: "psychometrika-strobl-rasch-trees" },
      { paperId: "epm-bollmann-berger-tutz-diftree-pcm" },
      { paperId: "hladka-martinkova-difnlr" },
      { paperId: "draxler-kurz-item-invariance" },
      { paperId: "opitz-heene-fischer-scientific-reasoning-dif" },
      { paperId: "cichrova-hladka-martinkova-dif-effect-sizes" },
      { paperId: "courtney-et-al-autopsych-rasch-dif", note: "Public item-response and group columns for the Rasch-based analysis example." },
      { paperId: "liu-suesse-generalized-mantel-haenszel-pisa2012", note: "Paper-linked PISA cognitive item responses support a joint Mantel-Haenszel test that does not require an item response model. This is evidence against making item response theory a required parent for all DIF." },
      { paperId: "finch-french-test-level-dif-effects", note: "Public Verbal Aggression responses support aggregating score-matched Mantel-Haenszel DIF effects without a fitted IRT model." },
      { paperId: "stenhaug-frank-domingue-agnostic-dif", note: "The prepared object and analysis code document alternative identification rules for DIF on the same Verbal Aggression responses." },
      { paperId: "hladka-martinkova-kernel-smoothed-dif", note: "The same Verbal Aggression study supports a bootstrap comparison of kernel-smoothed curves rather than a parametric item model." }
    ],
    admissionConditions: [
      "Separate item-level group or covariate differences from overall ability differences, ordinary scale linking, and factor invariance without an item-level question.",
      "Check whether non-IRT score-matching approaches, such as Mantel-Haenszel and Angoff delta plots, belong under the existing item response theory parent or require a broader placement.",
      "Review existing item response theory records against that boundary before adding the public filter, so users can retrieve older eligible examples as well as new ones."
    ]
  },
  {
    name: "simulation-based calibration",
    status: "candidate",
    proposedLevel: "low",
    proposedParents: ["bayesian inference"],
    definition: "Data and saved diagnostics for checking Bayesian posterior computation by comparing simulated parameter values with posterior draws or posterior rank distributions across repeated simulated observations.",
    evidenceTerms: ["simulation-based calibration", "simulation based calibration", "posterior sbc", "prior sbc", "posterior rank diagnostic"],
    currentEvidence: [
      { paperId: "statcomp-sailynoja-schmitt-burkner-vehtari-posterior-sbc" },
      { paperId: "arxiv-talts-betancourt-simpson-vehtari-gelman-sbc" },
      { paperId: "bayesian-analysis-sbc-test-quantities" },
      { paperId: "neurips-yao-domke-discriminative-calibration" },
      { paperId: "yao-etal-variational-diagnostics-eight-schools" },
      { paperId: "failenschmid-gp-state-space-sbc" },
      { paperId: "fazio-scholz-aguilar-burkner-primed-priors", note: "Methods evidence only; public empirical inputs, simulated inputs and ranks unverified." },
      { paperId: "wee-stochastic-volatility-sbc", note: "Methods evidence only; public empirical inputs, simulated inputs and ranks unverified." },
      { paperId: "renzini-opinion-dynamics-bayesflow", note: "The opinion-model notebook generates calibration inputs and computes an ECDF of posterior ranks for amortized inference. The archived example posteriors are separate from the calibration ranks." },
      { paperId: "scheurer-reiser-ua-sabi-carbon-storage", note: "The linked DaRUS archive includes the analytic log-sine simulator, configs, and a log-sine notebook that computes calibration plots from repeated simulations and posterior draws. No saved rank table was verified." }
    ],
    admissionConditions: [
      "Separate parameter-recovery calibration of posterior computation from posterior predictive checks for model fit and from forecast calibration on held-out observations.",
      "Confirm standalone examples across approximate inference and MCMC, so the proposed child of bayesian inference is useful beyond existing mcmc diagnostics and is not confused with likelihood-free simulation-based inference.",
      "Verify which existing records expose calibration inputs or saved ranks rather than only mentioning the diagnostic."
    ]
  },
  {
    name: "sample selection models",
    status: "candidate",
    proposedLevel: "low",
    proposedParents: ["missing data"],
    definition: "Datasets used to model or bound estimates when an observed selection indicator governs which outcomes are measured.",
    evidenceTerms: ["sample selection model", "sample selection bias", "under sample selection", "heckman selection", "heckman-type"],
    currentEvidence: [
      { paperId: "carlson-joshi-linear-panel-sample-selection", note: "The replication panel illustrates joint outcome and selection modeling with heterogeneous coefficients." },
      { paperId: "brewer-carlson-addressing-sample-selection-bias", note: "The empirical archive provides public covariate inputs for the sample-selection correction, but not the county election outcomes." },
      { paperId: "jss-ssmrob-sample-selection", note: "The paper provides reproducible Heckman-type worked examples and selectivity tests." },
      { paperId: "jae-christelis-messina-pisa-selection-bounds", note: "Separate in-school and out-of-school data support bounding under selective outcome observation." },
      { paperId: "semykina-wooldridge-binary-panel-selection", note: "The NLSY79 panel distinguishes unobserved pension outcomes from observed employment status." },
      { paperId: "semykina-self-employment-selection", note: "The NLSY79 and CPS files support selection correction for self-employment outcomes observed only among workers." },
      { paperId: "semykina-wooldridge-dynamic-panel-selection", note: "An independent PSID earnings panel supports the dynamic outcome model and its selection correction." },
      { paperId: "huber-melly-conditional-independence-selection", note: "The CPS application observes hourly wages only for workers and uses the observed employment indicator to test an identifying assumption." },
      { paperId: "flores-lagunes-schnier-spatial-sample-selection", note: "The outcome and selection file and its spatial weight matrix support selection correction with spatially dependent errors." }
    ],
    admissionConditions: [
      "Separate structural outcome selection from ordinary covariate shift, treatment assignment, generic attrition, and record-matching restrictions when outcome data are already observed.",
      "Audit older nonignorable missing data and survey nonresponse records to verify that a new filter retrieves distinct examples."
    ]
  },
  {
    name: "joint recurrent and terminal event models",
    status: "candidate",
    proposedLevel: "low",
    proposedParents: ["survival models"],
    definition: "Datasets used to study repeated events together with a terminal event that stops recurrence and is modeled rather than treated as independent censoring.",
    evidenceTerms: ["joint recurrent and terminal", "informative terminal event", "recurrent events with a terminal event", "joint frailty models"],
    currentEvidence: [
      { paperId: "masci-spreafico-ieva-discrete-frailty", note: "Public synthetic tables reproduce the linked recurrent-event and terminal-event data structure." },
      { paperId: "murris-et-al-recurrent-event-forests", note: "The readmission example includes death as a terminal event in a recurrent-event prediction method." },
      { paperId: "jss-rereg-recurrent-terminal-events", note: "The worked examples cover recurrent lesions and an informative terminal event." },
      { paperId: "jss-frailtypack-correlated-survival", note: "The paper and package examples include joint frailty models for recurrence and death." }
    ],
    admissionConditions: [
      "Distinguish modeled terminal-event dependence from right censoring, first-event competing risks, and joint longitudinal-survival models.",
      "Determine whether recurrent event analysis should contain the new label, and check how the two filters would differ on older recurrent-event records."
    ]
  }
];

export const LABEL_RULES = {
  minLabelsPerPaper: 3,
  maxLabelsPerPaper: 6,
  minimumReuseForNewLabel: 3,
  scoreThreshold: 2,
  newLabelCooldown: "Create no new label unless at least three candidate papers support it."
};
