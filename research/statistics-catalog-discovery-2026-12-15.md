# Statistics catalog discovery: 2026-12-15

## Discovery

The initial screen against `c49418e` collected **621 raw entries**,
including publication and repository results. Title and identifier
deduplication left **580 distinct leads**; **543** had no exact catalog
match. Only shortlisted leads received direct data-access checks.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 176 |
| Crossref keyword search | 153 |
| Figshare | 112 |
| Crossref journal feeds | 100 |
| DataCite | 49 |
| Harvard Dataverse | 21 |
| OSF | 10 |

Searches emphasized selective and high-dimensional inference, false
discovery control, rank tests, change points, and degradation models.
Semantic Scholar and several Crossref queries were rate-limited. Bulk
Zenodo searches returned HTTP 403. The verification pass also used arXiv,
CRAN package data and documentation, publisher supplements, government
catalogs, and paper-linked author repositories.

## Verified Data Sources

**13 papers had clear open data sources and were added.** The links
identify the scope covered; they do not imply that a complete replication
archive exists for every paper. No third-party analysis code was run.

| Paper | Data source and verification |
| --- | --- |
| [Lee et al., conditional inference for the lasso](https://doi.org/10.1214/15-AOS1371) | Section 7 names the Efron et al. data. The downloadable [lars R object](https://github.com/cran/lars/blob/b2e7a9036b4a89d51a9a60c9d42b7a3855e5517c/data/diabetes.RData) contains the inputs before the paper's standardization. |
| [Schultheiss et al., multicarving](https://doi.org/10.1214/21-EJS1825) | Section 4.1.2 names the 71-by-4,088 riboflavin design. The [hdi object](https://github.com/cran/hdi/blob/3eb71fb52b3c0f5213b1283d5f0317b91f6a133a/data/riboflavin.RData) downloaded, and the manual confirms both dimensions. The semi-synthetic experiment retains the observed predictors but generates its own responses. |
| [Wang et al., selective quantile regression](https://doi.org/10.1214/24-AOS2488) | The empirical section names the [2022 public-use U.S. birth records](https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Datasets/DVS/natality/Nat2022us.zip). A range request returned a ZIP header. The download precedes the authors' exclusions and sampling. |
| [Jewell et al., testing after change-point detection](https://doi.org/10.1111/rssb.12501) | The [reproduction script](https://github.com/jewellsean/changepoint-inference/blob/0e40a717ba4695932ced19e68e42be4752a96801/_source/reproduce.Rmd) loads the downloadable [HC1 package object](https://github.com/cran/changepoint/blob/f9d423705b2d8510c419e6f6c92093adaf05b021/data/HC1.RData) and standardizes a 2,000-element prefix. The public file contains ordered summaries rather than raw sequence. |
| [Tansey et al., false discovery rate smoothing](https://doi.org/10.1080/01621459.2017.1319838) | The [paper-linked example directory](https://github.com/tansey/smoothfdr/tree/c5b693d0a66e83c9387433b33c0eab481bd4a763/example) supplies a documented and downloadable synthetic 128-by-128 grid and true signals for the software example. This is not verified as an input to a specific figure or the fMRI application. |
| [Zeevi et al., multiplicity and psychology replication](https://arxiv.org/abs/2006.11585v3) | The [matching OSF project](https://osf.io/ze4hu/) supplies `Evident Comparisons.xlsx` and `Papers Table.xlsx`. Read-only inspection confirmed study-title and replication-status fields. |
| [Jian et al., network multiple testing](https://doi.org/10.1109/TSP.2025.3593659) | The [author repository](https://github.com/xcjian/GGSP-detection/tree/ef010cd2532dd14177e5a987b427318d51aeda1e/data/scC_TSPIN/communication_illus_data/data_for_R) lists the simulated adjacency, hypothesis states, and test-statistic inputs. The p-value CSV returned numeric data. |
| [Zimmermann et al., pseudo-ranks](https://doi.org/10.1080/00031305.2021.1972836) | The [publisher's Figshare supplement](https://doi.org/10.6084/m9.figshare.16567327.v2) names the Section 4 example. The individual `Data_psranks_new.txt` download returned the group and score header. |
| [Liu and Panigrahi, selective inference with transport maps](https://doi.org/10.1080/01621459.2026.2771550) | The application directly names the [10x provider release](https://www.10xgenomics.com/datasets/5k_Human_Donor1_PBMC_3p_gem-x). The provider's filtered count matrix returned an HDF5 header. The authors' processed design matrix is separate. |
| [Huang et al., randomized group lasso](https://doi.org/10.1214/25-EJS2416) | The [prepared NHANES CSV](https://github.com/yiling-h/PoSI-GroupLASSO/blob/1ea28d360eaa50b1b21095a97140fda1b7f08511/selectinf/Data%20Example/data_groups_dummy_encoded.csv) downloads from the manuscript-linked repository. The 5,985 rows, 50 columns, outcome, and grouped predictors match Section 7. |
| [Lu and Meeker, degradation-based time to failure](https://doi.org/10.1080/00401706.1993.10485038) | [MEMSS Fatigue](https://search.r-project.org/CRAN/refmans/MEMSS/html/Fatigue.html) documents the 262 measurements from 21 specimens in Table 1. The package stores crack length relative to the initial notch. |
| [Weiss and Testik, ordinal-pattern control charts](https://doi.org/10.1080/00401706.2022.2157883) | The [publisher supplement](https://doi.org/10.6084/m9.figshare.21731216.v2) includes `ChemProcess.r`, which directly stores the 70 observed yields for the empirical figures. The check inspected the literal observations without running the script. |
| [Baranowski et al., narrowest-over-threshold detection](https://doi.org/10.1111/rssb.12322) | The [cited Land Registry release](https://www.gov.uk/government/statistical-data-sets/uk-house-price-index-data-downloads-january-2017) supplies monthly changes for the three boroughs plotted in Figure 6. The archive is broader than the plotted subset. |

Held leads included duplicate package papers, code-only repositories, and
archived work without confirmed access to the named analysis inputs.
The title and archives for the multi-response differential-equation
example were discoverable, but a separate publication citation was not
confirmed. The repository for distillation-based conditional randomization
contained code; the exact analyzed empirical table was not established.

## Label Health

No public labels changed. Recorded `selective inference` as an internal
mid-level candidate with nine explicitly checked papers spanning regression,
clustering, and change-point testing. The assessor found 14 text or explicit
matches and marked the candidate ready for review; that count includes
broader uses of the phrase and is not a count of curated evidence. Promotion
requires separating tests or intervals for selected targets from multiplicity
adjustment for a fixed hypothesis family. The existing `multiple testing`
registry and relabel rule currently treat selective-inference wording as
sufficient evidence. The candidate does not appear in the public filters.

All **92 official labels** remain active across **2,754 papers**. The
relabeler added no topics. The assessor found no hierarchy-definition issues,
unknown or underused official labels, or unflagged label-count violations.
Five additions were flagged for label review. Multiple testing gained nine
records, high-dimensional statistics gained five, variable selection gained
four, and time series analysis gained three.

Exact nonempty intersections increased from **1,177 to 1,180 pairs** and
from **2,708 to 2,714 triples**. No new duplicate-title groups or missing
direct parent assignments appeared. The catalog retains 323 parent
omissions across 313 older records, 20 older unlabeled records, and four
normalized duplicate-title groups. Survival analysis and survival models
still have about 97% Jaccard overlap.
