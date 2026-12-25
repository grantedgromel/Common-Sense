# Article I: claims ledger

One row per factual claim in `src/content/articles/metric-system.mdx` and its figures. IDs: A in `law-history-politics.md`, B in `costs-precedent-data.md`, V in the list at the foot (checked while writing). "Source" is the id in the article's `sources`. "Checked" says whether the writer opened the source again (yes) or relies on the dossier's reading (no). Written 2026-12-24; corrected the same day after `fact-check.md`.

## Header and opening

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Inch is exactly 25.4 mm, pound exactly 0.45359237 kg, since July 1, 1959 | A-016, B-075 | fr-1959 | yes, V1. The notice gives the yard as 0.9144 m; 0.9144 / 36 = 0.0254 |
| Changeover opened 1975, no deadline, no power to finish; "Open since 1975, when Congress began a voluntary changeover" | A-023, A-024 | metric-act, ford-1975 | no |
| Constitution, art. I, sec. 8, cl. 5, quoted | A-001 | authority link | no |
| "Preferred system" for trade and commerce, 1988 | A-030 | metric-act | no |
| Congress has never set a national date to finish | A-024, A-035, A-037 | metric-act | Inference from the acts in the dossier; the one date it set was for agencies, fiscal 1992 |
| Since 1994 the label law has called for both systems on most packaged goods | A-033, A-054 | usc-1453 | yes, V2, V17. The statute; FDA's rules never followed (V19) |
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

## § 2 Some errors start where the 2 systems meet

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Orbiter lost 1999; thruster impulse in pound-force seconds and newton-seconds; factor 4.45; weak checking | B-001 | mishap-board | yes, by the fact-check |
| An American label law would have prevented neither accident | B-001, B-004 | mishap-board, kal-6316 | our inference: the specification was metric, and the flight was in Chinese airspace |
| Specification already called for metric | B-001, caveat | mishap-board | no |
| Orbiter put at $125 million | B-003 | spectrum-1999 | yes, V5 |
| $327.6 million covers 2 missions | B-002 | nssdc | no. Sum of 193.1 + 91.7 + 42.8 |
| Korean Air Cargo 6316: 1,500 m taken as 1,500 ft, 1999, 8 dead; relay and overreaction | B-004 | kal-6316 | no |
| Pennsylvania: 1,291 events, 300 pound and kilogram mix-ups, December 2008 to November 2015, harm in 11; 1 state, not a rate | B-018 | papsa-2016 | figures seen again in search results; 11 no |
| 2014 study: 287 parents, 42.5% against 27.6%; odds ratio 2.3 (1.2-4.4); cross-sectional | B-010 | yin-2014 | no |
| 2016 trial: 2,110 parents; teaspoon-only 1.2 (1.01-1.4); both units 0.9, 0.9 and 1.0, no difference; cup against syringe 4.6 (4.2-5.1); "varied little by the unit pairings" | B-012, V18 | yin-2016 | yes, V18 |
| NIST, naming no source, says GM cut fan belt sizes from more than 900 to fewer than 100 | A-073, B-034 | gm-cases | yes, page read again |
| 1971 study: 126 volunteer firms, not representative, tilted toward high-cost firms | B-023 | sp345, sp345-4 | tilt yes, SP 345-4: "known to include an overbalance of high-cost estimates" |
| Last broad official estimate found is from 1971 | B-022 | sp345, method note | absence of evidence, worded as a search. GAO's 1978 report could not be opened |
| GAO studied conversion for 2 years and reported October 1978 | V22 | staats-1979 | yes, V22 |
| GAO, 1979: its cost analysis rested on limited data; estimates varied widely | V22 | gao-1979 | yes, summary page |
| 2021 article: $1.6 to $2.5 billion a year saved by teaching metric only | V21 | enderson-2021 | abstract only |
| Estimates table: $6.2 to $14.3 billion; $18 billion; $500 million a year during a changeover | B-023, B-027, B-024 | sp345 | no |
| Estimates table: $334 million or $420 million, "ballpark" | B-067 | gao-1995 | yes, V6 |
| Estimates table: $15.6 million to $826 million | B-068 | crs-1997 | no |
| Estimates table: $368 million over 7 years; estimate of 2008 | B-028, A-075 | nasa-oig | yes, V7 |

## § 3 The national changeover never had an owner with power

| Claim | Entry | Source | Checked |
|---|---|---|---|
| 1971 study recommended a planned 10-year change | A-018 | lc1136 | no |
| House rejected a bill 153 to 240, May 1974 | A-020 | house-1974 | no. The vote needed two-thirds |
| House passed the 1975 bill 300 to 63, September 1975 | A-021 | house-1975 | no |
| The act no longer declared "a national policy of converting to the metric system" | A-025 | staats-1979 | no. The statement does not say at which step the words came out, so the article does not either |
| Ford signed in December 1975; "a completely voluntary one" | A-023 | ford-1975 | no |
| No deadline; unless Congress said otherwise, "shall have no compulsory powers" | A-024 | metric-act | yes, sec. 6(c) read |
| 1981: board told Congress it lacked the mandate; closed fall 1982 for ineffectiveness and spending | A-095, A-094 | lc1136 | no |
| 1988: each agency told to use metric by the end of fiscal 1992 where economically feasible; 1991 order on transition plans | A-030, A-051, A-032 | metric-act, eo12770 | first by the fact-check |
| 1994 deadline postponed; 1995 suspension to 2000; 1998 optional | A-034, A-035, A-037 | gao-1995, crs-1997, fr-1999 | no |
| As first written the label law required customary units; the rules under it left metric optional | V3 | nist-2018, ftc-1994 | yes, V3; FTC, January 12, 1994, describes metric as permitted before the amendment |
| 1992 amendment added metric beside them, effective 1994; metric still cannot stand alone | A-033, A-055 | nist-2018, fpla-1992 | yes, V2, V3, V17 |
| Log figure, 16 rows | see `data/article-1-log.csv`, column `entry` | column `cite`, shown in the data table | December 2009 draft yes, V8; August 3, 1992 yes, V9; others no |

## § 4 Some sectors and countries finished, and others stopped partway

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Wine metric sizes mandatory January 1, 1979; spirits January 1, 1980; Treasury | A-072 | ttb-wine, ttb-spirits | yes, V10 |
| Cars, tractors, earth-moving equipment switched in the 1970s and 1980s, without a federal order that we found | B-063 | ir5425 | yes, p. 1 and 2. The last clause is an absence of evidence |
| Road signs had an owner and a 1996 deadline until it was postponed and removed | A-034, A-037 | gao-1995, fr-1999 | yes |
| Weather reports and gasoline never had either | none | labeled "as we read the record" | judgment |
| Sector table: legal definitions | A-015 | sp447 | no |
| Sector table: prescription liquids standard; spoon units persist | A-070, B-015 | ncpdp | title and date only |
| Sector table: packaged goods since 1994 | A-033 | usc-1453 | yes, V2 |
| Sector table: NASA; defense as of 2010 | A-074, A-075 | nasa-oig | yes, V7 |
| Sector table: Common Core grades 4 and 5 | A-150 | ccss, ccss-5 | yes, both pages |
| Sector table: metric signs dropped from the manual in 2009 | A-058 | mutcd-2009 | no |
| Sector table: weather in Fahrenheit and mph | A-078 | nws | yes. The page shows both units in public summaries; it does not state a policy |
| Sector table: gasoline priced and sold by the gallon | sector-status.csv | eia | yes: "dollars per gallon" |
| By Vera's count 57 of today's countries officially adopted metric in the 1960s and 1970s, Britain and Canada among them | B-060 | vera | 34 + 23 in `adoption-by-decade.csv`. Official adoption, not completion |
| 6 states have no compulsory metric law; 4.90% of people; 84.9% Americans | B-058 | vera, wb-pop | no |
| NIST calls the 3-country claim a myth | A-132, B-057 | nist-faq | substance yes, V11 |
| Australia 1970: "the sole system of measurement" | B-042 | au-1970 | no |
| Voluntary retail failed in 3 Australian states, then mandatory in most states | B-043 | ukmb-1980 | yes, para. 4.6 |
| Canada: about 241,000 signs, 2 months, 1977, C$6.1 million | B-046 | gao-1995 | sign count yes, V6 |
| New Zealand and South Africa about 10 years each in trade | B-050 | ukmb-1980 | no |
| Britain's board had no powers; "at the moment we are in the worst of both worlds", June 1979 | B-053, B-054 | ukmb-1980 | no |
| Canada had a commission and a schedule; suspended some retail rules after a court case; announced in 1984 that the commission would close | B-048 | ukmb-1980 para. 4.8, ca-1984 | schedule yes; newsletter no. The date it closed is not stated |

## § 5 The first patch amends 1 subsection and gives 2 agencies a date

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Model state rules since 2000; 49 states and D.C. by 2018; New York would not enforce | A-056 | nist-2018, nist-2009 | yes, V3, V8 |
| Paint, tools, motor oil outside the act; food, drugs, cosmetics inside | A-055 | nist-2018 | yes, V3. NIST excepts meat and poultry, hence "most food" |
| NIST published a draft in December 2009 and a revised one in June 2018; the 2018 version ends the exemption for packages of varying weight, the 2009 version keeps it | A-040, V23 | nist-2009, nist-2018 | yes, V23 |
| The act works through FDA and FTC rules | V19 | usc-1453 | yes, V19 |
| FTC's rule requires both systems; FDA's rules for food, over-the-counter drugs and cosmetics require customary units and allow metric | V19 | ftc-rule, fda-food, fda-otc, fda-cosmetics | yes, V19 |
| No bill found | A-042 | method note | 1 more search, none found; Congress.gov refused the request |
| Redline: struck words, paragraphs (2), (3), (5), (6) | A-054 | usc-1453 | yes, V2, V23 |
| Redline part 1: inserted words | V23 | nist-2009 | yes, V23, from the page images of pp. 14 and 15 |
| Redline part 2: 2-year date and fallback sentence | none | this publication | our drafting, labeled so in the figure; needs a lawyer |
| Example of the exemption: cheese cut and wrapped at a factory | A-054 | usc-1453, nist-2018 | our example. Store-cut cheese falls under (a)(6) instead |
| NIST can recommend; only Congress can change the act | A-001, A-004 | none | no |
| At least 1,137 packages, 19 stores, 17% metric only, almost 57.5% of those noncompliant | V12 | nist-pack | yes, V12 |

## § 6 The migration

| Claim | Entry | Source | Checked |
|---|---|---|---|
| Voluntary; companies would relabel in normal redesign | A-040 | nist-2018 | yes, V3, pp. 3, 8 |
| The act does not cover exports | V13 | usc-1459 | yes, V13 |
| NIST: 1 label for all markets; languages still differ | A-040 | nist-2018 | yes, V3, pp. 1, 5, 7 |
| Why a second count is worth ordering | none | labeled as our judgment | judgment |
| NIST promotes metric use | A-004 | nist-2018 | yes, V3, p. 9 |
| Agencies must buy metric unless impractical, inefficient or costing U.S. firms sales | A-051 | far | yes, V14 |
| Medical and pharmacy bodies endorse milliliters only; spoon units persist, 2021 | B-015 | ncpdp | yes: APhA, AAP, AAFP, AMA and others named |
| Counties, towns and cities own 75.8% of road mileage, 2025 | road-ownership-2025.csv | fhwa-hm10 | recomputed: (1,813,998 + 1,392,577) / 4,229,689. Replaces 74.3%, see the data README |
| In Australia, New Zealand and South Africa most change was voluntary and retail needed a law; none found that finished shops without one | B-042, B-043, B-050 | ukmb-1980 | yes, para. 4.4, 4.17, 4.22. Limited to the countries looked at |
| Law protects customary units in nonbusiness activities | A-050 | metric-act | no |
| 3-year and 10-year periods | none | labeled as our proposal; 10 years follows A-018 | judgment |

## § 7 What could go wrong

| Claim | Entry | Source | Checked |
|---|---|---|---|
| 1992 act set a date for labels and none for rules | V17 | fpla-1992 | yes, V17 |
| FTC finished in January 1994; FDA proposed in 1993, withdrew in 2004, declined in 2016 | V20 | ftc-1994, fr-2004, fda-2016 | yes, V20 |
| A formal objection suspends the disputed part of an FDA rule | V20 | usc-1455, usc-371 | yes, V20 |
| 28% in 2015 and 32% in 2016 | A-120 | aytm-2015, cnn-gallup | yes, both pages. Neither is well documented |
| Support 21% to 25% in 4 polls; more against than for in each | A-110, A-112, A-114, A-115 | srs-1970, jama-1977, rasmussen, yougov-2022 | no |
| Polls figure: 1977 against, 44% | A-112 | jama-1977, cnn-gallup | 60% yes, V15. 0.60 x 0.74 = 0.444. The dossier's 45% is from a search result and is not used |
| Under 30s about evenly split within the margin; ages | A-117 | yougov-2022 | no. 35 against 31 |
| 1993 docket: about 85% of 2,731 opposed, most citing cost | A-034, B-071 | gao-1995 | yes, V6 |
| Air Canada 1983; blank gauges, pounds factor on a kilogram aircraft; 69 aboard, all lived | B-005 | gimli | yes. Secondary source, said so in the entry |
| NIST 2009: shoppers may not be able to compare | V8 | nist-2009, p. 9 | yes, V8 |
| Procter & Gamble backed the change, expected little at once, could not put customers off | V8 | nist-2009, p. 8 | yes, V8. Paraphrased |
| Printers bid over 30% more; order canceled | B-031 | gao-1994, p. 37 | by the fact-check |
| NASA's first estimate, $368 million, mainly reused hardware; cost of staying with inches not evaluated | B-028 | nasa-oig | yes, V7 and "they did not evaluate the costs of not implementing the metric system" |
| Signs: $15.6 million to $826 million; GAO about $334 million from Canada's 2-month change | B-068, B-067 | crs-1997, gao-1995 | yes |
| By 1997 states had spent nearly $71 million converting plans and software, by the count of those opposed to ending the requirement | dossier B, appendix | crs-1997 | yes |
| 188 of 193 ICAO states used feet, late 2020 | V16 | altimetry | yes, V16. Not an official count; attributed in the text |

## The review

Scores stages 1 to 3; stage 4 is not recommended. Restates claims above. The 1971 study judged planned change cheaper than drift (B-025) and about one-fourth of firms expected savings (B-026), both sp345, not re-opened. "We found no country of this size that converted after decades of drift" is an absence of evidence from the dossier's countries. The 2021 schooling estimate is not used here.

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

## Checked while correcting (V17 to V23)

- **V17.** Public Law 102-329, text layer. Section 1(3) inserts the units clause after "panel of that label"; section 2: "The amendments made by section 1 shall take effect on February 14, 1994." It sets no date for the agencies' rules.
- **V18.** Yin 2016, results by group against milliliters only: mL and tsp 0.9 (0.7-1.04); mL and teaspoon 0.9 (0.7-1.03); mL label with a tool in both 1.0 (0.8-1.2); teaspoon only 1.2 (1.01-1.4). "Dosing error rates varied little by the unit pairings on the label and tool we studied."
- **V19.** 15 U.S.C. 1453(a): "in conformity with regulations which shall be established by the promulgating authority". 16 CFR 500.8(a): "in terms of both avoirdupois pound and ounce and SI metric kilograms, grams, or milligrams". 21 CFR 101.7(b)(1), 201.62(b) and 701.13(b): "avoirdupois pound and ounce"; their later paragraphs let metric "also appear".
- **V20.** 69 FR, November 26, 2004: both 1993 metric proposals (58 FR 29716 and 58 FR 67444) are in the table of withdrawn documents. The 2003 notice only announced the intent. 81 FR, August 29, 2016: "we are not proposing at this time to reinstitute rulemaking proceedings". 15 U.S.C. 1455(a) sends the rules through 21 U.S.C. 371(e), where objections stay the provisions objected to until the Secretary acts.
- **V21.** Enderson and Selover, abstract in OpenAlex: "ranging from $1.603 billion to $2.506 billion per year". The publisher's page refused the request and no open copy was found. An earlier estimate of the same kind exists (Phelps, Evaluation Review 20(1), 1996); only its abstract could be read.
- **V22.** Staats statement, p. 1: "we conducted a two-year study of metric conversion which culminated on October 20, 1978". GAO, B-140339, June 19, 1979, summary: limited data, estimates varied widely.
- **V23.** NIST, December 2009, pp. 14 and 15, page images: amends (a)(2), (a)(3)(A), (a)(5) and (a)(6), adds a subsection to section 1458 and a new section 1462. 15 U.S.C. 1453(a)(3)(A)(ii), (5) and (6) read at uscode.house.gov.
