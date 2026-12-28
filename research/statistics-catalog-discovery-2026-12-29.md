# Statistics catalog discovery: 2026-12-29

The first pass screened **375 raw hits** (356 distinct titles, 344 without
an exact title or DOI match at `5178a71`). These are metadata hits, not
375 verified datasets. Additional searches for journal supplements, package
examples, and AEA replication materials supplemented the first pass.

| Discovery source | Raw hits |
| --- | ---: |
| OpenAlex | 170 |
| Crossref | 84 |
| ZBW Journal Data Archive | 45 |
| arXiv stat.AP, stat.ME, stat.CO, and stat.ML | 30 |
| DataCite | 24 |
| OSF | 22 |

Harvard Dataverse returned HTML instead of search results; Semantic
Scholar rate-limited the request. Source checks included publisher pages
and supplements, CRAN files, GitHub, Figshare, OpenICPSR, the federal
weather archives, and public energy data. No external code was run.

## Dataset Sources

**23 records had clear dataset sources and were added:** 12 with public
file bytes or archive members verified, four with documented public data
routes, and seven with replication archives that require sign-in.

| Paper | Evidence |
| --- | --- |
| [Functional spatio-temporal models in D-STEM v2](https://doi.org/10.18637/jss.v099.i10) | The [publisher ZIP](https://www.jstatsoft.org/article/download/v099i10/4146) contains `Beijing_O3.mat`, `RAOB.mat`, and supporting maps and scripts. |
| [Covariance changes in fragmented curves](https://doi.org/10.3150/25-BEJ1914) | The paper pairs [Ember electricity prices](https://ember-energy.org/data/european-wholesale-electricity-price-data/) with [ENTSO-E load data](https://www.entsoe.eu/data/power-stats/) by timestamp. The prepared peak-hours extract was not verified. |
| [Norms for detecting changes in temperature curves](https://doi.org/10.1214/25-EJS2451) | The cited [Fremdt et al. analysis](https://www.stat.colostate.edu/~piotr/fremdt2014.pdf#page=9) names the [Australian Bureau of Meteorology](https://www.bom.gov.au/climate/data/) as the source. Use daily minimum temperature at Melbourne Regional Office, station 086071. |
| [Sparse group selection in BSGS](https://doi.org/10.32614/RJ-2015-025) | The [balanced financial crisis data](https://github.com/cran/BSGS/blob/9f235c5092c1def4494c0e6782be209c06ae51aa/data/Crisis2008BalancedData.rda) returned a binary header; the article documents the 72-country example. |
| [Spatial moment estimation](https://doi.org/10.1002/jae.3046) | The [journal archive](https://journaldata.zbw.eu/dataset/best-linear-and-quadratic-moments-for-spatial-econometric-models-replication-data) documents the county-level CSVs separately from simulations. The listed ZIP download timed out. |
| [Air-monitoring automation](https://doi.org/10.1257/aeri.20200373) | The [AEA archive](https://www.openicpsr.org/openicpsr/project/125321/version/V1/view) lists pollution and weather tables. No authenticated download was attempted. |
| [Inference for fitted regression trees](https://jmlr.org/papers/v23/21-0722.html) | The [Box Lunch Study package file](https://github.com/anna-neufeld/treevalues/blob/5557378237dcf43471376d72769dc7dc4c922a0c/data/blsdata.rda) returned a binary header. |
| [Rasch differential item functioning and equating](https://doi.org/10.1371/journal.pone.0257682) | The [author repository](https://github.com/kcha193/AutoPsychShiny/tree/10dedce29d32715f7c722b8a31746b73fd1e1de7/data) supplies a demonstration CSV with a group field and ten item columns. |

The run did not fill the 50-record quota: some verified routes pointed to
papers already cataloged (including dglars, funData, and the sparse VAR
paper). Others supplied methods code or a PDF supplement but did not
confirm the underlying data. Label scarcity did not block any eligible
record.

## Label Health

- The catalog has **3,052 records** and **92 active official labels**.
  High-dimensional statistics gained nine; causal inference, treatment
  effect estimation, and quasi-experimental designs gained eight each.
  Five additions need label review.
- Observed pairs increased from 1,236 to 1,237 and triples from 2,907 to
  2,912. All new rows include their official ancestors. The 313 legacy
  records with missing ancestors remain unchanged, as does the 96.9%
  overlap (Jaccard) between survival analysis and survival models.
  There are 25 records without official labels, including the new
  candidate-only regression-tree paper.
- **Selective inference** has 18 curated examples (23 assessor matches).
  The regression-tree paper supports inference after selecting a split
  and does not make a multiplicity adjustment. The wider boundary audit
  against multiple testing is still needed before promotion.
- **Differential item functioning** has 15 curated examples (17 matches).
  The new Rasch example supports the proposed IRT branch; how to place
  non-IRT methods still needs review. **Simulation-based calibration**
  remains at eight curated examples (nine matches); some simulation
  inputs and saved ranks remain unverified. No public label was added,
  changed, or promoted.
