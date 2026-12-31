# Statistics catalog discovery: 2027-01-01

The first pass screened **314 raw leads**, covering 309 distinct titles.
Of those, 293 did not match an existing record by normalized title or
identifier. The first pass counted metadata leads, not confirmed datasets.

| Discovery source | Raw leads |
| --- | ---: |
| OpenAlex | 162 |
| ZBW Journal Data Archive | 51 |
| Crossref | 46 |
| arXiv stat.AP, stat.ME, stat.CO, and stat.ML | 40 |
| OSF | 15 |

Harvard Dataverse, Semantic Scholar, and some Crossref queries were rate
limited. DataCite queries timed out. The verification pass also used
journal articles and supplements, CRAN package documentation and
archives, and author repositories. No downloaded code was run.

## Dataset Sources

**33 papers had verifiable data routes; 30 were new and added.** Three
were already cataloged: the PISA selection-bounds paper, cellMCD, and
Detecting Deviating Data Cells. Additions link to public replication
data or documented package objects. Where only processed data or a
simulation example is available, the record says so.

| Paper | Dataset evidence |
| --- | --- |
| [A smooth specification test for the propensity score](https://doi.org/10.1002/jae.70077) | The [ZBW archive](https://journaldata.zbw.eu/dataset/a-smooth-specification-test-for-the-propensity-score-replication-data) contains separate prepared workbooks for the Soviet 156 Program and U.S. Job Corps. |
| [A joint test of unconfoundedness and common trends](https://doi.org/10.1002/jae.70068) | The [archive](https://doi.org/10.15456/jae.2026119.2342702763) documents the Job Corps and NHEFS package objects and contains the collectivization panel. |
| [Challenges of cellwise outliers](https://doi.org/10.1016/j.ecosta.2024.02.002) | The [cellWise package](https://cloud.r-project.org/web/packages/cellWise/refman/cellWise.html) supplies the clothing trade and car-brand perception tables for the paper's correspondence analyses. |
| [RaSE variable screening](https://doi.org/10.1080/01621459.2021.1938084) | [RaSEn](https://rdrr.io/cran/RaSEn/man/colon.html) includes the Alon colon-tissue matrix used in the paper. |
| [multiocc](https://journal.r-project.org/articles/RJ-2023-082/) | The [package data](https://github.com/cran/multiocc/tree/63d63adee610e903e25085c1ea898384448668a1/data) include prepared detection and location objects from the Swiss Breeding Bird Survey. |
| [Recurrent-event survival forests](https://doi.org/10.1186/s12874-025-02678-z) | [frailtypack::readmission](https://search.r-project.org/CRAN/refmans/frailtypack/html/readmission.html) documents the paper's hospitalization and death example. |

The run stopped below 50 because the verification pass found duplicates
and did not establish sufficiently clear paper-to-data links for the
remaining shortlisted leads. Label coverage was not an inclusion rule.

## Label Health

- All 92 official labels remain active across 3,140 records. The
  largest increases were time series analysis (+10), survival analysis
  (+9), survival models (+9), and longitudinal data analysis (+7).
  Nine additions need label review.
- Observed label pairs grew from 1,250 to 1,257 and triples from 2,943
  to 2,965. The 313 legacy records missing at least one ancestor label
  are unchanged. There are still 27 records without official labels. Survival
  analysis and survival models remain strongly overlapping (97.0%
  Jaccard); this run did not revise their scope.
- No official label changed or was promoted. The assessor matched 24
  selective-inference, 18 differential-item-functioning, and 11
  simulation-based-calibration records; no new record added support.
  Before promotion, audit selective inference against multiple testing,
  settle a parent for differential item functioning that accommodates
  non-IRT methods, and verify additional independent examples with
  saved ranks or reproducible inputs for simulation-based calibration.
- Two internal candidates were added, with four curated records each:
  **sample selection models** and **joint recurrent and terminal event
  models**. The first needs a scope audit against nonignorable
  missingness and survey nonresponse. The second needs a parent and
  overlap review against recurrent event analysis. The assessor
  found six and four matches, respectively; automated matches alone
  are not grounds for promotion.
