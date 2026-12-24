# Article I: claims ledger

One row per factual claim in `src/content/articles/metric-system.mdx` and its figures. IDs: A in `law-history-politics.md`, B in `costs-precedent-data.md`, V in the list at the foot (checked while writing). "Source" is the id in the article's `sources`. "Checked" says whether the writer opened the source again (yes) or relies on the dossier's reading (no). Written 2026-12-24.

## Header and opening

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Inch is exactly 25.4 mm, pound exactly 0.45359237 kg, since July 1, 1959 | A-016, B-075 | fr-1959 | yes, V1. The notice gives the yard as 0.9144 m; 0.9144 / 36 = 0.0254 |
| Changeover opened 1975, no deadline, no power to finish; "Open since 1975, when Congress began a voluntary changeover" | A-023, A-024 | metric-act, ford-1975 | no |
| Constitution, art. I, sec. 8, cl. 5, quoted | A-001 | authority link | no |
| "Preferred system" for trade and commerce, 1988 | A-030 | metric-act | no |
| Congress has never set a date to finish | A-024, A-035, A-037 | metric-act | no. Inference from the acts in the dossier; agency target dates existed and lapsed |
| Most packaged goods have had to carry both since 1994 | A-033, A-054 | usc-1453 | yes, V2 |
| A 500 g pasta box with nothing else breaks federal law | A-054, A-055 | usc-1453, nist-2018 | yes, V2, V3. Our example: a fixed-weight packaged food sold in the U.S. |
| A 750 mL wine bottle with nothing else does not | A-055, A-072 | cfr-wine | yes, V4 |

## § 1 Metric is already the source of truth

| Claim | Entry | Source | Checked |
|---|---|---|---|
| April 5, 1893, T. C. Mendenhall; yard and pound taken from metric prototypes | A-015 | sp447 | corroborated by V1 |
| "has never been definitely exercised" | A-002 | sp447 | no. Scan has OCR errors; check the page image |
| 1959 values refined his | A-016 | fr-1959 | yes, V1 |
| 2 definitions of the foot until the end of 2022; 0.3048 m; survey foot 1200/3937 m, longer by 2 parts in 1 million | A-041 | survey-foot | ratio yes, V1; date no |
| 11 steps and 8 multipliers in the everyday set | B-074 | hb44-c | computed at build from `unit-ladders.csv` |
| Figure note: 18 steps and 10 multipliers in the full set | B-074 | hb44-c | computed from the CSV. **The dossier says 17**: its list leaves out 2 dry pints to the dry quart, which the CSV has |

## § 2 Errors collect where the 2 systems meet

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Orbiter lost 1999; pound-force seconds and newton-seconds; factor 4.45; root cause; weak checking | B-001 | mishap-board | no |
| Specification already called for metric | B-001, caveat | mishap-board | no |
| Orbiter put at $125 million | B-003 | spectrum-1999 | yes, V5 |
| $327.6 million covers 2 missions | B-002 | nssdc | no. Sum of 193.1 + 91.7 + 42.8 |
| Korean Air Cargo 6316: 1,500 m taken as 1,500 ft, 1999, 8 dead; relay and overreaction | B-004 | kal-6316 | no |
| Pennsylvania: 1,291 events, 300 pound and kilogram mix-ups, December 2008 to November 2015, harm in 11; 1 state, not a rate | B-018 | papsa-2016 | figures seen again in search results; 11 no |
| 2014 study: 287 parents, 42.5% against 27.6%; odds ratio 2.3 (1.2-4.4); cross-sectional | B-010 | yin-2014 | no |
| 2016 trial: 2,110 parents; 1.2 (1.01-1.4); cup against syringe 4.6 (4.2-5.1) | B-012 | yin-2016 | no. The page showed only a browser check to us |
| GM fan belts from more than 900 to fewer than 100 | A-073, B-034 | gm-cases | no |
| 1971 study: 126 volunteer firms, not representative | B-023 | sp345 | no |
| No national estimate after 1971; 55 years | B-022 | method note | absence of evidence; 2026 - 1971 = 55 |
| Estimates table: $6.2 to $14.3 billion; $18 billion; $500 million a year | B-023, B-027, B-024 | sp345 | no |
| Estimates table: $334 million or $420 million, "ballpark" | B-067 | gao-1995 | yes, V6 |
| Estimates table: $15.6 million to $826 million | B-068 | crs-1997 | no |
| Estimates table: $368 million over 7 years; estimate of 2008 | B-028, A-075 | nasa-oig | yes, V7 |

## § 3 The changeover never had an owner with power

| Claim | Entry | Source | Checked |
|---|---|---|---|
| 1971 study recommended a planned 10-year change | A-018 | lc1136 | no |
| House rejected a bill 153 to 240, May 1974 | A-020 | house-1974 | no. The vote needed two-thirds |
| House passed the 1975 bill 300 to 63, September 1975 | A-021 | house-1975 | no |
| The act no longer declared "a national policy of converting to the metric system" | A-025 | staats-1979 | no. The statement does not say at which step the words came out, so the article does not either |
| Ford signed in December 1975; "a completely voluntary one" | A-023 | ford-1975 | no |
| No deadline; "shall have no compulsory powers" | A-024 | metric-act | no |
| 1981: board told Congress it lacked the mandate; closed fall 1982 for ineffectiveness and spending | A-095, A-094 | lc1136 | no |
| 1988: agencies told to use metric, with exceptions | A-030, A-051 | metric-act | no |
| 1994 deadline postponed; 1995 suspension to 2000; 1998 optional | A-034, A-035, A-037 | gao-1995, crs-1997, fr-1999 | no |
| Before 1992 the label law required customary units only | V3 | nist-2018 | yes, V3 |
| 1992 amendment requires both, so metric cannot stand alone | A-033, A-055 | nist-2018 | yes, V2, V3 |
| Log figure, 15 rows | see `data/article-1-log.csv`, column `entry` | listed under the figure | December 2009 draft yes, V8; August 3, 1992 yes, V9; others no |

## § 4 Where someone owned the decision, the work got done

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Wine metric sizes mandatory January 1, 1979; spirits January 1, 1980; Treasury | A-072 | ttb-wine, ttb-spirits | yes, V10 |
| Cars, tractors, earth-moving equipment switched in the 1970s and 1980s | B-063 | ir5425 | title only |
| Road signs, weather and gasoline had no owner with authority and instruction | none | labeled "as we read the record" | judgment |
| Sector table: legal definitions | A-015 | sp447 | no |
| Sector table: prescription liquids standard; spoon units persist | A-070, B-015 | ncpdp | title and date only |
| Sector table: packaged goods since 1994 | A-033 | usc-1453 | yes, V2 |
| Sector table: NASA; defense as of 2010 | A-074, A-075 | nasa-oig | yes, V7 |
| Sector table: Common Core grades 4 and 5 | A-150 | ccss | no |
| Sector table: metric signs dropped from the manual in 2009 | A-058 | mutcd-2009 | no |
| Sector table: weather in Fahrenheit and mph | A-078 | nws | yes. The page shows both units in public summaries; it does not state a policy |
| Sector table: gasoline by the gallon | sector-status.csv | nist-pack | **weak**: NIST says pumps may be calibrated in metric; that they are sold by the gallon is common knowledge |
| 57 countries in the 1960s and 1970s | B-060 | vera | no. 34 + 23 in `adoption-by-decade.csv` |
| 6 states have no compulsory metric law; 4.90% of people; 84.9% Americans | B-058 | vera, wb-pop | no |
| NIST calls the 3-country claim a myth | A-132, B-057 | nist-faq | substance yes, V11 |
| Australia 1970: "the sole system of measurement" | B-042 | au-1970 | no |
| Voluntary retail failed in 3 Australian states, then mandatory | B-043 | ukmb-1980 | no |
| Canada: about 241,000 signs, 2 months, 1977, C$6.1 million | B-046 | gao-1995 | sign count yes, V6 |
| New Zealand and South Africa about 10 years each in trade | B-050 | ukmb-1980 | no |
| Britain's board had no powers; "at the moment we are in the worst of both worlds", June 1979 | B-053, B-054 | ukmb-1980 | no |
| Canada suspended some retail rules after a court case; commission closed 1985 | B-048 | ca-1984 | no |

## § 5 The first patch fits in 1 paragraph

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Model state rules since 2000; 49 states and D.C. by 2018; New York would not enforce | A-056 | nist-2018, nist-2009 | yes, V3, V8 |
| Paint, tools, motor oil outside the act; food, drugs, cosmetics inside | A-055 | nist-2018 | yes, V3. NIST excepts meat and poultry, hence "most food" |
| NIST published the amendment in December 2009 and June 2018 | A-040 | nist-2009, nist-2018 | yes, V3, V8. The 2 texts are close, not identical |
| No bill found | A-042 | method note | 1 more search, none found; Congress.gov refused the request |
| Redline: struck words | A-054 | usc-1453 | yes, V2, comma by comma |
| Redline: inserted words | A-040 | nist-2018 | yes, V3, from the page image of Appendix A, p. 11 |
| NIST's edits would end the exemption for random-weight packages, now allowed in pounds alone; the article would keep it | A-054 | usc-1453, nist-2018 | yes, V2, V3: Appendix A strikes "and is not required to, but may include a statement in terms of the SI metric system" from (a)(3)(A)(ii), and its new (a)(2)(A) excepts only paragraph (6). Cut cheese is our example |
| NIST can recommend; only Congress can change the act | A-001, A-004 | none | no |
| At least 1,137 packages, 19 stores, 17% metric only, almost 57.5% of those noncompliant | V12 | nist-pack | yes, V12 |

## § 6 The migration

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Voluntary; companies would relabel in normal redesign | A-040 | nist-2018 | yes, V3, pp. 3, 8 |
| The act does not cover exports | V13 | usc-1459 | yes, V13 |
| NIST: 1 label for all markets; languages still differ | A-040 | nist-2018 | yes, V3, pp. 1, 5, 7 |
| Last study given 3 years, 1968 | A-017 | crs-1997 | yes, on the same CRS report |
| NIST promotes metric use | A-004 | nist-2018 | yes, V3, p. 9 |
| Agencies must buy metric with exceptions | A-051 | far | yes, V14 |
| Pharmacy bodies endorse milliliters only; spoon units persist, 2021 | B-015 | ncpdp | no |
| Counties, towns and cities own 74.3% of road mileage, 2024 | B-070 | fhwa-hm10 | recomputed: (1,800,156 + 1,342,689) / 4,228,433 |
| Every finished country used compulsion in trade | B-042, B-043, B-050, B-051 | au-1970, ukmb-1980 | no. Limited to the countries in the dossier |
| Law protects customary units in nonbusiness activities | A-050 | metric-act | no |
| 3-year and 10-year periods | none | labeled as our proposal; 10 years follows A-018 | judgment |

## § 7 What could go wrong

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Support 21% to 25% in 4 polls; more against than for in each | A-110, A-112, A-114, A-115 | srs-1970, jama-1977, rasmussen, yougov-2022 | no |
| Polls figure: 1977 against, 44% | A-112 | jama-1977, cnn-gallup | 60% yes, V15. 0.60 x 0.74 = 0.444. The dossier's 45% is from a search result and is not used |
| Under 30s about evenly split within the margin; ages | A-117 | yougov-2022 | no. 35 against 31 |
| 1993 docket: about 85% of 2,731 opposed, most citing cost | A-034, B-071 | gao-1995 | yes, V6 |
| Air Canada 1983; kilograms and pounds; 69 aboard, all lived | B-005 | gimli | no. Secondary source, said so in the entry |
| NIST 2009: shoppers may not be able to compare | V8 | nist-2009, p. 9 | yes, V8 |
| "we cannot afford to alienate our consumers!" | V8 | nist-2009, p. 8 | yes, V8. Spoken by a Procter & Gamble fellow, as NIST quotes him |
| Printers bid over 30% more; order canceled | B-031 | gao-1994 | no |
| NASA $368 million, reused hardware | B-028 | nasa-oig | yes, V7 |
| Signs: $15.6 million to $826 million; the cheap way mixes units for years | B-068 | crs-1997 | no |
| States spent nearly $71 million, by the count of opponents of repeal | dossier B, appendix | crs-1997 | no |
| 188 of 193 ICAO states used feet, late 2020 | V16 | altimetry | yes, V16. Not an official count; attributed in the text |

## The review

Restates claims above. New in the review: the 1971 study judged planned change cheaper than drift (B-025) and about one-fourth of firms expected savings (B-026), both sp345, not re-opened. "Odds of a dosing error 1.2 times as high" is B-012.

## Checked while writing (V)

- **V1.** FR Doc. 59-5442, text layer read in full. "1 yard= 0.914 4 meter"; "1 pound (avoirdupois)= 0.453 592 37 kilogram"; "Effective July 1, 1959"; "the new value for the yard is smaller by 2 parts in one million than the 1893 yard".
- **V2.** 15 U.S.C. 1453(a)(2), at uscode.house.gov ("current through Public Law 119-162 (December 12, 2026), except for Public Law 119-155"), law.cornell.edu and the 2017 edition at govinfo.gov, which agree: "that label, using the most appropriate units of both the customary inch/pound system of measure, as provided in paragraph (3) of this subsection, and, except as provided in paragraph (3)(A)(ii) or paragraph (6) of this subsection, the SI metric system;". Effective date note: "shall take effect on February 14, 1994".
- **V3.** NIST OWMWP 06-13-2018, read in full. "Originally, the FPLA required packages to be labeled with only U.S. Customary units." "fifty (50) jurisdictions permit the Metric option on all packages". Appendix A wording as printed in the redline, including "inch-pound system measurement" without "of". NIST's own reprint of the current text drops 2 commas; the article follows the Code.
- **V4.** 27 CFR 4.37 (Cornell). "the equivalent volume in U.S. measure may also be shown", so customary units are optional.
- **V5.** IEEE Spectrum: "A single error should not bring down a $125 million mission."
- **V6.** GAO/RCED-95-156 at govinfo.gov: figures and "about 85 percent of the respondents (2,288 out of 2,731)".
- **V7.** NASA OIG IG-10-011, text layer: "totaled $368 million over a 7 year-period"; "has not fully embraced"; costs attributed to "the reuse of hardware and software designs".
- **V8.** NIST, December 2009 paper, read. "There is concern that consumers may not be able to make value-comparisons between similar products of various sizes"; "Since January 1, 2000, the UPLR has allowed metric quantity declarations on consumer packages". It counted 48 states then.
- **V9.** Public Papers of the Presidents, 1992 book 2, Appendix D: H.R. 5343 / Public Law 102-329 under "Approved August 3".
- **V10.** 84 FR notices 182 and 183: "at which time metric sizes became mandatory".
- **V11.** NIST FAQ: "all countries have recognized and adopted the SI, including the United States".
- **V12.** NIST, Packaging and Labeling page: "at least 1137 packages was examined in 19 retail stores"; "17 % declared the net quantity of contents in only metric units"; "Almost 57.5 % of those metric packages were found to be noncompliant". The December 2009 paper says "approximately 1200".
- **V13.** 15 U.S.C. 1459(e): "but shall not include exports to foreign countries."
- **V14.** FAR 11.002(b), as summarized by the reader, consistent with A-051.
- **V15.** CNN via WRAL: "60% of them opposed going metric", of those who knew the system.
- **V16.** Code7700, updated 2020-12-27: "As of late 2020, 188 out of 193 ICAO member states are using feet and QNH."
