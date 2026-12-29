# Statistics catalog discovery: 2026-12-30

The first pass screened **375 raw hits**, representing 353 distinct titles.
339 titles or identifiers did not match the catalog at `0674caf` before
closer review. The raw pool includes repository leads; it is not a count
of verified datasets or papers reviewed in full.

| Discovery source | Raw hits |
| --- | ---: |
| OpenAlex | 170 |
| Crossref | 75 |
| DataCite | 40 |
| ZBW Journal Data Archive | 39 |
| arXiv stat.AP, stat.ME, stat.CO, and stat.ML | 32 |
| OSF | 19 |

Harvard Dataverse returned HTTP 403, Semantic Scholar rate-limited the
request, and one DataCite query timed out. Verification also used paper
and supplement pages, CRAN, GitHub, Zenodo, ECA&D, NOAA, NASA, CDC, and
WorldPop. No external code was run.

## Dataset Sources

**25 new papers had clear dataset sources and were added.** Seventeen
have public file contents or archive members checked; eight have documented
public data routes without independent verification of the exact analysis
files. All additions are marked for review; 13 need label review.

| Paper | Evidence |
| --- | --- |
| [Nonstationary flood frequency with TRUE](https://doi.org/10.1016/j.envsoft.2026.106992) | The [author files](https://github.com/UsmanMohseni/TRUE-Time-varying_Returnlevels_of_Univariate_Extremes/tree/c5e3eb73f62645e35f832134a3320c4e482068ca/Data) contain Handia and Garudeshwar annual flood peaks and separate covariates. |
| [Observed and simulated coastal extremes](https://arxiv.org/abs/2603.03247) | The [package data object](https://github.com/briannathanwhite/evfuse/blob/cadc54ff252c72f7cca7720b04987ae5facbd672/data/coast_data.rda) holds annual maxima from 29 tide gauges and 100 simulation sites. |
| [Extremes and compositional biplots](https://arxiv.org/abs/2607.09567) | The [Danube discharge data](https://github.com/sebastian-engelke/graphicalExtremes/blob/ba40aec100826e54b36cc5c10d511a30e816f203/data/danube.rda) are byte-identical to the CRAN copy and already listed for a different paper. Both papers now point to the same dataset URL. |
| [Compositional analysis of ritual bronzes](https://doi.org/10.1007/s12520-024-02070-w) | The [author's CSV](https://github.com/michaelgreenacre/CODAinPractice/blob/90e65a70da3eaefde165a03f76e2debc8a115231/Bronze.csv) contains measured elemental concentrations. |
| [Process monitoring with a bivariate CUSUM](https://doi.org/10.1080/00224065.2026.2743211) | The [NASA archive](https://data.nasa.gov/docs/legacy/CMAPSSData.zip) contains `train_FD001.txt`, the simulation output used in the paper. |
| [Design-based forest inventory estimation](https://doi.org/10.18637/jss.v097.i04) | The [CRAN package files](https://github.com/cran/forestinventory/tree/59bbcfc66e828376136f9fae0ec37c8f9115187a/data) contain the Grisons and Zurich examples. |
| [Amortized Bayesian inference for opinion dynamics](https://doi.org/10.18564/jasss.6393) | The [author's opinion-model archive](https://github.com/ceco51/Bayesian-Normalizing-Flows/tree/63a2e433be459ead74c01110f4056c0bb2f3a7bf/Bounded%20Confidence%20Model) supplies four simulated inputs and their posterior draw tables. The notebook separately generates calibration data and computes rank diagnostics. |

The run stopped below 50 because some leads matched existing records,
including the macroprudential policy paper, and others exposed only
code, licensed originals without a confirmed public substitute, or
archives whose data contents could not be established. Sparse official
label coverage did not block any of the accepted papers.

## Label Health

- The catalog now contains **3,077 records and 92 active official
  labels**. High-dimensional statistics gained seven records; extreme
  value analysis and spatial statistics gained six each. Five of the
  high-dimensional assignments are inherited through dimension reduction,
  including small compositional examples that are not high-dimensional
  in the usual sense.
- Observed label pairs increased from 1,237 to 1,239 and triples from
  2,912 to 2,915. All new records include their official ancestors.
  Across the complete catalog, 313 legacy records still omit at least
  one ancestor, 25 have no official labels, and survival analysis and
  survival models still overlap at 96.9% (Jaccard).
- No public labels were added, changed, or promoted. Simulation-based
  calibration gained its ninth curated example (10 assessor matches)
  from the opinion-model notebook. Other rank archives and the boundary
  with existing MCMC diagnostics still need review.
- Selective inference remains at 18 curated examples (23 matches);
  promotion needs an audit against multiple testing. Differential item
  functioning remains at 15 (17 matches); placement of non-IRT
  score-matching methods remains open.
