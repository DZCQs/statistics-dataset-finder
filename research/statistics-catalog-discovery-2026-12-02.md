# Statistics catalog discovery: 2026-12-02

## Discovery

Against baseline `976b1da`, public API discovery returned **735 raw entries**, **685 distinct leads**, and **632 unmatched leads**. The shortlist also drew on targeted publisher and author searches, so it is not added to the bulk count.

| Source | Raw entries |
| --- | ---: |
| Crossref keyword search | 210 |
| Crossref journal feeds | 160 |
| OpenAlex | 160 |
| Harvard Dataverse | 120 |
| Figshare | 80 |
| DataCite | 5 |

<details>
<summary>Queries and limits</summary>

- econometrics staggered adoption panel fixed effects replication
- econometrics instrumental variables clustered inference weak instrument empirical data
- econometrics regression discontinuity discretized running variable replication
- sample selection marginal treatment effects econometrics replication
- measurement error calibration regression empirical data reliability reproducible
- applied Bayesian measurement error regression dataset validation
- quantile panel regression econometrics application data
- parametric copula mixed data dependence Gaussian Frank Gumbel empirical

Crossref, OpenAlex, Harvard Dataverse and DataCite used the eight terms above, requesting up to 30, 20, 15 and 12 entries per term respectively. Figshare and Zenodo used panel regression, measurement error, instrumental variables, and copula models, at up to 20 per term. Crossref supplied recent journal feeds for ISSNs 0883-7252, 0034-6535, 1945-7707, 1548-7660, 1061-8600 and 0040-1706, up to 40 each, from 2023 onward. One keyword request and two journal feeds were rate-limited; Zenodo's four search requests returned HTTP 403. Deduplication used normalized titles and DOI checks against the paper and dataset URLs in the baseline.

</details>

Of **43 shortlisted papers**, 7 were already cataloged and 36 received source-level follow-up. **24 had verified or clearly documented data sources and were added**: 21 open and three documented public archive links whose file contents could not be fully confirmed. Twelve were held because an exact data input or usable access route was not confirmed, or publication details did not match the candidate. These counts exclude the separate review of existing records for copula labeling. The catalog uses exact-paper Crossref citation counts at verification time. No third-party analysis code was run.

## New Dataset Sources

| Paper | Verification |
| --- | --- |
| [Direct and indirect treatment effects](https://doi.org/10.1002/jae.70055) | [ZBW ZIP](https://doi.org/10.15456/jae.2026082.1708825718) contains `AEJ_ind_DID_3-digit.dta`. The README ties it to the empirical trade-liberalization model, separately from simulation outputs. |
| [Marginal treatment effects without instruments](https://doi.org/10.1002/jae.70052) | [ZBW ZIP](https://doi.org/10.15456/jae.2026048.1556428144) contains the documented NLSY79 Head Start input `NLSY79_analysis_ed.dta`. |
| [Macroeconomic quantile regression specifications](https://doi.org/10.1002/jae.3099) | The downloaded [archive](https://doi.org/10.15456/jae.2024282.1843663616) includes `data/currentdata.xlsx` and horizon-specific forecasting inputs. |
| [Factor-based quantile forecasting](https://doi.org/10.1002/jae.70047) | [ZBW](https://doi.org/10.15456/jae.2026033.2340557504) ships the dated synthetic-news PDFs for the paper's stress test, not the historical news source. |
| [Treatment-effect bounds under sample selection](https://doi.org/10.1002/jae.70093) | [ZBW](https://doi.org/10.15456/jae.2026235.1756206415) lists original and processed PISA/PNAD files. The in-school analysis sample returned a Stata header. |
| [Heteroskedasticity-robust specification test](https://doi.org/10.1002/jae.70039) | The [journal README](https://doi.org/10.15456/jae.2025344.0251845624) points to a separate Energy Economics supplement. A partial ZIP request returned the named member `SAGER_EEC_DATA.dta`. |
| [Regression discontinuity and local external validity](https://doi.org/10.1002/jae.70063) | The publisher points to the [ZBW data deposit](https://doi.org/10.15456/jae.2026111.0735130985), including the scholarship application. The replication ZIP returned bytes; individual members were not confirmed. |
| [Propensity-score calibration](https://doi.org/10.1002/jae.70057) | The downloaded [archive](https://doi.org/10.15456/jae.2026094.0852649451) contains the Swiss ALMP input in CSV and Stata formats and its codebook. |
| [Triply robust panel estimators](https://doi.org/10.1002/jae.70061) | The [replication README](https://doi.org/10.15456/jae.2026099.2216021072) identifies six panel inputs. The ZIP returned bytes; the full directory was not confirmed. |
| [Sea-level trend uncertainty](https://doi.org/10.1007/s10712-025-09922-7) and [the original covariance study](https://doi.org/10.5194/essd-11-1189-2019) | Both papers cite the exact [SEANOE release](https://doi.org/10.17882/58344). A partial download of `60898.nc` returned the HDF5 header. The papers use the shared resource for distinct statistical purposes. |
| [Mesocosm carbon flux](https://doi.org/10.1038/s43247-026-03417-y) | The publisher and [university data record](https://produccioncientifica.uca.es/documentos/69a8657cd7fcee0544101320?lang=en) name [the same versioned Zenodo deposit](https://doi.org/10.5281/zenodo.18861550). Automated archive file verification was blocked. |
| [SimplyAgree](https://doi.org/10.21105/joss.04148) | The [package Deming vignette](https://cran.r-project.org/web/packages/SimplyAgree/vignettes/Deming.html) names `deming::ferritin`. The CRAN mirror returned compressed bytes for that file. |
| [pymle](https://doi.org/10.18637/jss.v113.i04) | The JSS article loads the exchange-rate input, and the [Python package source](https://github.com/jkirkby3/pymle/tree/HEAD/pymle/data) lists `FX_EUR_USD.csv`. |
| [Dynamic causal effects](https://doi.org/10.1080/07350015.2025.2539478) | The authors' [replication repository](https://github.com/mikkelpm/nonlinear_dynamic_causal/tree/HEAD/data) lists the macroeconomic input workbooks separately from stored impulse-response estimates. |
| [Robust empirical Bayes intervals](https://doi.org/10.3982/ECTA18597) | The [author package](https://github.com/mikkelpm/ebci_matlab) names and supplies the neighborhood-effect table `vignette/cz.csv`; this contains estimates, not individual observations. |
| [Approximate moment conditions](https://doi.org/10.3982/QE1609) | The article cites the source study for the automobile-demand example. The [author repository](https://github.com/kolesarm/GMMSensitivity/tree/HEAD/data-raw/ags/data) lists `blp_1999_data.csv` with associated income inputs. |
| [Euro-area macroeconomic panels](https://doi.org/10.1002/jae.70083) | The downloaded [ZBW ZIP](https://doi.org/10.15456/jae.2026182.1944159281) contains `EAdataM.xlsx` and country workbooks. The [authors' data page](https://www.barigozzi.eu/EA.html) links the vintage spreadsheets separately. |
| [bizicount](https://doi.org/10.18637/jss.v109.i01), [joint healthcare count regression](https://doi.org/10.1002/hec.70059), [CopulaCenR](https://doi.org/10.32614/RJ-2020-025), [bivariate claim costs](https://doi.org/10.3390/math12020350), and [factor copulas for mixed data](https://doi.org/10.1111/bmsp.12231) | CRAN docs identify the study inputs for paired count, MEPS visit, censored eye, Danish claims, and 1994 GSS analyses. The exact package files returned compressed data bytes. The Danish claims entry does not include the separate permission-only motor insurance example. |
| [Semiparametric copula rank likelihood](https://doi.org/10.1214/07-AOAS107) | The [Dataverse deposit](https://doi.org/10.7910/DVN/G4WZFP) supplies the separate 1,002-row GSS analysis file with the seven matching columns. |

Duplicates included mecor, decon, mlirt, hmi, iDEMO, DPpackage, and the historical mobility measurement-error paper. Held leads included OpenICPSR packages with unresolved matching inputs, the two-way clustering paper whose replication ZIP points upstream for the empirical data, and the biasplot publisher supplement that could not be fetched. The two copula holds were a confidential birth registry without a public file route and a Gaussian-copula theory paper without a verified data example.

## Label Decision and Health

Promoted **copula models** from candidate to standalone mid-level label. Initial assignment is explicit, not an automatic keyword promotion. It covers **17 papers**, including six additions and 11 previously verified records, and retrieves 12 records outside both quantile regression and extreme value analysis. Distinct intersections include spatial count prediction, missing-data imputation, graphical models, and censored regression. The selected prior cohort consists of the five examples in the previous day's evidence list and six independently checked papers: gcKrig (Weed95), gcimpute (2014 GSS), sparse Gaussian graphical models (French49), kdecopula (WDBC), CopulaDTA (packaged diagnostic tables), and Bayesian bootstrap imputation (UCI red wine and diagnostic tables). For CopulaDTA the central copula method takes the place of the narrower implementation-tool label to stay within six. The internal candidate list is empty after promotion.

Relabeling and assessment passed on **2,497 papers**. The final catalog has 84 active official labels, with no unknown/underused labels, registry hierarchy errors, or unflagged label-count violations. Eleven additions need label review. Five previously verified rows now meet the three-label threshold, so their label-review flags were cleared while retaining their general review flags. Besides the promoted label (17), the largest changes were causal inference (+8), treatment effect estimation (+8), and time series analysis (+7). Two per-paper relabel exclusions preserve the label cap and prevent treating a method without instruments as instrumental variables.

Nonempty pairs rose from **1,048 to 1,074**, and triples from **2,417 to 2,465**. The legacy 14 topicless rows, 323 missing direct-parent assignments across 313 rows, four duplicate-title groups, and the 0.97 Jaccard overlap between the two survival labels did not change.
