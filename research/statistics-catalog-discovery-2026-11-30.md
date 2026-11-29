# Statistics catalog discovery: 2026-11-30

## Discovery and verification

The indexed search returned **754 raw entries**, **707 distinct leads**, and **659 unmatched leads** after title/DOI screening against `9d5e708`. The targeted shortlist was tracked separately and may overlap the bulk search.

| Index or repository | Raw entries |
| --- | ---: |
| Crossref | 210 |
| DataCite | 24 |
| Dataverse | 120 |
| Figshare | 80 |
| Journal feeds via Crossref | 160 |
| OpenAlex | 160 |

<details>
<summary>Queries and limits</summary>

- Bayesian computation sampling diagnostics empirical dataset
- Bayesian model comparison bridge sampling applied data
- Hamiltonian Monte Carlo benchmark posterior database
- variational Bayesian inference covariance real data replication
- importance sampling Bayesian computation regression data
- sequential Monte Carlo particle filtering time series dataset
- probabilistic density forecasting calibration proper scoring rules energy weather data
- optimal experimental design block randomized statistical software dataset

The eight terms above were sent to Crossref journal search (30 per query), OpenAlex (20), Harvard Dataverse dataset search (15), and DataCite dataset search (12). Crossref also supplied journal feeds for ISSNs 1061-8600, 1936-0975, 0960-3174, 0169-2070, and 1548-7660, with a cap of 40 each, latest first from January 2023. Figshare and Zenodo used Bayesian computation, probabilistic forecasts, experimental design, and particle filtering, capped at 20 per term. One Crossref search and one journal feed returned HTTP 429; the four Zenodo search requests returned HTTP 403. Individual Zenodo publication-linked inventories were still checked.

Deduplication matched lowercased DOI or normalized title (Unicode decomposition, accent removal, and collapsed nonalphanumeric runs). The baseline check also compared data DOI. Live API counts can change across runs.

</details>

**43 priority leads** were selected: 21 for computation, forecasting, and econometric follow-up; 22 for experimental design, measurement, and process control. Ten were set aside as existing records. Of **33 nonduplicate leads checked at the source level**, **22 had clear dataset sources and were added**, and 11 were held. This is below the cap because most index results were not verified and held leads lacked a confirmed data input, accessible route, or matching publication metadata. No paper was held for too few labels. Citation fields use exact-DOI Crossref snapshots. No third-party code or serialized data was executed.

## Computation and forecasting

| Paper | Data route | Evidence and limits |
| --- | --- | --- |
| [Aggregating Distribution Forecasts from Deep Ensembles](https://doi.org/10.1007/s10994-025-06946-3) | [Numerical weather predictors and observed wind gusts with calendar-year test splits](https://github.com/benediktschulz/ADDE) | The journal names this repository. It supplies numerical weather predictors, observed gusts, and year-specific index files. data_part1.txt returned numeric observations. The fitted ensemble forecasts are not included and must be regenerated. |
| [State-Adaptive Forecast Error Recalibration for probabilistic wind power forecasting](https://doi.org/10.1016/j.egyai.2026.100900) | [Hourly Eskom wind generation merged with ERA5 predictors](https://github.com/VinDW/SAFER-Wind-Forecasting) | The linked author repository supplies safer_wind_eskom_era5_merged.csv. A partial download returned the timestamp, wind generation, and atmospheric predictor columns. |
| [Probabilistic day-ahead forecasting of system-level renewable energy and electricity demand](https://doi.org/10.1038/s41467-026-69015-w) | [CAISO regional generation, electricity demand and meteorological experiment inputs](https://doi.org/10.5281/zenodo.16729434) | The article cites the Zenodo deposit, which lists processed.zip as the experiment inputs. actuals.zip and dataset-2023.zip are separate archives. File bytes were not confirmed by the automated probe. |
| [Predicting forecast errors with diffusion model for uncertainty quantification in wind speed nowcasting](https://doi.org/10.5194/gmd-19-7835-2026) | [Gridded wind nowcasts paired with forecast errors by lead time](https://doi.org/10.5281/zenodo.19029543) | The paper links the exact Zenodo dataset, which describes lead-time nowcasts and corresponding errors and lists ddpm_npy.zip. The full archive was not downloaded. |
| [SEEPS4ALL: an open dataset for the verification of daily precipitation forecasts using station climate statistics](https://doi.org/10.5194/essd-18-713-2026) | [SEEPS4ALL station precipitation observations and reference climatologies](https://doi.org/10.5281/zenodo.18197534) | The article identifies the exact data DOI separately from the code release. The Zenodo inventory lists two ZIP files with observations and climatological reference statistics; full file downloads were not tested. |
| [Sequential Bayesian Registration for Functional Data](https://doi.org/10.1007/s11222-025-10640-8) | [Prepared sea-surface salinity curves grouped by ENSO state](https://github.com/yoonj2kim/Bayesian-sequential-registration) | The journal links the replication project and identifies the salinity case study. The El Nino analysis MAT file returned a MATLAB data header; two other ENSO input files are listed. |
| [Unbiased and consistent nested sampling via sequential Monte Carlo](https://doi.org/10.1093/jrsssb/qkaf015) | [Monthly exchange-rate factor-analysis input for six currencies](https://github.com/LeahPrice/SMC-NS) | Section 6.2 names the exchange-rate data. The author archive supplies FA_data.mat, which returned a MATLAB data header, separately from stored posterior results. |
| [Short-Term Planning, Monetary Policy, and Macroeconomic Persistence](https://doi.org/10.1257/mac.20200058) | [Prepared U.S. quarterly GDP, price deflator and policy-rate analysis series](https://github.com/eph/short-term-planning-replication) | The author replication README documents official source series and the analysis. data/longsample.txt returned numeric table bytes; the repository separately lists shorter samples and model outputs. |
| [FBMS: An R package for flexible Bayesian model selection and averaging with nonlinear models](https://doi.org/10.1016/j.jocs.2026.102947) | [kernlab::spam email-feature classification table](https://cran.r-project.org/web/packages/kernlab/refman/kernlab.html#spam) | Section 4.1 explicitly identifies kernlab::spam. The package documentation describes 4,601 observations, and its public mirror returned the compressed R data header. |
| [Informed forecasting: Leveraging auxiliary knowledge to boost large language model performance on time series forecasting](https://doi.org/10.1371/journal.pone.0358970) | [Prepared airline passenger counts used in forecasting and censoring experiments](https://github.com/mohammadmgh78/Informed-Forecasting/blob/main/data/air_passengers/processed/Air.pkl) | The paper links the same repository. Air.pkl returned Python pickle bytes for the passenger-count input. Censoring is applied in the experiment; this link does not supply the saved forecast outputs. |
| [Proper scoring rules for multivariate probabilistic forecasts based on aggregation and transformation](https://doi.org/10.5194/ascmo-11-23-2025) | [ECMWF ensemble wind reforecasts with matched ERA5 verification data](https://github.com/sallen12/MultivCalibration) | The linked paper reproduction script loads MultivCalibration wind_dat.rda. A range request to its Git LFS media endpoint returned compressed R data rather than the pointer. |
| [Inference with “Difference in Differences” with a Small Number of Policy Changes](https://doi.org/10.1162/rest_a_00049) | [State merit-aid policy and college attendance regression inputs](https://doi.org/10.7910/DVN/GCBK24) | The journal deposit lists reg.raw and regm.raw. The Georgia example script reads reg.raw, and its public original-format response returned numeric data. |
| [Inference in Differences-in-Differences with Few Treated Groups and Heteroskedasticity](https://doi.org/10.1162/rest_a_00759) | [ACS 2015 analysis subsample for placebo inference with few treated groups](https://doi.org/10.7910/DVN/PIAZWN) | The Dataverse README identifies ACS2015.csv as the input for Section 6. Data_and_codes.tar.gz returned a gzip header via a ranged request; the full archive was not inspected. |

[PosteriorDB](https://proceedings.mlr.press/v258/magnusson25a.html) and the [introduction to SMC](https://doi.org/10.3758/s13428-025-02642-1) were baseline matches. Six leads were held: [nested ensemble Kalman filtering](https://doi.org/10.1007/s11222-026-10899-5), [state-space likelihood-free inference](https://doi.org/10.1007/s11222-023-10339-8), and [GPU inference for state space models](https://research-portal.st-andrews.ac.uk/en/datasets/faster-inference-from-state-space-models-via-gpu-computing-datase/) did not yield individually verified input files; the [Bayes-factor comparison](https://doi.org/10.3758/s13428-026-03087-w) did not identify a reusable input in its data statement; the checked [causal-forest](https://doi.org/10.1002/jae.70001) CSVs were simulation outputs rather than the underlying input panels; and the [outlier-robust IV](https://doi.org/10.1002/jae.3012) README identified an upstream Stata file but its access was not independently confirmed.

## Study design and measurement

The parallel shortlist checked first-party journal supplements, Harvard Dataverse, Zenodo, and CRAN or maintainer package data. It contributed nine clear new records:

| Catalog ID | Durable source and checked evidence | Exact DOI Crossref count |
| --- | --- | ---: |
| `pa-moore-multivariate-continuous-blocking` | [Political Analysis paper](https://doi.org/10.1093/pan/mps025) cites Harvard Dataverse handle 1902.1/18341; the Dataverse API maps that handle to [current deposit DOI](https://doi.org/10.7910/DVN/I8RK9Q). Public `README.txt` (file 2416001) identifies `perryData.RData` (2415947), `pangre08.xlsx` (2415317), and `iggy.tab` (2415453); downloaded README and perryData bytes. Distinct from the 2013 sequential-blocking paper. | 44 |
| `qe-cytrynbaum-stratified-experiments` | The [paper](https://doi.org/10.3982/QE2475) links [Zenodo v1](https://zenodo.org/records/12674972). Downloaded `replication.zip` (971,514 bytes); member `replication/baysan.dta` sits alongside the empirical replication script and README. | 7 |
| `csda-born-goos-optimal-splitk-plot` | The [paper](https://doi.org/10.1016/j.csda.2024.108028) names the [authors' repository](https://github.com/mborn1/optimal_splitk/tree/f5aeda1aabcdbb6e931d3388535760a9525463de/examples). Downloaded `examples/assets/Grass2022_max_model.xlsx` (Excel signature) and `examples/out/ex5_paper.csv` (coded factor matrix). These are design inputs or outputs, not measurements. | 0 (exact DOI) |
| `appsci-teknetzi-unreplicated-split-plot` | [Publisher Table 2](https://www.mdpi.com/2076-3417/15/1/415) prints all 32 run rows: whole-plot ID, five factors, measured and log-transformed yields. The data statement identifies the article as the source; no downloadable table was located. | 1 |
| `jss-ma-de-la-torre-gdina` | [JSS §6](https://www.jstatsoft.org/article/view/v093i14) identifies `frac20`; the [current object documentation](https://wenchao-ma.github.io/GDINA/reference/realdata_Tatsuoka1990.html) specifies 536 by 20 responses and a 20 by 8 Q-matrix. Downloaded the current `data/realdata_Tatsuoka1990.rda` (2,059 bytes) from the author's public package repository. | 136 |
| `jss-frick-psychomix-rasch-mixtures` | [JSS article](https://www.jstatsoft.org/article/view/v048i07), [package vignette](https://cran.r-universe.dev/psychomix/doc/raschmix.pdf), and [CRAN object documentation](https://cran.r-project.org/web/packages/psychotools/refman/psychotools.html) connect the empirical example to `psychotools::VerbalAggression` (first 12 dichotomized items); downloaded `data/VerbalAggression.rda` (7,332 bytes). | 15 |
| `epm-komboz-polytomous-rasch-trees` | [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5965621/) describes 500 simulated respondents and eight three-category items. The [CRAN manual](https://cran.r-project.org/web/packages/psychotree/refman/psychotree.html) explicitly maps `psychotree::DIFSimPC` to the analysis; downloaded `data/DIFSimPC.rda` (3,131 bytes). Does not include the empirical Freiburg sample. | 57 |
| `psychometrika-strobl-rasch-trees` | The [CRAN manual](https://cran.r-project.org/web/packages/psychotree/refman/psychotree.html) maps the [paper](https://doi.org/10.1007/s11336-013-9388-3) and its Rasch-tree vignette to `psychotree::SPISA`: 1,075 students and 45 items. Downloaded `data/SPISA.rda` (12,932 bytes). Distinct from OECD PISA. | 118 |
| `plos-jalilibal-multichannel-profile-control` | [Publisher S1 Data](https://doi.org/10.1371/journal.pone.0337707.s002) was downloaded through its PLOS attachment URL. The ZIP contains `Data/C1Nr.csv` through `Data/C4Nr.csv` (151 in-control) and `Data/C1F4r.csv` through `Data/C4F4r.csv` (69 fault profiles), as identified in `Data/readme.docx`. The README mentions an RData file, but the archive actually ships these CSVs. | 0 (exact DOI) |

Eight baseline duplicates were removed: skpr, FrF2, Blocking for Sequential Political Experiments, mirt, Item Response Warehouse, qcr, spcadjust, and Transparent Sequential Learning for Statistical Process Control of Serially Correlated Data. Five were held: Improved Split-Plot and Multistratum Designs (specific accessible data not confirmed); Split-Plot Experiments With Replicated Runs in Pharmaceutical Synthesis (confidential measured responses); Monitoring Univariate Processes Using Control Charts (no verified input); and the [Moazeni and Aarts](https://zenodo.org/records/17808226) and [Campos-Avendano](https://zenodo.org/records/22903725) records (matching paper metadata unresolved).

## Label decision and catalog health

Promoted **probabilistic time series forecasting** to a specific label under **time series forecasting** and removed its internal candidate entry. The initial assignments are limited to four newly checked datasets and four previously verified records: the spare-parts and Washington, D.C. reconciliation examples, the probabilistic forecasting competition, and Bank of England density forecasts. The new nonhierarchical examples include wind predictive distributions, ECMWF ensemble score verification, and gridded wind-error ensembles. The CAISO study compares joint predictive distributions, not simply marginal intervals. The new interval-only Eskom recalibration example and an earlier point-forecast reconciliation example were excluded; temporal distribution forecasts need not use quantile regression, conformal prediction, or a hierarchical aggregation structure. No other official or candidate label changed.

The relabeler and then the assessor ran against all **2,449 records**. All 83 official labels are active; 0 are unknown, 0 underused, and 0 have registry hierarchy errors. There were 0 unflagged label-count violations. All new records carry the auto-discovery and review flags, and 10 are marked for label review. Biggest changes: time series analysis (+8), probabilistic time series forecasting (+8), time series forecasting (+7), bayesian inference (+5), causal inference (+4), item response theory (+4).

Nonempty label pairs moved from 1,039 to 1,047 and triples from 2,394 to 2,411. The new forecast label has six non-ancestor pairings, including hierarchical forecasting, Bayesian inference, and spatial statistics. The existing 14 topicless records, 323 missing direct-parent assignments on 313 earlier records, 4 duplicate-title groups, and survival model/analysis overlap (Jaccard 0.97) did not change.
