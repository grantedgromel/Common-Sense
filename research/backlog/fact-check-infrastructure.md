# Fact check: 6 research items from the infrastructure dossier

Checked December 24, 2026, against the pages as built in the worktree. No site file was changed.

**Verdict.** 56 ledger claims checked: 30 against the source's own text, 22 only through fetch extracts, 4 not checkable (3 statements about our own search or framing, 1 source not re-opened). 29 problems: 0 wrong, 2 unsupported, 4 stale, 23 imprecise, 0 style. No number is misquoted from its cited source. The main problem is currency: 3 of the 6 key figures (bridges, flood, intersections) have been overtaken by later information.

How sources were read:

- **TEXT**: the PDF saved by WebFetch was converted to text and the passage read in it.
- **EXTRACT**: WebFetch returned quoted extracts chosen by a small model. Numbers match; wording still needs a look at the live page.
- **SEARCH**: seen only in a search result. The page would not open.

## bridge-ship-strikes

**B1. stale.** Title, tile and opening.
- Published: "Owners report that 14 of 68 older bridges exceed the accepted risk of collapse from a ship"; "owners reported 14 over the accepted risk threshold, 22 under it and 32 still being calculated, as of November 25, 2025".
- The count matches the NTSB table (EXTRACT, 68 rows listed). At least 2 of the 32 have since reported, and the title carries no date.
  - Lewis and Clark Bridge, Washington, is over. State report dated September 15, 2026 (TEXT): "the existing bridge does not satisfy current AASHTO risk acceptance criteria for a critical or essential bridge structure. The calculated return period for the existing bridge configuration is approximately 41 years, significantly below the AASHTO target return period of 10,000 years". https://wsdot.wa.gov/sites/default/files/2026-09/SR433-LewisAndClarkBridge-VesselCollisionEvaluationReport.pdf
  - Mackinac Bridge, Michigan, is under. July 8, 2026 (EXTRACT): "total annual frequency of collapse of 0.000097", "below the AASHTO limit of 0.0001 for critical bridges". https://www.uppermichiganssource.com/2026/07/08/study-finds-mackinac-bridge-unlikely-collapse-case-vessel-collision/ The state's own release returned HTTP 403.
- Do not print a new total such as 15 of 68: other owners may have reported too.
- Title: "By November 2025, owners had reported 14 of 68 older bridges over the accepted risk of collapse from a ship". Add to the opening: "At least 2 more have reported since: the Lewis and Clark Bridge in Washington is over the threshold, and the Mackinac Bridge in Michigan is just under it."

**B2. imprecise.** "the accepted risk threshold". There are 2 thresholds: 0.0001 a year for critical or essential bridges and 0.001 for typical ones (NTSB MIR-25-10, TEXT). Add: "The threshold is 1 in 10,000 a year for critical bridges and 1 in 1,000 for others."

**B3. imprecise.** Tile: "14 of 68 older bridges". The 14 include both spans of the Bay Bridge in Maryland, so they are 13 crossings. The page mentions double listing but not that it affects the 14. Add: "The 14 include both spans of Maryland's Bay Bridge."

**B4. imprecise.** Needs list: "A national price for the calculations, and for the protection that would follow." No national price was found, but a price for 1 bridge now exists: about $85 million or $146 million for 2 pier-protection options at Lewis and Clark (same report, section 8.4, TEXT). Add it.

**B5. imprecise.** "As of June 2026, a House bill, H.R. 8870, would create a working group". True to CRS (TEXT). A House committee approved the bill in May 2026 (SEARCH, several results). We found no floor vote. Highway programs were extended to March 19, 2027, by the law signed December 12, 2026 (SEARCH). Suggested: "A House bill, H.R. 8870, approved in committee in May 2026, would create a working group to study the problem. We found no floor vote as of December 2026."

## flood-insurance-expiry

**F1. stale.** Title, tile and opening.
- Published: "Federal flood insurance has run on 36 short-term renewals since fiscal 2017".
- 36 was right in September: "Since the end of FY2017, 36 short-term NFIP reauthorizations have been enacted" (CRS IN10835, EXTRACT). The December law makes 37: "The latest short-term extension of the NFIP is the 37th since the end of fiscal year 2017." Insurance Journal, December 13, 2026 (EXTRACT). https://www.insurancejournal.com/news/national/2026/12/13/895622.htm
- Title: "Federal flood insurance has run on 37 short-term renewals since the end of fiscal 2017". Tile: 37, "from the end of fiscal 2017 to December 2026". Cite CRS for 36 and Insurance Journal for the 37th.

**F2. stale.** Opening and needs list.
- Published: "a home builders' association reported that Congress had passed another"; "The date the December 2026 renewal became law, and whether there was a gap before it."
- The date is known. "President Donald Trump on Saturday signed a last-minute spending bill" (same article), which is December 12, 2026. The earlier authority ran through December 11. No source seen reports a lapse, and none rules out a gap of hours.
- Opening: "The 37th was signed on December 12, 2026, and runs through March 19, 2027." Needs list: "Whether there was a gap of some hours on December 12, 2026. We found no report of one."

**F3. imprecise, fairness.** "The renewals do not always arrive in time." The page leaves out the mitigating fact in the same CRS source: "In most cases when the NFIP lapsed, Congress reauthorized the NFIP retroactively" (EXTRACT). Add: "In most cases Congress then renewed the program retroactively."

**F4. imprecise.** Title: "since fiscal 2017". The count starts at the end of fiscal 2017. Fixed by the F1 title.

## rainfall-atlas

**R1. imprecise, fairness.** Title, tile and needs list.
- Published: "Federal rainfall estimates for 2 states still come from a 1973 atlas"; "They may have newer data of their own."
- They do have newer studies. Oregon's transport department published "Regional Precipitation-Frequency Analysis and Spatial Mapping of 24-Hour Precipitation for Oregon" in January 2008, issued with the Federal Highway Administration (TEXT). https://www.oregon.gov/ODOT/Programs/ResearchDocuments/SPR656_Rainfall_Analysis_Final_Report_web.pdf A 2007 paper did the same for Washington: "an update of the information contained in the precipitation-frequency atlas" of 1973 (EXTRACT). https://hess.copernicus.org/articles/11/415/2007/
- The title is accurate because it says "federal". The page should not leave the state work as a maybe. Add to the body: "Both states have newer studies: Oregon's transport department published one in 2008, and a 2007 paper covers Washington." Needs list: "Which estimates Oregon and Washington agencies require today."

**R2. imprecise.** "Atlas 15, is late. In May 2026 the Weather Service expected preliminary estimates by September 2026." The report says "anticipated by September 2026" (TEXT), but NOAA's own page now says "No earlier than September 2026" for preliminary estimates and "No earlier than September 2027" for published ones (EXTRACT). https://water.noaa.gov/about/atlas15 Suggested: "Preliminary estimates were anticipated by September 2026. As of November 30, 2026, they were not available, and no cause had been given. NOAA's page gives September 2027 as the earliest date for final estimates in the lower 48 states."

**R3. imprecise.** "For a storm expected once in 25 years". The comparison is mapped for 24-hour storms: "25-year return period 24-hour duration storms" (Lopez-Cantu and Samaras, TEXT). Write "For a 24-hour storm expected once in 25 years".

**R4. imprecise.** "Illinois and Ohio are on estimates from 2004." True of the federal estimates (TEXT). Illinois published its own study, Bulletin 75, in March 2020 (SEARCH). Write "The federal estimates for Illinois and Ohio date from 2004", or use Ohio alone.

## intersection-evaluation

**I1. stale.** Title, tile, opening and needs list.
- Published: "By the end of 2019, 10 states had a policy of comparing intersection designs before choosing one"; "A current count of states. This one is from 2019."
- The 2019 count is right (TEXT). A later federal count exists. FHWA's EDC News of April 4, 2024, says Virginia, Ohio and Colorado brought the number of states with formalized policies to 15. https://www.fhwa.dot.gov/innovation/everydaycounts/edcnews/20240404.cfm This is SEARCH only: 2 separate searches returned the same sentence, and the page returned HTTP 500 twice. The dossier already held the 15 as a snippet, and the page does not disclose it.
- Open the page by hand. If confirmed, title: "By April 2024, 15 states had a formal policy of comparing intersection designs before choosing one"; tile: 15, "by April 2024"; opening: "up from 10 at the end of 2019". Until then the item should not run on the 2019 figure as its headline.

**I2. imprecise.** "Intersections account for 1 in 4 traffic deaths and half of traffic injuries." The sheet gives no year or data source for this (TEXT). Write "FHWA put intersections at about 1 in 4 traffic deaths and half of traffic injuries in its 2020 sheet".

**I3. imprecise, fairness.** Carmel, "47% fewer injury crashes". The number is right (EXTRACT of the abstract), but results varied by type: multi-lane roundabouts had more total crashes and a 15% fall in injury crashes, "though all were nonsignificant". Add: "The effect was not statistically significant at multi-lane roundabouts."

**I4. imprecise, fairness.** Construction range of $500,000 to $3 million. The same Wisconsin page says the costs of roundabouts and signals "are generally comparable" (EXTRACT). Add that.

**I5. imprecise.** "We found nothing in that section that requires a comparison of designs first." Correct for designs. The section does require safety data analysis, and refers to "the cost-effectiveness of improvements" in (d)(1)(B)(vi) (EXTRACT). Add: "It does require states to analyze crash data and set priorities."

Lead: a national guide, NCHRP Research Report 1087 (February 2024), comes with a life-cycle cost tool (SEARCH). It is the first place to look for the cost of an evaluation.

## air-traffic-control

**A1. imprecise, the most serious on this page.**
- Published: "The FAA puts the first phase at $10.6 billion ... Congress appropriated $12.5 billion in July 2025."
- Side by side, these suggest that the first phase is overfunded. GAO (TEXT): "Of the $12.5 billion, $9 billion was appropriated to ATC systems modernization. The remaining $3.5 billion was appropriated for ATC facilities construction". The $10.6 billion is for systems only, and FAA officials said $574 million more is needed to finish phase 1.
- Write: "Congress appropriated $12.5 billion in July 2025, of which $9 billion was for systems and $3.5 billion for buildings. The FAA puts the systems work of the first phase at $10.6 billion".

**A2. imprecise.** "is replacing its air traffic control technology through 11,389 projects". Those projects support the 13 programs of the first phase only (TEXT). Write "is carrying out the first phase of its air traffic control rebuild through 11,389 projects".

**A3. imprecise.** Title: "runs on 11,389 project schedules that are not integrated". The finding is as of May 2026; the tile has the date and the title does not. Write "As of May 2026, the air traffic control rebuild ran on 11,389 separate project schedules".

**A4. imprecise, fairness.** The department's response is on the page, but its most specific point is missing. It says its schedule covers the next 3 years and over 11,000 "project tasks", and that its contractor has built a scheduling tool to coordinate them. GAO replies that the tool was still being tested as of May 2026 (TEXT). Add 1 sentence with both.

**A5. imprecise.** "The FAA's order waiving its acquisition rules ... which the 2 agencies read differently." GAO calls it a blanket waiver by the Administrator, and the disagreement is between GAO and the Department of Transportation (TEXT). Write "The FAA Administrator's waiver of acquisition rules for this program, which GAO and the department read differently".

## buried-power-lines

**U1. unsupported.** Dek.
- Published: "The popular proposal is to bury all power lines ... The study we have read found that this costs more than it returns".
- The study did not test burying all lines, or any place but Texas. It tested a rule for investor-owned Texas utilities, covering existing lines "at the end of their useful life" and new lines. On average that put 79% of line miles underground by 2050 (table 5, TEXT). https://eta-publications.lbl.gov/sites/default/files/lbnl-1006394_pre-publication.pdf
- Write: "The popular proposal is to bury all power lines so that storms cannot bring them down. A study of a narrower rule, for the investor-owned utilities of Texas, estimated that it would cost more than it returned."

**U2. unsupported.** Needs list.
- Published: "A national price for burying every line. We have not found one."
- One exists and is easy to find. Scenic America's report "Clear Skies Ahead", dated April 14, 2019, puts "Undergrounding the entire US power grid" at $5.14 trillion and claims savings of 103.67% of that cost (TEXT). https://www.scenic.org/wp-content/uploads/2024/02/ClearSkiesAhead82580.pdf It is an advocacy group's estimate, from a median cost per mile applied to 3,876,000 miles. It is also the other side's case, which the page lacks.
- Write: "An independent national price. Scenic America, a group that campaigns for burial, put it at $5.14 trillion in 2019 and claimed that savings would cover it. We have not tested that estimate."

**U3. imprecise.** Dek and fix: "narrower burial near cities can break even". The study solved backward for conditions that give a ratio of 1, including installation costs that fall 1.75% every year (TEXT). It is a target, not a finding about real projects. Write "could break even under favorable assumptions, including falling installation costs".

**U4. imprecise.** "It then worked backward ... and pointed to places with many customers". The author's advice was stronger: "Policymakers should consider requiring that T&D lines be undergrounded in places where most of the following conditions are present" (TEXT). Write "and advised considering a requirement in places with ...".

**U5. imprecise.** "The popular proposal is to bury every line." No proposer is named, and the brief asks for attribution. Name Scenic America as a group that argues for burial, or say that no single proposer was found.

**U6. imprecise.** Title: "A study of Texas put the benefits of burying power lines at 0.3 of the costs". The ratio belongs to the broad mandate in the base case; the same study's urban case gives 1.0. Write "A study of Texas put the benefits of a broad mandate to bury power lines at 0.3 of the costs".

## Verified

- **Bridges.** TEXT: almost 30 times the threshold for critical bridges; calculation not done and not required; 1991 method, recommended for older bridges; neither body can require it; over the threshold is not a certainty; ocean-going ships; H.R. 8870, section 1309. EXTRACT: 14, 22 and 32; owners' figures not verified by NTSB; March 26, 2024, and 6 deaths; 30 owners asked in March 2025; 144(h) minimum contents.
- **Flood.** EXTRACT: 36; the 5 lapses and their dates; $30.425 billion to $1 billion; policies run to term; the 1-sentence expiry in 42 U.S.C. 4026 and the matching date in 4016; crop insurance permanently authorized; the association's request.
- **Rainfall.** TEXT: 2024 and 2004 dates; 25% figures for Michigan and West Virginia; the September 2026 expectation; the flyer's account of past funding. EXTRACT: 1973, 1964 and 1986 documents for Oregon and Washington; every 10 years; $3.5 million a year for fiscal 2022 through 2030; Public Law 117-316 of December 27, 2022; draft not out by late November 2026.
- **Intersections.** TEXT: 10 states by the end of 2019; one-quarter and one-half; the 86% fall, as reported in the 2023 Minnesota study. EXTRACT: 47%; roundabout listed in section 148; Wisconsin's range.
- **Air traffic control.** TEXT: 11,389; $10.6 billion; $10.2 billion, facilities not included; 51 plus 54 of 138; 2 recommendations, partial concurrence; preliminary schedule in April 2026. EXTRACT: both recommendations listed as open.
- **Power lines.** TEXT: $28.3 billion, $7.3 billion, $5.8 billion, $21 billion, 0.3; $5 billion gain and $47 billion loss; 2012 dollars, through 2050. The word "fire" does not appear in the study.
- **Citations.** Every cited address opened to the named document. Titles, publishers and dates match where seen. "June 2020" for the FHWA sheet is a file date, as the page says; the sheet prints none.
- **Copy rules.** No party names or labels, dashes or banned words in the 6 pages or their tiles. Body copy is 267 to 297 words. No page gives a verdict or recommendation, and the site's own ideas are labeled as such.

## Could not re-verify

- FHWA's 2024 count of 15 states (HTTP 500), and FHWA's intersection evaluation page (HTTP 403).
- Michigan's own release on the Mackinac Bridge (HTTP 403). A local news report was used.
- The public law number and exact signing time of the December 2026 flood renewal.
- CBO's estimate for H.R. 5577, the NFIP Extension Act of 2026 (https://www.cbo.gov/publication/62012, HTTP 403). It may bear on the needs-list line about an official spending estimate. Open it by hand.
- Floor status of H.R. 8870 since May 2026 (GovTrack returned HTTP 403).
- Minnesota's 2017 study itself. The page relies on the 2023 study's account of it.
- The dossier's claim that home-sale figures trace to a trade association was not re-opened. No figure is printed.

## Items to hold

- **intersection-evaluation: hold.** Its headline is a 2019 count, a later federal count of 15 is known, and nobody has opened that source yet.
- **bridge-ship-strikes and flood-insurance-expiry: hold until B1, F1 and F2 are fixed.** The sources are in hand and the edits are small.
- **buried-power-lines: fix U1 and U2 first.** The dek overstates the study.
- **air-traffic-control and rainfall-atlas: sound.** Make the A1 and R1 edits before they go up.

## Corrections applied

Applied December 24, 2026. All 29 findings were acted on. 28 are fixed in the text. I1 is resolved by holding the item.

| Finding | What was done |
| --- | --- |
| B1 | Title and tile dated to November 25, 2025. Lewis and Clark (over) and Mackinac (just under) added from the state report and the bridge authority's own bulletin. No new total. |
| B2 | Both thresholds stated. |
| B3 | Needs list says that the 14 include both spans of Maryland's Bay Bridge. |
| B4 | The 2 pier-protection costs for Lewis and Clark added. |
| B5 | Committee approval in May 2026 cited to the committee's record. No floor vote found as of December 2026. The highway extension was not confirmed and is not mentioned. |
| F1 | Editor's ruling: only the trade press gives 37. Title and tile keep the CRS count of 36, dated September 2026; the 37th is attributed to Insurance Journal. |
| F2 | Signing on December 12, 2026, and authority through March 19, 2027, cited to FEMA. Needs list now asks about a gap of some hours. |
| F3 | Retroactive renewal after most lapses added. |
| F4 | Title says "since the end of fiscal 2017". |
| R1 | The 2008 Oregon study and the 2007 Washington paper added; the "may have" line is gone. Title dated; the 1 to 24 hour limit is in the tile label and the opening. |
| R2 | September 2027 added as the earliest date for final estimates in the lower 48 states. |
| R3 | "24-hour storm" added. |
| R4 | The sentence on Illinois and Ohio was cut. |
| I1 | Not confirmed: the FHWA page returned HTTP 500 on 2 more attempts, as did a second FHWA page. Item moved to `held/intersection-evaluation.mdx`. |
| I2, I3, I4, I5 | Applied in the held file. |
| A1 | $9 billion for systems and $3.5 billion for buildings stated, with the $574 million the FAA said phase 1 still needed. |
| A2 | "the first phase of its air traffic control rebuild". |
| A3 | Title dated to May 2026. |
| A4 | The contractor's tool and GAO's reply added. The count of project tasks was left out for length. |
| A5 | Now the FAA Administrator's waiver, read differently by GAO and the department. |
| U1 | Dek describes the rule tested and who it covered. |
| U2 | Scenic America's 2019 estimate named as an advocacy group's; an independent one is still needed. |
| U3 | Break-even is conditional on favorable assumptions, with the falling cost named. Removed from the dek. |
| U4 | The author's advice to consider a requirement is stated. |
| U5 | Scenic America named as a group that argues for burial. |
| U6 | Title says "a broad mandate". |

For the next check: the 14 rows also list the Crescent City Connection and the Greater New Orleans Bridge separately. We have not established whether these are 2 spans of 1 crossing, so the page does not give a number of crossings.
