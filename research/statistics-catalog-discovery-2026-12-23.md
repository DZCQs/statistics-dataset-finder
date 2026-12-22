# Statistics catalog discovery: 2026-12-23

The first-stage screen returned **350 raw records**, **313 distinct
titles**, and **307 distinct titles without an exact title or DOI match**
against `b40741a`. These counts include papers and repository metadata;
only the second stage inspected individual data sources.

| Discovery source | Raw records |
| --- | ---: |
| OpenAlex | 160 |
| DataCite | 66 |
| ZBW journal archive | 50 |
| Crossref | 44 |
| OSF | 30 |

Searches targeted randomized and factorial designs, regression discontinuity
and kink designs, selective inference, and item-level measurement. Follow-up
covered publisher supplements, CRAN source archives, author repositories,
Zenodo, OpenICPSR, CDC, the World Bank Microdata Library, and spatial survey
and point process papers. Harvard Dataverse returned a status page instead of
API records. Semantic Scholar and a Crossref query returned HTTP 429. The
arXiv list did not yield parseable records for the raw pool; individual arXiv
paper pages and PDFs were used to verify examples. No third-party code ran.

## Verified Records

**29 new papers have identifiable dataset sources.** For 21, the check
retrieved data bytes, a data file header, or a data-bearing archive directory.
Six have a documented deposit, supplement, or input route without a
verified file download. Two sources require an account. The notes
distinguish complete inputs, package examples, and upstream sources.

| Paper | Dataset and verification |
| --- | --- |
| [Manipulation Test for Multidimensional RDD](https://doi.org/10.1002/jae.3135) | [File or archive checked](https://journaldata.zbw.eu/dataset/manipulation-test-for-multidimensional-rdd-replication-data). The journal archive serves df.csv with population and HDI centered at the cutoffs. This input supports the Section 6 design diagnostic; it does not include outcomes for effect estimation. |
| [Standard Errors for Difference‐in‐Difference Regression](https://doi.org/10.1002/jae.3110) | [File or archive checked](https://journaldata.zbw.eu/dataset/standard-errors-for-difference-in-difference-regression). The archive directory contains the Card-Krueger and Bailey CSV and Stata files and separate Rao Stata inputs. |
| [Optimal Covariate Discretization in Adaptive Randomized Experiments](https://doi.org/10.1002/jae.70066) | [File or archive checked](https://doi.org/10.15456/jae.2026111.0408770925). The paper links the journal deposit. The application ZIP contains FFH_analysis.dta and the KW2017 CSV and MATLAB inputs. |
| [Revisiting the analysis of matched‐pair and stratified experiments in the presence of attrition](https://doi.org/10.1002/jae.3025) | [Source documented](https://github.com/menghsuanhsieh/attrition). The authors' readme maps the input files to upstream deposits. GitHub CSVs contain analysis results, not the eight input datasets; one analysis extract must be rebuilt. |
| [Cash and Change: A Replication and Further Analysis of a Cash Transfer Experiment in Malawi](https://doi.org/10.1002/jae.70002) | [File or archive checked](https://doi.org/10.15456/jae.2025163.1814646477). The journal archive serves cashandchange_repdata.csv with assignment, survey round, and schooling fields. The link is the replication extract, not every original survey file. |
| [Heterogeneous autoregressions in short T panel data models](https://doi.org/10.1002/jae.3085) | [File or archive checked](https://journaldata.zbw.eu/dataset/heterogeneous-autoregressions-in-short-t-panel-data-models). The application ZIP contains PSID2.csv, the 1976-1995 data workbook, and MATLAB arrays for different education groups and time windows. |
| [GMM with Multiple Missing Variables](https://doi.org/10.1002/jae.2444) | [File or archive checked](https://journaldata.zbw.eu/dataset/gmm-with-multiple-missing-variables). The public text file returned a tab-delimited header and rows. The archive README identifies the equivalent Stata dataset and documents how IFLS sources were combined. |
| [Consumer price evaluations through choice experiments](https://doi.org/10.1002/jae.1061) | [File or archive checked](https://journaldata.zbw.eu/dataset/consumer-price-evaluations-through-choice-experiments). The journal archive serves des.asc, freq.asc, and nobs.asc. The readme distinguishes the design and observed choice frequencies from the quasi-random integration draws. |
| [Nonlinearities in macroeconomic tail risk through the lens of big data quantile regressions](https://doi.org/10.1002/jae.3018) | [File or archive checked](https://journaldata.zbw.eu/dataset/nonlinearities-in-macroeconomic-tail-risk-through-the-lens-of-big-data-quantile-regressions). The semicolon-delimited data.csv returned series headers. The readme documents its October 2021 vintage, 1971 Q1 through 2021 Q3 coverage, and transformation codes. |
| [Forecasting and stress testing with quantile vector autoregression](https://doi.org/10.1002/jae.3009) | [File or archive checked](https://doi.org/10.15456/jae.2023248.1351910843). The paper links the journal archive. The DataQVAR.xlsx download returned its spreadsheet container header. |
| [Robust Tests of Forecast Accuracy for Factor‐Augmented Regressions With an Application to the Novel EA‐MD‐QD Dataset](https://doi.org/10.1002/jae.70056) | [File or archive checked](https://journaldata.zbw.eu/dataset/robust-tests-replication-data). The journal archive ZIP lists separate input workbooks for the euro area and individual countries, including EAdata.xlsx and DEdata.xlsx. |
| [The Transmission of Macroprudential Policy in the Tails: Evidence From a Narrative Approach](https://doi.org/10.1002/jae.70082) | [File or archive checked](https://journaldata.zbw.eu/dataset/the-transmission-of-macroprudential-policy-in-the-tails-evidence-from-a-narrative-approach). The archive ZIP contains final_data.dta, the coded policy series, and alternate policy-channel inputs. The readme distinguishes the shorter estimation period and excludes licensed bank equity and CDS data. |
| [A non-linear filtering approach to stochastic volatility models with an application to daily stock returns](https://doi.org/10.1002/(SICI)1099-1255(199903/04)14%3A2%3C101%3A%3AAID-JAE499%3E3.0.CO%3B2-A) | [File or archive checked](https://journaldata.zbw.eu/dataset/a-nonlinear-filtering-approach-to-stochastic-volatility-models-with-an-application-to-daily-stock-r). The public watanabe.data file returned dates and index levels. The archive readme documents 1,794 observations and the Tokyo Stock Exchange source. |
| [Testing measurement invariance in a conditional likelihood framework by considering multiple covariates simultaneously](https://doi.org/10.3758/s13428-024-02551-9) | [File or archive checked](https://osf.io/pht47/). OSF serves Long.data.csv for the longitudinal example. Its columns identify four occasions and the three covariates; the linked table is hypothetical, not patient data. |
| [The Fairness of Reading Motivation Measurement: Factorial Validity and Measurement Invariance Across Language Background and Gender](https://doi.org/10.3389/feduc.2026.1980867) | [File or archive checked](https://osf.io/5dsm8/). The authors' OSF deposit serves LatinxData.csv, including the reading-motivation items. The study evaluates factor invariance; the record does not classify it as a Rasch or item-response analysis. |
| [Post-selection inference with HSIC-Lasso](https://proceedings.mlr.press/v139/freidling21a.html) | [File or archive checked](https://github.com/tobias-freidling/hsic-lasso-psi/blob/01f32f6ed1c1514539b6bc79f0e3aab7566f56e3/Datasets/turkiye-student-evaluation_generic.csv). The paper uses 5,820 course evaluations and treats perceived course difficulty as the response. The linked author CSV returned the difficulty and item columns. |
| [Selective Inference for Effect Modification Via the Lasso](https://doi.org/10.1111/rssb.12483) | [File or archive checked](https://wwwn.cdc.gov/nchs/nhanes/nhanes3/datafiles.aspx). The paper identifies NHANES III (1988-1994). CDC documents the adult and laboratory files and returned data from the adult file; the derived analysis extract is not supplied. |
| [Rerandomization and Covariate Adjustment in Split-Plot Designs](https://doi.org/10.1080/07350015.2024.2429464) | [Source documented](https://doi.org/10.7910/DVN/I6B536). The paper names Olken's road-project study. The NLM Dataset Catalog documents its public Harvard deposit; Dataverse redirected to its status page during this check. The authors' completed potential outcomes are not supplied. |
| [Covariate adjustment in experiments with matched pairs](https://doi.org/10.1016/j.jeconom.2024.105740) | [Account required](https://microdata.worldbank.org/catalog/2063). The paper reanalyzes Groh and McKenzie's experiment. The World Bank data dictionary names the enterprise file, and the download page requires a free account. |
| [Assessing the Welfare Effects of Unemployment Benefits Using the Regression Kink Design](https://doi.org/10.1257/pol.20130248) | [Account required](https://doi.org/10.3886/E114581V1). The paper identifies Continuous Wage and Benefit History unemployment spells and wage records. The linked deposit lists a Data folder, but individual files were not verified. OpenICPSR downloads require sign-in. |
| [Site selection algorithms for optimal ecological monitoring design](https://doi.org/10.1016/j.ecolind.2025.114104) | [Source documented](https://doi.org/10.5281/zenodo.14853272). The open Zenodo listing identifies candidate points, environmental covariates, simulated species-by-site inputs, and inclusion probabilities. This is a design comparison, not a deployed monitoring network. |
| [MBHdesign: An R‐package for efficient spatial survey designs](https://doi.org/10.1111/2041-210x.13535) | [Source documented](https://doi.org/10.5281/zenodo.4291227). The open Zenodo deposit lists HippolyteDepth.tif and LegacySites.RDS. The paper identifies the reduced-resolution raster as the sampling frame. |
| [Geometrically Corrected Second Order Analysis of Events on a Linear Network, with Applications to Ecology and Criminology](https://doi.org/10.1111/j.1467-9469.2011.00752.x) | [File or archive checked](https://github.com/cran/spatstat.data/blob/8f362e9b017b27fe708c70cedf5732a06a3dc0e6/data/chicago.rda). The CRAN documentation matches the Chicago pattern to the paper. The linked R file and the separate spiders.rda example both returned compressed data headers. |
| [First- and Second-Order Characteristics of Spatio-Temporal Point Processes on Linear Networks](https://doi.org/10.1080/10618600.2019.1694524) | [File or archive checked](https://github.com/cran/stlnpp/blob/9f5c97848a5a80cf2ee01cee3bba4ce264346a56/data/Eastbourne.rda). The stlnpp manual ties this packaged subset to the paper. Eastbourne.rda returned bytes; it does not include the separate Houston example. |
| [Autocorrelation Functions for Point‐Process Time Series](https://doi.org/10.1111/jtsa.70018) | [File or archive checked](https://github.com/cran/PPTS/tree/ff19d2e5c3f6d7f8e3436399dfd4cdd135d8f68f/data). The packaged crime.rda and bikes.rda objects both returned bytes. The crime object covers one of the paper's two Chicago regions. |
| [Residual Analysis for Spatial Point Processes (with Discussion)](https://doi.org/10.1111/j.1467-9868.2005.00519.x) | [File or archive checked](https://github.com/cran/spatstat.data/blob/8f362e9b017b27fe708c70cedf5732a06a3dc0e6/data/residualspaper.rda). The R data bundle returned bytes. The manual maps figure objects to the pine and copper examples; the copper point locations are supplied separately as the copper package object. |
| [Spatially Balanced Sampling in Real Time](https://doi.org/10.1093/jssam/smag039) | [File or archive checked](https://github.com/cran/spatstat.data/blob/8f362e9b017b27fe708c70cedf5732a06a3dc0e6/data/bei.rda). The paper uses this observed frame to simulate drought and arrival order. The verified package frame differs by one tree; the journal directs requests for the exact study data to the authors. |
| [spbal: An R package for spatially balanced master sampling](https://doi.org/10.1111/anzs.12435) | [Source documented](https://onlinelibrary.wiley.com/doi/full/10.1111/anzs.12435#support-information-section). The paper names the lake-centroid CSV and boundary shapefile. The publisher lists a supplementary ZIP, but automated download returned 403 and its contents were not independently inspected. |
| [Stratified, Spatially Balanced Cluster Sampling for Cost‐Efficient Environmental Surveys](https://doi.org/10.1002/env.70019) | [Source documented](https://onlinelibrary.wiley.com/doi/10.1002/env.70019#support-information-section). The article identifies Data S1 as its data and R code archive. Automated download returned 403; raw forest inventory field records were not verified. |

The run did not fill the 50-record target. Some promising hits were already
in the catalog, including the FrF2, DoE.base, rsm, and skpr papers and the
joint regression discontinuity inference paper. Other sources yielded
scripts without confirmed named data inputs, or a deposit could not be
matched to adequate paper metadata. Publisher and repository download
restrictions limited verification of some exact analysis files. Label
scarcity did not disqualify any otherwise eligible paper.

## Label Health

- There are 2,940 records and 92 active official labels. Causal inference
  (+10), treatment effect estimation (+10), and spatial statistics (+9)
  gained most. New resources include field-experiment inputs, regional
  macroeconomic series, street-event data, and forest survey frames.
  Seven records have fewer than three supported labels and are flagged.
  The multidimensional RDD example retains the design label and its required
  ancestors; its source note explains that it lacks outcome variables.
- There are 1,209 observed label pairs (up from 1,205) and 2,826 triples
  (up from 2,805). No new record lacks an official parent and none uses a
  candidate as a public label. The 313 legacy records with 323 missing
  parent assignments, 23 topicless records, and the 96.9% Jaccard overlap
  between survival analysis and survival models are unchanged.
- **Selective inference:** 16 curated examples, 21 assessor matches.
  The HSIC-Lasso and effect-modification records add examples of
  inference for selected terms. Review older multiple-testing assignments
  against the fixed-family versus selected-target boundary before promotion.
- **Differential item functioning:** 12 curated examples, 14 assessor
  matches. The conditional Rasch likelihood example supports the item-level
  scope. The proposed IRT parent still does not cover every score-matching
  method; the factor-invariance-only reading study is not candidate evidence.
- **Simulation-based calibration:** five curated examples, six matches.
  No new record verified repeated simulated-parameter recovery or saved
  posterior ranks. Further work should distinguish checks of approximate
  posterior computation from posterior predictive model-fit checks.
  No official label changed and all candidates remain internal.
