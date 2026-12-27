# Statistics catalog discovery: 2026-12-28

The metadata screen checked **423 raw hits**, representing **376 distinct
titles**. Of those, **357** had no exact title or DOI match at `9dbf42c`.
These figures describe initial discovery, not individual file checks.

| Discovery source | Raw hits |
| --- | ---: |
| OpenAlex | 200 |
| DataCite | 74 |
| ZBW Journal Data Archive | 54 |
| Crossref | 48 |
| Semantic Scholar | 25 |
| OSF | 22 |

The arXiv statistics API timed out, and Harvard Dataverse returned HTML
instead of its search API response. The second pass used individual arXiv
papers, publisher supplements, ZBW, CRAN package files, GitHub, OSF, Zenodo,
NCES, IEA, FRED, UCI, Kaggle, and PhysioNet. Searches focused on imputation,
Bayesian methods and computation, and time-series forecasting. No external
analysis code was executed.

## Verified Sources

**31 papers had a clear dataset source and were added.** Twenty-five point
to public files or manifests naming the relevant files, four have documented
public routes without a verified download, and two use credentialed
sources. Some papers link only upstream inputs or a public subset; the
catalog notes distinguish those from exact analysis data.

| Paper | Dataset evidence |
| --- | --- |
| [Partial-least-squares multiple imputation](https://doi.org/10.1037/met0000694) | The [OSF deposit](https://osf.io/5wqz2/) supplies `pisa_scales.rda` and explains how the PISA inputs were prepared. |
| [Score tests after multiple imputation](https://doi.org/10.1037/met0000243) | The [Rosenberg scale archive](https://osf.io/m2gd8/) distinguishes the tables with induced missingness from the saved imputations. The incomplete CSV returned data rows. |
| [Imputation for longitudinal organizational research](https://doi.org/10.31234/osf.io/9jvpz) | All three [OSF example files](https://osf.io/cy83r/) returned rows. They are re-simulations, not the original participants' observations. |
| [Cross-classified imputation](https://doi.org/10.3102/10769986231151224) | [NCES](https://nces.ed.gov/ecls/dataproducts.asp) lists the upstream ECLS-K files. The [authors' OSF project](https://osf.io/5em2d/) provides the reconstruction script. |
| [Large time-varying VARs](https://doi.org/10.1002/jae.2722) | The [ZBW archive](https://journaldata.zbw.eu/dataset/large-timevarying-parameter-vars-a-nonparametric-approach) contains both the original macroeconomic panel and its transformed inputs. |
| [Cross-temporal forecast reconciliation](https://doi.org/10.1016/j.ijforecast.2024.05.008) | The [authors' Citi Bike file](https://github.com/MarieTernes/ml-crosstemporal-reconciliation/blob/main/code_INTJOF/data/citibike.RData) is public. The authors omit the separate proprietary delivery dataset. |
| [HEFTCom2024 wind and solar forecasts](https://doi.org/10.1016/j.ijforecast.2025.11.008) | [Zenodo](https://zenodo.org/records/13950764) lists the energy CSV, weather inputs, and submitted forecasts; the energy CSV returned its header. |
| [Covariate imputation in nonlinear models](https://doi.org/10.1002/jae.70089) | The [journal archive](https://doi.org/10.15456/jae.2026156.1208665348) documents the NLS Investigator extract and its variables. The prepared microdata are not in the archive. |

The run stopped below 50 because some papers, including the jomo, JointAI,
and MissForest papers, were already cataloged. Other leads had code without
confirmed data, or available files could not be tied to an example in the
paper. A shortage of official labels did not disqualify records that met
the dataset-source requirement.

## Label Health

- The catalog has 3,029 records and 92 active official labels. Time series
  analysis gained 15, Bayesian inference 13, missing data 10, and time
  series forecasting 10. Four new records are flagged for label review.
- Observed label pairs rose from 1,225 to 1,236, and triples from 2,875 to
  2,907. No new record is missing an official ancestor or exposes an
  internal candidate. There are still 313 legacy records with missing
  ancestors and 24 records with no official labels. Survival analysis and
  survival models still overlap at 96.9% Jaccard.
- **Simulation-based calibration** gained two curated examples (8 curated,
  9 assessor matches). The [body-fat example](https://arxiv.org/abs/2408.06504)
  and the [stochastic-volatility example](https://arxiv.org/abs/2402.12384)
  have public empirical inputs, but their simulated calibration inputs or
  saved ranks still need verification. The candidate remains internal.
- **Selective inference** (17 curated, 22 matches) still needs a boundary
  review against multiple testing. **Differential item functioning**
  (14 curated, 16 matches) still needs a hierarchy decision for non-IRT
  methods. No official labels were created, changed, or promoted.
