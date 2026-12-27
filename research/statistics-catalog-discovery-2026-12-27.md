# Statistics catalog discovery: 2026-12-27

The metadata screen collected **377 raw records**, **356 distinct titles**,
and **344 distinct titles without an exact title or DOI match** against
`dc16e1f`. The counts cover discovery rather than individual file checks.

| Discovery source | Raw records |
| --- | ---: |
| OpenAlex | 160 |
| ZBW Journal Data Archive | 60 |
| DataCite | 50 |
| Crossref | 44 |
| arXiv stat.ME, stat.AP, stat.CO, and stat.ML | 38 |
| OSF | 25 |

Semantic Scholar returned HTTP 429 and Harvard Dataverse returned HTML
instead of the API response. The screen focused on spatial point processes,
measurement error, density estimation, and item-level measurement. The
verification pass used journal papers and supplements, CRAN package
documentation and files, OSF, Dryad, OpenICPSR, Zenodo, and official data
providers. No third-party code was run.

## Verified Sources

**26 records had clear dataset sources and were added.** Twenty had
retrievable public file bytes, headers, or archives with named data members.
Two had public sources documented but no verified file download; four
had data routes that require sign-in.

| Paper | Dataset evidence |
| --- | --- |
| [Adaptive spatial point intensity](https://doi.org/10.1007/s11222-026-10971-0) | The [Forest Service archive](https://doi.org/10.2737/RDS-2013-0009.6) documents the FPA FOD edition used to select 639 naturally caused California fires in 2020. The automated archive download was blocked. The exact subset and separate Madrid example were not checked. |
| [Quasi-likelihood for spatial point processes](https://doi.org/10.1111/rssb.12083) | [Dryad](https://doi.org/10.15146/5xcp-0d46) lists the upstream Barro Colorado Island forest census files. The paper uses three species; the prepared filters and soil grids were not verified. |
| [Counterfactual density estimation](https://doi.org/10.1093/biomet/asad017) | The supplement loads [ACTG175](https://github.com/cran/speff2trial/blob/9fa954e262daa0dd8d078d8a843537467f7603df/data/ACTG175.txt). The linked table returned treatment and CD4 columns. |
| [Forecast scoring under measurement error](https://doi.org/10.1002/jae.3056) | The [ZBW archive](https://journaldata.zbw.eu/dataset/scaling-and-measurement-error-sensitivity-of-scoring-rules-for-distribution-forecasts) contains a sample realized-variance CSV. It does not supply the full licensed NYSE TAQ input. |
| [Testing item differences across academic domains](https://doi.org/10.1027/1015-5759/a000662) | The authors' [OSF deposit](https://osf.io/b9tp4/) returned headers for two SPSS files. |
| [Effect-size classification for item differences](https://doi.org/10.1111/bmsp.70060) | The [OSF readme](https://osf.io/9u5t7/) maps the public [MSATB responses](https://github.com/cran/ShinyItemAnalysis/blob/4cc1cf228cd6974dcd0069c814b796fc70d04acf/data/MSATB.rda) to the published analysis. The package file returned a binary header; the separate HBSC data were not checked. |
| [Randomization tests under staggered adoption](https://doi.org/10.1080/01621459.2021.1974458) | The [Section 6 archive](https://github.com/ptoulis/synth-fisher/tree/4e24efd06b49f6d18508086f779cbf1ac91a608e/Section%206-%20Abadie-replicate) returned the R data object and tax adoption notes. The linked empirical analysis uses synthetic control; the difference-in-differences statistic belongs to the simulation. |
| [Matched-pair design optimality](https://doi.org/10.1257/aer.20201856) | The paper-specific [OpenICPSR deposit](https://www.openicpsr.org/openicpsr/project/171321/version/V2/view) lists the Data folder and README. Individual trial files were not downloaded. |

The run fell below 50 because some good matches were already cataloged,
including the np and mecor package papers. Other candidates had methods
code but no confirmed inputs, or the available materials could not be
matched to a specific study version. Label scarcity did not disqualify a
paper with a verified source.

## Label Health

- The catalog has 2,998 records and 92 active official labels. Causal
  inference and treatment effect estimation each gained eight records;
  spatial statistics gained seven and measurement error models gained five.
  Eight new records with fewer than three supported labels are marked for
  label review.
- Observed label pairs increased from 1,213 to 1,225, and triples increased
  from 2,843 to 2,875. No addition has a missing official parent or a public
  candidate label. There are still 313 legacy records with 323 missing
  parent assignments. Of 24 records without official labels, 23 predate
  this run and one supports only a candidate. The Jaccard overlap between
  survival analysis and survival models is unchanged at 96.9%.
- **Differential item functioning** now has 14 curated examples and 16
  assessor matches. The new effect-size paper directly compares
  score-matching and IRT-based methods. That strengthens the evidence for
  the topic and reinforces the need to resolve its proposed IRT parent
  before making it a public filter.
- **Selective inference** remains at 17 curated examples and 22 matches;
  promotion requires a review of overlap with multiple testing.
  **Simulation-based calibration** remains at six curated examples and
  seven matches; promotion still needs an audit of usable calibration inputs
  or saved ranks. Forecast probability integral transforms are not evidence
  for posterior simulation-based calibration. No official label changed.
