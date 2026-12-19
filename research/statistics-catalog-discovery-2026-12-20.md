# Statistics catalog discovery: 2026-12-20

The first-stage title/DOI screen returned **667 raw results**, **586 distinct
results**, and **582 without an exact match** to baseline `b58e588`.
Counts cover publication and repository metadata, not individual file checks.

| Source | Raw results |
| --- | ---: |
| OpenAlex | 272 |
| DataCite | 120 |
| Harvard Dataverse | 86 |
| Figshare | 80 |
| Crossref journal feeds | 57 |
| arXiv statistics | 36 |
| OSF | 16 |

Queries focused on event histories, competing risks, degradation, and
statistical process control. Semantic Scholar and four Crossref feeds rate
limited the requests; the bulk Zenodo API denied access. Follow-up used
publisher statements and examples, R package files, UCI, Harvard Dataverse,
ICPSR, Mendeley Data, Zenodo record pages, and national and regional Dataverse
repositories. No third-party code was run.

## Accepted Records

**19 new papers with verified or clearly documented dataset sources**:
11 with accessible data files or archive headers checked, seven with public
data routes documented but file contents not checked, and one with a
documented author-request route. The records cover the linked data, which
may be an example rather than all input files needed to reproduce a paper.

| Paper | Dataset verification |
| --- | --- |
| [A Diffusion Network Event History Estimator](https://doi.org/10.1086/723804) | [Data](https://doi.org/10.7910/DVN/MH1VLZ): An anonymous range read exposed the ZIP directory and Stata inputs, including `boehmke2017.dta` and `boushey2016.dta`. |
| [State Lottery Adoptions as Policy Innovations: An Event History Analysis](https://doi.org/10.2307/1963526) | [Data](https://doi.org/10.7910/DVN/AICW6R): Both `APSRLOTT.DAT` and its tabular copy returned data bytes. |
| [Adoption of Merit-Based Student Grant Programs: An Event History Analysis](https://doi.org/10.3102/01623737028003259) | [Data](https://doi.org/10.7910/DVN/SJD5T9): The analysis and descriptive CSVs returned data bytes. |
| [Can impact assessments tame legislative drift? Event history analysis of modifications of laws across Europe](https://doi.org/10.1111/gove.12649) | [Data](https://doi.org/10.7910/DVN/JNLZUK): The publisher links the exact deposit; its monthly table returned data bytes. |
| [International Organizations “Going Public”? An Event History Analysis of Public Communication Reforms 1950–2015](https://doi.org/10.1093/isq/sqy025) | [Data](https://doi.org/10.7910/DVN/QF0HVV): The replication table returned data bytes. |
| [Systematically Dependent Competing Risks and Strategic Retirement](https://doi.org/10.1111/j.1540-5907.2009.00398.x) | [Data](https://doi.org/10.7910/DVN/QUKXI8): The empirical career table and a separate simulation R object returned data bytes. |
| [Flexible parametric estimation of duration and competing risk models](https://doi.org/10.1002/jae.3950050102) | [Data](https://doi.org/10.3886/ICPSR01024.v1): ICPSR identifies the public-use replication deposit. The paper provides aggregate weekly exit counts; the archive contents and anonymous download were not tested. |
| [Field-Failure Predictions Based on Failure-Time Data With Dynamic Covariate Information](https://doi.org/10.1080/00401706.2013.765324) | [Data](https://github.com/cran/SPREDA/tree/ac0af27e65cd6d477f6f0c18fdd978388dbc0e56/data): Both Product D2 R objects returned bytes. They contain data simulated from a model fitted to proprietary records. |
| [Nonparametric SPC: Solving complex industrial monitoring tasks with low computational cost](https://doi.org/10.1016/j.array.2026.100828) | [Data](https://github.com/CER-UFBA/npSPC/tree/fd811d572200770de4af41a3925df81a8eb80cb8/data): Both public R example objects returned bytes. Package documentation attributes them to Chakraborti and Graham's textbook; they are not the mining case-study measurements. |
| [Joint monitoring of location and scale for modern univariate processes](https://doi.org/10.1080/00224065.2024.2369078) | [Data](https://www.tandfonline.com/doi/abs/10.1080/00224065.2024.2369078): The journal names the Section 4 supplement and an author-request route. The supplement endpoint denied automated access. |
| [Nonparametric multivariate processes monitoring with guaranteed in-control performance for changes in location](https://doi.org/10.1016/j.cie.2022.107940) | [Data](https://archive.ics.uci.edu/dataset/186/wine+quality): The paper specifies the 4,898 white-wine records. The current UCI download returned a ZIP header. |
| [Degradation in parallel-connected lithium-ion battery packs under thermal gradients](https://doi.org/10.1038/s44172-023-00153-5) | [Data](https://doi.org/10.5281/zenodo.10207731): The article's Zenodo record lists the cycling and raw ZIPs. File contents were not inspected. |
| [The importance of degradation mode analysis in parameterising lifetime prediction models of lithium-ion battery degradation](https://doi.org/10.1038/s41467-025-57968-3) | [Data](https://doi.org/10.5281/zenodo.14995785): The article's Zenodo record lists separate experiment/simulation and source-data ZIPs. File contents were not inspected. |
| [Vibration, and temperature run-to-failure dataset of ball bearing for prognostics](https://doi.org/10.1016/j.dib.2024.110403) | [Data](https://data.mendeley.com/datasets/5hcdd3tdvb/6): The paper identifies the public Mendeley release and describes its hourly CSVs. Archive contents were not inspected. |
| [University of Ferrara run-to-failure vibration dataset of self-aligning double-row ball bearings](https://doi.org/10.1016/j.dib.2024.110620) | [Data](https://data.mendeley.com/datasets/htk59pp5wx/1): The paper names both public Mendeley releases, including [part 2](https://data.mendeley.com/datasets/zz8hpyx939/1), and describes the MATLAB files. Archive contents were not inspected. |
| [An ageing study of twenty 18650 lithium-ion Graphite/LFP cells in first and second life use](https://doi.org/10.1038/s41597-025-04712-7) | [Data](https://doi.org/10.57745/OLBXKT): The article and repository metadata identify the exact deposit and per-cell directories. Archive contents were not inspected. |
| [Lithium-Ion Battery Pack Cycling Dataset with CC-CV Charging and WLTP/Constant Discharge Profiles](https://doi.org/10.1038/s41597-025-06229-5) | [Data](https://doi.org/10.34810/data2395): The repository API lists unrestricted per-cycle Parquet files. File contents were not inspected. |
| [Joining forces or going solo? The political and economic dynamics of intermunicipal cooperation](https://doi.org/10.1017/s0143814x25100718) | [Data](https://doi.org/10.7910/DVN/2BFDUR): The publisher links the deposit. The archive lists model inputs and a codebook; the Table 3 R object returned bytes. |
| [Beyond the Hazard Ratio: Generating Expected Durations from the Cox Proportional Hazards Model](https://doi.org/10.1017/s000712341700045x) | [Data](https://github.com/cran/coxed/blob/master/data/martinvanberg.rda): The package's documented cabinet-formation R object returned bytes. |

Examples held or excluded: Lu and Meeker's fatigue-crack paper was already
cataloged with the package data; the Zorn deposit contained a PDF; the
Schoenfeld-residual archive exposed no reusable input data files in its ZIP
directory; and the price-duration replication package did not yield a
verifiable public input file during this run. The run did not fill the
50-record target because the remaining search hits were not fully verified,
already indexed, or did not expose a matching dataset.

## Label Health

- 2,858 records and 92 active labels. Additions most affect survival analysis
  and survival models (+10 each), time series analysis (+5), statistical
  process control (+3), and competing risks (+2). Eleven additions have
  fewer than three supported labels and are flagged for label review.
- The relabeler added panel data methods and its parent to the lottery
  adoption example. The catalog grew from 1,197 to 1,199 distinct pairs and
  from 2,783 to 2,784 distinct triples. No parent gaps were introduced. A separate record-level
  check found 313 older records with 323 missing direct parent assignments,
  22 topicless records, and 96.9% overlap (Jaccard) between survival analysis
  and survival models. These pre-existing issues were left unchanged.
- No new evidence or promotions for candidates. Selective inference
  (12 curated, 17 matches) still needs a boundary against fixed-family
  multiple testing and review of older assignments. Differential item
  functioning (10 curated, 12 matches) needs a decision on non-IRT placement.
  Simulation-based calibration (4 curated, 5 matches) needs a clearer
  boundary between checking posterior computation and checking model fit,
  including verified examples outside MCMC.
