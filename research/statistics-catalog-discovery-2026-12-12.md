# Statistics catalog discovery: 2026-12-12

## Discovery

The first-stage screen against `8ad3414` collected **526 raw entries**,
including papers and repository records. Deduplication left **465 distinct
leads**, including **438** with no exact catalog title or DOI match.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 117 |
| Crossref journal feeds | 100 |
| DataCite | 93 |
| Crossref keyword search | 88 |
| Figshare | 84 |
| Harvard Dataverse | 42 |
| OSF | 2 |

Discovery covered probabilistic forecast calibration and reconciliation,
forecast aggregation, quantitative ecology, and capture-recapture methods.
Semantic Scholar rate-limited the bulk requests and the Zenodo search API
returned HTTP 403. Some Crossref requests were also rate-limited and some
queries to other indexes timed out. Individual Zenodo landing pages remained
usable to check exact deposits. Not every raw lead received a file-level check.

## Forecasting Sources

| Paper | Dataset evidence and scope |
| --- | --- |
| Allen, Ziegel, and Ginsbourger, multivariate calibration | The [paper](https://doi.org/10.1002/qj.4647) cites MultivCalibration. The [package data dictionary](https://github.com/sallen12/MultivCalibration/blob/54f16966dd6def0b74584019eefd117285553db0/man/wind_dat.Rd) documents 1,045 cases, 11 ensemble members, raw and post-processed weather forecasts, and ERA5 reanalysis. The Git LFS media endpoint returned HTTP 200 with a 282 MB content length. This is the same input used by the already-cataloged Pic et al. scoring-rule paper, but the method and paper are distinct. |
| Demaeyer et al., EUPPBench | The [data paper](https://essd.copernicus.org/articles/15/2635/2023/) distinguishes station and gridded releases. The [station deposit](https://zenodo.org/records/7708362) lists an 18.3 GB ZIP of data in Zarr format. Swiss observations must be obtained separately from MeteoSwiss. The gridded version is a separate multipart archive. |
| Dantas and Browell, short- to mid-term wind-power forecasts | The [paper](https://doi.org/10.1002/we.70079) separates raw generation and weather inputs from its [forecast-results deposit](https://zenodo.org/records/13256016). The deposit lists the archive and documents saved quantiles, CDFs, PDFs, and aligned power observations. |
| Phipps et al., ensemble post-processing | The [paper's data statement](https://doi.org/10.1002/we.2736) links the [KIT repository](https://github.com/KIT-IAI/EvaluatingEnsemblePostProcessing/tree/HEAD/pre_processing/Data). Its inventory contains 12 CSVs for synthetic offshore/onshore and Swedish bidding-zone examples, including ensemble forecasts and power series. Section 4 identifies the separate ERA5 weather-verification inputs. |
| Siwek, photovoltaic residual quantiles | The [paper](https://doi.org/10.3390/photovoltaics1010003) identifies [EMSx](https://zenodo.org/records/5510400). The deposit lists compressed tables by site and describes the issued 15-minute profiles and realized production columns. |
| Arnal et al., FROSTBYTE | The [paper](https://hess.copernicus.org/articles/28/4127/2024/) names the Bow and Crystal River worked cases. The [versioned input directory](https://github.com/CH-Earth/FROSTBYTE/tree/v1.0.0/test_case_data/input_data) contains NetCDF streamflow, precipitation, and snow water equivalent files. A [separate release](https://zenodo.org/records/12100921) describes the broader workflow and compiled streamflow records. |
| Araya et al., seasonal hindcast calibration | The [paper](https://hess.copernicus.org/articles/27/4385/2023/) identifies a [22-basin archive](https://zenodo.org/records/7853556). The file listing separates forcings, hypsometry, fitted parameters, attributes, and scripts. The deposit does not list finished hindcast distributions. |
| Moulds et al., UK seasonal streamflow | The [paper](https://hess.copernicus.org/articles/29/2393/2025/) names a [21 GB archive](https://zenodo.org/records/15026344). Its documentation says the bundle starts from processed inputs under `results/preprocessing`, omitting upstream data the authors cannot redistribute. |
| Matthews et al., EFAS | The [paper](https://hess.copernicus.org/articles/26/2939/2022/) points to the [University of Reading deposit](https://researchdata.reading.ac.uk/333/). The 2017-2018 reforecasts and evaluation data are in `data.zip`, separate from `scripts.zip`. The data download returned HTTP 200 and an archive content type. |
| Su, Guo, and Zhang, regularized combination weights | Section 5.3 of the [preprint](https://arxiv.org/abs/2602.11379) identifies the Philadelphia Fed survey and real-time vintages. The [pinned author repository](https://github.com/hansu-gw/regularized-ensemble-forecasting/tree/f549601c06daec983143473a7396d0e631991c38/SPF/Data/raw_data) contains the CPI, national output, and unemployment workbooks for the macroeconomic application. |
| Thompson, Qian, and Vasnev, multi-task forecast combinations | The [paper](https://doi.org/10.1016/j.omega.2024.103073) and [author manuscript Section 5.1](https://arxiv.org/html/2207.07318) document the [ECB survey inputs](https://www.ecb.europa.eu/stats/ecb_surveys/survey_of_professional_forecasters/html/all_data.en.html), forecaster filtering, and separate realized series. The ECB page offers CSV microdata by round or variable, not the author's filtered matrix. |
| Clark, Ganics, and Mertens, survey forecast densities | The [Cleveland Fed paper](https://www.clevelandfed.org/publications/working-paper/2022/wp-2237-what-predictive-value-spf-point-density-forecasts) links the author repository. The [companion-paper branch data folder](https://github.com/elmarmertens/ClarkGanicsMertensSPFfancharts/tree/EntropicTiltingPaper2022/kensingtonDataUSSPF) contains `prob.xlsx`, `ROUTPUTQvQd.xlsx`, and `PQvQd.xlsx` for probability bins, real GDP, and the GDP price index. |
| Lerch et al., CIENS | The [paper](https://doi.org/10.1002/gdj3.70051) documents four releases. The [00 UTC archive](https://radar.kit.edu/radar/en/dataset/zzfEJPxDILXwSNPH) lists a 75.9 GB download. The paper describes daily forecast NetCDF files and yearly observation NetCDF files. |

The Pic et al. scoring-rule paper, coherent forecast combination by
Girolimetto and Di Fonzo, scalable reconciliation by sub-hierarchies, the
non-negative-reconciliation paper, the Lee-Seregina graphical-LASSO study, and
the system-level renewables and demand paper were baseline matches. The
cross-year wind coverage study's code archive explicitly excludes the SCADA
inputs, and the results available there were not established as a substitute
for the observations. The repository for the newer Clark-Mertens tilting
paper did not contain data files in its tree; its exact empirical inputs
were not independently verified in this pass.

## Quantitative Ecology Sources

The [Medina-Romero et al. experiment](https://doi.org/10.1111/ecog.04321)
tests time-to-first-detection occupancy models against known placements. Its
[Dryad deposit](https://datadryad.org/dataset/doi:10.5061/dryad.jq46143)
lists `hide_seek_scat.csv`. The data dictionary identifies 319 trees,
placed counts, times to first detection, and nondetections within 10 minutes.

| Paper | Dataset evidence and scope |
| --- | --- |
| Thornton et al., camera labels and occupancy | The [paper](https://doi.org/10.1111/1365-2664.70370) identifies the archive. The [versioned deposit](https://doi.org/10.5281/zenodo.19560799) contains expert and AI detection events and matching deployments and covariates for Washington. The deployment coordinates are zero placeholders. Other regions and raw images were not checked. |
| Korhonen et al., model-based ordination | The [worked examples](https://doi.org/10.7717/peerj.20338) use [gllvm v2.0.4](https://doi.org/10.5281/zenodo.15720641). The tagged [beetle counts and traits](https://raw.githubusercontent.com/JenniNiku/gllvm/V2.0.4/data/beetle.RData) and [kelp cover and predictors](https://raw.githubusercontent.com/JenniNiku/gllvm/V2.0.4/data/kelpforest.RData) downloaded as the documented R objects. |
| Gibb et al., trait-by-environment interactions | The [paper](https://doi.org/10.1007/s00442-014-3101-9) analyzes ant assemblages. The [package manual](https://cran.r-universe.dev/mvabund/doc/manual.html#antTraits) attributes `antTraits` to this paper, and its [data file](https://raw.githubusercontent.com/cran/mvabund/master/data/antTraits.RData) contains the abundance and trait fields for the 30-site analysis. Isotope and phylogenetic inputs were not verified. |
| Wang et al., resampling for correlated species counts | The [mvabund paper](https://doi.org/10.1111/j.2041-210X.2012.00190.x) uses a copepod subset of the [Tasmania object](https://raw.githubusercontent.com/cran/mvabund/master/data/Tasmania.RData). The [vignette](https://cran.stat.auckland.ac.nz/web/packages/mvabund/vignettes/mvabund.html) matches the treatment and block fields and documents 16 samples and 12 copepod species. |
| Fiske and Chandler, repeated counts | The [unmarked paper](https://www.jstatsoft.org/article/view/v043i10) names `mallard.y` and `mallard.site`. Both were present in the downloaded [CRAN-mirror object](https://raw.githubusercontent.com/cran/unmarked/master/data/mallard.RData). |
| Kellner et al., joint removal-distance detection | Section 4 of the [unmarked update](https://doi.org/10.1111/2041-210X.14123) names the [author archive](https://doi.org/10.5281/zenodo.7795896). The archived flycatcher table has 6,450 point-year-distance-time rows, including 4,950 in the documented complete-effort subset. This is not the original package paper's mallard dataset. |
| Efford, spatial capture-recapture | The [paper](https://doi.org/10.1002/ecy.70455) identifies the [archive](https://zenodo.org/records/17402993). The verified possum capture file has 4,408 events over ten sessions; its paired trap-layout file has 167 rows. The record names both inputs and does not claim to verify the other case. |

An ant assemblage matrix cited by Brown et al. did not match the public
`antTraits` object, which instead matched Gibb et al. Several Dryad links
returned authorization or access errors for the tested files. Other held
examples supplied code or simulation summaries but no verified copy of their
named analysis inputs.

Across both topics, **21 new papers had clear open dataset sources and were
added**. Citation counts were taken from exact Crossref publications or,
for the arXiv preprint, OpenAlex. No third-party analysis code was run.

## Label Health

No official labels changed. Recorded `occupancy models` as an internal
mid-level candidate with four explicit evidence records: the new controlled
detection experiment and camera-label study, the existing spOccupancy paper,
and the existing multi-season occupancy archive. Occupancy models separately
estimate presence and detection. A likelihood-based repeated-survey dataset
would establish coverage beyond Bayesian hierarchical examples before
promotion. Abundance-only and capture-recapture-only records do not count.

All **91 official labels** are active across **2,710 records**. The relabeler
added no further topics after the manual audit. The assessor found no registry
hierarchy issues, unknown or underused labels, or unflagged label-count
violations. Four new papers have a label-review flag; no candidate label was
assigned to any public record.

Time series forecasting gained 13 records, probabilistic time series
forecasting gained 11, and measurement error models, multilevel modeling,
and latent variable models each gained three. Nonempty pairs rose from
**1,153 to 1,157**, and triples from **2,640 to 2,652**. Examples include
latent variable models with measurement error models and those labels with
power analysis. The overlap between the probabilistic-forecasting and
forecast-combination filters remains two records; the labels serve distinct
searches.

The run introduced no missing-parent assignments or title duplicates.
The catalog retains four pre-existing normalized duplicate-title groups,
324 missing direct-parent assignments across 314 existing records, and
about 0.97 Jaccard overlap between `survival analysis` and `survival models`.
