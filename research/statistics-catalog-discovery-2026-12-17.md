# Statistics catalog discovery: 2026-12-17

## Discovery

The first-stage API screen returned **685 raw results**, **608 distinct
results**, and **593 results without an exact match** in the catalog at
`d1676a3`. The raw pool includes paper metadata and repository deposits.
Deduplication compared normalized titles and DOI strings.

| Source group | Raw results |
| --- | ---: |
| OpenAlex | 308 |
| Crossref keyword searches | 180 |
| Figshare | 88 |
| Crossref journal feeds | 50 |
| OSF | 19 |
| DataCite | 18 |
| Semantic Scholar | 15 |
| Harvard Dataverse | 7 |

Searches covered forecast pooling and reconciliation, interval calibration,
conformal prediction, Bayesian computation and calibration, and univariate
and spatial extremes. Some Crossref and Semantic Scholar requests returned
HTTP 429, and bulk Zenodo returned HTTP 403. Paper and dataset checks also
used arXiv, proceedings and publisher pages, CRAN, author repositories, UCI,
FRED, and institutional data archives. No third-party scripts or notebooks
were executed.

## Verified Data Sources

**21 distinct papers added:** 20 with open data and one with a provider
requiring free registration. Where the source provides only an example,
one task, or a slice of a larger benchmark, the catalog record says so.

| Paper | Source and verification |
| --- | --- |
| [Allen et al., conditional interval calibration](https://doi.org/10.1016/j.ijforecast.2026.09.005) | The [case-study files](https://github.com/sallen12/CondIntCal_rep/tree/2ec8d2a7ad5ea87d090b4c11c490a7910e67f3ea/Case_Study/data) store intervals and outcomes. A checked CSV contains both bounds and the observation. These are regression examples rather than chronological forecasts. |
| [Amendola et al., combining tail-risk forecasts](https://doi.org/10.1016/j.ijforecast.2026.09.011) | The [author's data folder](https://github.com/vincenzocandila/var_es_mcs_combinations/tree/f58c8b6f130cadcfe25bae089e9f06b5b61677f2/data) supplies stock returns, realized volatility, and policy uncertainty. The S&P 500 object returned a binary header via Git LFS; the policy uncertainty file returned a delimited header. |
| [Carrara et al., probabilistic reconciliation](https://doi.org/10.1016/j.ijforecast.2026.07.003) | The [tourism files](https://github.com/CarraraChiara/t-Rec/tree/275831d289ca1bc88a4df9cd2588754a60301d22/data) include Swiss and Australian series and aggregation matrices. The Swiss input returned a compressed RDS header. |
| [Artemova et al., rolling-window estimation](https://doi.org/10.1016/j.ijforecast.2026.07.005) | The [author archive](https://github.com/martemova/flexible-rolling-window/tree/01a6109e32c090a1d620daf0ac1ebb64798e3339/data) provides the studied U.S. macroeconomic time series and recession indicator. The main input returned all five named columns. |
| [Zambon et al., top-down hierarchical forecasting](https://arxiv.org/abs/2606.26774) | The [author's M5 directory](https://github.com/anonymoussubmission593-hub/e2eTD/tree/9436969b90345ee3f6d1361eb7614cccad5a3e06/M5/raw_data) supplies held-out sales and evaluation weights. The training and calendar data require a separate competition download. |
| [Säilynoja et al., posterior simulation-based calibration](https://doi.org/10.1007/s11222-026-10825-9) | The [paper repository](https://github.com/TeemuSailynoja/posterior-sbc/tree/e19f2792eab5707f59fd969e2917ccf8f5369460) contains the historical pelt-count CSV and saved results. A CSV and a hierarchical SBC RDS returned data headers. |
| [Zaffran et al., adaptive conformal forecasting](https://proceedings.mlr.press/v162/zaffran22a.html) | The [French electricity CSV](https://github.com/mzaffran/AdaptiveConformalPredictionsTimeSeries/blob/131656fe4c25251bad745f52db3c2d7cb1c24bbb/data_prices/Prices_2016_2019_extract.csv) supplied spot prices and model covariates. |
| [Schlembach et al., multivariate conformal forecasting](https://doi.org/10.1007/s10994-024-06722-9) | The article names the [UCI Tetouan power dataset](https://archive.ics.uci.edu/dataset/849/power+consumption+of+tetouan+city). Its download returned a ZIP header. |
| [Childers et al., differentiable state-space models](https://doi.org/10.3386/w30573) | The [HMCExamples data folder](https://github.com/HighDimensionalEconLab/HMCExamples.jl/tree/7d4bd8456d8a99903c58f6394e367a266c092e6c/data) has saved simulated economic observations and shocks. The checked CSV contains consumption and investment observations. |
| [Altansukh and Osborn, forecast pooling with structural breaks](https://doi.org/10.1007/s00181-021-02137-w) | The [FRED CSV](https://fred.stlouisfed.org/graph/fredgraph.csv?id=PRS85006091,PRS30006092,PRS31006092) returned the three published productivity-growth series IDs. This is the current series release, not necessarily the authors' original data vintage. |
| [Talts et al., simulation-based calibration](https://arxiv.org/abs/1804.06788) | The [saved INLA calibration output](https://github.com/seantalts/simulation-based-calibration/blob/7ace506c903cd12fee36d7f59f76ee94ea9b4070/Rsbc/output_sbc_inla.RData) is read by the author plotting script and returned a compressed R header. It is not underlying survey microdata. |
| [Robnik et al., unadjusted Hamiltonian Monte Carlo](https://proceedings.mlr.press/v306/robnik26a.html) | Appendix F.1 names the German Credit numeric benchmark. The [UCI upstream archive](https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data) returned a ZIP header. The model-specific transformed matrix is not the raw source. |
| [Kim et al., sequential Monte Carlo tuning](https://proceedings.mlr.press/v267/kim25ak.html) | The [Inference Gym Brownian fixture](https://github.com/tensorflow/probability/blob/df8c454f10495cc8584d0540e202911b61bce312/spinoffs/inference_gym/inference_gym/internal/datasets/brownian_motion_missing_middle_observations.py) contains the saved simulated sequence for the missing-middle benchmark. |
| [Capistrán and Timmermann, expert entry and exit](https://doi.org/10.1198/jbes.2009.07211) | The [Philadelphia Fed individual forecasts page](https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/individual-forecasts) supplies `SPFmicrodata.xlsx`. The workbook download returned its archive header. |
| [Garratt et al., real-time oil forecast combinations](https://doi.org/10.1002/jae.2673) | The [author's HTTPS ZIP](https://github.com/YunyiJake/Real-time-data-set-for-forecasting-crude-oil-prices/blob/d22c292bd05b26cd8852d7a3be6430d09b86b77a/GVZ_Oil_Price_Forecasting.zip) lists the 2018 data vintage and oil-futures forecasts as MATLAB files. The Wiley Supporting Information also links a [separate JAE archive](http://qed.econ.queensu.ca/jae/datasets/zhang001/). |
| [Hitz et al., discrete extremes](https://doi.org/10.6339/24-JDS1120) | The [paper-linked file](https://github.com/adhi1000/discrete_extremes/blob/2b0fcc1d1f7346e5ee69ee6639b02cf532c5e3b2/outbreakdata1950_2015.txt) returned comma-delimited tornado counts for individual outbreaks grouped by year. The paper uses the large-outbreak subset. |
| [Collings et al., coastal threshold selection](https://doi.org/10.5194/nhess-25-4545-2025) | The [example CSV](https://github.com/callumbarltrop/TAILS/blob/8d124dd0bc3dac010b49884667f66e88875b8628/ExampleDataset/dauphin_island_detren_declust.csv) returned detrended and declustered Dauphin Island sea levels. The full gauge collection requires a separate request. |
| [Murphy et al., univariate threshold uncertainty](https://doi.org/10.1080/00401706.2024.2421744) | The [evir::nidd.thresh object](https://github.com/cran/evir/blob/74d68b6c8a53f1d9e35a08277a20d2beb781534b/data/nidd.thresh.rda) returned a compressed R header. It contains the thresholded River Nidd series used in the application. |
| [Xu and Genton, spatial extremes](https://doi.org/10.1016/j.spasta.2016.09.002) | The [SpatialExtremes rainfall object](https://github.com/cran/SpatialExtremes/blob/9df4b8e6d8eb7042621d46fba6125dbf4f35787b/data/rainfall.RData) returned an R-data header. The package documents the series of rainfall maxima from 79 Swiss gauges. |
| [Smith, r-largest annual events](https://doi.org/10.1016/0022-1694(86)90004-1) | The [evd manual](https://cran.r-project.org/web/packages/evd/evd.pdf) cites Smith for the Venice data. The [package binary](https://github.com/cran/evd/blob/d42be7d4de5bc5e0a0ee126bf4d31fce3b30de2c/data/venice.rda) returned a bzip2 header. |
| [Taylor, tidal-day maxima](https://doi.org/10.5194/os-22-749-2026) | The data statement names BODC archive `rn-1404_1665015159451.zip`, with files dated 11 October 2022. The [processed station portal](https://www.bodc.ac.uk/data/hosted_data_systems/sea_level/uk_tide_gauge_network/processed/) lists station data and requires free registration for downloads. The original assembled ZIP was not retrieved. |

Already indexed papers, including the U.S. GDP quantile-pooling study, were
skipped. Proprietary applications with simulation code but no verified input
files were held, as was a Zenodo-linked simulation study whose file access
could not be confirmed. Raw hits that were unrelated or not yet verified were
not published. Reuse of an upstream dataset by a distinct paper is allowed.

## Label Health

- All additions carry review flags; nine are flagged specifically because
  fewer than three official labels fit.
- No public labels changed. Simulation-based calibration is an internal
  candidate with three curated examples and four assessor matches. The next
  review should confirm which approximate-inference examples have downloadable
  inputs or ranks, and separate the topic from MCMC diagnostics, posterior
  predictive checks, and likelihood-free inference. Differential item
  functioning and selective inference received no new evidence this run.
- Relabeling and assessment found 92 active public labels and no new missing
  parent tags or duplicate titles. Observed intersections rose from 1,185
  to 1,191 pairs and from 2,730 to 2,749 triples.
- The existing 313 records without a direct parent tag, 20 topicless records,
  four normalized-title duplicate groups, and about 97% overlap between
  the two survival labels (Jaccard similarity) are unchanged.
