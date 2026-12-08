# Statistics catalog discovery: 2026-12-09

## Discovery

The first-stage screen against `9817309` collected **540 raw entries**, found **460 distinct leads**, and identified **450** without an exact catalog title or DOI match. Entries include papers and data-repository items; this count does not imply individual source verification.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 132 |
| Crossref keyword search | 100 |
| Crossref journal feeds | 92 |
| Figshare | 84 |
| DataCite | 76 |
| Harvard Dataverse | 56 |

Queries covered functional and irregular time series, frequency-domain analysis, mixed-frequency nowcasting, long memory, and statistical network models. Four journal feeds responded. One Crossref keyword query and two journal feeds were rate-limited, and Zenodo search returned HTTP 403. The targeted pass also used original journal articles, arXiv, CRAN and JSS package resources, provider documentation, and author repositories.

**19 new records** had a verified data source. Seventeen link to open archives, files, or package objects, and two link to documented open upstream data pages. Citation counts came from exact paper DOI matches in Crossref. No external research code was executed. Existing papers including RobPer, TrendLSW, Multitaper.jl, Graphical Principal Component Analysis of Multivariate Functional Time Series, `latentnet`, and `missSBM` were not added again. Other leads were held, including the Eurovision latent-space article (prepared voting matrices not verified), the congressional cosponsorship analysis (prepared panel not confirmed), the joint household-contact comparison (exact paired release not verified), the original `ftsa` paper (the 2013 package archive did not contain the two named example objects), and the long-memory LM-test Figshare lead (README only). Further papers remain in the screened pool without individual verification.

## Source Verification

| Application | Primary evidence |
| --- | --- |
| Functional periodograms and forecasting | The [periodogram supplement](https://doi.org/10.6084/m9.figshare.19686442.v1) contains `data_and_code/pm10.RData`; the paper fills gaps before constructing curves. The [documented Graz `ftsa` object](https://search.r-project.org/CRAN/refmans/ftsa/html/pm_10_GR.html) cites both forecasting papers. [Aue et al.](https://cireqmontreal.com/wp-content/uploads/2016/04/AuePaper1.pdf#page=12) excluded New Year's week and used 175 centered, smoothed curves. [Shang](https://arxiv.org/pdf/1608.07029#page=14) used 182 square-root-transformed daily curves and updated forecasts as new measurements arrived. |
| Spectra of financial and astronomical series | The [wavScalogram article](https://journal.r-project.org/articles/RJ-2022-031/#windowed-scalogram-difference-and-clustering) loads the [bundled country interest rates](https://github.com/cran/TSclust/blob/HEAD/data/interest.rates.RData). The [quantspec vignette](https://cran.r-project.org/web/packages/quantspec/vignettes/quantspec.pdf) uses the [packaged S&P 500 observations](https://github.com/cran/quantspec/blob/HEAD/data/sp500.rdata). VanderPlas's [author repository](https://github.com/jakevdp/PracticalLombScargle/tree/HEAD/figures) contains the two named LINEAR light-curve CSVs. The Patil et al. example uses [Kepler-91](https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-91), KIC 8219268. The [mission archive](https://archive.stsci.edu/missions/kepler/lightcurves/0082/008219268/) served a FITS file for that target; those data are the upstream photometry. The [period-estimation archive](https://doi.org/10.6084/m9.figshare.12805082.v2) lists the public ZIP linked by the Tackenberg–Hughey paper. |
| Mixed-frequency nowcasting | The [JSS replication script](https://www.jstatsoft.org/article/download/v072i04/3300) loads `USqgdp` and `USpayems`, which the [midasr package distributes](https://github.com/cran/midasr/tree/HEAD/data). The [Philadelphia Fed real output vintages](https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/routput) are an upstream input named by Chan et al.; [ALFRED GDP vintages](https://alfred.stlouisfed.org/series?seid=GDPC1) provide an input to the steady-state-prior model. Neither provider page contains the authors' assembled predictor panel. |
| Observed random graphs | Hunter's mutual collaboration example uses the [36-partner Lazega network](https://search.r-project.org/CRAN/refmans/sand/html/lazega.html). Krivitsky's valued model uses [Zachary interaction counts](https://search.r-project.org/CRAN/refmans/ergm.count/html/zach.html), rather than the commonly used binary graph. The [Knecht package object](https://search.r-project.org/CRAN/refmans/btergm/html/knecht.html) has the four friendship waves used in the btergm paper. The [household replication vignette](https://cran.r-project.org/web/packages/ergm.multi/vignettes/Goeyvaerts_reproduction.html) specifies the subset of packaged contact networks fitted in the article. |
| Latent position models | Hoff et al. use [Florentine marriage ties](https://search.r-project.org/CRAN/refmans/ergm/html/florentine.html), distinct from the business layer. The [Newcomb friendship ranks](https://cran.r-project.org/web/packages/manynet/refman/manynet.html#ison_fraternity) supply 15 observed waves. The [Aarhus provider's files](https://github.com/CoMuNeLab/CS-Aarhus/tree/main/Dataset) contain five relation layers; the check did not establish availability of paper-specific job-role annotations. [Krackhardt advice reports](https://stocnet.github.io/manynet/reference/ison_hightech.html) include the reporter role; they are the inputs to the perception model, rather than its fitted consensus network. |

## Label Health

Promoted `statistical network models` from internal candidate to high-level official label. Eight newly verified papers provide distinct observed networks for exponential random graph and latent position models, on top of three existing observed block-model datasets. The label covers 16 records. The statistical target is the tie between nodes; a conditional-independence graph estimated from tabular measurements remains under `graphical models`.

The parent supports three distinct search scopes. None of the scopes was activated as a separate filter in this run, and no internal candidates remain.

| Potential child group | Distinct modeling target and evidence |
| --- | --- |
| Exponential random graph models | Use network statistics to model ties jointly: Lazega collaborations, Zachary counts, Knecht friendships, and household contacts. |
| Stochastic block models | Model tie distributions by node group: SocioPatterns classroom contacts, GREMLINS ecological interactions, and French political blog links. |
| Latent position models | Model ties using unobserved positions that determine affinity: Florentine marriages, Newcomb ranks, Aarhus workplace ties, and Krackhardt advice reports. |

Added `spectral time series analysis` as a mid-level child of `time series analysis`. Six new records and three existing records use it. Fourier or wavelet preprocessing alone is outside the label. Apart from these two labels, `time series analysis` (+11), `bayesian inference` (+6), and `time series forecasting` (+5) gained the most.

The full catalog has **2,661 records** and **90 active official labels**. The relabeler and assessor found no unknown or underused labels or registry hierarchy errors. Seven additions are flagged for label review. Nonempty label pairs rose from **1,126 to 1,147** and triples from **2,596 to 2,632**; the new network label intersects with Bayesian inference on eight records. The supplemental audit found no new missing parent assignments or duplicate-title groups. The baseline 324 missing direct-parent assignments across 314 records and four duplicate-title groups remain. Records without a public topic fell from 20 to 19. The survival-label overlap remains at about 0.97 Jaccard similarity.
