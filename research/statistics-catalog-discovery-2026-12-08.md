# Statistics catalog discovery: 2026-12-08

## Discovery

The bulk screen against `6f1ada1` collected **556 raw entries** and found **510 distinct leads**, of which **487** did not match a catalog title or DOI. These counts precede source verification; they include both papers and repository items.

| Source | Raw entries |
| --- | ---: |
| Crossref journal feeds | 132 |
| Crossref keyword search | 60 |
| OpenAlex | 132 |
| Harvard Dataverse | 90 |
| DataCite | 53 |
| Figshare | 75 |
| OSF project metadata | 14 |

Queries covered point patterns, marked and temporal event processes, preferential sampling, spatial models, relational data, dependence, and graphical models. Three Crossref keyword queries and one journal feed were rate-limited; six journal feeds responded. Targeted reading also used journal articles and supplementary material, arXiv, Dryad, CRAN, author repositories, R-INLA, public provider documentation, and archive metadata.

**20 new records** had documented, accessible sources and were added, **19 open and one credentialed**. A working code repository alone did not qualify. Existing entries including `spatstat`, `stelfi`, `RSPPlme4`, `ldmppr`, `GET`, `huge`, `missSBM`, `CDVine`, `Ball`, `latentnet`, and `rags2ridges` were not added again. Held leads included the TCGA expression analysis in `beam` (different from the available package dataset), the protected-area study (real observations unavailable; prepared public download not confirmed), the point-process goodness-of-fit review (exact inputs not confirmed), and the `USE` pseudo-absence comparison (repository artifacts did not establish the exact analyzed inputs). The rest of the bulk pool was not individually verified. No third-party research code was run.

## Source Verification

| Application | Primary evidence |
| --- | --- |
| Fire and landslide point patterns | The [fire article's methods](https://doi.org/10.1007/s10651-025-00645-x) link the [18-asset author release](https://github.com/agila5/ppm-fire-occurrences/releases/tag/v1-data) for active-fire detections and environmental layers. The [landslide author repository](https://github.com/yadavrishikesh/Joint-Model-with_ICAR_Prior#landslides_data_informationrdata) supplies covariates, location information, and projection matrices, but explicitly excludes the confidential observations. |
| Preferential sampling and temperature | The [GHCN-M author repository](https://github.com/petercraigmile/PrefSampling/tree/HEAD/Data/GHCN4.0.1_monthly/Derived) supplies both the prepared station and temperature files. The [CRAN documentation](https://search.r-project.org/CRAN/refmans/PrevMap/html/galicia.html) identifies 195 rows from the 1997 and 2000 Galicia surveys and cites the paper. The [Alicante example input](https://github.com/MarioFigueiraP/Secuencial_Consensus_Inference/blob/HEAD/Temperature_Example/DF_temp.RDS) matches the temperature case in section 4.2 of the consensus article. |
| Presence-only covariates, sample coordinates, and marks | [Dryad](https://datadryad.org/dataset/doi:10.5061/dryad.985s5) lists the quadrature covariates and README, not occurrence locations. [Figshare](https://doi.org/10.6084/m9.figshare.23500326.v1) distributes the reference-point sample CSV, not the full commercial GPS application. The [Pfynwald package data](https://github.com/cran/markstat/blob/HEAD/data/Pfynwald.rda) contain the named Swiss forest example. The [Turin data object](https://github.com/cran/SpatEntropy/blob/HEAD/data/turin.RData) is the city-grid example in the SpatEntropy paper. |
| Temporal earthquakes and weather extremes | The [Middle America Trench CSV](https://github.com/davlo199/MDFHPCode/blob/HEAD/data/MAT7623.csv) is populated; the repository's Japan CSV is not treated as accessible data. [ETAS.inlabru](https://github.com/edinburgh-seismicity-hub/ETAS.inlabru/tree/HEAD/notebooks/Naylor_SyntheticsPaper/results_2_stochasticVariability) supplies stored catalogs for the simulation experiments. The weather paper identifies the exact [ERA5 product](https://doi.org/10.24381/cds.4991cf48) and [event extraction code](https://doi.org/10.5281/zenodo.23919088); downloading from CDS requires an account. |
| Network and dependence examples | Package sources distinguish the synthetic Faux Mesa and Faux Dixon networks, the packaged SocioPatterns contact network, and the observed GREMLINS multipartite network. The [GDS2771 accession](https://www.ncbi.nlm.nih.gov/sites/GDSbrowser?acc=GDS2771) and the GeneNet `arth800` package data support conditional-dependence graphs, a different use of networks. CRAN documents the [copula insurance losses](https://search.r-project.org/CRAN/refmans/copula/html/loss.html), and Table 3 of the [testforDEP article](https://journal.r-project.org/articles/RJ-2018-057/index.html) prints the 82-school LSAT/GPA data. |

## Label Health

Added the official mid-level label `spatial point processes` under `spatial statistics`. Seven new records and eight existing records use it. Four of the 15 also use `spatio-temporal models`, and two also use `bayesian inference`. Temporal-only earthquake and weather models do not get the spatial label just because the data include coordinates. Removed two temporal tags from the `ldmppr` forestry example because the model uses an ordering of marks, not an observed time series. The general relabeler still treats unqualified point-process text as spatial evidence, so new temporal-only titles need particular care. Added the internal candidate `statistical network models`: four explicit evidence papers and one additional catalog match. The candidate meets the numerical reuse threshold, but independent observed-network examples for random graph and latent position methods and confirmation of the proposed child groups are still needed for promotion.

All **88 official labels** are active across **2,642 records**. The assessor reports no unknown or underused labels, registry hierarchy issues, or unflagged topic-count violations. Sixteen additions are flagged for label review. Beyond the new filter, `spatial statistics` (+9), `time series analysis` (+4), and `bayesian inference` (+4) gained the most. Nonempty label pairs rose from **1,118 to 1,126** and triples from **2,586 to 2,596**. The supplemental audit found no new missing direct parents or duplicate-title groups; the baseline 324 missing direct-parent assignments across 314 records and four duplicate-title groups remain. One addition lacks a supported public label. The near-overlap of `survival analysis` and `survival models` remains at 0.97 Jaccard similarity.
