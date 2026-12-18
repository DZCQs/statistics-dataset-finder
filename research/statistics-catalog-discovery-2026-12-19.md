# Statistics catalog discovery: 2026-12-19

## Discovery

The first-stage screen returned **768 raw results**, **701 distinct
results**, and **676 without an exact match** against the catalog at
`bdba1d6`. The raw pool contains publications and repository deposits.
Counts reflect title/DOI screening, not manual verification of each hit.

| Source group | Raw results |
| --- | ---: |
| OpenAlex | 272 |
| DataCite | 125 |
| Crossref journal feeds | 100 |
| Harvard Dataverse | 88 |
| Figshare | 80 |
| OSF | 63 |
| arXiv statistics categories | 40 |

Queries covered sparse regression, missing data, measurement error, item
response models, high-dimensional covariance, and posterior calibration.
Semantic Scholar and two Crossref feeds returned HTTP 429; the bulk Zenodo
query returned HTTP 403. Follow-up used publisher supplements, author
repositories, R packages and their documentation, INVALSI, UCI, and Kaggle.
No third-party code was run.

## Verified Sources

**23 new paper records:** 22 with open data sources and one with
documented credentialed access. Some links cover one experiment, a worked
example, or upstream data rather than every file required for replication.

| Paper | Dataset and verification |
| --- | --- |
| [Liang et al., subbagging](https://doi.org/10.1080/10618600.2026.2776093) | [Data](https://doi.org/10.6084/m9.figshare.35281027.v1): Publisher archive README identifies the analysis data; a ranged ZIP directory check located `Cleaned data.csv`. This resolves the source mismatch held in the previous run. |
| [Rüter and Schienle, panel variable selection](https://doi.org/10.1093/jrsssa/qnae144) | [Data](https://github.com/lottarueter/aMIRL/tree/14bebb93f31da9d386556eca07a91c52f9986e00/data-files): The authors document MIX Market as the source and publish the processed institution panel. Its plausibility-filtered XLSX returned data bytes. |
| [Iqbal et al., spike-and-slab sample selection](https://doi.org/10.1007/s00180-026-01745-3) | [Data](https://github.com/cran/sampleSelection/blob/5115e01a03d09a46ac1b92813c785c5799b4d654/data/RandHIE.rda): The RAND script names `RandHIE`; the package file returned a binary header. This link covers the RAND example. |
| [Iparragirre et al., weighted LASSO](https://doi.org/10.1002/sta4.578) | [Data](https://github.com/aiparragirre/wlasso/blob/2611854d57d801c6f1590ce5a7543f703f41abce/wlasso/data/simdata_lasso_binomial.rda): The public `wlasso` simulated binomial example returned a compressed R-data header. |
| [Liu and Fang, spatial selection with missingness](https://doi.org/10.1007/s00362-026-01808-z) | [Data](https://github.com/cran/spData/blob/master/data/boston.rda): the publisher’s supplement identifies the two `spData` objects used in the applications; the package binary returned data. |
| [Bollen et al., Bayes-factor approximations](https://doi.org/10.1177/0049124112452393) | [Data](https://doi.org/10.7910/DVN/WGBZKE): Dataverse ZIP lists the historical regression input `uscrime.csv` and a separate result table. |
| [Lipps and Schraff, subnational preferences](https://doi.org/10.1017/psrm.2019.38) | [Data](https://doi.org/10.7910/DVN/RHAXDD): A validation survey table returned data; the deposit also lists Eurobarometer extracts. |
| [Koeser and LeBlanc, historical missing records](https://doi.org/10.22148/001c.116926) | [Data](https://doi.org/10.7910/DVN/IFSAMY): The lending-library catalog table returned data. The deposit distinguishes source tables from generated predictions. |
| [Portela et al., schooling measurement error](https://doi.org/10.1111/j.1467-9442.2010.01613.x) | [Data](https://doi.org/10.7910/DVN/ROTAY4): The linked country-level regression table returned its header. |
| [Atsusaka and Kim, ranking-question error](https://doi.org/10.1017/pan.2024.33) | [Data](https://doi.org/10.7910/DVN/UCTXEF): The journal links the nested archive, which lists raw survey data and prepared R objects. |
| [Clayton et al., conjoint measurement error](https://doi.org/10.1111/ajps.70076) | [Data](https://doi.org/10.7910/DVN/NJ0XCI): The journal links a verified replication archive. A public repeated-choice survey file returned bytes. |
| [Perry et al., score thinning](https://arxiv.org/abs/2601.13514) | [Data](https://github.com/rflperry/m_estimation_SI/tree/eddd5e32cf98acbde2c2b1711e144a7ca8b9a16c/data): Both Glasgow friendship data files returned bytes. The authors document the example in the same repository. |
| [Le Duy and Takeuchi, conditional selective inference](https://www.jmlr.org/papers/v23/21-0494.html) | [Data](https://hastie.su.domains/ElemStatLearn/datasets/prostate.data): The paper names the prostate application; the upstream table returned the study’s regression columns. |
| [Liu and Panigrahi, distributed selective inference](https://www.jmlr.org/papers/v26/23-0309.html) | [Data](https://www.kaggle.com/competitions/widsdatathon2021/data): the paper links the WiDS release. Download requires a Kaggle account and competition terms; the exact extracts were not verified. |
| [Torrecilla et al., functional variable selection](https://doi.org/10.1007/s11222-026-11037-x) | [Data](https://github.com/GAA-UAM/RMH_experiments/tree/e362b07db410ce5f2b08cf81ac6e295d96b8ab1a/src/datasets/data): The authors’ experimental data directory served the wheat MATLAB file. |
| [Bacci et al., knockoffs with missing predictors](https://doi.org/10.1017/psy.2026.10109) | [Data](https://serviziostatistico.invalsi.it/en/invalsi_ss_data/microdati-campione-g05-2022-23/): The source lists the exact year, grade, and subject. The questionnaire CSV returned data. The source link is not the assembled matrix. |
| [Bollmann et al., partial-credit item trees](https://doi.org/10.1177/0013164417722179) | [Data](https://github.com/cran/DIFtree/blob/a1dfeb6c9e89a078c543da504698939992578700/data/data_sim_PCM.rda): The package documents `data_sim_PCM` and the compressed R object returned bytes. This is one simulated sample. |
| [Hohensinn, pcIRT](https://doi.org/10.18637/jss.v084.c02) | [Data](https://github.com/cran/pcIRT/blob/0286043f7f87c84c7645e7eaf8be9198af5e2797/data/reason.rda): The package documents and serves `reason.test`, the reasoning-task example named in the paper. |
| [Zheng et al., exponential-family robust PCA](https://doi.org/10.1002/sam.11670) | [Data](https://github.com/Xiaojzheng/ERPCA/blob/main/reduced_defect2.jpg): The publisher-linked steel example returned a JPEG header. It is one image, not the full corpus. |
| [Serneels, robust twoblock reduction](https://doi.org/10.1002/cem.70195) | [Data](https://github.com/SvenSerneels/twoblock/blob/b3d71e49b84b2ff1178ab985f8cf30ec3bedb1ff/data/gas_turbine.csv): The paper identifies the UCI source and the Python package copy; the package CSV returned data. |
| [Ma et al., robust multivariate time series clustering](https://doi.org/10.1007/s00357-026-09536-7) | [Data](https://archive.ics.uci.edu/ml/machine-learning-databases/JapaneseVowels-mld/JapaneseVowels.html): UCI returned the original Japanese Vowels test sequences. The paper uses the documented length-29 package representation. |
| [Van der Loo and De Jonge, validation rules](https://doi.org/10.18637/jss.v097.i10) | [Data](https://github.com/cran/validate/blob/a1b9fdc25f59ec742995708bc2618d807dea147a/data/retailers.csv.gz): The documented `retailers` example returned a gzip header. |
| [Wickham, tidy data](https://doi.org/10.18637/jss.v059.i10) | [Data](https://github.com/hadley/tidy-data/blob/master/data/billboard.csv): The author’s exact `billboard.csv` input returned data. |

The [galaxy calibration paper](https://proceedings.nips.cc/paper_files/paper/2023/hash/7103cd82de95a7b30983fcf74ba499ac-Abstract-Conference.html)
was already in the catalog. Its [saved NPZ archive](https://github.com/yao-yl/DiscCalibration/blob/d8f9df8c60c1e10340bd00734c6499a31bbcd773/data/galaxy.npz.zip)
returned a ZIP header during candidate-label review. Other sources were held
when a supplement contained only code or a PDF, when no dataset could be
matched confidently, or when a deposit duplicated an indexed publication.

## Label Health

- The official registry remains at 92 active labels. Nine additions use
  fewer than three supported labels and are marked for label review.
  Two of those are data preparation examples with no fitting official topic.
- Selective inference gained three curated items (12 curated, 17 assessor
  matches). Before promotion, resolve its distinction from fixed-family
  multiplicity and audit historical assignments. Three narrow per-record
  relabeling exceptions preserve the reviewed assignments: two remove
  unrelated multiple-testing matches, and one removes a generic M-estimator
  match for robust statistics.
- Differential item functioning gained the partial-credit tree example
  (10 curated, 12 matches). Placement for non-IRT score-based methods
  remains unresolved.
- Simulation-based calibration gained the reverified galaxy example from
  the existing review pool (4 curated, 5 matches). The classifier variant
  supplies evidence for amortized approximate posterior checking; the
  boundary with adjacent diagnostics still needs review. No candidates
  were promoted.
- Pairs increased from 1,191 to 1,197 and triples from 2,750 to 2,783.
  No new duplicate titles or missing direct parents were introduced.
  The catalog has 313 historical records without a direct parent tag,
  22 topicless records, four normalized-title duplicate groups, and
  96.9% Jaccard overlap between the two survival labels.
