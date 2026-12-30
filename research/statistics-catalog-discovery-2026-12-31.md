# Statistics catalog discovery: 2026-12-31

Screened **448 raw leads**, with 413 distinct titles and 395 without an
exact catalog match at baseline `fbd673f`. These are first-pass metadata
counts; dataset verification was a separate step.

| Discovery source | Raw leads |
| --- | ---: |
| OpenAlex | 180 |
| Crossref | 72 |
| DataCite | 60 |
| ZBW Journal Data Archive | 60 |
| arXiv stat.AP, stat.ME, stat.CO, and stat.ML | 40 |
| OSF | 36 |

Harvard Dataverse and Semantic Scholar rate-limited the requests, as did
one Crossref query. Stage two also used journal articles and supplements,
CRAN, Bioconductor, GitHub, Zenodo, DaRUS, OECD, the Federal Reserve, and
Banco Central do Brasil. No downloaded code was run.

## Dataset Sources

**33 distinct papers had verifiable data sources and were added.** For
22, a file or a named archive member was checked. Eleven link to documented
public data routes without independent verification of the exact
analysis files. All additions are marked for review.

| Paper | Dataset evidence |
| --- | --- |
| [Forecasting related time series](https://doi.org/10.1002/jae.70050) | The [ZBW archive](https://journaldata.zbw.eu/dataset/replication-files-for-forecasting-related-time-series) documents state employment, European industrial production, and U.S. PCE inflation and contains named data files. |
| [Dynamic factor correlations](https://doi.org/10.1002/jae.70062) | The [replication ZIP](https://doi.org/10.15456/jae.2026101.0102476035) contains a CSV of standardized returns for 323 stocks and 15 factors. |
| [Multivalued regression discontinuity](https://doi.org/10.1002/jae.2982) | The [ZBW archive](https://journaldata.zbw.eu/dataset/regression-discontinuity-design-with-multivalued-treatments-replication-data) contains `medicare.dta`, the prepared analysis file. |
| [MSmix](https://doi.org/10.32614/RJ-2025-020) | The [package data files](https://github.com/cran/MSmix/tree/0142159cb2ee7f65df519577e60f976d40596411/data) include partial beer preferences and complete organizational-practice rankings. |
| [Replicated spatial point patterns](https://doi.org/10.1088/1742-5468/aec699) | The [author deposit](https://doi.org/10.5281/zenodo.23060582) lists the exact Parquet file for train-platform snapshots. |
| [Inference conditional on selection](https://arxiv.org/abs/2604.09779) | Both author scripts use the [Zhengmix4eq ExperimentHub object](https://csoneson.github.io/DuoClustering2018/reference/sce_full_Zhengmix.html) to build their clustering examples. |

The run stopped below 50 because closely checked leads included
already-cataloged papers and papers whose fitted outputs, simulation
archives, or exact analysis files could not be located or verified.
Sparse label coverage did not block inclusion.

## Label Health

- The catalog now has **3,110 papers and 92 active official labels**.
  The largest gains are time series analysis (+20), time series
  forecasting (+10), and Bayesian inference (+9). Sixteen new records
  need label review.
- Observed pairs increased from 1,239 to 1,250 and triples from 2,915
  to 2,943. The 313 legacy records with missing ancestor labels remain.
  There are 27 records without official labels, including two additions;
  survival analysis and survival models still overlap by 96.9% (Jaccard).
- No official label was added, changed, or promoted. The three internal
  candidates each gained one curated example. **Selective inference**
  has 19 examples and still needs an audit against multiple testing.
  **Differential item functioning** has 16; the generalized
  Mantel-Haenszel example does not fit a mandatory IRT parent.
  **Simulation-based calibration** has 10; independent examples with
  saved ranks and the boundary with MCMC diagnostics still need review.
