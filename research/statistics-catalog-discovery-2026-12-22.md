# Statistics catalog discovery: 2026-12-22

The first-stage title and DOI screen returned **463 raw records**,
**431 distinct titles**, and **402 distinct titles without an exact title or
DOI match** against `5fa7dfb`. These are metadata counts, not file checks.

| Discovery source | Raw records |
| --- | ---: |
| OpenAlex | 210 |
| Harvard Dataverse | 104 |
| arXiv statistics | 45 |
| Crossref journal feeds | 40 |
| DataCite | 35 |
| OSF | 29 |

Searches focused on missing-data methods, survey weighting and small area
estimation, and Bayesian computation. Semantic Scholar and two Crossref
feeds rate-limited requests. Verification used publisher and R Journal
articles, CRAN manuals and package data, author GitHub repositories,
Dataverse, Zenodo, Kaggle, UCI, and the original survey data providers.
No third-party code was run.

## Verified Records

**28 new papers have an identifiable dataset source:** 18 returned data
bytes, a data-bearing archive header, or an archive directory; five have a
public dataset or supplement listing without verified file contents; two
require an account; and three require a data access request. Some sources
provide a package example or an upstream dataset rather than the exact
analysis extract.

| Paper | Dataset check |
| --- | --- |
| [Missing Value Imputation in Relational Data Using Variational Inference](https://doi.org/10.1080/10618600.2025.2510494) | [Data bytes or archive directory](https://github.com/fontaine618/NAIVI/tree/8e992953bab80321f1cbc164b06cff13c5617bfe/datasets/cora). The linked folder contains the Cora content and citation files; both returned bytes. The study introduces missingness for evaluation. |
| [Imputation of Mixed Data With Multilevel Singular Value Decomposition](https://doi.org/10.1080/10618600.2019.1585261) | [Data bytes or archive directory](https://github.com/cran/missMDA/blob/ee665b1d5867576567beaf3c35c2cbd9a6ec7abb/data/ozone.rda). The missMDA manual cites this paper for the method and uses its ozone dataset to illustrate the workflow. The package data returned a compressed R header; these are not the paper's hospital data. |
| [Farewell's Linear Increments Model for Missing Data: The FLIM package](https://doi.org/10.32614/rj-2014-030) | [Data bytes or archive directory](https://github.com/cran/FLIM/blob/f931c1823cc1128d795ffd3f6c2b3dbeb8e8d5c6/data/panss.rda). The article analyzes this packaged subset of 685 observations from 150 participants. The R data file returned bytes; the full trial is not included. |
| [R Package imputeTestbench to Compare Imputation Methods for Univariate Time Series](https://doi.org/10.32614/rj-2018-024) | [Data bytes or archive directory](https://github.com/vincentarelbundock/Rdatasets/blob/1dcc2bf5f955cc1224a3e1307256e1fe86b68dae/csv/datasets/nottem.csv). The article uses nottem as an example. The public CSV returned data; missing values are introduced during the evaluation. |
| [OTrecod: An R Package for Data Fusion using Optimal Transportation Theory](https://doi.org/10.32614/rj-2023-006) | [Data bytes or archive directory](https://github.com/cran/OTrecod/tree/81f1653d795e2b6b994f828cf48dcdec829e5ef5/data). The article documents the school example. Both api29.rda and api35.rda returned bytes; the method fuses separate samples rather than identifying duplicate schools. |
| [LMest: An R Package for Estimating Generalized Latent Markov Models](https://doi.org/10.32614/rj-2024-036) | [Data bytes or archive directory](https://github.com/proback/BeyondMLR/blob/master/data/chart_wide_condense.csv). The article uses assessments from 2008 to 2010. The companion CSV returned headers and rows for the documented application. |
| [Gender Identification and Survey Weighting: A Shifting Landscape](https://doi.org/10.1017/s1049096522001081) | [Data bytes or archive directory](https://doi.org/10.7910/DVN/P6IHTM). The deposit's Unweighted Demographics.xlsx returned an XLSX header. Four text logs document raking to census totals under different category definitions; the deposit does not supply the full outcome dataset. |
| [Deep Interactions with MRP: Election Turnout and Voting Patterns Among Small Electoral Subgroups](https://doi.org/10.1111/ajps.12004) | [Data bytes or archive directory](https://doi.org/10.7910/DVN/PZAOO6). The replication archive lists separate vote-choice survey, CPS, and Census inputs. The ZIP directory was checked without executing any files. |
| [Extending the Use and Prediction Precision of Subnational Public Opinion Estimation](https://doi.org/10.1111/ajps.12319) | [Data bytes or archive directory](https://doi.org/10.7910/DVN/I0VEMG). The authors' replication deposit serves the BfS table, census CSV, and state example table. |
| [Comparing Strategies for Estimating Constituency Opinion from National Survey Samples](https://doi.org/10.1017/psrm.2015.79) | [Data bytes or archive directory](https://doi.org/10.7910/DVN/IVNNBK). The Dataverse ZIP directory lists the cumulative British survey file, constituency covariates, and geographic shapes. |
| [Co-Clustering of Ordinal Data via Latent Continuous Random Variables and Not Missing at Random Entries](https://doi.org/10.1080/10618600.2020.1739533) | [Data bytes or archive directory](https://github.com/cran/ordinalLBM/blob/master/data/olbm_dat.RData). The companion package provides a simulation with known group assignments. The R file returned bytes; the paper's Amazon analysis subset was not verified. |
| [High-Dimensional Principal Component Analysis with Heterogeneous Missingness](https://doi.org/10.1111/rssb.12550) | [Account required](https://www.kaggle.com/competitions/msdchallenge/data). The article links this competition as its upstream source. The public page is reachable, but Kaggle's list and download endpoints returned 401 without an account. The authors' filtering is not included. |
| [Bayesian Empirical Likelihood Inference with Complex Survey Data](https://doi.org/10.1111/rssb.12342) | [Access request](https://itcproject.org/countries/canada/). The official Canada page lists Wave 8 and links to the project's data request process. The paper analyzes a subset of 901 respondents; that extract is not linked. |
| [Selective Imputation of Covariates in High Dimensional Censored Data](https://doi.org/10.1080/10618600.2022.2035233) | [Documented public link](https://www.tandfonline.com/doi/abs/10.1080/10618600.2022.2035233#supplemental-material). The publisher lists the supplementary archive, and the article identifies the artificial data inside it. The archive download could not be independently inspected. |
| [Boosting Prediction with Data Missing Not at Random](https://doi.org/10.1080/10618600.2025.2541012) | [Account required](https://www.kli.re.kr/klips_eng). The paper identifies the 2007 and 2008 waves. The official KLIPS portal lists downloads after registration; the authors' 2,501-worker subset was not verified. |
| [A novel model-based biclustering for ordinal data via a URV approach](https://doi.org/10.1007/s00180-026-01793-9) | [Data bytes or archive directory](https://www.kaggle.com/datasets/catherinerasgaitis/mxmh-survey-results). The article identifies this survey. The linked public download yielded the ZIP header and the mxmh_survey_results.csv member name. |
| [Assessing Nonignorable Response: Sensitivity Analysis for Survey Weighting, with Applications to Survey Estimates of COVID-19 Vaccination Uptake](https://doi.org/10.1093/poq/nfag061) | [Data bytes or archive directory](https://doi.org/10.7910/DVN/UMHAYS). The replication ZIP directory lists cleaned COVID-19 Health and Politics, Axios, and American Community Survey inputs. |
| [Estimating Monte Carlo variance from multiple Markov chains](https://doi.org/10.1111/sjos.70036) | [Data bytes or archive directory](https://github.com/dvats/RBMPaperCode/tree/2efa08b685f94a42ab9d3542bf520386fc861800/examples/penguins/bnn_mcmc_examples/data/penguins). The authors' Penguins input directory serves the separate predictor and label files. The linked folder does not contain the saved posterior chains. |
| [Monitoring Joint Convergence of MCMC Samplers](https://doi.org/10.1080/10618600.2017.1297240) | [Documented public link](https://www.tandfonline.com/doi/abs/10.1080/10618600.2017.1297240#supplemental-material). The publisher lists prostate.csv and SMC-example-saved-objects.RData as separate supplements. The publisher downloads were not independently inspected. |
| [A Hands-On Introduction to Data Analytics for Biomedical Research](https://doi.org/10.1093/function/zqaf015) | [Data bytes or archive directory](https://archive.ics.uci.edu/static/public/579/data.csv). The tutorial identifies this UCI dataset in its missing-data example. The official CSV endpoint returned data. |
| [Neural Surrogate HMC: On Using Neural Likelihoods for Hamiltonian Monte Carlo in Simulation‐Based Inference](https://doi.org/10.1029/2025jh001164) | [Documented public link](https://zenodo.org/records/17729139). Part 1 of the authors' Zenodo deposit publicly lists archives for AMS and PAMELA observations, simulated inputs, and posterior draws. File contents were not independently downloaded. |
| [EvoImp: Multiple Imputation of Multi-label Classification data with a genetic algorithm](https://doi.org/10.1371/journal.pone.0297147) | [Documented public link](https://zenodo.org/records/7748933). The paper links this public Zenodo record. The file listing includes evaluation inputs with artificially missing entries; these files are not completed imputations. |
| [Unit-level and area-level small area estimation under heteroscedasticity using digital aerial photogrammetry data](https://doi.org/10.1016/j.rse.2018.04.028) | [Data bytes or archive directory](https://github.com/cran/JoSAE/blob/45317838fa2cd9dc563389b25530545f5b929e60/data/ulal.sub.samp.dat.rda). JoSAE attributes the linked ulal.sub.samp.dat.rda and its companion ulal.sub.dom.dat.rda in the same directory to the paper. Both returned compressed R headers. The subset covers 73 plots and 15 stands. |
| [Small area estimation of forest attributes in the Norwegian National Forest Inventory](https://doi.org/10.1007/s10342-012-0596-7) | [Data bytes or archive directory](https://github.com/cran/JoSAE/blob/45317838fa2cd9dc563389b25530545f5b929e60/data/JoSAE.sample.data.rda). The JoSAE manual attributes the linked JoSAE.sample.data.rda and its companion JoSAE.domain.data.rda in the same directory to the article. Both returned compressed R headers. The tables cover 145 plots and 14 municipalities. |
| [Empirical coverage of model-based variance estimators for remote sensing assisted estimation of stand-level timber volume](https://doi.org/10.1016/j.rse.2015.07.026) | [Data bytes or archive directory](https://github.com/cran/JoSAE/blob/45317838fa2cd9dc563389b25530545f5b929e60/data/nfi.rdata). The manual identifies this 131-plot calibration sample, and the R file returned bytes. The independent stand-level validation data were not verified. |
| [Alternative Approaches to Assessing Nonresponse Bias in Longitudinal Survey Estimates: An Application to Substance-Use Outcomes Among Young Adults in the United States](https://doi.org/10.1093/aje/kww115) | [Access request](https://www.niaaa.nih.gov/sites/default/files/2022DataDirectory.pdf#page=36). The official data directory identifies the two legacy waves and directs researchers to request access. The prepared young-adult analysis subset was not verified. |
| [Improving External Validity of Epidemiologic Cohort Analyses: a Kernel Weighting Approach](https://doi.org/10.1111/rssa.12564) | [Access request](https://dceg.cancer.gov/research/who-we-study/nih-aarp-diet-health-study#data-sharing). NCI documents cohort access through a STaRS proposal, and CDC lists the 1997 NHIS reference files publicly. The authors' combined analysis extract is not linked. |
| [Improving Subnational Opinion Estimation from Cluster-Sampled Polls](https://doi.org/10.1017/spq.2024.16) | [Documented public link](https://doi.org/10.15139/S3/VD6BGL). The article directs readers to this DOI for poststratification data. The DOI resolves to UNC Dataverse, but an automated-access challenge prevented file inspection. Gallup Poll 1162G is a separate input. |

The run added fewer than 50 records because the verification step did not
clear enough distinct papers. Examples omitted at this stage include existing
records for Amelia, jomo, and rank-normalized R-hat, supplemental material
that provided code without confirmed data inputs, and two public Dataverse
deposits whose publication metadata could not be resolved. Label scarcity
was not an inclusion criterion.

## Label Health

- The catalog has 2,911 records and 92 active official labels. The largest
  increases were missing data (+14), survey methodology (+12), small area
  estimation (+7), and multilevel modeling (+7), including seven records on
  subnational opinion or forest inventory estimation. Nine new records have
  fewer than three applicable labels and are marked for label review.
- The relabel script is stable after removing tags triggered by use of
  cohort or panel data without corresponding methodology. The independent
  catalog-wide scan found 1,205 observed label pairs (up from 1,202) and
  2,805 triples (up from 2,792). No new paper lacks a parent. The 313 legacy
  records with 323 missing parent assignments, 23 topicless records, and
  96.9% overlap between survival analysis and survival models are unchanged.
- No candidate was added or promoted. **Selective inference** (14 curated
  examples; 19 assessor matches) still needs a fixed-family multiple testing
  boundary check. **Differential item functioning** (11 curated; 13 matches)
  needs a hierarchy decision for non-IRT examples. **Simulation-based
  calibration** (five curated; six matches) needs further checks on simulated
  parameter recovery and diagnostics that distinguish computation from model
  fit. Selective imputation and a general simulator-based HMC example did
  not supply clear evidence for those candidates.
