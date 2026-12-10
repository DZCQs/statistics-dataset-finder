# Statistics catalog discovery: 2026-12-11

## Discovery

The first-stage screen against `3a3eddb` collected **519 raw entries**,
including papers and repository records. Deduplication left **447 distinct
leads**, of which **411** had no exact catalog title or DOI match. These are
screening counts, not file-level verification counts.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 132 |
| Crossref keyword search | 88 |
| Figshare | 84 |
| Crossref journal feeds | 80 |
| DataCite | 60 |
| Harvard Dataverse | 53 |
| OSF | 22 |

Queries emphasized sensitivity methods, emulation, weak instruments, panel
inference, and quasi-experiments. Two Crossref keyword searches and two journal
feed calls were rate-limited. Verification used paper sections and supplements,
file inventories and selected files from author and university repositories,
Zenodo, Harvard Dataverse, DaRUS, the Philadelphia Fed, and TensorFlow Datasets.
**13 new papers** had a clear dataset source and were added: **12 open**
and **one documented download through a package**. No author research code was
executed. Citation counts came from Crossref for journal articles and OpenAlex
for the arXiv preprint.

## Source Verification

| Paper | Dataset evidence and scope |
| --- | --- |
| Ding et al., distance-based sensitivity | The [package paper](https://doi.org/10.5334/jors.697) explains K-medoids, bootstrap reference distances, and the reservoir example. The [archived data directory](https://github.com/Stanford-Mineral-X/DGSA/tree/v1.0.0/data) contains the parameter and response-distance matrices, not the underlying response trajectories. |
| Azzini and Rosati, analytic reference cases | The [open data article](https://pmc.ncbi.nlm.nih.gov/articles/PMC8989694/) supplies 17 analytic test functions and reference Sobol quantities in its tables and text. |
| Ruan et al., surrogate-assisted porous flow | The [preprint](https://arxiv.org/abs/2602.21448) and [DaRUS deposit](https://doi.org/10.18419/DARUS-5251) match. The deposit provides Monte Carlo and Sobol input samples; its README describes the ZIPs as post-processed pressure and velocity summaries and sensitivity indices, not individual solver responses. |
| Ryan et al., atmospheric emulation | The [paper](https://doi.org/10.5194/gmd-11-3131-2018) lists separate code and data DOIs. The [data deposit](https://doi.org/10.5281/zenodo.1038670) contains model inputs, outputs, emulator predictions, and sensitivity indices with and without PCA. |
| Mai et al., hydrologic processes | The [paper](https://doi.org/10.1038/s41467-022-28010-7) links the [versioned repository](https://github.com/julemai/xSSA-North-America/tree/v1.0), which lists basin metadata, an analysis table of sensitivity estimates and basin properties, and example forcing and streamflow series. The example series do not cover every study basin. |
| Sadeghi and Matwin, image-input sensitivity | The [data statement](https://link.springer.com/article/10.1007/s44248-025-00067-x) points directly to [TensorFlow's MNIST loader and dataset documentation](https://www.tensorflow.org/datasets/catalog/mnist). The separate author repository does not provide the perturbation results. |
| Crusenberry et al., finite-element examples | The [article](https://doi.org/10.1017/dce.2023.23) links the [Dataverse record](https://doi.org/10.7910/DVN/G0MSLB). The deposit lists `Case2_DCB_1500_Input.tab` and `Case2_DCB_1500_Output.tab` as unrestricted input and output tables. |
| Staiger and Stock, weak instruments | Section 7 and Table II of the [paper](https://scholar.harvard.edu/files/stock/files/instrumental_variables_regression_with_weak_instruments.pdf) specify two 1980 Census schooling and earnings cohorts. The [MIT author archive](https://economics.mit.edu/people/faculty/josh-angrist/angrist-data-archive) provides both cohorts and covariates in [QOB.rar](https://economics.mit.edu/sites/default/files/inline-files/QOB.rar). |
| Pustejovsky and Tipton, cluster-robust tests | Sections 5.1 and 5.2 of the [author copy](https://arxiv.org/pdf/1601.01981) identify the drinking-age panel and the school achievement-award trial. Both named RData files are in [clubSandwich](https://github.com/jepusto/clubSandwich/tree/main/data); the files are broader than the empirical analysis subsets. |
| Aaskoven, municipal threshold | Table 3 and Figure 3 of the [paper](https://doi.org/10.1017/psrm.2019.27) use Italian municipal data. The [author's repository](https://github.com/Lasseaaskoven/Replication-fiscal-rules-turnout) includes the Stata file read by the Italian analysis scripts. |
| Clements, inflation forecasts | Appendix B of the [paper](https://doi.org/10.1002/for.3169) identifies [CPI](https://www.philadelphiafed.org/surveys-and-data/cpi-spf) and [unemployment forecasts](https://www.philadelphiafed.org/surveys-and-data/unemp), and real-time [CPI](https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/cpi) and [unemployment vintages](https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/ruc). Anonymous download checks succeeded for the four workbooks. They are live inputs, not a frozen replication dataset. |
| de Chaisemartin and D'Haultfoeuille, multiple treatments | The [paper](https://doi.org/10.1016/j.jeconom.2023.105480) reanalyzes Hotz and Xiao's Table 11. The [application repository](https://github.com/Credible-Answers/ApplicationData#hotz-and-xiao-2011) provides `Hotz_cleaned.dta` for that analysis, not every data file from the original study. |
| Kilian, structural oil-market VAR | Section II.A of the [paper](https://doi.org/10.1257/aer.99.3.1053) documents the three monthly model series. The [Wisconsin archive](https://users.ssc.wisc.edu/~behansen/econometrics/) includes the original three series in text, XLSX, and Stata formats; the text file contains 419 transformed observations starting in February 1973. |

Held leads include the economic-model sensitivity paper by Harenberg et al.
(accessible supplement, but no verified model-output file), the discrepancy
methods paper by Puy et al. and the Newman et al. workflow comparison (no exact
saved data matched), and the Fontana et al. functional-output paper (verifiable
upstream supplement, but no accessible copy of the precise emissions curves
verified). The fiscal-outcome archive for Grembi et al. returned HTTP 403; its
original outcomes are not the turnout data in Aaskoven's public files. Other
held leads lacked a verified copy of the named dataset or were duplicates.

## Label Health

Promoted `global sensitivity analysis` to an official **mid-level root**.
Seven new records plus two previously cataloged candidates support it across
analytic benchmarks, distance-based estimation, screening across a defined
input space, and surrogate-based sensitivity analysis. No existing label
contains that scope: experimental design chooses runs and variable selection
selects predictors, while global sensitivity analysis uses a specified input
space or distribution to attribute variation in model outputs. No broader
uncertainty-quantification label was proposed or promoted. The remaining
candidate list is empty.

The [Manzoni paper](https://doi.org/10.5194/hess-28-2661-2024) applies Morris
screening to the groundwater model. The catalog retains the verified
[model-input directory](https://github.com/manzoniandrea/Large-scaleGWFlow/tree/v1.0.6/code/ogs6hetPermAquiferLim13-19)
as the primary dataset link. The paper points to a separate
[results archive](https://doi.org/10.5281/zenodo.10664413), whose metadata
resolved but whose file inventory could not be reconfirmed in this run.

All **91 official labels** are active across **2,689 records**. The assessor
found no registry hierarchy issues, underused or unknown labels, or unflagged
label-count violations. Seven new records have fewer than three supported
labels and are flagged for label review. The number of records with no labels
fell from 21 to 20 after labeling the existing energy-system paper.

Nonempty label pairs rose from **1,148 to 1,153** and triples from **2,634 to
2,640**. The new sensitivity label intersects with clustering, resampling
methods, dimension reduction, high-dimensional statistics, and spatial
statistics. Causal inference gained four papers; panel data methods,
longitudinal data analysis, treatment effect estimation, and
quasi-experimental designs each gained three.

The run introduced no duplicate-title groups or missing-parent assignments.
The catalog still has four pre-existing normalized duplicate-title groups,
324 missing direct-parent assignments across 314 existing records, and about
0.97 Jaccard overlap between `survival analysis` and `survival models`.
