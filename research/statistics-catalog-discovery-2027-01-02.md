# Statistics catalog discovery: 2027-01-02

Screened **327 raw leads**, covering 319 distinct titles. The first-pass
title and identifier check left 277 distinct titles without exact catalog
matches. A hit in this pass did not establish access to the data.

| Discovery source | Raw leads |
| --- | ---: |
| OpenAlex | 184 |
| Crossref | 48 |
| arXiv stat.AP, stat.ME, stat.CO, and stat.ML | 48 |
| ZBW Journal Data Archive | 28 |
| OSF | 19 |

Harvard Dataverse, Semantic Scholar, and two Crossref journal queries were
rate limited. DataCite queries timed out. Zenodo search did not return
usable leads for these queries; the direct LIMUNE record exposed a
benchmark-output archive but was not used as evidence for original analysis
inputs. Verification also used publisher supplements, GitHub, CRAN, UCI,
ICPSR, NCBI GEO, CDC NHANES, and NCAR GDEX. No downloaded code was run.

## Verified Sources

**36 papers passed the dataset-source check; 34 were new and added.**
Two verified datasets were already cataloged: the Florida regression
discontinuity data and the distribution-forecast scoring-rule example.
The acceptance count includes documented public package objects and one
paper-linked simulation resource whose data are generated, not saved.

| Paper | Dataset evidence |
| --- | --- |
| [Spatial sample selection](https://doi.org/10.1002/jae.1189) | [ZBW](https://journaldata.zbw.eu/dataset/estimation-of-sample-selection-models-with-spatial-dependence) provides the outcomes and selection indicators alongside the spatial weight matrix in matching order. |
| [Gibbs sampling for high-dimensional quantile regression](https://arxiv.org/abs/2612.40790) | Section 5 identifies [GSE5680](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE5nnn/GSE5680/matrix/) and documents how to build the predictor matrix and TRIM32 response from the public series. |
| [smacofx](https://doi.org/10.18637/jss.v117.i07) | The journal's replication script loads the questionnaire and grayscale image objects bundled in the [CRAN source](https://github.com/cran/smacofx/tree/0577f83df734b7000cd496a215af16170d1e011a/data). |
| [Test-level DIF effects](https://doi.org/10.3390/psych5010013) | The paper uses [difR::verbal](https://cran.r-project.org/web/packages/difR/refman/difR.html#verbal); the public package source contains the tab-separated item responses. |
| [Hierarchical max-stable precipitation](https://doi.org/10.1214/12-AOAS591) | [NCAR GDEX](https://gdex.ucar.edu/datasets/d316015/dataaccess/) lists the historical and future GFDL AM2.1 precipitation NetCDF files used to construct annual maxima. |
| [NHANES functional measurement error](https://doi.org/10.1080/02664763.2026.2762511) | The authors' preparation script identifies the four [CDC files](https://wwwn.cdc.gov/nchs/nhanes/continuousnhanes/default.aspx?BeginYear=2005) consumed by the analysis. |

The run stopped below 50 because other shortlisted papers were duplicates,
linked only fitted results, or had analysis files that could not be
verified. Two promising PISA papers have official file documentation but
remain outside the catalog because their response archives could not be
independently checked. Sparse topic coverage did not prevent inclusion.

## Label Health

- All 92 official labels remain active across 3,174 records. Measurement
  error models gained 10; longitudinal data analysis gained seven; and
  panel data methods and missing data gained six each. Nineteen additions
  need label review; two currently have no official topic.
- Observed pairs increased from 1,257 to 1,258 and triples from 2,965 to
  2,969. The 313 legacy records missing at least one ancestor are
  unchanged. There are 29 topicless records overall. Survival analysis and
  survival models still overlap by 97.0% (Jaccard).
- No official label was added, promoted, or renamed. Three scoped
  relabeler exclusions prevent two non-IRT DIF examples from acquiring
  item response theory and a measurement-error correction from
  acquiring treatment-effect labels.
- **Sample selection models** gained five curated examples (nine total;
  11 assessor matches). Promotion still needs an audit against
  nonignorable missingness, survey nonresponse, and record-matching
  restrictions such as co-residence when the outcomes are already observed.
- **Differential item functioning** gained three curated examples (19
  total; 21 assessor matches). These use the same underlying survey.
  Score-matched and nonparametric methods strengthen the case against
  requiring an IRT parent; independent datasets and a scope audit would
  clarify the broader placement.
- The other candidates were unchanged: **selective inference** (24
  assessor matches) needs the multiple-testing scope audit;
  **simulation-based calibration** (11) needs independent reproducible
  rank evidence; and **joint recurrent and terminal event models** (4)
  needs a hierarchy and overlap review with recurrent event analysis.
