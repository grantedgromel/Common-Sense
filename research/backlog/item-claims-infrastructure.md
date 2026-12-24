# Claims ledger: research items from the infrastructure dossier

Checked December 24, 2026. 1 row per factual claim on a tile or page. Entries N-xxx and F-x are in `infrastructure.md`; "new" means the claim is not in the dossier and was read from the source for this item.

How each source was re-opened:

- **TEXT**: the PDF was opened with WebFetch, and the passage was read in its extracted text.
- **FETCH**: the page was opened with WebFetch, which returns extracts chosen by a small model, not the full page. The number, unit and date were confirmed in those extracts. A checker should look at the live page.

No source text is quoted on any page.

Corrected December 24, 2026, after `fact-check-infrastructure.md`. Rows marked **corrected** or **added** were checked again in this pass. `intersection-evaluation` is held in `held/` and is not built.

## bridge-ship-strikes

| Sentence or field | Entry | Source | Re-opened, and what was confirmed |
| --- | --- | --- | --- |
| **Corrected.** Title, key, opening: owners had reported 14 of 68 over, 22 under, 32 in progress, as of November 25, 2025 | N-001 | https://www.ntsb.gov/advocacy/SafetyIssues/Pages/Summary-of-Bridge-Owner-Responses-to-Safety-Recommendations-H-25-3-and-H-25-04.aspx | FETCH. All 68 rows listed; the 14 over rows listed again by name; update date confirmed |
| **Added.** Lewis and Clark Bridge, Washington, is over the threshold; pier-protection options of about $85 million and $146 million | new | https://wsdot.wa.gov/sites/default/files/2026-09/SR433-LewisAndClarkBridge-VesselCollisionEvaluationReport.pdf | TEXT, executive summary and section 8.4. Return period about 41 years against a target of 10,000. NTSB table still shows it in progress |
| **Added.** Mackinac Bridge, Michigan, is just under the threshold | new | https://content.govdelivery.com/accounts/MIDOT/bulletins/41f9bf7 | FETCH. The Mackinac Bridge Authority's own bulletin: 0.000097 a year against a limit of 0.0001. NTSB table still shows it in progress |
| **Added.** Threshold: 1 in 10,000 a year for critical bridges, 1 in 1,000 for others | N-002 | https://www.ntsb.gov/investigations/AccidentReports/Reports/MIR2510.pdf | TEXT, 0.0001 critical or essential, 0.001 typical |
| Opening: NTSB did not verify the calculations | N-001 | same | FETCH |
| Opening: ocean-going ships pass these bridges | N-006 | https://www.everycrsreport.com/files/2026-06-24_R48028_5a9493fe26da3fe1919631e0303e5858810c1486.pdf | TEXT |
| Fell March 26, 2024; container ship; 6 highway workers died | N-004 | https://www.ntsb.gov/investigations/Pages/DCA24MM031.aspx | FETCH. Date confirmed, which the dossier had left open |
| Risk almost 30 times the threshold for critical or essential bridges; owner had not done the check and was not required to | N-002 | https://www.ntsb.gov/investigations/AccidentReports/Reports/MIR2510.pdf | TEXT |
| Method dates from 1991; recommended for older bridges; `open` field | N-002 | same | TEXT, section 2.3 |
| Neither the association nor FHWA can require the check on a bridge designed before the guide | N-003 | same | TEXT |
| Over the threshold does not mean collapse is certain | N-001, failure modes | same | TEXT, section 2.3.2 |
| March 2025: 30 owners asked to calculate, and to write a risk reduction plan if over | N-001, N-006 | https://www.ntsb.gov/news/press-releases/Pages/NR20250320.aspx | FETCH |
| Minimum contents of 23 U.S.C. 144(h) do not mention ship collisions | N-005 | https://uscode.house.gov/us/usc/t23/s144/ | FETCH |
| H.R. 8870 would create a working group | N-006 | CRS R48028, above | TEXT, with note 72 naming section 1309 |
| **Added.** A House committee approved H.R. 8870 in May 2026 | new | https://docs.house.gov/meetings/PW/PW00/20260521/119211/HMKP-119-PW00-20260521-SD003.pdf | TEXT, committee record: ordered favorably reported, as amended |
| **Added.** No floor vote found as of December 2026 | new | none | Statement about our search: 3 searches. The bill page on congress.gov returned HTTP 403 |
| **Corrected.** The 14 include both spans of Maryland's Bay Bridge | N-001 | NTSB table, above | FETCH, both rows marked over |
| No national price, and no country or state with a mandate, found | N-006 to N-009, gaps | none | Statement about our search |

## flood-insurance-expiry

| Sentence or field | Entry | Source | Re-opened, and what was confirmed |
| --- | --- | --- | --- |
| **Corrected.** Title, key, opening: 36 short-term renewals since the end of fiscal 2017, by September 2026; `open` field | N-010 | https://www.everycrsreport.com/files/2026-09-11_IN10835_1177d2de1e2916fd50e80100ff618a10dbb6bb04.html | FETCH, again. The count includes the extension to December 11, 2026. No newer CRS version was listed on December 24, 2026 |
| **Corrected.** Another renewal signed December 12, 2026; authorized through March 19, 2027 | new | https://www.fema.gov/flood-insurance/rules-legislation/congressional-reauthorization | FETCH, twice. Page updated December 14, 2026 |
| **Added.** Insurance Journal counted it as the 37th | new | https://www.insurancejournal.com/news/national/2026/12/13/895622.htm | FETCH. Trade press only, so attributed in the text and kept out of the headline and tile |
| **Added.** Congress renewed the program retroactively after most lapses | N-011 | CRS IN10835, above | FETCH |
| **Added.** Earlier authority ran through December 11, 2026; no report of a gap found | new | CRS IN10835 and FEMA, above | FETCH. The absence is a statement about our search |
| 5 lapses, January 2018 to February 2026; about 8 hours; October 1 to November 12, 2025 | N-011 | CRS IN10835, above | FETCH |
| New policies stop; borrowing limit $30.425 billion to $1 billion; policies sold run to term; claims paid while money lasts | N-012 | same | FETCH |
| Home builders' association asks for a long-term renewal | new | https://www.nahb.org/blog/2026/12/nfip-government-reauthorization | FETCH, not re-opened in this pass |
| Expiry is 1 sentence in 42 U.S.C. 4026 | N-014 | https://uscode.house.gov/us/usc/t42/s4026/ | FETCH. The page still showed September 30, 2026, so no date is printed |
| Matching date in 42 U.S.C. 4016 | N-014 | https://uscode.house.gov/us/usc/t42/s4016/ | FETCH |
| Federal crop insurance is permanently authorized | N-015 | https://www.everycrsreport.com/files/2026-10-19_IF12201_d92d0ac71ecaa752e74bb614d729fdca4f2bd931.html | FETCH |
| Figures for lost home sales trace to a trade association | N-013 | dossier note only | Not re-opened. No figure is printed |

## rainfall-atlas

| Sentence or field | Entry | Source | Re-opened, and what was confirmed |
| --- | --- | --- | --- |
| **Corrected.** Title, key, opening: as of December 2026, the 1973 atlas is the listed document for Oregon and Washington, storms of 1 to 24 hours; `open` field | N-016, corrected | https://www.weather.gov/owp/hdsc_currentpf | FETCH, again. Duration table and years confirmed. The dossier did not limit the claim to 1 to 24 hours |
| Longer storms: 1964 paper. Shorter storms: 1986 study | new | same | FETCH, from the year columns |
| Engineers use the estimates to size storm drains | N-018 | https://par.nsf.gov/servlets/purl/10066239 | TEXT |
| **Corrected.** Idaho, Montana, Wyoming 2024. The Illinois and Ohio sentence was cut | N-016 | https://www.weather.gov/media/owp/oh/hdsc/docs/202605_HDSC_PR.pdf | TEXT |
| **Corrected.** 24-hour storm expected once in 25 years: at least 25% higher in Michigan, at least 25% lower in West Virginia, against 1961; drains too small or too large | N-018 | Lopez-Cantu and Samaras, above | TEXT |
| **Corrected.** Preliminary Atlas 15 estimates were anticipated by September 2026 | N-017 | Progress report, above | TEXT |
| November 30, 2026: draft not available, no cause given | N-017 | https://www.asce.org/publications-and-news/civil-engineering-source/article/2026/11/30/new-noaa-precipitation-atlas-updated-past-data-and-future-projections-to-reshape-civil-engineering | FETCH |
| Atlas 15 is 1 national analysis, replacing updates funded by states and local partners | N-020 | https://www.weather.gov/media/owp/hdsc_documents/NOAA_Atlas_15_Flyer.pdf | TEXT |
| Law of December 2022: every 10 years; $3.5 million a year through fiscal 2030; no stated consequence | N-019 | https://uscode.house.gov/us/usc/t15/s9707/ | FETCH |
| **Added.** Final estimates for the lower 48 states no earlier than September 2027 | new | https://water.noaa.gov/about/atlas15 | FETCH. A later passage on the same page still says publication in 2026; the timeline is used |
| **Added.** Oregon's transportation department published a study of 24-hour storms in January 2008 | new | https://www.oregon.gov/ODOT/Programs/ResearchDocuments/SPR656_Rainfall_Analysis_Final_Report_web.pdf | TEXT, title page and abstract |
| **Added.** A 2007 paper updated the 2-hour and 24-hour estimates for Washington | new | https://hess.copernicus.org/articles/11/415/2007/ | FETCH, abstract |

## intersection-evaluation

**Held, not built.** File: `held/intersection-evaluation.mdx`. The 2019 count has been superseded, and the federal page with the newer count would not open.

| Sentence or field | Entry | Source | Re-opened, and what was confirmed |
| --- | --- | --- | --- |
| Title, key, opening: 10 states with a policy by the end of 2019, more being written | N-027 | https://rosap.ntl.bts.gov/view/dot/67036/dot_67036_DS1.pdf | TEXT. The sheet prints no date; June 2020 is the file's own creation date |
| **Corrected.** FHWA's 2020 sheet put intersections at about 1 in 4 traffic deaths and half of traffic injuries | N-027 | same | TEXT |
| **Corrected.** 23 U.S.C. 148 lists a roundabout as eligible; requires crash data analysis and priorities; no comparison of designs required | N-029 | https://uscode.house.gov/us/usc/t23/s148/ | FETCH |
| **Corrected.** Carmel: 47% fewer injury crashes than expected, with control sites; not statistically significant at multi-lane roundabouts | N-026 | https://www.iihs.org/topics/bibliography/ref/2235 | FETCH, abstract only |
| Minnesota 2017 evaluation: 86% drop in fatal crash rate | N-025 | https://www.lrl.mn.gov/docs/2026/other/260542.pdf | TEXT, as reported in the 2023 study. The 2017 study was not opened |
| FHWA promotes intersection control evaluation, which screens alternatives | N-027 | FHWA fact sheet, above | TEXT |
| **Corrected.** Roundabout construction, $500,000 to $3 million, generally comparable with signals | N-030 | https://www.wisconsindot.gov/Pages/safety/safety-eng/roundabouts/faq.aspx | FETCH |

## air-traffic-control

All from https://www.gao.gov/assets/gao-26-107992.pdf unless noted.

| Sentence or field | Entry | Re-opened, and what was confirmed |
| --- | --- | --- |
| **Corrected.** Title, key, opening: 11,389 projects and schedules of the first phase, not integrated as of May 2026 | N-031 | TEXT |
| No reliable lifecycle cost estimate; $10.6 billion leaves out government costs and most operating costs | N-033 | TEXT |
| Second phase about $10.2 billion, facilities not included | N-033 | TEXT |
| **Corrected.** $12.5 billion appropriated July 2025: $9 billion systems, $3.5 billion facilities construction | N-033 | TEXT, notes 24 and 29 |
| **Added.** June 2026: FAA said $574 million more is needed to finish phase 1, beyond $1,011 million from fiscal 2026 appropriations | new | TEXT |
| Assessment after the January 2023 ground stop: 105 of 138 systems | N-032 | TEXT. 105 is our sum of 51 unsustainable and 54 potentially unsustainable |
| **Corrected.** Department says estimates and integrated schedules exist and its contractor built a coordinating tool; GAO says the tool was in testing as of May 2026, and kept its findings | Fix section | TEXT, agency comments |
| 2 recommendations; department partially concurred | Fix section | TEXT |
| Both listed as open, December 2026 | new | FETCH, https://www.gao.gov/products/gao-26-107992 |
| **Corrected.** The FAA Administrator's waiver of acquisition rules, read differently by GAO and the department | Fix section | TEXT |
| Preliminary integrated schedule delivered by a contractor, April 2026, per FAA officials | new | TEXT |

## buried-power-lines

All from https://eta-publications.lbl.gov/sites/default/files/lbnl-1006394_pre-publication.pdf, entry F-4 or the same document.

| Sentence or field | Entry | Re-opened, and what was confirmed |
| --- | --- | --- |
| **Corrected.** Title, dek, key, opening: broad rule for investor-owned Texas utilities, net loss about $21 billion, 2012 dollars, through 2050; ratio 0.3 | F-4 | TEXT, section 4.3, table 3 and conclusion |
| Rule tested: existing lines as they wear out, new lines from the start | new | TEXT. Narrower than the dossier's "burying all lines" |
| Added cost $28.3 billion, benefit $7.3 billion, of which outages $5.8 billion | new | TEXT, table 3 |
| Gain of about $5 billion at lowest cost, loss of about $47 billion at highest | new | TEXT, section 4.3 |
| **Corrected.** Advice against a broad mandate; urban rule could break even under favorable assumptions, including costs falling 1.75% a year; advice to consider a requirement where most conditions are met | F-4 | TEXT, sections 4.4 and 5, table 5 |
| Wildfire not counted | F-4 | TEXT. The words fire and wildfire do not appear in the extracted text |
| **Corrected.** Scenic America argues for burial and claims that the whole national grid would pay for itself: $5.14 trillion, savings slightly above that (103.67%), 2019 | new | TEXT, table 2 and appendix 2, https://www.scenic.org/wp-content/uploads/2024/02/ClearSkiesAhead82580.pdf. An advocacy group's estimate, labeled as such |
| Bury all lines is the popular proposal (dek) | F-4 | Editorial framing |
