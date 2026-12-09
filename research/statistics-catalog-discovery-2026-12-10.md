# Statistics catalog discovery: 2026-12-10

## Discovery

The first-stage screen against `d3d3994` collected **635 raw entries**, found **578 distinct leads**, and identified **551** without an exact catalog title or DOI match. The raw count includes papers and repository entries; not every lead was examined at file level.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 144 |
| Crossref journal feeds | 138 |
| Crossref keyword search | 110 |
| Figshare | 90 |
| DataCite | 74 |
| Harvard Dataverse | 54 |
| OSF | 25 |

Queries covered simulator calibration, emulation, input sensitivity, factorial experiments, and adaptive design. All six journal feeds responded; one Crossref keyword search was rate-limited. Targeted verification used primary papers and supplements, GitHub file trees, Figshare and Dataverse records, NIST REMI, MIT, university repositories, DataCite, the Swedish National Data Service, and Zenodo metadata. Some Zenodo requests returned HTTP 403, so public deposits confirmed against both the article and registered metadata but not inspected directly are identified as documented open links.

**15 new papers** had a clear dataset source and were added: **14 open** and **one documented open link**. The review distinguished observed data, simulation outputs, model inputs, and analysis code. Citation counts came from exact Crossref paper DOIs. No third-party research code was run.

## Source Verification

| Application | Primary evidence |
| --- | --- |
| Flood and groundwater calibration | The [flood paper](https://doi.org/10.5194/hess-27-1089-2023) identifies Buscot and cites the [Zenodo replication deposit](https://doi.org/10.5281/zenodo.7682138). The [versioned author repository](https://github.com/mbalbi/bayesian-inundation/tree/v1.0) contains the original and masked flood TIFFs and four model grids. The [Po basin paper](https://doi.org/10.5194/hess-28-2661-2024) separately describes its sensitivity outputs; the [verified input folder](https://github.com/manzoniandrea/Large-scaleGWFlow/tree/v1.0.6/code/ogs6hetPermAquiferLim13-19) lists the terrain and recharge TIFFs and layer tables. |
| Global sensitivity analysis | The [energy paper](https://ore.eu/article/view/333) identifies OSeMOSYS model input and output CSVs in [Data.zip](https://doi.org/10.5281/zenodo.7553059). The Yeste supplement's [version 1.1](https://zenodo.org/records/22767450) restricts its files. Public access to another version was not verified, so the record was held. |
| Catchment models and teaching | The [SUMMA paper](https://hess.copernicus.org/articles/29/4515/2025/) links its [processed data deposit](https://doi.org/10.5281/zenodo.16422768); metadata describe selected files rather than the full forcing and output datasets. The original [CAMELS attributes article](https://hess.copernicus.org/articles/21/5293/2017/) names the two source DOIs; the [combined NCAR deposit](https://zenodo.org/records/15529996) lists separate downloads for attributes and for meteorology with observed streamflow. The [teaching repository](https://github.com/wknoben/Dresden-Structure-Uncertainty) provides both the prepared two-catchment MAT file and the XLSX descriptors. |
| Predictive uncertainty and spatial emulation | The [materials paper](https://doi.org/10.1038/s41524-022-00794-8) identifies the [SI data directory](https://github.com/uw-cmg/ML-error/tree/HEAD/SI) for its synthetic, diffusion, and perovskite datasets. A byte-range read of the [Technometrics supplement](https://doi.org/10.6084/m9.figshare.34994859.v1) verified that the ZIP contains `StormSurge.RData` and additional simulator inputs and outputs. |
| Randomized education | The [factorial rerandomization paper](https://doi.org/10.1214/18-AOS1790) identifies the Canadian Student Achievement and Retention Project; the [original STAR ZIP](https://economics.mit.edu/sites/default/files/publications/STARdatapost.zip) contains `STAR_public_use.dta`. The [regression-adjustment paper](https://escholarship.org/content/qt9327f9gj/qt9327f9gj.pdf#page=24) analyzes the separate [Opportunity Knocks trial](https://doi.org/10.7910/DVN/3LHKP0). Both links provide observed trial inputs, not reconstructed potential outcomes. |
| Adaptive design and factorial engineering examples | [NIST REMI](https://pages.nist.gov/remi/data/) provides the measured Fe-Co-Ni composition library used for adaptive acquisition replay. The [closed-loop experiment repository](https://github.com/Ablatif6c/llm-closed-loop-experiments/tree/main/section_3.1.2) contains saved petanque simulation run CSVs. The [vessel simulator deposit](https://dataverse.no/dataset.xhtml?persistentId=doi%3A10.18710%2FWYFMMP&version=2.0) lists two scenario ZIPs containing recorded human responses. The [shotcrete archive](https://researchdata.se/en/catalogue/dataset/2023-234) matches the paper's specimen IDs. The [DaKS machining deposit](https://daks.uni-kassel.de/entities/dataset/14ec53e8-1bf9-42d2-b653-5d54b3962364) lists the exact hardness and roughness CSV. |

Existing records for GPfit, DiceKriging/DiceOptim, hetGP, RobustCalibration, and Blocking for Sequential Political Experiments were not added again. Held leads included the ice-sheet emulator (code only, with data by request), the conformal-surrogate experiments (named external files returned 404 to this session), the Durham energy example (deposit timed out), adaptive treatment assignment (archive returned 403), the general interference replication (exact analyzed input was not established), and the Bayesian material-extrusion example (OSF inventory not reachable). The remaining bulk leads were not verified individually.

## Label Health

No official labels changed. Added `global sensitivity analysis` as an internal mid-level candidate, with explicit evidence from two records. It needs at least one more verified paper for the reuse threshold. Before promotion, confirm a defensible placement and seek methods papers that distinguish it from generic feature importance and causal sensitivity analysis. The Po basin paper's sensitivity outputs are documented separately from the input rasters verified here.

All **90 official labels** are active across **2,676 records**. The assessor found no unknown or underused labels, registry hierarchy issues, or unflagged topic-count violations. Twelve additions need label review. Factorial experimental design (+4) and spatial statistics (+3) gained the most. Nonempty label pairs rose from **1,147 to 1,148**, adding factorial design with treatment effect estimation. Triples rose from **2,632 to 2,634**. Two verified papers lack a fitting public topic, raising the total from 19 to 21. No duplicate-title groups or missing-parent assignments were introduced. The baseline still has four duplicate-title groups, 324 missing parent assignments across 314 records, and about 0.97 Jaccard overlap between survival analysis and survival models.
