# Statistics catalog discovery: 2026-12-14

## Discovery

The initial screen against `ff5d9a4` collected **711 raw entries**, including
papers and dataset deposits. Deduplication left **651 distinct leads**,
including **601** without an exact catalog title or identifier match. Only
shortlisted leads received file-level checks.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 176 |
| Crossref keyword search | 176 |
| Figshare | 112 |
| Crossref journal feeds | 100 |
| DataCite | 83 |
| Harvard Dataverse | 34 |
| OSF | 30 |

Queries covered distributional and quantile regression, copulas, functional
depth, spatial extremes, directional and compositional statistics, and
regression discontinuity. Three Crossref journal requests and the Semantic
Scholar searches were rate-limited; bulk Zenodo searches returned HTTP 403.
Targeted checks used arXiv, publisher supplements, CRAN documentation, author
repositories, and the data catalogs named in the papers.

## Dataset Verification

**18 papers** had clear data sources and were added. Sixteen link to openly
downloadable data, including one perturbed release. Two have documented
download routes that require sign-in.

| Paper | Verified source and scope |
| --- | --- |
| [Gimenes, quantile regression for ascending auctions](https://doi.org/10.1162/REST_a_00658) | [Harvard Dataverse](https://doi.org/10.7910/DVN/MCAVFP) supplies `data.mat`. The empirical script loads it as the timber-auction dataset. The download confirmed a MATLAB data header. |
| [Angrist et al., quantile regression under misspecification](https://doi.org/10.1111/j.1468-0262.2006.00671.x) | The [authors' deposit](https://doi.org/10.7910/DVN/JNEOLQ) separates prepared 1980, 1990, and 2000 Census earnings extracts from the programs. The checked header matches the README. |
| [Chernozhukov et al., distribution regression with sample selection](https://doi.org/10.1086/738148) | The paper's Dataverse package is code and instructions. [UK Data Service study 9355](https://doi.org/10.5255/UKDA-SN-9355-1) documents the final data and identifies the prepared Stata input in its [file guide](https://doc.ukdataservice.ac.uk/doc/9355/mrdoc/pdf/9355_readme.pdf). The [catalog metadata](https://datacatalogue.cessda.eu/detail/cbd966fe222c2ceb6ddce21538d94620707becf3ca165144834c61ff80175398?lang=en) confirms registration and licence acceptance are required. No microdata download was attempted after the access condition was established. |
| [Miquelluti et al., geographically weighted quantile lasso](https://doi.org/10.1590/1982-7849rac2022200387.en) | The [journal-linked archive](https://doi.org/10.7910/DVN/UEZMJT) serves separate station precipitation and municipal soybean yield tables; both checks returned the expected headers. |
| [Keele and Titiunik, geographic discontinuities](https://doi.org/10.1093/pan/mpu014) | The [article-linked ZIP](https://doi.org/10.7910/DVN/26453) contains housing analysis files, boundary data, and local polynomial and matching scripts. |
| [Wadsworth and Tawn, single-site conditioning](https://doi.org/10.1016/j.spasta.2022.100677) | The [publisher supplement](https://ars.els-cdn.com/content/image/1-s2.0-S2211675322000471-mmc1.zip) downloads as a ZIP with the Australian summer temperature object, Nino 3.4 series, and Section 6 scripts. |
| [Dombry and Zaoui, CRPS bounds for distributional regression](https://proceedings.neurips.cc/paper_files/paper/2024/hash/39717429762da92201a750dd03386920-Abstract-Conference.html) | The [versioned author repository](https://github.com/ZaouiAmed/Neurips2024_DistributionalRegression/tree/3177fdae75a6746f004a14a9bf92b5aea2695c3f/DataSets) supplies the downloaded Airfoil and QSAR R objects read by the analysis script. |
| [Tedesco and Finazzi, conditional density estimation](https://arxiv.org/abs/2610.37611v3) | The [versioned replication package](https://github.com/tedescolor/ADR_replication/tree/419a72dd331e17c00b637292921f4f67abed336b) supplies prepared UCI inputs and synthetic training/test data; the concrete and bivariate simulation training CSV headers were checked. |
| [Qian et al., copula endogeneity correction](https://doi.org/10.1177/00222429251410844) | Both retail examples download from the [paper-linked site](https://copula-correction.github.io/Webpage/code%20and%20examples.html). The companion README states that the authors perturbed the table values; these are not the original store observations. |
| [Oesting and Huser, spatio-temporal extremes](https://doi.org/10.1080/01621459.2026.2649608) | The paper identifies the OSTIA source and southern Red Sea crop. The [Copernicus product](https://data.marine.copernicus.eu/product/SST_GLO_SST_L4_REP_OBSERVATIONS_010_011/description) documents the current reprocessed daily grid. [Downloading requires sign-in](https://help.marine.copernicus.eu/en/articles/4220332-how-to-register-for-copernicus-marine-service). This product is not the detrended study matrix. |
| [Graffelman et al., compositional canonical biplots](https://doi.org/10.1016/j.gexplo.2018.07.014) | ToolsForCoDa's documented [Artificial object](https://github.com/cran/ToolsForCoDa/blob/118e968f78292cd20e1591c92b3cea00bff2b49c/data/Artificial.rda) stores the two paired synthetic compositions used in the first example. The separate European floodplain input was not verified. |
| [Engelke and Hitz, graphical models for extremes](https://doi.org/10.1111/rssb.12355) | The [graphicalExtremes vignette](https://sebastian-engelke.github.io/graphicalExtremes/articles/applicationDanube.html) uses the [downloadable package object](https://github.com/sebastian-engelke/graphicalExtremes/blob/ba40aec100826e54b36cc5c10d511a30e816f203/data/danube.rda) for the Danube example. Its declustered peaks and river connections correspond to Section 6. |
| [Rottger, Coons, and Grosdos, extremal graph symmetries](https://doi.org/10.1093/jrsssb/qkag079) | Section 5 identifies the [airport-delay package object](https://github.com/sebastian-engelke/graphicalExtremes/blob/ba40aec100826e54b36cc5c10d511a30e816f203/data/flights.rda). The downloadable file covers more airports than the subset used for the paper's training and validation splits. |
| [Abadie, Angrist, and Imbens, instrumental variable quantiles](https://doi.org/10.1111/1468-0262.00270) | The [MIT archive](https://economics.mit.edu/people/faculty/josh-angrist/angrist-data-archive) identifies the [11,204-row JTPA table](https://economics.mit.edu/sites/default/files/publications/jtpa.raw) as the analysis input. The study randomized access to training; the authors instrumented actual participation. |
| [Bertanha et al., bunching estimation](https://doi.org/10.1177/1536867X221124534) | The [article replication ZIP](https://andrewhmccallum.com/assets/files/BMPS_SJ_replication.zip) includes the simulated `bunching.dta` read by the article script. The file header reports 100,000 observations. It does not contain tax microdata. |
| [Kolesar and Rothe, discrete running variables](https://doi.org/10.1257/aer.20160945) | The [RDHonest vignette](https://cran.r-universe.dev/RDHonest/doc/RDHonest.html) matches the [package data](https://github.com/kolesarm/RDHonest/blob/master/data/cghs.rda) to the British earnings example in Table 2, column 10. The other empirical examples were not checked. |
| [Hyytinen et al., regression discontinuity and election lotteries](https://doi.org/10.3982/QE864) | The [journal replication ZIP](https://www.econometricsociety.org/publications/quantitative-economics/2018/07/01/When-does-regression-discontinuity-design-work-Evidence-from-random-election-outcomes/supp/614-2926-1-SP.zip) contains the main Stata analysis file. Proprietary candidate covariates for some table columns are not included. |
| [Goldsmith-Pinkham, Hull, and Kolesar, leniency designs](https://doi.org/10.1257/jep.20251480) | The AEA identifies the [OpenICPSR deposit](https://doi.org/10.3886/E249898V1). The [author repository](https://github.com/paulgp/GPHK_JEP_Replication_Package) provides the verified patent application table and art-class grouping CSV. The guide does not use the scrambled NETS fields. |

Other shortlisted records were duplicates, documented code without a
verifiable data source, lacked identifiable paper metadata, or linked to
data that could not be confirmed. The Frank copula regularization deposit
supplies files, but no separately identifiable manuscript was verified;
the geochemical practical guide offers its study data only on request.
The ZBW package for quantile-based treatment-effect tests contains scripts
but no Jobs First analysis table. The checked OpenICPSR listing for a
partial-unemployment-insurance study names input files whose download was
not confirmed in this pass.
No third-party analysis code was run.

## Label Health

The label registry was not changed. The internal candidate list remains
empty. The existing distributional, causal, and spatial labels cover the
verified examples.

All **92 official labels** are active across **2,741 papers**. The assessor
found no unknown or underused labels, hierarchy-definition issues, or
unflagged label-count violations. Eight new records have fewer than three
supported topics and carry a label-review flag. The final relabeling pass
added no topics. No catalog rows predating this update were edited.

Causal inference gained six records. Treatment effect estimation,
quasi-experimental designs, and spatial statistics each gained five.
Quantile regression, distributional regression, and extreme value analysis
each gained four. Exact nonempty intersections rose from 1,170 to 1,177
pairs and from 2,684 to 2,708 triples. The randomized-experiment and
regression-discontinuity intersection includes the Finnish election study,
which compares both designs. The randomized JTPA encouragement example
has an instrumental-variables tag and inherits both parents under the
current registry, although the assignment to access was randomized.

The direct-parent audit found no new omissions or duplicate-title groups.
The baseline still has 323 missing parent assignments in 313 records,
20 records with no topics, and four normalized duplicate-title groups.
Survival analysis and survival models still have a Jaccard overlap of 0.970.
