# Statistics catalog discovery: 2026-12-07

## Discovery

The bulk screen against `1ecc78b` returned **571 raw entries**, **513 distinct leads**, and **487 leads unmatched by normalized title or DOI**. Targeted journal, preprint, package, and archive searches also supplied leads. Bulk hits were not counted as verified papers.

| Source | Raw entries |
| --- | ---: |
| Crossref keyword search | 75 |
| Crossref journal feeds | 132 |
| OpenAlex | 120 |
| Harvard Dataverse | 90 |
| DataCite | 60 |
| Figshare | 75 |
| OSF project metadata | 19 |

Queries covered replicate covariates, regression calibration, ecological measurement error, nonignorable missingness, spatial and time-series imputation, and Bayesian computation. Crossref returned six journal feeds (ISSNs 1936-0975, 1548-7660, 0167-9473, 0962-2802, 2001-7367, and 0883-7252). Three keyword queries and the 1061-8600 feed were rate-limited. Targeted verification also used arXiv, CRAN, Dryad, NOAA, U.S. Census, university repositories, and author GitHub repositories.

Of **47 named shortlisted papers or citable worked examples**, **23** had clear dataset sources and were added, **7** were already cataloged, and **17** were held. Some sources supply the observations or a prepared example rather than the complete analysis archive; the records distinguish these. No third-party research code was executed or evidence inferred solely from a working repository URL.

## Source Verification

| Application | Primary evidence |
| --- | --- |
| Satellite measurement error | The [authors' replication guide](https://github.com/sandysum/satellite-mi) identifies the MOSAIKS/PRISM benchmark input and separates it from two controlled applications. The [Dataverse deposit](https://doi.org/10.7910/DVN/XW0AUT) lists the unrestricted replication ZIP. Its directory entries confirm two Stata files for the county-level pollution application and monthly satellite inputs. |
| Prediction error in regression | The [Fong and Tyler preservation copy](https://doi.org/10.7910/DVN/QQHBHY) identifies the unrestricted 2016 CCES data file and application script. The [postpi OSF archive](https://osf.io/g4w28/) is the paper's original replication deposit; its inventory lists prepared RNA-seq data and figure inputs in addition to analysis scripts. |
| Patent fields and geocodes | The [imputation paper](https://doi.org/10.1016/j.dib.2020.106615) lists three [Dataverse deposits](https://dataverse.harvard.edu/dataverse/imputation_worldwide_patent_data) for missing applicant countries, inventor countries, and technology classes. The [geocoding release](https://doi.org/10.7910/DVN/OTTBDX) documents the different coordinate files and how each location was obtained. |
| Regression calibration and simulation | The [Skarstein author repository](https://github.com/emmaskarstein/Missing-data-and-measurement-error/tree/HEAD/data) lists the prepared blood-pressure file and a separate simulated CSV. The [refitME data folder](https://github.com/JakubStats/refitME/tree/HEAD/data) contains the ecological point-process and capture-recapture examples. The [raking replication repository](https://github.com/ericoh17/RRCME/tree/HEAD/data) supplies synthetic example and validation inputs, not restricted clinic records. The [positional-error paper](https://doi.org/10.1111/2041-210X.13956) identifies the virtual-species object in [Dryad](https://doi.org/10.5061/dryad.79cnp5hx3), not the separate LiDAR observations. |
| Missingness in voting, weather, and industry | Two distinct voting papers use the [November 2018 CPS supplement](https://www2.census.gov/programs-surveys/cps/datasets/2018/supp/); the Census ZIP is the upstream source. [NOAA](https://www.ncei.noaa.gov/pub/data/uscrn/products/daily01/) serves the paper's Champaign and Yuma files by year. The [Mures repository](https://github.com/zsmagyari/SelfImpute) documents original, masked, imputed, and remasked flows. The [wastewater repository](https://github.com/Flourisher7/Deep_VAE_AutoML/blob/HEAD/Data/raw_data.csv) provides the model input CSV. [Flanders' sensor catalogue](https://www.vlaanderen.be/datavindplaats/catalogus/curieuzeneuzen-in-de-tuin) documents the paper's upstream source and a limited web-service distribution; the prepared subset was not independently downloaded. |
| Bayesian and historical examples | The [Hogg et al. table](https://cosmo.nyu.edu/hogg/research/2010/08/17/straightline.pdf#page=6) prints all observations, their uncertainties, and correlations. The [hedgerow paper](https://doi.org/10.1111/j.2041-210X.2010.00054.x) names the input supplement in the methods and publisher inventory. [Dryad](https://doi.org/10.5061/dryad.s7h44j1fx) identifies the green-ash approximate Bayesian computation inputs. [CRAN](https://search.r-project.org/CRAN/refmans/pomp/html/blowflies.html) documents Nicholson counts used in the synthetic-likelihood paper. |
| Chronology and climate reconstruction | The [ArchaeoPhases replication script](https://www.jstatsoft.org/article/download/v093c01/3956) loads Ksar Akil date and phase draws, which the [companion package](https://github.com/ArchaeoStat/ArchaeoData/tree/HEAD/data) now distributes as ChronoModelEvents and ChronoModelPhases. The [ArAGATS supplement](https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X18001710/resource/name/S0003598X18001710sup001.pdf) includes dated inputs and analysis settings. The [2025 ArchaeoChron vignette](https://archaeostat.github.io/ArchaeoChron/articles/ArchaeoChron.html) identifies the packaged example and the observations used. [NOAA's tree-ring file](https://www.ncei.noaa.gov/pub/data/paleo/treering/reconstructions/europe/buentgen2011europe.txt) is the verified proxy input for the Alpine reconstruction, separate from its full replication archive. |

Duplicates were mecor, *Repairing gaps in ecological time series*, *To fill or not to fill*, *Visualization in Bayesian Workflow*, rank-normalized diagnostics, the simulation-based inference benchmark, and the LOO/WAIC article.

Held candidates included two time-series climate imputation papers, the ecology SIMEX article, auxiliary-quantile Gaussian copulas, agricultural measurement error, both the income-rank and social-survey variance replication leads, urban-block imputation, the Colombian station study, practical ecological state-space fitting, deep-ensemble simulation diagnostics, proxy pattern-mixture hot deck, and discrete-choice control functions. The Bayesian shortlist also held astronomical measurement error, Burgundian historical climatology, multiple imputation for model checking, and posterior predictive null checking. The limits varied: no citable paper with verified metadata, unconfirmed exact inputs or file listing, code-only support, or author-request data. The rest of the bulk pool was not individually verified.

## Label Health

No registry or candidate changes. All **87 official labels** remain active across **2,622 records**. The relabeler and assessor reported no unknown or underused labels, registry hierarchy issues, or unflagged topic-count violations. Fourteen additions are marked for label review. Missing data (+11), measurement error models (+10), Bayesian inference (+8), and time series analysis (+7) gained the most.

Nonempty label pairs rose from **1,115 to 1,118**, and triples from **2,568 to 2,586**. New pairs join nonignorable missing data with complex survey design and survey weighting, and MCMC diagnostics with measurement error models. The baseline 324 direct-parent mismatches across 314 records (including the documented randomized-instrument exception), four duplicate-title groups, and 19 topicless records did not increase. Survival analysis and survival models still have about 0.97 Jaccard overlap.
