# Statistics catalog discovery: 2026-12-03

## Discovery

The bulk search returned **768 raw entries**, **734 distinct leads**, and **691 unmatched leads** against baseline `4244f1f`. This was an initial metadata screen, not 768 individually verified papers. The focused shortlist also drew on targeted publisher, preprint, repository and data-provider searches.

| Search source | Raw entries |
| --- | ---: |
| Crossref keyword search | 240 |
| Crossref journal feeds | 160 |
| OpenAlex | 160 |
| Harvard Dataverse | 120 |
| Figshare | 80 |
| DataCite | 8 |

<details>
<summary>Queries and limits</summary>

- industrial accelerated life testing degradation paths published data experiment
- response surface methodology optimal design split plot industrial experiments dataset
- computer experiments space filling design simulation real application reproducible data
- sequential monitoring process control autocorrelated data change point detection replication
- functional change point detection time series data segmentation real dataset
- parameter estimation accelerated degradation reliability engineering experimental data
- statistical multivariate control charts high dimensional real industrial data
- design of experiments sequential optimal design chemical engineering data reproducibility

Crossref, OpenAlex, Harvard Dataverse and DataCite requested at most 30, 20, 15 and 12 entries per keyword query. Figshare and Zenodo searched accelerated degradation, design of experiments, process control and change points, at most 20 per query. Four recent Crossref journal feeds responded: Technometrics, Reliability Engineering & System Safety, Journal of Statistical Software, and Computational Statistics & Data Analysis. The Journal of Quality Technology and Statistics and Computing feed requests returned 429. Zenodo search returned 403, but individual deposits were checked via publisher links, the repository file listings and DataCite metadata.

</details>

Of **44 shortlisted papers**, four were already cataloged, 27 had verified or clearly documented dataset sources and were added, and 13 were held. The batch includes 18 public links with file or byte evidence and nine documented public routes without a successful direct check in this run. File checks used an inventory, a small byte sample or both; no third-party analysis code was run. The published-paper citation counts are provider snapshots, not live counts.

## Source Verification

| Paper or application | Evidence |
| --- | --- |
| [Electric bus design](https://doi.org/10.1080/00401706.2026.2670598) | The [journal ZIP](https://doi.org/10.6084/m9.figshare.32240747.v1) includes `busdata.csv`, a matched RDS analysis input and the bus network. These are inputs, not the accompanying simulated results. |
| [Turbofan joint failure model](https://doi.org/10.1080/00401706.2026.2653564) | The [author repository](https://github.com/data-science-tamu/MFGPCox) supplies the case-study sensor CSV and names the upstream simulated multi-mode benchmark. |
| Real-estate and robot subsampling; [manufacturing emulation](https://doi.org/10.1080/00401706.2026.2671443) | [GEMSS materials](https://github.com/szhua-stat/GEMSS/tree/HEAD/supp_materials) list the real-estate and SARCOS data. The [Gaussian-process supplement](https://doi.org/10.6084/m9.figshare.32509802.v1) includes `additive_manufacturing.csv` and its worked analysis. |
| Robust PCA for Solfatara, glass and Dorrit | The KU Leuven [Solfatara file](https://wis.kuleuven.be/statdatascience/robust/papers/publications-2024/solfatara-rdata) returned compressed bytes. The [relative FPCA supplement](https://doi.org/10.6084/m9.figshare.32135303.v2) lists exact glass and fertility inputs. The [ROMPCA archive](https://wis.kuleuven.be/statdatascience/robust/Programs/rompca/rompca_code.zip) contains `dorrit_na.RData`. |
| [Multi-fidelity design](https://doi.org/10.1080/0305215X.2022.2052286) and factorial facade experiments | The multi-fidelity paper identifies its [generated data archive](https://doi.org/10.5281/zenodo.6138077) separately from its figures. The [EnergyPlus archive](https://doi.org/10.5281/zenodo.14751442) lists two response workbooks. |
| Battery experiments and reliability | Separate deposits supply [second-life test cycles](https://doi.org/10.17028/rd.lboro.28732490.v2), [cycle-level impedance data](https://doi.org/10.6084/m9.figshare.32578461), [corrected 228-cell impedance measurements](https://doi.org/10.35097/krk531nmj4bsshha), [two-stage experimental design data](https://doi.org/10.6084/m9.figshare.25975315.v1), [LiBforSecUse measurements](https://doi.org/10.5281/zenodo.6418665), [prototype cell measurements](https://doi.org/10.5281/zenodo.19911762) and the [NASA PCoE battery experiment](https://www.nasa.gov/intelligent-systems-division/discovery-and-systems-health/pcoe/pcoe-data-set-repository/). The rows indicate which are paper-specific, which are reused and where an archive has limitations. |
| Wind, industrial power and leak monitoring | The [Savonius archive](https://doi.org/10.5281/zenodo.18892811) lists measurements and stage logs. [SPARK](https://doi.org/10.35097/bjdg3m3rg5jv3skk) supplies five-second industrial energy readings. The [water leak archive](https://doi.org/10.5281/zenodo.15096167) lists the exact anonymized, derived hourly CSV named by the paper. |
| Change-point and ordered anomaly applications | The NOAA PSL [COBE-SST2 file](https://psl.noaa.gov/thredds/catalog/Datasets/COBE2/catalog.html?dataset=Datasets%2FCOBE2%2Fsst.mon.mean.nc), [annotated crime counts](https://github.com/AllanDBB/online-cpd-pipeline/tree/HEAD/data/data_real), [CDC weekly estimates](https://data.cdc.gov/d/xkkf-xrst), the [anomaly package inputs](https://github.com/Fisch-Alex/anomaly/tree/HEAD/data), [Atlantic HURDAT2 tracks](https://www.nhc.noaa.gov/data/#hurdat), and [Mozilla performance series](https://doi.org/10.5281/zenodo.20382322) are paper-matched examples. The CDC and HURDAT2 links are maintained source releases, not frozen replication extracts. |
| Simulation reporting audit | The [author repository](https://github.com/coraliewilliams/simsurvey/tree/HEAD/data/survey) contains the study-level extraction spreadsheet and a separate cross-check workbook. |

NASA's published archive URL returned 403. A [public mirror](https://github.com/Tianyou-Bai/NASA_PCoE_Battery-Aging-Prediction-/tree/HEAD/Battery_Project/NASAdataset/BatteryAgingARC-FY08Q4) lists all four cells named in the paper; two files returned MATLAB headers.

The four duplicates were acebayes, DiceDesign, Chen et al. on high-dimensional online change detection, and the Turing Change Point Dataset evaluation. Thirteen held leads included the parallel-flats supplement, dual-stress design, climate-design code, noisy gamma-process simulation, and degradation-model repositories without a matched reusable input; rail/coating and other examples with unresolved file access; two ecology deposits without confirmed matching paper metadata; and change-point papers with paid, request-only, or unverified empirical inputs. Design and analysis code was not counted as a dataset on its own.

## Label Decision and Health

Added **degradation modeling** as an internal standalone mid-level candidate, supported by two methods papers: the Bayesian multi-mode turbofan model and the stochastic NASA capacity model. Still needed: a third verified methods paper, preferably using accelerated stress or a non-battery example, and evidence that users can find trajectory models that are not already captured by survival or process control. Measurement-only aging datasets do not count toward promotion.

Relabeling and assessment covered **2,524 papers** and **84 active public labels**. There were no registry hierarchy issues, unknown labels or unflagged label-count violations. Eighteen of the new records need label review, including four with no suitable official topic. The largest increases were time series analysis (+14), change point detection (+7), longitudinal data analysis (+6) and high-dimensional statistics (+4); optimal experimental design gained three.

Nonempty two-label intersections increased from **1,074 to 1,078**, and three-label intersections from **2,465 to 2,473**. New pairs include optimal experimental design with time series analysis and compositional data analysis with functional data analysis. No new duplicate-title groups or missing parent assignments were introduced, and no older paper was changed. The baseline still contains 323 missing direct-parent tags across 313 older rows and four repeated-title groups; survival analysis/survival models continue to have Jaccard overlap of 0.97.
