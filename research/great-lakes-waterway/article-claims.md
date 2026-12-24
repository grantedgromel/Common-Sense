# Article II: claims ledger

One row per factual claim in `src/content/articles/great-lakes-waterway.mdx` and its figures. IDs: C in `system-history-traffic.md`, D in `economics-law-risks.md`, V in the list at the foot (new facts found while writing). "Source" is the id in the article's `sources`. "Checked" says how the writer checked it on 2026-12-24:

- **text**: the document was fetched and its own extracted text read.
- **page**: the page was opened with the fetch tool, which returned the quoted words.
- **no**: relies on the dossier's reading.

## Header and opening

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Commerce clause, art. I, sec. 8, cl. 3, quoted | | authority link | page |
| Illinois and Michigan Canal: April 20, 1848; 97 miles; 6 ft deep over the sills | C-002 | haer | text |
| Illinois Waterway opened March 1933 | C-001 | haer | text |
| 9 ft deep, 327 miles, Lake Michigan to the Mississippi | C-001 | lockport | text |
| GAO: trucking costs not passed on at least 9 times those of waterways per ton-mile | D-001 | gao-2011 | page |
| Rail against barge: much smaller gap | D-001, D-002 | gao-2011 | page. Over $9,000 against over $6,000 or $7,000 per million ton-miles, depending on the table, so no figure is printed |
| Brandon Road: $319 million a year in transportation benefits | D-072 | corps-2017 | text |
| Barrier about $1.15 billion | D-083, C-065 | wj-brandon, lockport | page; text ($1.146B) |
| No study found showing that a larger link pays | D-060 | method note | absence of evidence, stated as such |

## § 1 The link is 9 locks long

| Claim | Entry | Source | Checked |
|---|---|---|---|
| 9 lock sites, 8 steps | C-003 | lockport | text |
| 7 chambers of 600 x 110 ft; O'Brien 1,000 x 110 | C-022 | haer | text |
| 1 chamber at each site; exception at high water at Peoria and LaGrange | C-024 | closures | text |
| About 1890: $26,888,153 for 8 ft, $48,282,763 for 14 ft, Lake Michigan to LaSalle; Capt. Marshall advised 8 | C-054 | haer | text |
| 14 ft planned, others wanted 20 to 30, for ocean vessels | C-053 | haer | text |
| Sanitary and Ship Canal begun September 1892; quotation on sewage | C-052 | haer | text |
| 1908 referendum, $20 million | C-055 | haer | text |
| About 75% complete when the state handed it over, 1930; sized to match the Mississippi system | C-056 | lockport | text |
| Figure: river miles, years, lifts, chambers | C-022, C-023 | lockport, haer, wiki-miles | Lifts and chambers: text. Miles from Brandon Road to LaGrange: page (Wikipedia). Search results give 271.5 for Dresden and 157.7 for Peoria, so the whole numbers used are rounded or off by under 1 mile |
| Figure note: lifts add to about 162 ft; published totals 140 and 159 | C-003 | lockport, haer | computed: 4 + 39 + 34 + 21.75 + 24.25 + 18.7 + 10 + 10 = 161.7 |
| Chicago Harbor Lock 600 ft long, 1938 | C-022 | (locks.csv) | no. Width is left out of the figure because sources conflict (50 or 80 ft) |

## § 2 A ship does not fit

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Seaway maximum 740 x 78 ft, 26 ft 6 in draft | C-013 | seaway-mlo | text |
| Lemont railroad bridge 19.7 ft; retractable wheelhouses | C-011 | awo | text |
| Barge 195 x 35 ft; 15-barge tow about 105 ft wide, just under 1,200 ft long | C-015 | crs-2018 | no; 2-lockage passage seen on the page |
| 1,000-ft laker, 105 ft wide | C-012 | crs-2016, lakers | page |
| 1.5 to 2 hours against 0.5 to 1 hour; $35 million a year at Locks 22 to 25, reported by the Corps | D-010, D-011 | gao-2021 | text |
| River barges not designed for Great Lakes weather | C-019 | fr-1998 | page |
| 4 routes from Calumet Harbor | C-018 | cfr-routes | page, current text |
| At most 3 barges on 3 routes; 5 nautical miles from shore | C-018 | cfr-tow | page, current text. Closes the dossier's caveat about the 2006 edition |
| Milwaukee: 30 barges, 1993-1996, more than 300 trips, about 502,000 tons; quotation; new owner ended it | D-063 | fr-2002 | text |
| Commenters blamed the cost of the certificate; rule loosened in 2002 | D-063 | fr-2002 | text |

## § 3 The traffic is falling

| Claim | Entry | Source | Checked |
|---|---|---|---|
| U.S. domestic lake cargo about 115 million tons (1980) to 78 million (2016) | C-037 | gao-2018 | text |
| Seaway 74.3 million tonnes (1979), 37.0 million (2024) | C-036 | seaway-hist, seaway-2024 | text for 1979; 2024 no |
| Illinois Waterway 50.9 million tons, 1994, highest of 1986-2001 | C-028 | wcus-2001, wcus-1995 | text for 1994; the rest no |
| 40.9 million in 2017, nearly 36% lower in 2023 | C-029, D-015 | wj-2025 | page |
| 3 locks shut from June 1, 2023, reopening set for October 1 | C-042 | army-2023 | page. The plan; the actual reopening is not confirmed |
| Internal cargo on the Great Lakes 1.4 to 4.6 million tons, 1982-2001; total 171.4 million in 2001 | C-031 | wcus-nat | text, table 3-10 |
| About 20.3 million tons at LaGrange, 3.1 million at O'Brien, 2023 | C-033 | locks-2023 | no. Measured from a bar chart; labeled as our estimates |
| Figure: 2023 value 26.2 million | C-029 | wj-2025 | derived: 40.9 x 0.64. Hollow mark, "estimate" in the tooltip |
| Figure note: lakewise definition before 1990 | README-system | wcus-nat | no |

## § 4 Nobody has shown that a larger link pays

| Claim | Entry | Source | Checked |
|---|---|---|---|
| 1,200-ft locks authorized 1962, never built | C-057 | haer | text |
| 7 locks authorized 2007, 5 and 2, $1.948 billion | D-017 | usc-652 | page |
| No funding in fiscal 2011 through 2017; review completed in 2019 | D-018, D-026 | gao-2021 | text |
| National Research Council quotations, 2004 | D-020 | crs-2006 | page. The Council's report was not opened |
| "costs of large-scale measures would likely exceed benefits" | D-025 | crs-2006 | page |
| "the low estimated economic return", fiscal 2016 budget | D-024 | eenews | page. The full sentence adds "of the commercial navigation portion of this program" |
| Soo lock 0.73 (2005) to 2.42 (2018) | D-027 | gao-2018 | text. GAO did not evaluate the re-study |
| Lake Erie to Ohio River canal, 1994 finding | C-049 | kent | page |
| Tennessee-Tombigbee: 27 million forecast, about 8 million peak, $323 million to almost $2 billion | D-067 | alabama | page |
| Main-Danube: up to 8.5 million forecast (1992 plan), 2.7 million (1981); 8.5 in 2000, 4.6 in 2016 | D-068 | logistik | text (the copy the researcher fetched; the site returned an error to us) |
| Seaway: 50 million short tons forecast by 1968, Montreal to Lake Ontario | D-069 | tolls-1958 | text |
| Seaway: 43,502,999 tonnes in 1968 = 47.95 million short tons | V1 | seaway-hist | text, table 14M |
| $110 million of debt ended in fiscal 1983 | D-069 | gao-1983 | text |

## § 5 The present link already needs a guard

| Claim | Entry | Source | Checked |
|---|---|---|---|
| 254 species, 13 kept, 3 and 10; bighead and silver carp | D-070 | glmris | text |
| $275.4 million to construct, 2017 | D-082 | corps-2017 | text |
| $777 million, 2018 | D-082 | wj-2018 | page |
| 2 contracts cover Increment I; II and III to come | D-083 | wj-brandon | page. A stop-work order in summer 2026 and the restart are left out |
| Possible 45-day closures for 3 consecutive years | D-084 | corps-2025 | text; marked "TBD" in the source |
| 6 structural plans, $7.806 to $18.389 billion, none recommended; $14.451 billion flood, $129 million navigation | D-080 | glmris | text |
| Costs driven by Chicago's storm water | D-080 | glmris | inference from the flood-risk line |
| $1.3 billion net, $20 million revenue | D-072 | corps-2017 | text |
| "more than $7 billion" is a broader measure | D-073 | fishery | no |
| The objection | D section 6 | | editorial synthesis, not a quotation |
| 3,200 cubic feet per second, with city supply and runoff | C-060, C-061 | decree | page |

## § 6 11 ideas, tested

Verdicts are judgments; see `data/README-article-2.md` for the 2 changed from the dossier.

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Users' share 50, 35, 25% | D-031, D-032 | gao-2021, wrda-2024 | page for 35 to 25; 50 no |
| Harbor tax: exempt if inland fuel tax paid; second vessel charged again | D-038, D-039 | usc-4462 | no |
| Over $1.8 billion of unfunded major needs, March 2021 | D-037 | gao-1920-page | page |
| First mooring cell about $2.3 million; nearly $300,000 a year | D-029 | wj-cells | page |
| Scheduling systems infeasible; modest measure not priced | D-028 | volpe | text |
| Canada ended a 25% tariff on imported ships in 2010 | D-054 | crs-2023 | no. The page returned only images to us |
| Defense case for domestic shipyards | D-055 | crs-2025 | no |

## § 7 What the review found instead

| Claim | Entry | Source | Checked |
|---|---|---|---|
| All inland waterways construction projects funded incrementally since at least 1995 | V2 | gao-1920 | text, page 27 |
| Contractors stop when funds run out; work split into separable pieces; 14th contract against 2 planned | V2 | gao-1920 | text, pages 28-29 |
| At least $229 million at Kentucky Lock | D-040 | gao-1920 | text, page 31. An expectation of Corps officials |
| At least $170 million at Chickamauga Lock | V3 | gao-1920 | text, page 31 |
| Kentucky $1,446,219,000 authorized, $2,741,549,000 needed | D-042 | wj-kentucky | page |
| Chickamauga $1,018,620,000 authorized, $1,566,787,000 needed | D-043, V4 | wj-chick | page |
| Olmsted $775 million (1988), $2.9 billion (October 2013); design and method changed | D-041 | crs-2014 | page |
| Water resources bill passed December 2026, signing not confirmed | D-045 | gcaptain | page. Its contents are not described |
| Fuel tax pays 25% of construction since October 1, 2024, down from 35% | D-032 | wrda-2024 | page |
| Users pay none of operation and maintenance | D-035 | trb-2015 | page |
| Fuel tax offsets 10 to 12% of federal outlays | D-034 | crs-2013 | page |
| Budget office principle, quoted | V5 | a11 | text, Appendix J, principle 1 |
| Administrations have requested and Congress has appropriated in increments | V2 | gao-1920 | text, page 27 |
| GAO simulation of 4 hypothetical projects | V6 | gao-1920 | text, pages 32-34 |
| Full-funding rule for weapons since the 1950s; dispute over cost | V7 | crs-dod | page |
| Kentucky: $465,492,000 expected to finish it, then $332 million more; Montgomery up nearly $513 million, mainly inflation | D-044 | wj-2023 | page |
| Waiting locks deteriorate; full funding needs much larger appropriations at first, "highly unlikely" per Corps officials | V8 | gao-1920 | text, pages 28, 33 and 35 |
| GAO's recommendation listed as implemented | D-040 | gao-1920-page | page |

## New facts, with their words

- **V1.** Historical Tables 1959-1992, table 14M, Montreal-Lake Ontario section: "1968 ... 43 502 999". Same report: "calculated by multiplying the metric quantities using the 1.1023 conversion factor." It replaces the dossier's derived 47.9 million.
- **V2.** GAO-19-20: "Since at least 1995, all inland-waterways construction projects have been funded incrementally"; "contractors must stop working once funds are exhausted"; "currently on its 14th construction contract even though it was originally planned to be completed using only two contracts."
- **V3.** GAO-19-20: "the Chickamauga Lock project will need at least $170 million more (about 24 percent above the original estimated cost) due to inefficient contracting". The dossier and the brief say the evidence is 1 project; it is 2.
- **V4.** Waterways Journal, June 26, 2026: "currently authorized for $1,018,620,000".
- **V5.** OMB Circular A-11 (2026), Appendix J: "Budget authority sufficient to complete a useful segment of a capital project (or investment) ... must be appropriated before any obligations for the useful segment (or project or investment) may be incurred."
- **V6.** GAO-19-20: "an incremental funding approach that concentrates all available funding to one of the four projects at a time ... results in lower cost overruns and faster construction". GAO "incorporated cost effects that we hypothesized would occur."
- **V7.** CRS RL31404: Congress "imposed the full funding policy on DOD in the 1950s"; incremental funding "can help reduce weapon procurement costs in at least two specific cases", as some argue.
- **V8.** GAO-19-20: "it may require a significant increase in annual appropriations in the short term, which Corps officials consider to be highly unlikely."

## Left out on purpose

The 5 to 6% interchange share (industry study not read), the 2008 benefit-cost ratios, Lock 25's implied cost, the $2.62 billion Soo price, 1966 Seaway tonnage, the contents of the 2026 water resources bill, barge fuel-efficiency figures paid for by the industry, and the 2012 Illinois Waterway tonnage.
