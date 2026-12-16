# Statistics catalog discovery: 2026-12-16

## Discovery

The first-stage API screen returned **641 raw results**, **594 distinct results**,
and **564 without an exact match** in the catalog at `eb44501`. The raw pool
includes publication records and repository deposits, not 641 distinct papers.
Deduplication compared normalized titles and DOIs with the catalog.

| Source group | Raw results |
| --- | ---: |
| OpenAlex | 250 |
| Figshare | 150 |
| Crossref keyword searches | 88 |
| Crossref journal feeds | 66 |
| DataCite | 37 |
| Harvard Dataverse | 37 |
| OSF | 13 |

Queries covered survey weights and measurement error, record linkage, finite
populations, small area estimation, test equating, item response theory, circular
regression, and compositional regression. Some Crossref requests and Semantic
Scholar returned HTTP 429; bulk Zenodo requests returned HTTP 403. The second
stage also used journal pages, an arXiv manuscript, author repositories, CRAN,
and data-provider documentation. No third-party analysis scripts were run.

## Verified Data Sources

**18 papers added:** 16 with publicly downloadable data and two with an exact
dataset release and a documented application procedure. Download checks
sampled headers or inspected files where practical; the tests did not reproduce
the full papers. When the public source was upstream of the analytic table, the
catalog record says so.

| Paper | Verified source and scope |
| --- | --- |
| [Backström et al., survey measurement error](https://doi.org/10.1017/psrm.2025.31) | The [Dataverse archive](https://doi.org/10.7910/DVN/LFFOX1) supplies the main SPSS analysis file and two wave-nonresponse files. The main file returned an SPSS header. |
| [Stanke et al., forest small area estimation](https://doi.org/10.3389/ffgc.2022.745874) | The [author archive](https://github.com/hunter-stanke/FGC_rFIA_SAE/tree/29dd72e1394f132ef7d92a3b0fb7057ab6d15a9b) supplies direct county carbon estimates and plot-year volume summaries. Both CSV headers were checked. |
| [Lin, synthetic US population](https://doi.org/10.1177/23998083231215825) | The [author's US README](https://github.com/linyuehzzz/synthetic-populations/blob/1fc4aba4fcc90e6a2a9ead1427055ca6c29f0276/usa/README.md) points to a [versioned Figshare release](https://doi.org/10.6084/m9.figshare.22056893.v13). The Alaska shard returned a ZIP header. |
| [Parker and Eideh, BART-FH](https://doi.org/10.1093/jssam/smaf050) | The [analysis script](https://github.com/paparker/BART-FH/blob/7cbf45d0815d4235683cef52c318eaa2eb16621d/CA_Income_Analysis.R) names the California tract extraction from the 2021 ACS five-year release. The [B19013 summary table](https://www2.census.gov/programs-surveys/acs/summary_file/2021/table-based-SF/data/5YRData/acsdt5y2021-b19013.dat) returned estimates and margins of error. |
| [Kawano et al., spatial rent-burden estimates](https://doi.org/10.1093/jrsssa/qnaf063) | The [county extraction script](https://github.com/sho-kawano/ssd_paper_code/blob/b4bd546dcfdf5e3e47eb47c75cd347d9bb717928/sim_analysis_functions/load_county.R) specifies ACS 2019 and outcome B25071. The [Census table](https://www2.census.gov/programs-surveys/acs/summary_file/2019/prototype/5YRData/acsdt5y2019-b25071.dat) returned the estimates and margins of error without an API key. |
| [Acero et al., unified small area predictors](https://doi.org/10.1093/jssam/smaf005) | The [author's Section 8 input](https://github.com/WaceroRuge/Illustration_Unified_Predictor/blob/7bad3a95a64b65f4baa20a6ce2450c509cd09260/input/SB11_20182.RData) supplies the prepared Colombian education data. The application script names that file and the file header was checked. |
| [McGovern et al., direct-assisted estimates](https://doi.org/10.1093/jssam/smaf037) | The manuscript names the [Zambia 2013-14 DHS release](https://dhsprogram.com/data/dataset/Zambia_Standard-DHS_2013.cfm?flag=0). Births from 2009 to 2013 are used. The data listing was checked; access approval was not requested. |
| [Schneider et al., score-based IRT toolbox](https://doi.org/10.3758/s13428-021-01689-0) | The first empirical example loads [VerbalAggression](https://github.com/cran/psychotools/blob/aeb4f4045e13dfd28495e8c9684e276a27d6fecf/data/VerbalAggression.rda). The compressed R-data file is for the full response object, not just the six modeled items. |
| [Magis et al., dichotomous DIF tests](https://doi.org/10.3758/BRM.42.3.847) | The applied comparison uses [difR's verbal.txt](https://github.com/cran/difR/blob/871b05cdc64211e8c4a63b5bcffb4f178c4964dd/data/verbal.txt). Its header identifies scenario-specific item fields in tab-delimited text. |
| [Belzak, regularized DIF](https://doi.org/10.1080/10705511.2023.2170235) | [regDIF's ida object](https://github.com/cran/regDIF/blob/6b71e15d9ae1ab110231448393962d7083ba712b/data/ida.RData) provides the saved simulated example, not empirical respondent data. |
| [Sengewald et al., Rasch trees and regularized Rasch models](https://doi.org/10.3102/10769986261476077) | The paper cites [NEPS SC3 version 12.1.0](https://doi.org/10.5157/NEPS:SC3:12.1.0) for Grade 5 mathematics. A [data-use agreement](https://www.neps-data.de/Data-Center/Data-Access) is required. The public OSF project supplies analysis code. |
| [Svetina Valdivia et al., multilevel DIF](https://doi.org/10.3389/feduc.2024.1389165) | The [paper-published OSF view link](https://osf.io/96j3g/?view_only=49e6378ac0da4b4ba78b9f17949aa1c2) exposes parameter tables for the simulation scenarios. The first checked file contained tab-delimited numeric parameters. |
| [Ouyang et al., educational ranking under measurement bias](https://doi.org/10.1080/01621459.2026.2670732) | The [OECD PISA 2022 database](https://www.oecd.org/en/data/datasets/pisa-2022-database.html) supplies the cognitive item responses. The [SPSS ZIP](https://webfs.oecd.org/pisa2022/STU_COG_SPSS.zip) returned an archive header. The paper limits the application to 37 OECD countries. |
| [Cabello et al., Dirichlet small area models](https://doi.org/10.1093/jrsssa/qnag065) | The [INE Q4 2022 archive](https://www.ine.es/ftp/microdatos/epa/datos_4t22.zip) contains the tab-delimited public labour force microdata and domain variables. The authors' area-level input was not verified as a separate download. |
| [von Rosen, time-use composition](https://doi.org/10.1186/s44167-023-00033-5) | CDC supplies [accelerometer counts](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2003/DataFiles/PAXRAW_C.htm) and [demographics](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2003/DataFiles/DEMO_C.htm) before the author's activity and wear-time transformations. ZIP and SAS transport signatures were checked. |
| [Skhosana and Nakhaei Rad, circular regression mixtures](https://doi.org/10.1007/s11634-026-00673-w) | The [author CSV](https://github.com/Sphiwe-Skhosana/MixCircReg/blob/2d2cfccf87a5ea38cf8307aa8eca0c64200b689b/wind_data.csv) contains 4,464 ten-minute records. The paper aggregates these to 744 hourly observations. |
| [Agostinelli, robust circular estimation](https://doi.org/10.1016/j.csda.2006.11.002) | The [circular manual](https://cran.r-project.org/web/packages/circular/refman/circular.html#wind) documents the 310 empirical wind directions; the [R data file](https://github.com/cran/circular/blob/252fe1d10684b092b6e0d2f5300756a1c88bd2c8/data/wind.rda) returned the compressed data header. |
| [Debelak et al., Bayesian score-based invariance tests](https://doi.org/10.1111/bmsp.12275) | Section 5 uses [MathExam14W](https://github.com/cran/psychotools/blob/aeb4f4045e13dfd28495e8c9684e276a27d6fecf/data/MathExam14W.rda), the packaged response object for 729 students and 13 items. |

Already indexed package papers were skipped. The [anchor-free DIF study](https://doi.org/10.1007/s11336-023-09930-9)
was held because its author repository reads EPQ-R input files that it does
not supply. The [occupational-segregation study](https://doi.org/10.1007/s11025-024-03393-w)
was held because the paper's named data repository was unavailable. Other raw
hits were duplicates, unrelated, or not inspected far enough to verify a source.

## Label Health

- All 18 additions are marked for record review; nine also have fewer than
  three supported public labels and are flagged for label review.
- No public labels changed. The internal differential item functioning candidate
  has nine curated examples across assessments, simulations, and package data.
  The assessor matches 11 records. Before promotion, resolve how non-IRT
  score-matching methods fit under the proposed IRT parent and verify coverage
  of existing records. Selective inference remains internal and unchanged
  pending separation from the multiple-testing definition and matching rule.
- Relabeling and assessment leave 92 active official labels. Observed
  intersections rose from 1,180 to 1,185 pairs and from 2,714 to 2,730 triples.
- The added records have no missing direct parent tags. In the whole catalog,
  313 pre-existing records still omit a direct parent and 20 are topicless.
  Four normalized-title duplicate groups were unchanged. The survival analysis
  and survival models labels still overlap by about 97% (Jaccard similarity).
