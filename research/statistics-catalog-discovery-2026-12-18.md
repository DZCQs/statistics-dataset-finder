# Statistics catalog discovery: 2026-12-18

## Discovery

The first-stage screen returned **730 raw results**, **667 distinct
results**, and **618 without an exact match** against the catalog at
`6a35df7`. The pool includes paper metadata and repository deposits;
deduplication compared normalized titles and DOI strings. These counts are
for the automated first stage, not the number of manually verified papers.

| Source group | Raw results |
| --- | ---: |
| OpenAlex | 240 |
| Harvard Dataverse | 114 |
| Crossref journal feeds | 110 |
| DataCite | 84 |
| Crossref keyword searches | 72 |
| Figshare | 72 |
| OSF | 38 |

The search covered randomized and factorial field experiments, cluster
trials, regression discontinuity, difference-in-differences, spatial
sampling, and geostatistics. Semantic Scholar and some Crossref requests
returned HTTP 429; bulk Zenodo search returned 403. Focused follow-up used
publisher pages, arXiv, OpenICPSR, EnviDat, Zenodo records, author repositories,
agridat documentation, and Census Bureau files. No external code was run.

## Verified Sources

**23 papers added:** 21 with data-file access verified and two with
documented access to the same OpenICPSR archive.

| Paper | Dataset and verification |
| --- | --- |
| [Aklin et al., off-grid solar](https://doi.org/10.1126/sciadv.1602153) | [Dataverse](https://doi.org/10.7910/DVN/QXKPHH): final trial table and census files returned data. |
| [Scartascini and Zamora, public-record requests](https://doi.org/10.1016/j.worlddev.2026.107403) | [Dataverse](https://doi.org/10.7910/DVN/CTL5RP): original and final analysis tables returned data. |
| [Dueri et al., wheat sowing date and density](https://doi.org/10.1093/jxb/erac221) | [Dataverse](https://doi.org/10.7910/DVN/XA4VA2): field-observation workbook returned an XLSX header. |
| [Bragança et al., agricultural extension](https://doi.org/10.1073/pnas.2114913119) | [Dataverse](https://doi.org/10.7910/DVN/TVXT5Y): producer and study tables returned data. |
| [Loewen and MacKenzie, service representation](https://doi.org/10.1017/xps.2018.21) | [Dataverse](https://doi.org/10.7910/DVN/KROGFV): public Stata file; the deposit documents redactions. |
| [Persson et al., classroom field experiment](https://doi.org/10.1017/xps.2019.29) | [Dataverse](https://doi.org/10.7910/DVN/UMRAM7): outcome and grades tables returned data. |
| [Ingham and Levin, deliberative minipublics](https://doi.org/10.1177/1065912918755508) | [Dataverse](https://doi.org/10.7910/DVN/HL8HCA): study's survey experiment table returned data. |
| [Aguilar et al., matched forest carbon](https://doi.org/10.1038/s41598-022-23870-x) | [Dataverse](https://doi.org/10.7910/DVN/IHTZYC): both matched CSV examples returned data. |
| [Krueger et al., ESG disclosure](https://doi.org/10.1111/1475-679X.12548) | [Dataverse](https://doi.org/10.7910/DVN/TKARK0) copy of the [paper-linked OSF workbook](https://osf.io/syn8t/) returned an XLSX header. The link covers policy timing, not the liquidity panel. |
| [Brugarolas and Miller, poll-release cutoff](https://doi.org/10.1017/pan.2020.50) | [Dataverse](https://doi.org/10.7910/DVN/LBEWBR): two analysis windows returned data. |
| [Leigh, gubernatorial partisanship](https://doi.org/10.1016/j.ejpoleco.2007.06.003) | [Dataverse](https://doi.org/10.7910/DVN/JPDQ5P): the state panel table returned data. |
| [Holbein and Rangel, compulsory voting](https://doi.org/10.1086/707859) | [Dataverse](https://doi.org/10.7910/DVN/N4RK1D): the public Brazil table returned data. The US ACT inputs are not in the deposit. |
| [Marshall, close-election designs](https://doi.org/10.1111/ajps.12741) | [Dataverse](https://doi.org/10.7910/DVN/4MZQYH): the Table 1 literature coding table returned data. |
| [Mitts, community bank deregistration](https://doi.org/10.2139/ssrn.2233502) | [Dataverse](https://doi.org/10.7910/DVN/Q2OHRH): bank records returned CSV data. |
| [Glynn and Kashin, front-door DiD](https://doi.org/10.1111/ajps.12311) | [Dataverse](https://doi.org/10.7910/DVN/XZFHCP): verified JTPA table; the archive README lists processed Florida voting transition counts, not raw voter records. |
| [Li and Strezhnev, pre-trends in imputation DiD](https://doi.org/10.1017/pan.2026.10074) | [Dataverse](https://doi.org/10.7910/DVN/NSBY2L): verified city-level appendix table and county-level analysis RDS. |
| [Jung et al., clustered standardized effects](https://doi.org/10.1111/bmsp.70062) and [Duflo et al., original tracking trial](https://doi.org/10.1257/aer.101.5.1739) | The [OpenICPSR data folder](https://www.openicpsr.org/openicpsr/project/112446/version/V1/view?path=%2Fopenicpsr%2F112446%2Ffcr%3Aversions%2FV1%2Fdata&type=folder) lists the exact Stata file named by Jung et al. and additional attendance files. The listing was verified, not the download bytes. |
| [Ecker et al., first-stage biodiversity sample](https://doi.org/10.1007/s10661-023-11618-7) | [EnviDat](https://www.envidat.ch/dataset/0b303fb7-17fc-4910-af8f-dbee54c0d093): verified grid-cell sampling frame, not field observations. |
| [Van Wilgenburg et al., boreal bird sample allocation](https://doi.org/10.1371/journal.pone.0234494) | [PLoS S1 Data](https://journals.plos.org/plosone/article/file?id=10.1371%2Fjournal.pone.0234494.s001&type=supplementary): verified ecodistrict inputs, not bird encounter records. |
| [Heße et al., hydrogeologic variograms](https://doi.org/10.5194/hess-28-357-2024) | [GeoStat-DB](https://github.com/GeoStat-Examples/GeoStat-DB/tree/master/data_proc): verified soil and aquifer empirical variogram inputs. |
| [Piepho et al., spatial smoothing of field trials](https://doi.org/10.1002/bimj.202100212) | [agridat](https://kwstat.github.io/agridat/reference/stroup.nin.html): verified the linked wheat example in the package source. |
| [Sollmann et al., pooled camera-trap surveys](https://doi.org/10.1111/jbi.70333) | [Zenodo](https://zenodo.org/records/17939002): manifest lists the case-study files; a design RDS returned bytes. |

Candidate deposits without verified study inputs were held. For example, the
job-seeker ZIP contained code and instruments but no verified outcome tables;
the Indonesia assistance package was not confirmed to provide the underlying
survey or administrative inputs. The [subbagging paper](https://arxiv.org/html/2503.05300v1#S5)
reports a sample size and variables that did not match the verified Census
PUMS files, so it was held pending confirmation of the extract. Duplicate,
off-scope, and unresolved raw results were excluded. Dataset reuse is allowed for a distinct paper, as with
the Kenyan trial and the subsequent standardized-effect method.

## Label Health

- All additions are marked for review. Four use fewer than three supported
  official labels and are marked for label review. No official or candidate
  labels changed.
- Selective inference (9 curated examples, 14 assessor matches) needs a
  boundary audit against multiple testing. Differential item functioning
  (9 curated, 11 matches) needs a hierarchy decision for score-based
  non-IRT methods. Simulation-based calibration (3 curated, 4 matches)
  needs verified examples of calibration inputs or saved ranks outside
  standard MCMC diagnostics. This run supplied no new supporting evidence.
- All 92 official labels remain in use. Observed intersections total 1,191
  pairs and 2,750 triples. The new records introduce no
  direct-parent gaps or duplicate titles. The baseline still has 313 papers
  missing at least one direct parent tag, 20 topicless papers, and four
  normalized-title duplicate groups. Survival analysis and survival models
  have 96.9% Jaccard overlap.
