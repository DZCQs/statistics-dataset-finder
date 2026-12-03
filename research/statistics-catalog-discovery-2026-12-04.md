# Statistics catalog discovery: 2026-12-04

## Discovery

The initial metadata screen against `5868fba` returned **771 raw entries**, **726 distinct leads**, and **677 leads unmatched by normalized title or DOI**. The focused shortlist also used targeted journal, preprint, author, and repository searches. Bulk hits were not counted as verified papers.

| Search source | Raw entries |
| --- | ---: |
| Crossref keyword search | 210 |
| Crossref journal feeds | 200 |
| OpenAlex | 160 |
| Harvard Dataverse | 120 |
| Figshare | 80 |
| DataCite | 1 |

<details>
<summary>Queries and limits</summary>

- Bayesian computation MCMC posterior sampling real data application reproducibility
- simulation based calibration Bayesian applied dataset replication
- sparse group lasso high dimensional variable selection real dataset benchmark
- Bayesian variable selection spike slab real data R package reproducibility
- nonresponse weighting probability nonprobability survey integration public dataset
- small area estimation survey sample package real data
- data integration survey calibration weighting replication data
- stochastic degradation paths accelerated stress degradation real unit measurements

Crossref, OpenAlex, Harvard Dataverse and DataCite requested at most 30, 20, 15 and 12 results per query. Figshare and Zenodo searched Bayesian variable selection, survey weighting, small area estimation and accelerated degradation, up to 20 per query. Five journal feeds responded, for ISSNs 1548-7660, 1936-0975, 2001-7367, 0167-9473 and 0090-5364. Crossref rate-limited one keyword search and the JCGS feed (1061-8600); arXiv's stat.CO feed probe returned 429. Zenodo bulk search returned 403 and seven DataCite search requests timed out, but individual repository links and targeted arXiv paper pages were available.

</details>

Of **37 named shortlisted papers**, **22** had clear dataset sources and were added, **10** were already cataloged, and **five** were held. Of the additions, 19 have an open source with file-level evidence, two have a documented public data link, and one points to a credentialed dataset. File checks used inventories or byte samples, without running downloaded analysis code. Citation counts are available provider snapshots; records without one use the catalog's zero fallback.

## Source Verification

| Paper or application | Evidence |
| --- | --- |
| Train-wheel wear and accelerated brake tests | The [reliability archive](https://www.xu-ancha.com/en/datasets/) identifies the papers and links the [14-wheel table](https://www.xu-ancha.com/files/datasets/1/wheel_Tech.txt) and the [first author's brake measurements](https://www.xu-ancha.com/files/datasets/1/PMB_ITR.txt). Partial reads returned observations for both. |
| LED degradation under measurement error and common environments | [LED_ITR.txt](https://www.xu-ancha.com/files/datasets/2/LED_ITR.txt) covers twelve LEDs measured at five times. The [dynamic-environments ZIP](https://www.xu-ancha.com/files/datasets/2/Dynamic%20Environments_Tech.zip) contains `LED_data.mat` and describes the time vector and two groups of tested units. |
| Machine-tool degradation, competing electronic failures and fatigue cracks | The [machine-tool table](https://www.xu-ancha.com/files/datasets/2/heavy_device_ITR.txt) contains paired trajectories. The [competing-failure ZIP](https://www.xu-ancha.com/files/datasets/2/competingRisk_AMM.zip) includes lifetime and brightness files. The [aluminum specimen table](https://www.xu-ancha.com/files/datasets/1/aluminumalloy_PEM.txt) records crack lengths by load cycle. |
| LED lifetime interval prediction | The [author repository](https://github.com/Roberock/Degradation-data-LED-packages-and-lamps/tree/HEAD/LEDdata) lists six measured-data CSVs and a lifetime workbook. A partial CSV read returned device IDs, times and luminous flux. |
| Bayesian two-step computation and divide-and-conquer MCMC | The [two-step repository](https://github.com/sjedhoff/efficient-2step-uncertainty-paper/tree/HEAD/case_study_multiple_imputation/data) contains the prepared NYC taxi case input. The [journal supplement](https://doi.org/10.6084/m9.figshare.33054670.v1) includes `la_pm_log_positive.csv`, the transformed LA particulate series used in the paper. |
| Trans-dimensional MCMC and Bayesian landslide calibration | The [sampler repository](https://github.com/GabriAsto/samsara-release/tree/HEAD/data) contains the 1,000 simulated mixture observations separately from fitted results. The [landslide deposit](https://doi.org/10.5281/zenodo.17120721) documents simulated training inputs, model responses and reference data. |
| Sparse regression | The [Bayesian lasso repository](https://github.com/marinsantiago/bnplasso-examples/tree/HEAD/data-analyses/protein) supplies the actual activity RData. The [UCI archive](https://archive.ics.uci.edu/dataset/320/student+performance) contains the 649-record course file used by adaptive forward stepwise. The RS3 author script loads [abess::trim32](https://search.r-project.org/CRAN/refmans/abess/html/trim32.html), and the mirror returned the R data file. |
| Conformal selection | The [article](https://doi.org/10.1093/jrsssb/qkag139) names the exact [credentialed MIMIC-CXR release](https://physionet.org/content/mimic-cxr/2.0.0/). The source provides chest radiographs and reports, not the model-generated predictions. |
| Survey and small area methods | The [key-free ACS directory](https://www2.census.gov/programs-surveys/acs/summary_file/2021/table-based-SF/data/5YRData/) contains all four tables named by Parker. The [NHANES cycle inventory](https://wwwn.cdc.gov/nchs/nhanes/search/DataPage.aspx?Cycle=2005-2006) has the nonresponse paper's upstream sample. The [World Bank archive](https://reproducibility.worldbank.org/catalog/538/study-description) documents poverty-estimation intermediates. [ATbounds::RHC](https://search.r-project.org/CRAN/refmans/ATbounds/html/RHC.html) is in the CRAN tarball. The [2010 SAHIE archive](https://www.census.gov/data/datasets/time-series/demo/sahie/estimates-acs.html) supplies one input to the Florida shrinkage study. [ReGenesees](https://diegozardetto.github.io/ReGenesees/reference/sbs.html) documents its artificial business survey sample and frame. |

Duplicates were sparsegl, BayesSUR, MLGL, bclust, R2GUESS, BiDAG, the sequential Monte Carlo tutorial, nonprobsvy, spsurvey and emdi. For the Bayesian partially protected lasso, Bayesian disclosure-risk assessment, synthetic instrument and RTTOV sparse optical-depth papers, the reviewed package or archive did not establish which files supplied the application inputs. DecoR was also held: the paper cites [ClimEx](https://www.climex-project.org/data-access/), but the downloaded run and matching sea-level pressure source could not be confirmed. The counting unit is the paper, not files or aliases.

## Label Decision and Health

Promoted **degradation modeling** to a standalone mid-level label. The new evidence includes accelerated brake and LED measurements, railway-wheel wear, crack growth, and paired industrial sensor trajectories. Nine records have the new label: eight additions and the [existing NASA study](https://doi.org/10.3390/app16178385), which fits a model to one cell's capacity series at a time and reports the four cells separately in Section 3 and Tables 2–5. The dynamic-environments LED paper instead models dependence between trajectories from different units on the same board. Six records have the new label without a survival or process-control topic. A trajectory model can treat elapsed time or use as an index without modeling a survival endpoint or identifying a control-chart alarm, so neither label is a parent. The joint turbofan example remains at its existing six-label cap. Aging data without a fitted degradation model do not receive the label. No internal candidates remain.

The relabeler and assessor covered **2,546 records** and **85 active official labels**, with no underused or unknown labels, registry hierarchy issues, or unflagged label-count violations. Five additions are flagged for label review. Besides the promoted label (+9), the largest gains were Bayesian inference (+8), longitudinal data analysis (+7) and survey methodology (+6).

Nonempty pairs rose from **1,078 to 1,094**, and triples from **2,473 to 2,503**. New combinations include degradation modeling with measurement error and copulas, and survey weighting with propensity score methods. The historical 323 direct-parent omissions across 313 rows, four duplicate-title groups, and 18 topicless records did not increase. Survival analysis and survival models still have a Jaccard overlap of approximately 0.97.
