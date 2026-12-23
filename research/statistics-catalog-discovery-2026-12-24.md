# Statistics catalog discovery: 2026-12-24

The first-stage screen returned **396 raw records**, **376 distinct titles**,
and **360 distinct titles without an exact title or DOI match** against
`44e7c6e`. These are metadata-screen counts, not individual data-access checks.

| Discovery source | Raw records |
| --- | ---: |
| OpenAlex | 180 |
| ZBW Journal Data Archive | 79 |
| Crossref | 49 |
| arXiv stat.ME, stat.AP, and stat.CO | 32 |
| DataCite | 30 |
| Semantic Scholar | 25 |
| OSF | 1 |

Searches emphasized functional data, environmental and financial extremes,
Bayesian computation, and distributional forecasting. Harvard Dataverse returned
non-JSON status pages; two DataCite queries timed out and one Crossref query
was rate-limited. The data-source screen used journal articles and archives,
author repositories, CRAN packages, Figshare, PhysioNet, and upstream data
providers. No third-party code was run.

## Dataset Verification

**32 new records passed the dataset-source screen and were added.** For 27,
the check retrieved public input bytes, a data file header, or a data-bearing
archive. Two have a public source listing without verified file bytes.
Two require accounts and one requires a historical archive request. The
catalog notes distinguish exact inputs, related package examples, and upstream
sources that still require reconstruction.

| Example | Verification |
| --- | --- |
| [Adaptive functional principal components analysis](https://doi.org/10.1093/jrsssb/qkae106) | [Author package](https://github.com/sunnywang93/FDAdapt/blob/5168a635e630692e30a26bf9a7a31d3dd9716b74/data/powerconsumption.rda): the voltage object returned a binary header; the paper's complete-day filter was not independently reproduced. |
| [A functional-data approach to the Argo data](https://doi.org/10.1214/21-AOAS1477) | [Argo GDAC](https://doi.org/10.17882/42182): a public profile index and a NetCDF header were retrieved. The link is to the upstream global archive, not the authors' extract. |
| [Statfda](https://doi.org/10.1080/10586458.2024.2423866) | [Figshare](https://doi.org/10.6084/m9.figshare.4543435): the deposit lists the running marker files named by the article; file retrieval returned a browser challenge. |
| [Functional Peaks-Over-Threshold Analysis](https://doi.org/10.1111/rssb.12498) | [MeteoSwiss](https://opendatadocs.meteoswiss.ch/d-radar-data/d1-precipitation-radar-products): the historical CombiPrecip archive has a documented request route. The recent open feed does not substitute for the 2013–2018 analysis inputs. |
| [Distributional Vector Autoregression](https://doi.org/10.1002/jae.70049) | [Journal archive](https://journaldata.zbw.eu/dataset/distributional-vector-autoregression-eliciting-macro-and-financial-dependence-replication-data): the quarterly spreadsheet was reachable; the readme documents out-of-sample forecasting. |
| [Bayesian Model Averaging in Causal Instrumental Variable Models](https://doi.org/10.1002/jae.70070) | [Journal archive](https://doi.org/10.15456/jae.2026126.1455071961): the replication archive exposes the Card education and earnings case. |
| [Functional post-clustering selective inference](https://doi.org/10.1214/26-ejs2580) | [MIMIC-IV 1.0](https://physionet.org/content/mimiciv/1.0/): the paper documents this source; credentialing, training, and a data agreement apply. The ICU cohort extract was not checked. |
| [Learning Nonlinear Dynamics](https://arxiv.org/abs/2606.24691) | [astsa package](https://github.com/cran/astsa/tree/403cf3625969b84393368bc1629567b26f0dcc2e/data): both empirical count series were reachable. Calibration ranks were generated separately and were not verified as reusable files. |

The run stopped below 50 because promising records included catalog duplicates
and cases where the exact paper-to-data link was still unclear. Examples
held back include the functional regression control chart supplement, where
the listed ZIP was not confirmed to contain inputs, and a Tecator lead where
the available data version did not establish a match. Papers with
clear sources were not excluded for sparse labels.

## Label Health

- There are 2,972 records and 92 active official labels. The largest gains
  were time series analysis (+17), high-dimensional statistics (+15), and
  functional data analysis (+13). Bayesian inference and extreme value
  analysis each gained nine records. Ten additions with fewer than three
  supported labels are marked for label review.
- There are 1,213 observed label pairs (up from 1,209) and 2,843 triples (up
  from 2,826). No addition lacks an official parent or leaks a candidate as
  a public label. The 313 legacy records with 323 missing parent assignments,
  23 topicless records, and 96.9% Jaccard overlap between survival analysis
  and survival models are unchanged.
- **Selective inference:** 17 curated examples and 22 assessor matches. The
  ICU example tests a contrast chosen after clustering. Promotion still needs
  the audit that separates data-selected targets from fixed-family multiple
  testing. The new record is excluded from the script's multiple-testing rule.
- **Differential item functioning:** 12 curated examples and 14 assessor
  matches. No new evidence; the proposed IRT parent still needs review
  against item-level methods that match on scores without an IRT model.
- **Simulation-based calibration:** six curated examples and seven assessor
  matches. The new record is paper-level evidence of a posterior-rank check,
  not verification of saved ranks. Promotion still needs reproducible
  calibration inputs or outputs and a clear boundary with other Bayesian
  diagnostics. No official labels changed.
