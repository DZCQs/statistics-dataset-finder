# Statistics catalog discovery: 2026-12-13

## Discovery

The first-stage screen against `1f55533` collected **516 raw entries**
across publication indexes, journal feeds, and data repositories. The screen
deduplicated entries using normalized titles and identifiers, leaving
**471 distinct leads**, of which **437** had no exact catalog match.

| Source | Raw entries |
| --- | ---: |
| OpenAlex | 154 |
| Figshare | 98 |
| Crossref keyword search | 86 |
| DataCite | 75 |
| Harvard Dataverse | 43 |
| Crossref journal feeds | 40 |
| OSF | 20 |

Queries covered multiple imputation, nonignorable missing data, matrix
completion, sequential Monte Carlo, Bayesian computation, occupancy, and
nonresponse. Semantic Scholar and some Crossref requests returned HTTP 429.
Bulk Zenodo search returned HTTP 403, but some individual deposit lookups
worked. The initial screen did not download a data file for every lead.

## Added Records

| Paper | Dataset evidence and scope |
| --- | --- |
| [Arel-Bundock and Pelc, imputation for regression estimates](https://doi.org/10.1017/pan.2017.43) | The [Dataverse deposit](https://doi.org/10.7910/DVN/S9G9XS) supplies the original-format Stata table. The checked replication script reads the same file and selects the pre-imputation rows with `imp == 0`. The file header confirmed Stata format. |
| [Li et al., nonignorable turnout nonresponse](https://doi.org/10.1017/pan.2026.10035) | The [Dataverse ZIP](https://doi.org/10.7910/DVN/TNABTF) contains the identified 2020 ANES follow-up CSV, validation tables, tabulation workbooks, and scripts. |
| [Lall and Robinson, MIDAS](https://doi.org/10.18637/jss.v107.i09) | Section 4 reads the formatted [CCES table](https://github.com/MIDASverse/rMIDAS/blob/f11dc0b3e20bad39a67f79e8f365f03a02ae5a67/examples/cces_jss_format.csv). The versioned CSV header matches the prepared inputs described in the paper. |
| [Grund, Ludtke, and Robitzsch, mdmb](https://doi.org/10.3758/s13428-020-01530-0) | The empirical section identifies the [ICPSR MIDUS 2 diary study](https://doi.org/10.3886/ICPSR26841.v2). The authors' [OSF preparation script](https://osf.io/download/4wnxm/) reads the exact study object `da26841.0001`, then recodes and centers variables. The link leads to the documented public-use source, not a prepared extract. |
| [Grund, Ludtke, and Robitzsch, adjusted group means](https://doi.org/10.3758/s13428-025-02915-9) | The paper names [OSF project mpfzu](https://osf.io/mpfzu/). The project README and the [downloadable worked-example CSV](https://osf.io/download/78auj/) identify a simulation with 250 groups of 10 observations and missing values in two variables. |
| [Dai et al., sequential Monte Carlo](https://doi.org/10.1080/01621459.2022.2087659) | The authors' [preprocessing script](https://github.com/pierrejacob/smcsamplers/blob/master/inst/logistic/covtype_process.R) names the university-hosted [binary forest-cover input](https://www.csie.ntu.edu.tw/~cjlin/libsvmtools/datasets/binary/covtype.libsvm.binary.scale.bz2) for Section 5.1 only. |
| [McCartan and Imai, spatial partition sampling](https://doi.org/10.1214/23-AOAS1763) | The [Dataverse deposit](https://doi.org/10.7910/DVN/O38OCG) lists unrestricted map and precinct-cluster inputs, plus enumerated state and grid maps for comparisons. |
| [Qian, correlated ABC sampling](https://doi.org/10.1080/10618600.2026.2705296) | The [versioned supplement](https://doi.org/10.6084/m9.figshare.33008467.v2) includes `RatGrowth.xlsx`. The checked workbook contains repeated growth measurements. Separate result workbooks do not provide complete posterior chains. |
| [Carrigan et al., longitudinal imputation](https://doi.org/10.18637/jss.v019.i07) | The [JSS attachment](https://www.jstatsoft.org/article/download/v019i07/1593) returns the repeated interview table used in the empirical worked example, not the separate Australian women's health dataset used elsewhere. |
| [Yao and Domke, discriminative calibration](https://proceedings.nips.cc/paper_files/paper/2023/file/7103cd82de95a7b30983fcf74ba499ac-Paper-Conference.pdf#page=9) | Section 5 calibrates normalizing-flow posteriors fit to simulated galaxy clustering summaries. The [versioned repository](https://github.com/yao-yl/DiscCalibration/tree/d8f9df8c60c1e10340bd00734c6499a31bbcd773/data) provides `galaxy.npz.zip`; the authors' loader identifies the file as a subsampled release. |
| [MacKenzie et al., single-season occupancy](https://doi.org/10.1890/0012-9658%282002%29083%5B2248%3AESORWD%5D2.0.CO%3B2) | The [ESA data supplement](https://esapubs.org/archive/ecol/E083/041/suppl-1.htm) provides the repeated-visit matrices and covariates. The checked example has 29 sites and distinguishes a surveyed nondetection from a missed visit. |
| [Kendall et al., occupancy with staggered arrival and departure](https://doi.org/10.1890/12-1720.1) | The [ESA data supplement](https://esapubs.org/archive/ecol/E094/053/suppl-1.php) separates empirical and simulated inputs. The checked 2005 field table has 33 sites and four visits. |
| [Fidino et al., dynamic multispecies occupancy](https://doi.org/10.1111/2041-210X.13117) | The [author repository](https://github.com/mfidino/dcom/tree/master/data) supplies detection and covariate CSVs. Headers and row counts match the repository dictionary for 103 analyzed sites. |

Added **13 papers** with verified dataset sources. Twelve have open resources;
the ICPSR record is marked `open-link` because verification used the public-use
documentation. The strict screen held out code-only or results-only releases,
papers with prior catalog matches, and deposits for which the paper citation
or exact analysis inputs remained unresolved. Two Dryad occupancy downloads
returned HTTP 403 in this environment. One other paper identified a publisher
supplement but file access was not confirmed. These access checks do not imply
that the files are unavailable to other readers. No third-party analysis code
was run.

## Label Health

Promoted `occupancy models` from the internal candidate list to a low-level
child of `latent variable models`. The data for MacKenzie et al. and Kendall
et al. establish likelihood-based reuse alongside Bayesian examples. An
occupancy model estimates the unobserved state of presence or absence
separately from the observation process. A model can require this distinction
even when false detections are excluded; neither a generic measurement-error
label nor a Bayesian label captures the whole search scope. Abundance-only
and capture-only applications do not meet this definition.

Assigned the label and its parent to three new and four existing records.
The `spOccupancy` paper record now separates its 2022 spatial examples from
later multi-season package documentation. No internal candidates remain.
Missing data gained six records; multiple imputation, Bayesian inference, and
multilevel modeling each gained five. Five added papers remain flagged for
label review. The new occupancy assignments include the parent manually;
the current relabeler does not infer that parent from the child tag.

The relabeler added one multilevel modeling topic to the correlated ABC paper.
The assessor reported all **92 labels active across 2,723 records**, with no
registry hierarchy issues, unknown topics, underused labels, or unflagged
label-count violations. An additional direct-parent audit found 323 omissions
in 313 older records, down from 324 in 314, and none in the new or edited
records. Twenty older records still have no topics, and four normalized
duplicate-title groups are unchanged. Nonempty exact intersections increased
from 1,157 to 1,170 pairs and from 2,652 to 2,684 triples. The survival analysis
and survival models topics still overlap strongly (Jaccard 0.970).
