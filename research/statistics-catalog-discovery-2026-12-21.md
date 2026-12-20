# Statistics catalog discovery: 2026-12-21

The first-stage title/DOI screen returned **592 raw records**, **546 distinct
titles**, and **513 distinct titles without an exact title or DOI match**
against `7849084`. Counts include publication and repository metadata;
they do not count as manual verification of each candidate.

| Discovery source | Raw records |
| --- | ---: |
| OpenAlex | 240 |
| Harvard Dataverse | 120 |
| DataCite | 87 |
| OSF | 72 |
| arXiv statistics | 48 |
| Crossref journal feeds | 25 |

Queries covered electricity and probabilistic forecasting, spatial methods,
causal panel data, and experimental design. Crossref limited one feed and
did not resolve two other journal identifiers; the Figshare lookup returned
no records. Follow-up checked the Journal of Applied Econometrics data
archive, author and CRAN repositories, publisher supplements, Dataverse ZIP
directories, EPA and USGS package documentation, and the World Bank, Bank of
Italy, and NCBI data portals. No third-party code was run.

## Accepted

**25 new papers with clear dataset sources**. For 24, the check retrieved
data bytes, a data-bearing archive header or directory, or the literal input
data. For one, the producer's public download listing was confirmed without
fetching the files. The check did not reproduce paper results. Several links
cover only a named upstream or package example rather than the complete
replication input.

| Paper | Dataset and access check |
| --- | --- |
| [Forecasting day-ahead electricity prices: A review of state-of-the-art algorithms, best practices and an open-access benchmark](https://doi.org/10.1016/j.apenergy.2021.116983) | [Data](https://github.com/jeslago/epftoolbox/tree/47d6e0629f65ebd19d3c12cb5689dbad0c2ea078/forecasts): The linked CSVs include observed prices and component and ensemble forecasts. The separate benchmark input series are documented at https://doi.org/10.5281/zenodo.4624805. |
| [Distributional neural networks for electricity price forecasting](https://doi.org/10.1016/j.eneco.2023.106843) | [Data](https://github.com/gmarcjasz/distributionalnn/blob/0630b3ff16acc5883e5e2ef816882d3c5b49870f/Datasets/DE.csv): The paper's author repository serves the German analysis CSV. The retrieved header includes price, load and renewables forecasts, and fuel prices. |
| [Econometric forecasting using ubiquitous news text: Text-enhanced factor model](https://doi.org/10.1016/j.ijforecast.2024.11.001) | [Data](https://github.com/seo-beomseok/econometric_forecasting_via_news/tree/b060c52b0bbc30320c5f88192bcb931b16f90152/data): The prepared month-over-month macroeconomic input CSV returned data. The repository also lists the text-factor and year-over-year inputs. |
| [Beyond forecast leaderboards: Measuring individual model importance based on contribution to ensemble accuracy](https://doi.org/10.1016/j.ijforecast.2025.12.006) | [Data](https://github.com/mkim425/replication_model-importance/tree/2d88c2e412d1b2fb1f50c7d6b31ed4c37d0cd1d6/data-raw): Both the Massachusetts forecast R object and the matching observation CSV returned bytes. The directory also lists broader analysis and simulated inputs. |
| [Probabilistic reconciliation of count time series](https://doi.org/10.1016/j.ijforecast.2023.04.003) | [Data](https://github.com/cran/expsmooth/blob/master/data/carparts.rda): The paper selects 219 series from the larger package object based on demand frequency. The public link serves that upstream object, not the final subset. |
| [US weekly economic index: Replication and extension](https://doi.org/10.1002/jae.2979) | [Data](https://doi.org/10.15456/jae.2023075.0909504723): The archive lists data.Rdata and us_wei.Rdata. The README distinguishes public inputs from five proprietary source series that are not supplied. |
| [Double LASSO: Replication and Practical Insights](https://doi.org/10.1002/jae.70041) | [Data](https://doi.org/10.15456/jae.2025335.0258270663): The journal archive's empirical-example ZIP returned a header. Its README identifies the MATLAB inputs and distinguishes data from separate simulation outputs. |
| [Replication of Unconditional Quantile Regressions by Firpo, Fortin and Lemieux (2009)](https://doi.org/10.1002/jae.2477) | [Data](https://journaldata.zbw.eu/dataset/replication-of-unconditional-quantile-regressions-by-firpo-fortin-and-lemieux-2009): The journal archive serves men8385.dta and lists additional male and female samples for 1973, 1989, and 2005. |
| [Unconditional Quantile Regressions](https://doi.org/10.3982/ecta6822) | [Data](https://github.com/cran/rifreg/blob/master/data/men8385.rda): The package's male-wage example returned an R-object header. It contains 26,695 of the original 266,956 observations and 10 variables. |
| [A Bayesian Alternative to Synthetic Control for Comparative Case Studies](https://doi.org/10.1017/pan.2021.22) | [Data](https://doi.org/10.7910/DVN/B6SWA1): A ranged ZIP directory check located the German reunification input, `repgermany.dta`. The second case has a separate script; its input file was not confirmed. |
| [Death Penalty Statutes and Murder Rates: Evidence From Synthetic Controls](https://doi.org/10.1111/jels.12291) | [Data](https://doi.org/10.7910/DVN/YIA4MA): The public ZIP directory lists Murder.Death.Penalty.csv, several homicide measures, and separate state covariate files. |
| [Jackknife instrumental variables estimation](https://onlinelibrary.wiley.com/doi/10.1002/%28SICI%291099-1255%28199901/02%2914%3A1%3C57%3A%3AAID-JAE501%3E3.0.CO%3B2-G) | [Data](https://journaldata.zbw.eu/dataset/jackknife-instrumental-variables-estimation): The journal archive serves jive.dat. The author archive identifies it as the covariate-free extract for the 30-instrument example in Table II. |
| [Unified Unconditional Regression for Multivariate Quantiles, M-Quantiles, and Expectiles](https://doi.org/10.1080/01621459.2023.2250512) | [Data](https://statistiche.bancaditalia.it/accedi-ai-dati/granular-data-research-data-center/shiw-survey-on-household-income-and-wealth): The Bank of Italy lists research-use 2016 microdata for the consumption and net-wealth application. Neither the download nor the derived matrix was verified. |
| [Yes, but Did It Work?: Evaluating Variational Inference](https://proceedings.mlr.press/v80/yao18a.html) | [Data](https://github.com/yao-yl/Evaluating-Variational-Inference/blob/74d4b074992d3b9f4f619eca648429348d31b4c8/R_code/Figure_6_eight_school_cgr.R): The public example contains the eight observed effect estimates and standard errors as literal input vectors. Its calibration draws are generated rather than distributed as saved results. |
| [Conditional Selective Inference for the Selected Groups in Panel Data](https://arxiv.org/abs/2511.04466) | [Data](https://databank.worldbank.org/source/world-development-indicators): The paper identifies WDI and lists the 70 countries. A WDI imports-series API call succeeded; the link is to the upstream data rather than the authors' assembled panel. |
| [Selective Inference for Deep Clustering in Latent Spaces](https://arxiv.org/abs/2609.28756) | [Data](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE49711): The paper names the accession for its neuroblastoma application. A processed matrix returned a gzip header; the link does not supply the authors' train-test split. |
| [difNLR: Generalized Logistic Regression Models for DIF and DDF Detection](https://doi.org/10.32614/rj-2020-014) | [Data](https://github.com/cran/difNLR/tree/f915ac87ddbc5c2fc486f9fe2b62a3802af07b61/data): The public package supplies GMAT, GMATtest, and GMATkey, generated from published item parameters. These worked package examples are distinct from the simulations generated in the article. |
| [Current State and Prospects of R-Packages for the Design of Experiments](https://doi.org/10.32614/rj-2024-013) | [Data](https://github.com/emitanaka/paper-DoE-review/tree/8ce8a6e6451fe44af59547be830dc5da86849e89/output): The article links the author repository. The prepared package data and summary table returned R-object headers. These are usage data, not experimental responses. |
| [spmodel: Spatial statistical modeling and prediction in R](https://doi.org/10.1371/journal.pone.0282524) | [Data](https://github.com/USEPA/spmodel/blob/1e1300cc475cf0c008d830dcbd41afbfbb1d87e9/data/moss.rda): The paper uses the moss object in its point-referenced example. The EPA package object returned bytes. |
| [SSN2: The next generation of spatial stream network modeling in R](https://doi.org/10.21105/joss.06389) | [Data](https://github.com/USEPA/SSN2/tree/a3d43ecd8c7d6110394361d16555ac8f54c98880/inst/lsndata/MiddleFork04.ssn): The worked example names MiddleFork04.ssn. The site GeoPackage and prediction-distance R objects returned bytes. |
| [openair: Data Analysis Tools for the Air Quality Community](https://doi.org/10.32614/rj-2012-003) | [Data](https://github.com/openair-project/openair/blob/3d19b730e062d04c7234499f4c819a8e7ddcf4df/data/mydata.rda): The paper names mydata. The package object returned bytes and the documentation identifies the monitoring station and date range. |
| [Weighted Regressions on Time, Discharge, and Season (WRTDS), with an Application to Chesapeake Bay River Inputs](https://doi.org/10.1111/j.1752-1688.2010.00482.x) | [Data](https://github.com/cran/EGRET/blob/b2dc1a1907bba862c24a1cc4e69c5a0acc3163d7/data/Choptank_eList.RData): USGS documents the package example from the same station used in the paper. The R object returned bytes; coverage may differ from the original analysis extract. |
| [Application of Spatial Verification Methods to Idealized and NWP-Gridded Precipitation Forecasts](https://doi.org/10.1175/2009waf2222298.1) | [Data](https://github.com/cran/SpatialVx/tree/629e39f1437cda7c9587d0aae371b96026ead583/data): The package files for the idealized fields and a real forecast-observation pair returned bytes. These are examples from the intercomparison, not the entire original collection. |
| [blockCV: An R package for generating spatially or environmentally separated folds for k-fold cross-validation of species distribution models](https://doi.org/10.1111/2041-210x.13107) | [Data](https://github.com/rvalavi/blockCV/blob/51e6903fe652411248aa20937c80b122e5e12e09/inst/extdata/species.csv): The CSV returned coordinates and occurrence fields. The current package vignette identifies them as simulated; they are not verified historical paper inputs. |
| [A tutorial on the statistical analysis of factorial experiments with qualitative and quantitative treatment factor levels](https://doi.org/10.1111/jac.12267) | [Data](https://github.com/cran/agriTutorial/tree/b4735329a030f9f78a71ac0554ac1f9d38a46805/data): The package documentation matches five crop datasets to the five paper examples. The rice example returned a compressed R header. |

The run stopped below 50 verified additions. Some of the most promising hits
were duplicates, including recent forecast-reconciliation and quantile-pooling
papers and several synthetic-control and experimental-design papers.
Holds include a publication-linked hurricane archive containing only a PDF,
a horseshoe synthetic-control deposit that exposes simulation code but not
the city-analysis data, and a separate economic forecast whose exact data
inputs could not be matched confidently.

## Label Health

- The catalog now has 2,883 papers and 92 active official labels. The largest
  gains were time series analysis (+8), time series forecasting (+6), spatial
  statistics (+4), high-dimensional statistics (+4), and treatment effect
  estimation and causal inference (+4 each). 12 new rows need label
  review. The experimental-design package usage study has no defensible
  official method label; its subject is package usage, not experiment design.
- Two per-record exclusions preserve the distinction between selective
  inference and fixed-family multiple testing. The whole catalog grew from
  1,199 to 1,202 distinct pairs and from 2,784 to 2,792 triples.
  No new record is missing a parent. The existing 313 records with 323
  missing parent assignments and the 96.9% Jaccard overlap between survival
  analysis and survival models are unchanged. There are 23 topicless rows,
  up from 22.
- **Selective inference** has 14 curated examples and 19 assessor matches
  after adding panel groups and latent-space clustering. The fixed-family
  boundary is explicit in these examples; older assignments still need review.
- **Differential item functioning** has 11 curated examples and 13 matches.
  The score-matched difNLR package strengthens the non-IRT evidence, but the
  appropriate parent for those methods still needs to be settled.
- **Simulation-based calibration** has five curated examples and six matches.
  Yao et al. add a worked variational diagnostic outside MCMC. The example
  embeds observed inputs but generates rather than ships calibration draws;
  further scrutiny of available simulated inputs and saved diagnostics is
  needed before promotion. All three candidates remain internal.
