import { readFile, writeFile } from "node:fs/promises";
import { LABEL_REGISTRY, LABEL_RULES } from "../labels.mjs";

const PAPERS_URL = new URL("../data/papers.json", import.meta.url);

const labelNames = new Set(LABEL_REGISTRY.map((label) => label.name));

// Persist reviewed exceptions where broad evidence terms or parent propagation
// do not describe the paper's focus, or where the label cap requires parent priority.
const topicExclusions = new Map([
  ["jss-nonprobsvy-nonprobability-surveys", new Set(["robust statistics"])],
  ["bmcbioinformatics-catmap-genetic-meta-analysis", new Set(["multilevel modeling"])],
  ["jscs-circspacetime-bayesian-circular-models", new Set(["time series analysis"])],
  ["jss-copula-multivariate-dependence", new Set(["time series analysis"])],
  ["amps-superpower-factorial-power", new Set(["longitudinal data analysis"])],
  ["mee-movehmm-animal-movement", new Set(["longitudinal data analysis"])],
  ["mee-momentuhmm-generalized-animal-movement", new Set(["longitudinal data analysis"])],
  ["frontiers-one-direction-circular-tutorial", new Set(["longitudinal data analysis"])],
  ["srep-ailer-instrumental-compositional-treatments", new Set(["quasi-experimental designs"])],
  ["aai-prabuchandran-compositional-changepoints", new Set(["compositional data analysis"])],
  ["jqt-ph1xbar-phase-one-shewhart", new Set(["multilevel modeling"])],
  ["srep-adaptive-melodic-discrimination", new Set(["measurement error models"])],
  ["jcgs-bayesian-change-point-variable-selection", new Set(["high-dimensional statistics"])],
  ["jole-indirect-variational-inference-earnings", new Set(["resampling methods"])],
  ["bmcrm-mnar-action-sensitivity-analysis", new Set(["item response theory"])],
  ["sm-reverse-causality-panel-simulation", new Set(["multilevel modeling"])],
  ["psrm-transformed-likelihood-dynamic-panels", new Set(["multilevel modeling"])],
  ["restat-robust-heteroskedastic-identification", new Set(["robust statistics"])],
  ["jcgs-boileau-cvcovest-allen", new Set(["robust statistics"])],
  ["jae-brown-butts-westerlund-direct-indirect-markups", new Set(["panel data methods"])],
  ["jae-pan-marginal-treatment-effects-head-start", new Set(["instrumental variables", "quasi-experimental designs"])],
  ["joss-kalepy-kernel-density", new Set(["resampling methods"])],
  ["smmr-bayesian-compositional-ordinal", new Set(["item response theory"])],
  ["pmlr-variational-ranked-samples", new Set(["item response theory"])],
  ["rj-indtestpp-temporal-point-processes", new Set(["spatial statistics"])],
  ["ascmo-heranval-temporal-dependence-era5", new Set(["spatial statistics"])],
  ["rjournal-ldmppr-marked-point-processes-2026", new Set(["spatio-temporal models", "time series analysis"])],
  ["rjournal-jmcmprsk-joint-competing-risks", new Set(["multilevel modeling"])],
  ["jss-bbl-boltzmann-bayes", new Set(["multilevel modeling"])],
  ["rj-survivalsl-super-learner", new Set(["longitudinal data analysis"])],
  ["rj-npcure-mixture-cure", new Set(["longitudinal data analysis"])],
  ["arxiv-perry-score-thinning-glasgow", new Set(["robust statistics"])],
  ["jmlr-duy-takeuchi-generalized-lasso", new Set(["multiple testing"])],
  ["jmlr-liu-panigrahi-distributed-selective", new Set(["multiple testing"])],
  ["wan-sun-xu-selective-panel-groups", new Set(["multiple testing"])],
  ["bian-yi-he-boosting-mnar", new Set(["longitudinal data analysis", "panel data methods"])],
  ["wang-graubard-katki-li-kernel-cohort-weights", new Set(["longitudinal data analysis"])],
  ["mizui-latent-cluster-selective-inference", new Set(["multiple testing"])],
  ["zhu-gai-zhang-functional-selective-clustering", new Set(["multiple testing"])],
  ["neufeld-gao-witten-tree-values", new Set(["multiple testing"])],
  // The linked empirical files support synthetic control; DiD is used in simulations.
  ["shaikh-toulis-staggered-adoption-randomization", new Set(["difference-in-differences"])],
  // The linked MSATB analysis uses logistic DIF effect sizes.
  ["cichrova-hladka-martinkova-dif-effect-sizes", new Set(["item response theory"])],
  ["liu-suesse-generalized-mantel-haenszel-pisa2012", new Set(["item response theory"])],
  // These empirical examples use score-matched or nonparametric DIF tests.
  ["finch-french-test-level-dif-effects", new Set(["item response theory"])],
  ["hladka-martinkova-kernel-smoothed-dif", new Set(["item response theory"])],
  // The functional instrument corrects covariate error, not treatment assignment.
  ["chen-et-al-functional-iv-measurement-error", new Set(["instrumental variables"])]
]);

const parentRules = [
  {
    label: "causal inference",
    children: [
      "treatment effect estimation",
      "causal mediation analysis",
      "propensity score methods",
      "quasi-experimental designs",
      "difference-in-differences",
      "regression discontinuity designs",
      "instrumental variables",
      "synthetic control methods",
      "interrupted time series",
      "heterogeneous treatment effects",
      "randomized experiments",
      "survey experiments"
    ]
  },
  {
    label: "treatment effect estimation",
    children: [
      "causal mediation analysis",
      "difference-in-differences",
      "regression discontinuity designs",
      "instrumental variables",
      "synthetic control methods",
      "interrupted time series"
    ]
  },
  {
    label: "quasi-experimental designs",
    children: [
      "difference-in-differences",
      "regression discontinuity designs",
      "instrumental variables",
      "synthetic control methods",
      "interrupted time series"
    ]
  },
  {
    label: "survey methodology",
    children: [
      "complex survey design",
      "survey weighting",
      "nonresponse adjustment",
      "small area estimation",
      "statistical disclosure control",
      "survey experiments"
    ]
  },
  {
    label: "bayesian inference",
    children: [
      "bayesian hierarchical models",
      "probabilistic programming",
      "variational inference",
      "simulation-based inference",
      "approximate Bayesian computation",
      "mcmc diagnostics"
    ]
  },
  {
    label: "simulation-based inference",
    children: ["approximate Bayesian computation"]
  },
  {
    label: "randomized experiments",
    children: ["survey experiments"]
  },
  {
    label: "meta-analysis",
    children: ["network meta-analysis", "diagnostic meta-analysis", "publication bias"]
  },
  {
    label: "survival models",
    children: ["joint models", "multi-state models", "competing risks", "recurrent event analysis"]
  },
  {
    label: "multi-state models",
    children: ["competing risks"]
  },
  {
    label: "survival analysis",
    children: ["survival models", "joint models"]
  },
  {
    label: "time series forecasting",
    children: ["forecast combination"]
  },
  {
    label: "time series analysis",
    children: ["time series forecasting", "spectral time series analysis", "hierarchical forecasting", "time series classification", "interrupted time series", "spatio-temporal models"]
  },
  {
    label: "spatial statistics",
    children: ["spatial point processes", "spatio-temporal models"]
  },
  {
    label: "directional statistics",
    children: ["circular regression"]
  },
  {
    label: "high-dimensional statistics",
    children: ["variable selection", "dimension reduction", "functional data analysis", "best subset selection", "graphical models"]
  },
  {
    label: "variable selection",
    children: ["best subset selection"]
  },
  {
    label: "longitudinal data analysis",
    children: ["panel data methods", "joint models"]
  },
  {
    label: "item response theory",
    children: ["computerized adaptive testing"]
  }
];

const evidenceRules = [
  {
    label: "factorial experimental design",
    reason: "factorial, fractional-factorial, orthogonal-array, or split-plot experimental-design evidence in record text",
    test: (paper) =>
      /\b(factorial experiments?|factorial designs?|fractional factorial|full-factorial|full factorial|orthogonal arrays?|split-plot designs?|split plot designs?)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "causal mediation analysis",
    reason: "causal-mediation, direct/indirect-effect, path-specific-effect, or mediator-confounding evidence in record text",
    test: (paper) =>
      /\b(causal mediation|causal mediation effect|average causal mediation effect|natural direct effect|natural indirect effect|interventional direct effect|interventional indirect effect|path-specific effect|mediator-outcome confounding|natural effect model)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "optimal experimental design",
    reason: "optimal, D-optimal, Bayesian, adaptive, or sequential experimental-design evidence in record text",
    test: (paper) =>
      /\b(optimal experimental design|d-optimal|bayesian experimental design|sequential experimental design|adaptive experimental design|optimal design|information per measurement|design points?)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "graphical models",
    reason: "graphical-model, precision-matrix, or structure-learning evidence in record text",
    test: (paper) =>
      /\b(graphical model|graphical-model|graphical models|gaussian graphical model|markov random field|precision matrix|structure learning|decomposable models|chordal graph|birth-death mcmc|g-wishart|undirected graph estimation)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "regression discontinuity designs",
    reason: "explicit regression-discontinuity or RD-design evidence in record text",
    test: (paper) =>
      /\b(regression discontinuity|fuzzy regression discontinuity|sharp regression discontinuity|rd design)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "instrumental variables",
    reason: "instrumental-variable, weak-instrument, or two-stage-least-squares evidence in record text",
    test: (paper) =>
      /\b(instrumental variables|instrumental variable|weak instruments|two-stage least squares|2sls|local average treatment|abadie's kappa|partial linear instrumental)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "difference-in-differences",
    reason: "DiD, staggered-adoption, group-time ATT, or event-study evidence in record text",
    test: (paper) =>
      /\b(difference-in-differences|difference in differences|difference-in-difference|difference in difference|generalized difference-in-difference|diff-in-diff|staggered adoption|event study|group-time average treatment effects|parallel trends)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "synthetic control methods",
    reason: "synthetic-control evidence in record text",
    test: (paper) =>
      /\b(synthetic control|synthetic controls|synthetic-control)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "resampling methods",
    reason: "bootstrap, permutation, jackknife, or resampling-inference evidence in record text",
    test: (paper) =>
      /\b(bootstrap|resampling inference|resampling-based inference|resampling methods|permutation test|permutation inference|permutation-based inference|jackknife|bootstrap confidence interval|bootstrap confidence region)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "network meta-analysis",
    reason: "network-meta-analysis, indirect-treatment-comparison, treatment-network, or NMA software evidence in record text",
    test: (paper) =>
      /\b(network meta-analysis|network metaanalysis|network meta analysis|indirect treatment comparison|mixed treatment comparison|treatment network|rank probabilities|sucra|netmeta|pcnetmeta|bugsnet|gemtc)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "diagnostic meta-analysis",
    reason: "diagnostic-test-accuracy, bivariate diagnostic, HSROC/SROC, or diagnostic-meta-analysis software evidence in record text",
    test: (paper) =>
      /\b(diagnostic meta-analysis|diagnostic test accuracy|diagnostic accuracy studies|dta meta-analysis|bivariate meta-analysis|hsroc|sroc|meta4diag|bamdit|mvpbt|metadta)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "publication bias",
    reason: "publication-bias, small-study-effect, selection-model, PET-PEESE, p-uniform, or robust-Bayesian-meta-analysis evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      return (
        /\b(publication bias|small-study effects?|small study effects?|pet-peese|p-uniform|robust bayesian meta-analysis|mvpbt)\b/i.test(text) ||
        (/\bselection models?\b/i.test(text) && /\b(publication|meta-analysis|meta-analytic|evidence synthesis)\b/i.test(text))
      );
    }
  },
  {
    label: "survey experiments",
    reason: "survey-experiment, vignette-experiment, randomized-survey, or information-treatment evidence in record text",
    test: (paper) =>
      /\b(survey experiment|survey experiments|vignette experiment|information treatment|survey-embedded experiment|randomized survey|experimental survey)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "functional data analysis",
    reason: "functional-data, functional-regression, or functional-PCA evidence in record text",
    test: (paper) =>
      /\b(functional data analysis|functional regression|function-on-function|scalar-on-function|functional principal components|functional data|functional outlier|functional covariate|functional observations)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "dimension reduction",
    reason: "dimension-reduction, manifold-learning, embedding, or factor-model evidence in record text",
    test: (paper) =>
      /\b(dimension reduction|dimensionality reduction|intrinsic dimension|manifold learning|low-dimensional|factor model|principal component|pca|t-sne|umap)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "spatial statistics",
    reason: "spatial, geostatistical, point-process, point-pattern, or spatial-factor evidence in record text",
    test: (paper) =>
      /\b(spatial statistics|geostatistics|point process(?:es)?|point patterns?|spatial point patterns?|spatial random effects|spatial factorization|spatial dependence|spatialized|gridded|kriging|local indicators of spatial association|spatio-temporal point process|spatiotemporal point process|spatially explicit)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "spatio-temporal models",
    reason: "specific spatio-temporal model, point-process, point-pattern, geostatistical, covariance, kriging, or dynamic-spatial evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      return (
        /\b(spatio-temporal|spatiotemporal|space-time|space time|spatial-temporal)\s+(data\s+)?(models?|point process(?:es)?|poisson point process(?:es)?|point patterns?|covariance|covariance models?|interpolation|kriging|geostatistics?|geostatistical|random effects|variograms?)\b/i.test(text) ||
        /\b(dynamic spatial random effects|space-time covariance|space-time point patterns?|space-time point processes?|spatio-temporal geostatistics|spatio-temporal geostatistical|spatio-temporal inhomogeneous k-function|space-time inhomogeneous k-function)\b/i.test(text)
      );
    }
  },
  {
    label: "time series classification",
    reason: "time-series classification archive or benchmark evidence in record text",
    test: (paper) =>
      /\b(time series classification|time-series classification|multivariate time series classification|univariate time series classification|classification archive)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "time series analysis",
    reason: "time-series, interrupted-time-series, or temporal-dependence evidence in record text",
    test: (paper) =>
      /\b(time series analysis|time series|interrupted time series|controlled interrupted time series|temporal dependence)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "interrupted time series",
    reason: "interrupted-time-series, controlled-ITS, or segmented-regression intervention evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      const forecastingOnly =
        /\bforecasting interrupted time series\b/i.test(text) &&
        !/\b(causal effect|intervention effect|segmented regression|controlled interrupted time series|controlled interrupted time-series|quasi-experimental)\b/i.test(text);

      return (
        !forecastingOnly &&
        /\b(interrupted time series|interrupted time-series|controlled interrupted time series|controlled interrupted time-series|segmented regression|intervention time series|its design|cits)\b/i.test(text)
      );
    }
  },
  {
    label: "item response theory",
    reason: "item-response-theory, psychometric measurement, latent-trait, or item-level response evidence in record text",
    test: (paper) =>
      /\b(item response theory|item response|irt|psychometric measurement|psychometric scale|psychometric test|latent trait|measurement model|differential item functioning|item parameter drift|item-level)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "computerized adaptive testing",
    reason: "computerized-adaptive-testing, adaptive-item-selection, or multistage-testing evidence in record text",
    test: (paper) =>
      /\b(computerized adaptive testing|computer adaptive testing|multidimensional computerized adaptive testing|multidimensional adaptive testing|adaptive test|adaptive item selection|computerized multistage testing|multistage testing|catr|mirtcat|tmt package)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "test equating",
    reason: "test-equating, score-linking, common-item, chain-equating, or equating-package evidence in record text",
    test: (paper) =>
      /\b(test equating|score equating|observed-score linking|observed score linking|observed-score equating|irt test equating|irt equating|common-item linking|chain equating|equating coefficients|equateirt|equatemultiple)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "measurement error models",
    reason: "measurement-error, errors-in-variables, regression-calibration, SIMEX/MCSIMEX, deconvolution, or misclassified-covariate evidence in record text",
    test: (paper) =>
      /\b(measurement errors?\s+(?:models?|correction|methods?|methodology|problems?)|measurement-error\s+(?:models?|correction|methods?|methodology|problems?)|errors-in-variables|errors in variables|error-in-variables|error-prone (?:covariates?|outcomes?)|covariate errors?|misclassified covariates?|misclassification in covariates?|regression calibration|simex|mcsimex|deconvolution|calibration stud(?:y|ies))\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "quantile regression",
    reason: "quantile-regression, conditional-quantile, qgam, or quantreg evidence in record text",
    test: (paper) =>
      /\b(quantile regression|conditional quantile|conditional quantiles|quantile gam|qgam|pinball loss|censored quantile regression|bayesian quantile regression|nonparametric series quantile regression|quantile regression forests?|quantile-regression forests?|quantreg|bayesqr)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "extreme value analysis",
    reason: "extreme-value-theory, GEV/GPD, block-maxima, peaks-over-threshold, return-level, tail-dependence, or spatial-extremes evidence in record text",
    test: (paper) =>
      /\b(extreme value analysis|extreme value theory|generalized extreme value|generalised extreme value|generalized pareto|generalised pareto|peaks?[- ]over[- ]threshold|block maxima|return levels?|extremal index|tail dependence|max-stable|spatial extremes|threshold exceedances?|extremes\.jl|extremes package|evgam|evmix|extremefit|thresholdmodeling|recordtest)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "robust statistics",
    reason: "robust-statistics, robust-estimation, trimmed-mean, M-estimator, or robust package evidence in record text",
    test: (paper) =>
      /\b(robust statistics|robust statistical|robust estimation|robust regression|robust anova|robust ancova|robust standard errors?|robust inference|covariance matrix estimators?|robust correlation|robust location|trimmed means?|m-estimators?|robust multivariate|outlier contamination|central contamination model|robust mixed-effects|robust linear mixed-effects|robustbase|robustlmm|wrs2)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "conformal prediction",
    reason: "conformal-prediction, conformal-inference, split/full conformal, jackknife+, CV+, or conformal risk-control evidence in record text",
    test: (paper) =>
      /\b(conformal prediction|conformal inference|distribution-free predictive inference|distribution-free prediction|conformalized quantile regression|split conformal|full conformal|jackknife\+|cv\+|cross-conformal|mondrian conformal|conformal risk control|conformal p-values|conformal predictive|nonconformity score|non-conformity score)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "probabilistic programming",
    reason: "probabilistic-programming, Stan/PyMC/Turing/greta/brms/nimbleSMC, BUGS-language, or automated-inference evidence in record text",
    test: (paper) =>
      /\b(probabilistic programming|probabilistic programming language|probabilistic programming framework|pymc|turing\.jl|turinglang|greta|brms|nimblesmc|nimble package|bugs-language|bugs language|stan source package|stan programs?|stan code|stan examples?|automated inference)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "simulation-based inference",
    reason: "simulation-based-inference, likelihood-free, approximate-Bayesian-computation, neural posterior/likelihood/ratio estimation, or SBI benchmark evidence in record text",
    test: (paper) =>
      /\b(simulation-based inference|simulation based inference|simulator-based inference|simulator based inference|likelihood-free inference|likelihood free inference|approximate bayesian computation|abc-smc|smc-abc|sequential monte carlo abc|neural posterior estimation|neural likelihood estimation|neural ratio estimation|sequential neural posterior estimation|sbi toolkit|sbibm|bayesflow|pyabc|abcpy|elfi|bolfi|bayesian optimization for likelihood-free inference|bayesian synthetic likelihood)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "approximate Bayesian computation",
    reason: "approximate-Bayesian-computation, ABC-SMC, BOLFI, Bayesian synthetic likelihood, or ABC package evidence in record text",
    test: (paper) =>
      /\b(approximate bayesian computation|abc-smc|smc-abc|sequential monte carlo abc|rejection abc|population monte carlo abc|pmc-abc|adaptive population monte carlo abc|abc rejection|bayesian synthetic likelihood|bolfi|pyabc|abcpy|elfi)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "mixture models",
    reason: "finite-mixture, Gaussian/t-mixture, latent-class, model-based-clustering, mixture-regression, or EM mixture evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      return (
        !/\bpattern-mixture\b/i.test(text) &&
        /\b(mixture models?|finite mixtures?|gaussian mixtures?|normal mixtures?|multivariate t mixtures?|model-based clustering|model based clustering|latent class regression|latent class|mixture-of-regressions?|mixtures of regressions|mixture of generalized linear regressions|mixture modeling|mixture modelling|expectation-maximization|em algorithm|mclust|flexmix|mixtools|rmixmod|teigen|bgmm)\b/i.test(text)
      );
    }
  },
  {
    label: "clustering",
    reason: "statistical clustering, cluster-validation, number-of-clusters, density-based, hierarchical, K-means, or clustering-package evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      const genericClusterDesign =
        /\b(cluster(?:ed)? sampling|cluster-randomized|cluster randomized|computing cluster|cluster-robust standard errors?)\b/i.test(text) &&
        !/\b(cluster analysis|clustering (?:method|methods|algorithm|algorithms|validation)|number of clusters|k-means|k means|hierarchical clustering|agglomerative clustering|density-based clustering|density based clustering|dbscan|optics|robust clustering|sparse clustering|model-based clustering|trimmed clustering|consensus clustering|nbclust|clvalid|fastcluster|pdfcluster)\b/i.test(text);

      return (
        !genericClusterDesign &&
        /\b(cluster analysis|clustering (?:method|methods|algorithm|algorithms|validation)|number of clusters|k-means|k means|hierarchical clustering|agglomerative clustering|density-based clustering|density based clustering|dbscan|optics|robust clustering|sparse clustering|model-based clustering|trimmed clustering|consensus clustering|nbclust|clvalid|fastcluster|pdfcluster)\b/i.test(text)
      );
    }
  },
  {
    label: "latent variable models",
    reason: "factor-analysis, structural-equation, measurement-model, latent-process, latent-growth, or latent-network evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      const directEvidence =
        /\b(latent variable models?|factor analysis|confirmatory factor analysis|structural equation models?|structural equation modeling|structural equation modelling|measurement models?|latent growth models?|latent process(?:es)?|latent networks?|lavaan|openmx|psychonetrics|blavaan)\b/i.test(text);
      const itemResponseOnly =
        /\b(item response theory|item response|irt)\b/i.test(text) &&
        !/\b(factor analysis|structural equation|measurement model|latent process|latent growth|latent network|lavaan|openmx|psychonetrics|blavaan)\b/i.test(text);

      return directEvidence && !itemResponseOnly;
    }
  },
  {
    label: "variable selection",
    reason: "variable-selection, sparse predictor-selection, or PC-simple evidence in record text",
    test: (paper) =>
      /\b(variable selection|high-dimensional variable selection|feature selection|predictor selection|biomarker selection|subset selection|variable and covariance selection|sparse regression|adaptive lasso|elastic net|spike-and-slab|pc-simple|partial faithfulness)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "multiple testing",
    reason: "multiple-testing, false-discovery, selective-inference, or type-I-error-control evidence in record text",
    test: (paper) =>
      /\b(multiple testing|multiple hypothesis tests|false discovery|false discovery rate|fdr|multiple comparisons|multiplicity|selective inference|type i error|familywise error)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "compositional data analysis",
    reason: "compositional-data, simplex, log-ratio, or proportional-outcome evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      const directEvidence =
        /\b(compositional data|compositional single-cell|compositional-share|compositional panel|simplex-valued|aitchison|proportional outcomes|proportions with synthetic controls)\b/i.test(text);
      const contextualLogRatio =
        /\b(log-ratio|log ratio)\b/i.test(text) &&
        /\b(composition|compositional|simplex|proportion|aitchison)\b/i.test(text);

      return directEvidence || contextualLogRatio;
    }
  },
  {
    label: "best subset selection",
    reason: "best-subset-selection or L0-regularized sparse-model evidence in record text",
    test: (paper) =>
      /\b(best subset selection|best-subset selection|best subsets|l0 regularization|l0-regularized|subset-size constrained|l0 constrained|l0learn|bess|abess)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "panel data methods",
    reason: "panel-data, fixed-effects, or repeated unit-level policy-panel evidence in record text",
    test: (paper) =>
      /\b(panel data|panel-data|fixed effects|fixed-effects|unit fixed effects|two-way fixed effects|policy panel|country-year|state-year|district-year|household panel)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "longitudinal data analysis",
    reason: "longitudinal, repeated-measures, wave, or panel-data evidence in record text",
    test: (paper) =>
      /\b(longitudinal|repeated measures|repeated-measures|cohort|followed over time|waves|panel data|panel-data|country-year|state-year|district-year)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "joint models",
    reason: "specific joint longitudinal and survival or time-to-event modeling evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      return (
        /\b(joint models?|joint modeling|joint modelling|shared parameter models?|jmbayes|joinerml|jmfit|package jsm)\b/i.test(text) &&
        /\b(longitudinal|repeated measures?|time-varying biomarkers?|trajector(?:y|ies))\b/i.test(text) &&
        /\b(survival|time-to-event|event times?|hazards?|censor(?:ed|ing))\b/i.test(text)
      );
    }
  },
  {
    label: "multilevel modeling",
    reason: "multilevel, nested, hierarchical, random-effects, or mixed-effects evidence in record text",
    test: (paper) =>
      /\b(multilevel|multi-level|nested units|nested data|nested structure|random effects|random-effects|mixed effects|mixed-effects|hierarchical model|hierarchical models|cross-national survey)\b/i.test(
        paperText(paper)
      )
  },
  {
    label: "high-dimensional statistics",
    reason: "high-dimensional, sparse-model, regularized, or genomic-feature evidence in record text",
    test: (paper) => {
      const text = paperText(paper);
      return (
        !/\bsparse (demand|observations?|measurements?|records?|samples?|sampling|coverage|data)\b/i.test(text) &&
        /\b(high[- ]dimensional (data|statistics?|regression|models?|modeling|modelling|covariates?|predictors?|features?|inference|estimation|variable selection|multiple testing)|p\s*>>\s*n|p\s*>\s*n|sparse (regression|models?|modeling|modelling|learning|precision|inverse covariance|graphical|variables?|features?|estimation)|sparsity-inducing|lasso|elastic net|variable selection)\b/i.test(
          text
        )
      );
    }
  },
  {
    label: "forecasting competitions",
    reason: "forecasting competition or benchmark evidence in record text",
    test: (paper) =>
      hasTopic(paper, "time series forecasting") &&
      /\b(forecasting competition|forecast competition|competition|challenge)\b/i.test(paperText(paper))
  }
];

function paperText(paper) {
  return [
    paper.title,
    paper.authors,
    paper.dataset,
    paper.bestFor,
    paper.note,
    paper.access,
    ...(paper.formats || []),
    ...(paper.properties || [])
  ].join(" ");
}

function hasTopic(paper, label) {
  return (paper.topics || []).includes(label);
}

function normalizeTopics(paper) {
  paper.topics = (paper.topics || []).filter((topic, index, topics) => {
    return (
      labelNames.has(topic) &&
      topics.indexOf(topic) === index &&
      !topicExclusions.get(paper.id)?.has(topic)
    );
  });
}

function addTopic(paper, label, reason, changeLog) {
  if (!labelNames.has(label)) return false;
  if (topicExclusions.get(paper.id)?.has(label)) return false;
  paper.topics ||= [];
  if (paper.topics.includes(label)) return false;
  if (paper.topics.length >= LABEL_RULES.maxLabelsPerPaper) return false;

  paper.topics.push(label);
  changeLog.push({
    id: paper.id,
    title: paper.title,
    label,
    reason
  });
  return true;
}

const papers = JSON.parse(await readFile(PAPERS_URL, "utf8"));
const changeLog = [];

for (const paper of papers) {
  normalizeTopics(paper);

  for (const rule of evidenceRules) {
    if (rule.test(paper)) {
      addTopic(paper, rule.label, rule.reason, changeLog);
    }
  }

  let changed = true;
  while (changed) {
    changed = false;
    for (const rule of parentRules) {
      if (rule.children.some((child) => hasTopic(paper, child))) {
        changed =
          addTopic(paper, rule.label, `parent label for ${rule.children.join(", ")}`, changeLog) ||
          changed;
      }
    }
  }

  normalizeTopics(paper);
}

await writeFile(PAPERS_URL, `${JSON.stringify(papers, null, 2)}\n`);

const addedByLabel = changeLog.reduce((counts, change) => {
  counts[change.label] = (counts[change.label] || 0) + 1;
  return counts;
}, {});

console.log(
  JSON.stringify(
    {
      papers: papers.length,
      labelsAdded: changeLog.length,
      addedByLabel,
      skippedBecauseMaxLabels: papers.filter((paper) => (paper.topics || []).length > LABEL_RULES.maxLabelsPerPaper).length,
      sampleChanges: changeLog.slice(0, 20)
    },
    null,
    2
  )
);
