# Statistics catalog discovery: 2026-12-01

## Discovery and verification

The bulk search returned **660 raw entries**, **621 distinct leads** after normalization, and **603 unmatched leads** after baseline screening against `1ed7c78`. The manually prioritized shortlist also drew on publisher and author searches; it overlaps the bulk pool and is not an additional raw count.

| Source group | Raw entries |
| --- | ---: |
| Crossref keyword search | 210 |
| Crossref journal feeds | 80 |
| OpenAlex | 160 |
| Harvard Dataverse | 120 |
| Figshare | 80 |
| DataCite | 10 |

<details>
<summary>Search terms and limits</summary>

- spatial extremes threshold exceedance precipitation dataset replication
- geostatistical spatial prediction covariance nonstationarity real data archive
- spatial point pattern inference reproducible real dataset ecology
- spatial functional data statistics replication observations
- multivariate extreme value copula inference data supplement
- compositional data analysis log ratio covariance real data
- directional statistics circular data regression open dataset
- sparse regularized high-dimensional covariance estimation real data supplemental

The terms above were sent to Crossref (30 per term), OpenAlex (20), Harvard Dataverse (15), and DataCite (12). Journal feeds via Crossref (ISSNs 1061-8600, 1438-4639, 1386-1999, 2211-6753, 1932-6157) requested at most 40 entries since January 2023 per feed. Figshare and Zenodo used spatial extremes, spatial prediction, copula statistics, and compositional data analysis (20 per term). Crossref rate-limited one keyword request and three journal feeds. Zenodo rejected automated searches; individual publication-linked archive inventories were checked separately.

</details>

Of **44 prioritized papers**, **9 were already in the catalog** and **35 underwent source-level checks**. **24 had clear dataset sources and were added**: 22 open, one exact public archive link whose file download was not independently confirmed, and one documented approval route. Eleven additional leads were held because the exact input, subset, access route, or required metadata was not sufficiently confirmed. No paper was held for having fewer than three applicable labels. Citation counts are exact-DOI Crossref snapshots except the Schallhorn preprint, which uses its exact arXiv DOI's OpenAlex count. No third-party analysis code was executed.

## Verified additions

| Paper | Dataset evidence |
| --- | --- |
| [Global GSDR-IDF rainfall curves](https://doi.org/10.1038/s41597-026-06858-4) | The data statement identifies [Zenodo release 18152624](https://doi.org/10.5281/zenodo.18152624) with station CSVs and metadata, and the paper links its [station data portal](https://amyycb.shinyapps.io/gsdr-idf). Automated Zenodo file requests were blocked. The release contains derived return levels, not the full hourly source network. |
| [Denmark spatial precipitation SPDE](https://doi.org/10.1016/j.jhydrol.2026.135428) | The published data statement identifies [DMI station observations](https://www.dmi.dk/friedata/dokumentation/meteorological-observation-api). The ten-minute historical and hourly data requests returned station GeoJSON. The study's SVK data are not publicly supplied. |
| [Bayesian spatial functional temperature prediction](https://doi.org/10.1080/02331888.2026.2748878) | The author project bundles Mexico City temperature curves and coordinates. `RealData/TMP2023_Day.RData` returned compressed data bytes. |
| [NA-CORDEX spatial trend inference](https://doi.org/10.1007/s13253-025-00676-8) | The author project supplies the historical CanRCM4/CanESM2 precipitation file. The header identifies the model pair and monthly NAM-44i grid. The file is one input, not the entire study's data. |
| [Fast variational Bayes for spatial data](https://doi.org/10.1080/10618600.2026.2678345) | The paper points to [spNNGP::BCEF](https://cran.r-project.org/web/packages/spNNGP/refman/spNNGP.html#BCEF); the package mirror returned compressed `BCEF.rda` bytes for the forest canopy height study. |
| [Bayesian predictive stacking](https://pmc.ncbi.nlm.nih.gov/articles/PMC13105312/) | The paper links the [analysis repository](https://github.com/SPan-18/stvcGLMstack) and [USGS source](https://doi.org/10.5066/P97WAZE5). `BBS10-19.csv` returned route, coordinates, and count columns. |
| [Precipitation extents in two river basins](https://doi.org/10.1080/01621459.2024.2408045) | The [paper archive](https://github.com/PangChung/ExtremePrecip) documents prepared precipitation and temperature inputs. `precip.RData` returned compressed data bytes. |
| [Geometric time-varying dependence](https://doi.org/10.1007/s10687-026-00543-w) | The data statement names [NSGE](https://github.com/callumbarltrop/NSGE). The Apple-Amazon return file returned compressed RDS bytes, separately from fit and simulation outputs. |
| [Conditional extremes with graphical models](https://doi.org/10.1016/j.csda.2026.108452) | The [institutional data statement](https://eprints.ncl.ac.uk/313734) names the archive. `Danube_Bootstrapped.RData` returned compressed bytes. The paper appeared online in 2026 and is assigned to the January 2027 volume. |
| EVA 2025: [conditional extremes](https://doi.org/10.1007/s10687-026-00548-5), [block quantiles](https://doi.org/10.1007/s10687-026-00549-4), [minimum distance](https://doi.org/10.1007/s10687-026-00551-w) | Three distinct methods papers use the four member runs linked by the [UNC organizers](https://eva2025.unc.edu/data-challenge/). The public file inventory lists all four RData objects and challenge documentation; one download returned compressed data bytes. The full scoring ensemble is not supplied by this folder. |
| [ForestGEO multi-type point process](https://doi.org/10.1111/1365-2745.70359) | The journal identifies the 50-hectare Thailand plot and the [ForestGEO request procedure](https://forestgeo.si.edu/explore-data/huai-kha-khaeng-termsconditionsrequest-forms). Permission is required and census files were not accessed. |
| [Cluster-weighted models](https://doi.org/10.18637/jss.v086.i02) | [flexCWM::students](https://search.r-project.org/CRAN/refmans/flexCWM/html/students.html) documents the 270 student measurements; the package data file returned compressed bytes. |
| [Model-based clustering with HDclassif](https://doi.org/10.18637/jss.v046.i06) | The CRAN manual documents the worked crab morphology example. The exact `Crabs.rda` returned compressed bytes. The paper's method is for high dimensions; the worked morphometry table has five measurements. |
| [Projected Cauchy models](https://doi.org/10.1111/anzs.12434) | Section 5.1 names [circular::fisherB3](https://search.r-project.org/CRAN/refmans/circular/html/fisherB3.html); the file returned compressed data bytes for 76 observed directions. |
| [High-dimensional covariance estimator selection](https://doi.org/10.1080/10618600.2022.2110883) | The [replication project](https://github.com/PhilBoileau/pub_cvCovEst) loads Allen `preprocess_data.rds` before model fitting. The input returned compressed bytes, distinct from stored fitted estimates. |
| [Simplex-to-simplex regression](https://doi.org/10.1111/biom.13465) | Section 7.1 and the author script identify [robCompositions::educFM](https://search.r-project.org/CRAN/refmans/robCompositions/html/educFM.html). The package file returned compressed bytes for the 31-country education composition example. |
| [Nonparametric C- and D-vine quantile regression](https://doi.org/10.1515/demo-2022-0100) | Section 6.1 cites the [UCI concrete study](https://archive.ics.uci.edu/dataset/165/concrete+compressive+strength). The downloaded ZIP contains the workbook and README; the paper's separate high-dimensional example is documented in the record. |
| [Vine quantile regression with discrete variables](https://arxiv.org/abs/1705.08310) | The [author vignette](https://tnagler.github.io/vinereg/articles/bike-rental.html) uses the matching `day.csv`; the public file returned the rental and calendar input columns. |
| [Gaussian parsimonious mixture clustering](https://doi.org/10.1007/s11634-019-00373-8) | The article and package vignette connect the example to `MoEClust::CO2data`; the exact 28-country input returned compressed bytes. |
| [Prediction using conditional vine distributions](https://doi.org/10.1016/j.csda.2019.04.015) | The article identifies the [UCI Abalone source](https://archive.ics.uci.edu/dataset/1/abalone). The public ZIP contains the measurement table and dictionary. |
| [Nonparametric vine density estimators](https://doi.org/10.1515/demo-2017-0007) | Section 6 uses a subset of [UCI MAGIC Gamma Telescope](https://doi.org/10.24432/C52C8B). The archive downloaded and contains the full simulated source table and dictionary, not a separate study-specific selection. |
| [Spherical Cauchy and Poisson-kernel models](https://doi.org/10.1007/s11222-025-10583-0) | Sections 4.3 and 4.4 cite [UCI Wireless Indoor Localization](https://doi.org/10.24432/C51880). The public ZIP contains `wifi_localization.txt`, the source before normalization to the sphere. |

The baseline duplicates were Spatialize, Rmixmod, clustvarsel, NPCirc, movMF, BNPmix, DirichletReg, the robCompositions package chapter, and StepMix. Held leads included the separate Denmark frequency analysis without a sufficiently documented input route, code-only telemetry and graphical-model companions without matching observation inputs, and uncertain analyzed subsets for several covariance, clustering, and financial examples. Publisher and archive coverage varied; an HTTP success for code alone was not treated as data verification.

## Label health

The relabeler ran before the assessor on all **2,473 records**. All **83 official labels** are active. There were no unknown or underused labels, registry hierarchy issues, or unflagged label-count violations. All 24 additions are marked as auto-discovered and needing review; 12 also need label review. The largest gains were spatial statistics (+8), extreme value analysis (+8), and high-dimensional statistics (+5). The reviewed Danube entry retains the resampling label because the paper explicitly bootstraps uncertainty; a record-specific exception prevents a title match from assigning robust statistics to a general covariance-estimator selection paper.

Added **copula models** to the internal watch list as a proposed standalone mid-level label. Five verified papers support it; the assessor found nine additional textual matches. Before promotion, check dataset-bearing non-vine papers and whether the filter retrieves dependence-modeling examples that quantile regression and extreme value analysis do not. No public label was created, changed, or promoted.

Nonempty pairs rose from **1,047 to 1,048** and triples from **2,411 to 2,417**. The new pair is extreme value analysis with graphical models. Existing issues were unchanged: 14 topicless papers, 323 missing direct-parent assignments across 313 older rows, four normalized duplicate-title groups, and a survival analysis/survival models Jaccard overlap of 0.97. No existing paper row changed.
