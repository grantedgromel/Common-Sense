# Article I: independent fact-check

Checked 2026-12-24 against `src/content/articles/metric-system.mdx`, its figures and data, and the built page `dist/articles/metric-system/index.html`.

**Verdict: not ready to publish. 79 claims checked: 69 confirmed against a source I read myself, 10 checked only against the dossier or search extracts. 29 findings: 3 wrong, 5 unsupported, 15 imprecise, 5 inconsistent, 1 style.** Every direct quotation I could open matches its source word for word, and the struck text of the redline matches the statute. The problems are in what the article infers, what it leaves out, and a patch that does not do what the text says it does.

How sources were read: WebFetch and WebSearch only. For PDFs, WebFetch could not read the file but saved it, and I extracted the text locally. HTML pages were read through WebFetch extracts, which are exact only where a quotation is given. "Verified" below means I saw the supporting words or figure myself in one of those 2 ways. The counts treat each line of the Verified and Not re-verifiable lists as 1 claim.

## Findings

### F1. `wrong` The 1992 act is drawn as a step backward that "made customary units permanent"
- **Published.** Log figure note: "The 1992 act points both ways: it added metric to labels, and it made customary units permanent on them." Log row, August 1992, side "Away": "Labels must carry both systems, so metric alone is barred". It is the highlighted row. Section 3: "The label law did the most lasting work ... It was locked in."
- **Source.** The 1992 act did not introduce the customary requirement or bar metric-only labels. Both were already so. NIST, 2018, p. 2: "Originally, the FPLA required packages to be labeled with only U.S. Customary units." FTC, January 12, 1994, describes the earlier rule as one that "allows the optional use of metric units in addition to the mandated inch/pound units." https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf ; https://www.govinfo.gov/content/pkg/FR-1994-01-12/html/94-767.htm
- **Why it matters.** The article says the same thing itself ("Before 1992 it required customary units only"), so its own text contradicts the figure's focal point. The research file `us-metric-timeline.csv` had this row as `toward`; the article's file flipped it.
- **Fix.** Move the row to "Toward" and reword: "Metric added to labels, beside the customary units already required". Note: "The 1992 act added metric to labels. It left in place the older requirement for customary units, so metric still could not stand alone." In section 3, attribute the lock-in to the label law since the 1960s, not to the amendment. Choose another row to highlight, or none.

### F2. `wrong` "The system has run without cost monitoring for 55 years"
- **Published.** Section 2, with "The last national estimates came from the National Bureau of Standards in 1971".
- **Source.** (a) A peer-reviewed estimate exists: Enderson and Selover, International Journal of Mathematical Education in Science and Technology 53(9), 2422-2437, online March 4, 2021. Abstract: "Calculations show annual savings due to the elimination of English measures from instruction ranging from $1.603 billion to $2.506 billion per year." https://doi.org/10.1080/0020739X.2021.1890247 (abstract read in OpenAlex; article not opened). It covers schooling only, but it is national, annual and after 1971. (b) GAO studied conversion for 2 years. The article's own source, the Staats statement, p. 1: "we conducted a two-year study of metric conversion which culminated on October 20, 1978". https://gao.gov/assets/110954.pdf (c) GAO reported on federal agencies' conversion costs on June 19, 1979; its summary says the analysis "was based on limited data" and "the cost estimates varied widely". https://www.gao.gov/products/087274
- **Why it matters.** The gap in the evidence is the reason for stage 2 and for the `cost` and `payback` verdicts. A critic will find the 2021 paper with 1 search. It also helps the article: it is the only recurring national cost of the status quo found.
- **Fix.** "What all this costs the country as a whole is unknown. The last official attempt we found at a broad national figure came from the National Bureau of Standards in 1971 ... GAO studied conversion for 2 years in the 1970s. The most recent estimate we found covers only schools: a 2021 study put the cost of teaching both systems at $1.6 billion to $2.5 billion a year." Delete the "55 years" sentence. Amend the method note and the `defect` row ("No one has added up the national total" can stay). Read the full paper before citing it; its method needs its own check.

### F3. `wrong` "57 made metric compulsory" counts Britain and Canada, which the next paragraph says did not
- **Published.** Section 4: "Abroad, the work was finished by law. Of today's countries, 57 made metric compulsory in the 1960s and 1970s." Two paragraphs later: "Stopping halfway has a record as well. Britain gave its board no powers."
- **Source.** The arithmetic is right (34 + 23 = 57 in `adoption-by-country.csv`), but the 57 include the United Kingdom (1965) and Canada (1970), and 6 Caribbean and Bahamian countries that our own file marks `partial`. Vera's Appendix A lists "official adoption of the decimal metric system as the compulsory and exclusive system of measurement", yet the U.K. Metrication Board says of the same program "that metrication should be voluntary, that no compulsory powers would be sought" (para. 1.7). https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf
- **Fix.** "Abroad, most of the work was finished by law. By 1 scholar's count, 57 of today's countries officially adopted metric in the 1960s and 1970s. The count includes Britain and Canada, which stopped partway." Say "official adoption", not "made compulsory".

### F4. `unsupported` Stage 1: amending the statute alone would not unlock the label
- **Published.** Schedule: "Metric alone becomes lawful on packaged goods", from year 0. Section 5: "The first patch fits in 1 paragraph". Section 6: "Congress enacts the change above".
- **Source.** 15 U.S.C. 1453(a) does not set the label directly. It requires conformity "with regulations which shall be established by the promulgating authority pursuant to section 1455 of this title". https://www.law.cornell.edu/uscode/text/15/1453 Those regulations independently require customary units:
  - FDA, food, 21 CFR 101.7(b)(1): "Statements of weight shall be in terms of avoirdupois pound and ounce"; under (p) a metric statement "may also appear". https://www.law.cornell.edu/cfr/text/21/101.7
  - FDA, cosmetics, 21 CFR 701.13(b): same wording. https://www.law.cornell.edu/cfr/text/21/701.13
  - FTC, 16 CFR 500.8: weight "in terms of both avoirdupois pound and ounce" and "SI metric kilograms, grams, or milligrams". https://www.law.cornell.edu/cfr/text/16/500.8
  - FDA Compliance Policy Guide 140.500: "The inch-pound declaration of quantity should not be omitted from the PDP."
- **Why it matters.** The article names food, drugs and cosmetics as the target. A box of pasta marked 500 g alone would still break FDA's rule the day after the amendment. FDA has never put the 1992 metric requirement into its food rule: it proposed to in 1993, announced in 2003 that it would withdraw the proposal, and in 2016 said "we are not proposing at this time to reinstitute rulemaking proceedings". https://www.govinfo.gov/content/pkg/FR-2016-08-29/html/2016-19925.htm That precedent is the strongest objection to stage 1 and the article does not mention it.
- **Fix.** Add to stage 1: "The act works through FDA and FTC rules, which also require pounds and ounces. The patch must direct both agencies to amend them by a fixed date. After the 1992 amendment FDA never finished that step for food." Change the schedule text to "becomes lawful once FDA and FTC amend their rules". Add the point to the `fix` evidence. Soften "Since 1994, most packaged goods have had to carry both" by attributing it to the statute.

### F5. `unsupported` "Labels and dosing devices should use milliliters alone" is not what the 2016 trial shows
- **Published.** Section 2: the 2016 experiment "found a smaller effect of the unit". Section 6, stage 3: "Labels and dosing devices should use milliliters alone within 3 years ... The evidence above says the tool matters more than the word." Dosing figure and `defect` row: odds ratio 1.2.
- **Source.** The trial had 5 groups. Only the teaspoon-only label was worse than milliliters only. Labels showing both units did no worse: group 2 (mL and tsp) adjusted odds ratio 0.9 (0.7-1.04), group 3 (mL and teaspoon) 0.9 (0.7-1.03), group 4 (mL label, tool in both) 1.0 (0.8-1.2). The authors: "Dosing error rates varied little by the unit pairings on the label and tool we studied." Their finding supports "avoidance of using teaspoon alone on labels". https://pmc.ncbi.nlm.nih.gov/articles/PMC5051204
- **Why it matters.** The section is titled "Errors collect where the 2 systems meet". The best experiment cited put both systems on 1 label and found no more errors than with metric alone. That is a direct counter-result, seen by the writer's dossier only in part, and dropped.
- **Fix.** Section 2: "Only the label with teaspoons alone did worse. Labels that showed both units did no worse than milliliters alone, and the authors concluded that error rates 'varied little by the unit pairings'. The tool mattered far more." In stage 3, rest the milliliter-only recommendation on the pharmacy bodies' endorsement, say that the trial supports ending teaspoon-only labels, and add these 3 comparisons to the figure or its note. In the `defect` row add "and no difference for labels showing both".

### F6. `unsupported` "the 4 best-documented polls" standing "between 21% and 25%"
- **Published.** Section 7: "Support stood between 21% and 25% in the 4 best-documented polls from 1970 to 2022".
- **Source.** One of the 4 is Gallup 1977, for which the article's own source note says "We did not obtain Gallup's own release, wording or sample size." Higher results were found and left out. The CNN story the article cites says: "Polling from 2016 found that only 32% of Americans wanted to go metric." https://www.wral.com/why-america-wont-go-metric/20326895/ An April 2015 AYTM panel found 28%. https://aytm.com/post/metric-system-survey Dossier entry A-120 records both and says "Mention them if claiming a range." The article claims a range and does not mention them.
- **Fix.** "Support stood between 21% and 25% in 4 polls from 1970 to 2022. Two others with less documentation came out higher, at 28% in 2015 and 32% in 2016. None found a majority in favor." Put the same sentence in the figure note.

### F7. `unsupported` "Every country we found that finished got there by compulsion"
- **Published.** Section 6: "Every country we found that finished got there by compulsion, and we found none that finished without it." `prior-art` row: "Voluntary conversion alone has not finished anywhere we looked."
- **Source.** The cited report limits compulsion to 1 sector. Para. 4.4: "Australia, Canada, New Zealand and South Africa wished to avoid compulsion as far as possible. But in Australia, New Zealand, and South Africa legislation has been needed to complete the metrication of retailing." On South Africa, para. 4.22: "The change should be voluntary and legislation should be enacted only to consolidate a particular situation and to prevent any slipping back." On Britain, para. 1.7: "The vast majority of the metric advances of the past fifteen years have in fact resulted from voluntary decisions and actions." https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf
- **Also inconsistent.** Section 4 says makers of cars, tractors and earth-moving equipment "decided for themselves and switched". That is voluntary conversion that finished, in a sector.
- **Fix.** "In Australia, New Zealand and South Africa most of the change was voluntary, and it took a law to finish it in shops. We found no country that finished in retail trade without one." Disclose that the search covered the countries in the dossier, not the world. `prior-art` row: "No country we looked at finished retail trade by voluntary conversion alone."

### F8. `unsupported` "General Motors reported"
- **Published.** Section 2: "General Motors reported that going metric cut its fan belt sizes from more than 900 to fewer than 100."
- **Source.** NIST does not say who reported it. "One provided example includes fan belts, which had its sizes reduced from more than 900 to fewer than 100." https://www.nist.gov/node/1709826 The source note admits NIST gives no primary source, but the sentence supplies one.
- **Fix.** "NIST, without naming its source, says General Motors cut its fan belt sizes from more than 900 to fewer than 100 when it went metric."

### F9. `inconsistent` The printed redline strikes the exemption the text says it keeps
- **Published.** Section 6: "Congress enacts the change above, with the exemption kept. Every label that is lawful today stays lawful." The redline strikes "except as provided in paragraph (3)(A)(ii) or paragraph (6)" and inserts "except as provided in paragraph (6)" only.
- **Source.** The redline is a faithful copy of NIST's 2018 Appendix A, p. 11 (checked on the page image). So the text a reader is asked to support is the version the article says needs correcting. NIST's 2018 change also needs edits to (a)(3)(A) and (a)(6): 3 places, not 1 paragraph.
- **What the writer missed.** NIST's 2009 draft already kept the exemption, in (a)(6): "for foods that are packaged at the retail store level and for random packages shall be expressed using one of three possible regimes: using only the most appropriate units of the metric system, using only the most appropriate inch-pound units, or using both". https://www.nist.gov/document/voluntary-metric-labeling-dec2009pdf
- **Fix.** Print the corrected text: "(A) ... except as provided in paragraph (3)(A)(ii) or paragraph (6) of this subsection; or", with the restored words marked as this publication's. Or adopt NIST's 2009 wording and cite it. Change the section heading or say "the operative change fits in 1 paragraph; 2 others are conformed to it".

### F10. `inconsistent` "NIST published an amendment ... in December 2009 and again in June 2018"
- **Published.** Section 5; log rows "Draft published to allow metric-only labels" and "Label draft published again".
- **Source.** The 2 drafts differ on the exact point the article criticizes (F9). The 2009 draft also adds a new section and amends (a)(5).
- **Fix.** "NIST published a draft in December 2009 and a revised one in June 2018. The 2018 version dropped the exemption for packages of varying weight."

### F11. `inconsistent` "Stages 1 to 3 ask nothing of the public except to read a dose in milliliters"
- **Published.** Section 7, first item. Two items later: "Shoppers could lose the ability to compare. A 500 g box beside a 16 oz box is harder to judge" under stage 1.
- **Fix.** "Stages 1 to 3 require nothing of the public, but some shoppers would meet metric-only packages, and doses would be in milliliters."

### F12. `inconsistent` "road signs ... never had an owner with both the authority and the instruction to finish"
- **Published.** Section 4, labeled "As we read the record".
- **Source.** GAO says FHWA "had postponed the September 30, 1996, deadline for highway sign conversion". An agency that set and moved a deadline had both for a time, under the 1988 act and Executive Order 12770. https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-95-156/html/GAOREPORTS-RCED-95-156.htm The article itself reports the postponed deadline in section 3.
- **Fix.** "Road signs had an owner and a deadline of 1996 until the Federal Highway Administration postponed it and Congress removed it. Weather reports and gasoline, as we read the record, never had either."

### F13. `imprecise` The only date Congress did set is missing
- **Published.** Opening: "has never set a date to finish". Section 3: "In 1988 Congress told federal agencies to use metric in their business, with exceptions".
- **Source.** 15 U.S.C. 205b(2): "to require that each Federal agency, by a date certain and to the extent economically feasible by the end of the fiscal year 1992, use the metric system of measurement in its procurements, grants, and other business-related activities". https://www.govinfo.gov/content/pkg/COMPS-1851/pdf/COMPS-1851.pdf
- **Fix.** Keep "no national end date", and add to section 3: "by the end of fiscal year 1992 where economically feasible". The missed date strengthens the argument.

### F14. `imprecise` "in 1983 an Air Canada jet ran out of fuel in flight because Canada was converting"
- **Source.** The article's source quotes the board: responsibility "has to be borne both by the flight crew and the maintenance personnel involved". The takeoff with blank fuel gauges "was a significant cause of the accident" and "It was an illegal dispatch contrary to the provisions of the Minimum Equipment List." https://code7700.com/case_study_air_canada_143.htm
- **Fix.** "In 1983 an Air Canada jet ran out of fuel in flight during Canada's conversion. Its fuel gauges were blank, and the hand calculation used the factor for pounds on an aircraft that measured in kilograms." Drop "because".

### F15. `imprecise` NASA's $368 million is given without the inspector general's criticism of it
- **Published.** Section 7: "NASA priced metric at $368 million for 1 program, largely because it reused older hardware." Table: "Running NASA's Constellation program in metric".
- **Source.** These were "initial cost estimates for implementing the metric system". The report adds: "they did not evaluate the costs of not implementing the metric system over the life of the program" and "It is difficult for us to assess whether implementation of the metric system would result in a substantial increase in cost". It sets the program at "approximately $97 billion". https://www.oversight.gov/sites/default/files/oig-reports/IG-10-011.pdf
- **Fix.** Add: "The inspector general said the program had not priced the cost of staying with inches." In the table, "Implementing metric in NASA's Constellation program". Under "Forcing metric on an inch market raises prices", note that both examples are single cases.

### F16. `imprecise` The $500 million a year is a transition cost, shown as a running one
- **Published.** Estimates table: "Keeping 2 sets of standard parts, manufacturing | 1971 | $500 million a year".
- **Source.** SP 345-4: "a temporary continuing annual cost to producers of standard parts or materials to maintain both customary and metric capability until transition ... is substantially accomplished", "A very rough estimate". https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication345-4.pdf Our own `cost-estimates.csv` says "during a transition"; the figure dropped it.
- **Fix.** "Keeping 2 sets of standard parts during a changeover, manufacturing".

### F17. `imprecise` The bias in the 1971 sample had a known direction
- **Published.** Section 2: the study "called its sample of 126 volunteer firms unrepresentative".
- **Source.** SP 345-4 says the sample "is known to include an overbalance of high-cost estimates" and that treating it as random "is bound to give an overestimate of the costs."
- **Fix.** Add "and tilted toward high-cost firms".

### F18. `imprecise` The Orbiter software did not report thrust
- **Published.** Section 2: "reported thrust in pound-force seconds".
- **Source.** Pound-force seconds measure impulse. The board: "the impulse bit data contained in the AMD file was delivered in lb-sec instead of the specified and expected units of Newton-sec". https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf An engineer will stop at this sentence.
- **Fix.** "reported thruster impulse in pound-force seconds". The next sentence, on the flight path and 4.45, follows the board ("underestimated the effect on the spacecraft trajectory by a factor of 4.45") and is correct.

### F19. `imprecise` "shall have no compulsory powers" loses its opening condition
- **Source.** "Unless otherwise provided by the Congress, the Board shall have no compulsory powers." The quoted words are exact. https://www.govinfo.gov/content/pkg/COMPS-1851/pdf/COMPS-1851.pdf
- **Fix.** "provided that, unless Congress said otherwise, the board 'shall have no compulsory powers.'"

### F20. `imprecise` Model state rules "since 2000" is cited to a source that says 1999
- **Source.** NIST 2018, p. 4: "permitted by the UPLR on consumer packages since 1999". NIST 2009: "Since January 1, 2000, the UPLR has allowed metric quantity declarations on consumer packages".
- **Fix.** Add `nist-2009` to that citation and keep 2000, the more exact statement.

### F21. `imprecise` Cut cheese is a poor example of what NIST's edit removes
- **Published.** Section 5: "packages of varying weight, such as cut cheese, which may now be labeled in pounds alone."
- **Source.** Cheese cut and wrapped in the store falls under (a)(6), "foods that are packaged at the retail store level", and NIST's 2018 text still allows it "only customary inch-pound units". Only varying-weight packages packed before they reach the store would lose the exemption.
- **Fix.** "such as cheese cut and wrapped at a factory".

### F22. `imprecise` NIST's 2009 paper is made to say more than it does
- **Published.** Section 7: "A 500 g box beside a 16 oz box is harder to judge, and NIST's own 2009 paper says so."
- **Source.** P. 9: "There is concern that consumers may not be able to make value-comparisons ... unless consumer information is provided in connection with the introduction of more metric packages." It reports a concern, with a condition, and gives no such example. NIST's 2018 paper answers it: "78 % of consumers use unit pricing when it is available".
- **Fix.** "and NIST's own 2009 paper records the concern."

### F23. `imprecise` The $71 million sentence has no citation, the wrong date and the wrong label
- **Published.** Section 7: "Reversing also costs: states had spent nearly $71 million on converting highway plans and software, by the count of those opposed to repeal, when the federal requirement was lifted."
- **Source.** CRS, May 29, 1997: "Opponents of H.R. 813, including the Department of Transportation, point out that ... states have spent nearly $71 million to convert standard plans, specifications, and computer programs." That is a cost of converting, already spent. It is not a cost of reversing, not about signs, and dates from 1997, before the 1998 act.
- **Fix.** "Stopping has a cost as well: by 1997 states had spent nearly $71 million converting highway plans and software, by the count of those who opposed ending the requirement." Cite `crs-1997`.

### F24. `imprecise` "Signs can change cheaply or quickly" is not in the source
- **Published.** Section 7 heading sentence; table: "as they wear out or all at once with dual signs".
- **Source.** CRS says only "$15.6 million for routine replacement, to $826 million for dual posting." Nothing about speed or "all at once". The article's own table holds the counterexample: GAO scaled Canada's 2-month change to about $334 million, quick and less than half of $826 million.
- **Fix.** Table: "as they wear out, or with dual posting". Text: "The cheapest way is slow. The estimates run from ...", and mention GAO's $334 million for a quick change.

### F25. `imprecise` The exceptions in the purchasing rule are trimmed
- **Published.** Section 6: "unless it is impractical or costs American firms sales".
- **Source.** FAR 11.002(b): "impracticable or is likely to cause significant inefficiencies or loss of markets to United States firms." https://www.acquisition.gov/far/11.002
- **Fix.** "unless it is impractical, inefficient or costs American firms sales".

### F26. `imprecise` The 2022 poll question was not answered by 1,000 people
- **Published.** Polls note: "The 2022 poll asked 1,000 adult citizens about metric".
- **Source.** The poll had 1,000 respondents; the metric item shows "Unweighted N (982)", and 202 aged 18 to 29.
- **Fix.** "surveyed 1,000 adult citizens, 982 of whom answered this question; 202 of those were under 30".

### F27. `imprecise` Citations that do not carry their claim
- **Printers, 30% (`gao-1994`).** The claim is right, but the cited HTML page holds only a 2,445-character summary without it. Point to the full report, https://www.gao.gov/assets/rced-94-23.pdf, p. 37 ("bids over 30 percent higher ... and therefore cancelled the bid").
- **Gasoline "Sold by the gallon" (`nist-pack`).** The page says the opposite side of the matter: pumps "can be calibrated to weigh or measure using the SI". It does not state practice. Drop the cite or the row.
- **School mathematics "in grades 4 and 5" (`ccss`).** The cited page is 4.MD.1, grade 4 only. Add the grade 5 standard or say grade 4.
- **Road mileage (`fhwa-hm10`).** The dataset is now titled "2000 - 2020, 2022 - 2025" and was updated October 29, 2026. Correct the title and recompute from the 2025 rows.
- **Canada (`ca-1984`).** The URL opens a notice page, not the newsletter, and a 1984 newsletter cannot show a closing in 1985, only announce it. Use a later source for the closing.

### F28. `inconsistent` The method note says the Air Canada report "could not be opened"
- It is posted by the FAA in parts, for example https://www.faa.gov/sites/faa.gov/files/2024-12/Findings_PartII_PartIII.pdf. The FAA refused my request too (HTTP 403), so the statement is true of our tools but not of the document. **Fix.** Link the primary in the source note so a reader can open it.

### F29. `style` The patch leaves a list item without its punctuation
- The struck text ends in a semicolon because (a)(2) is 1 of 6 items in a series. The inserted text ends in a period, as NIST printed it, and reads "inch-pound system measurement" without "of". Keep NIST's words, but add to the wording line that a drafter would need to fix both.

## Verified
- Constitution, clause 5, quoted exactly. https://www.archives.gov/founding-docs/constitution-transcript
- Pound = 0.453 592 37 kg, inch "exactly equivalent to 25.4 millimeters", both effective July 1, 1959. https://www.ngs.noaa.gov/PUBS_LIB/FedRegister/FRdoc59-5442.pdf
- Customary units derived from metric standards since 1893; the 1893 values refined in 1959. https://www.ngs.noaa.gov/PUBS_LIB/FedRegister/FRdoc59-5442.pdf
- Mendenhall Order, April 5, 1893: "has never been definitely exercised" (line-break hyphen and OCR error only). https://www.govinfo.gov/content/pkg/GOVPUB-C13-e4ebfdc3446aa55ca5b94ddf1ce10956/pdf/GOVPUB-C13-e4ebfdc3446aa55ca5b94ddf1ce10956.pdf
- Survey foot 1200/3937 m, longer by 2 parts in 1 million. https://www.ngs.noaa.gov/PUBS_LIB/FedRegister/FRdoc59-5442.pdf
- Survey foot deprecated December 31, 2022. https://www.govinfo.gov/content/pkg/FR-2020-10-05/pdf/2020-21902.pdf
- Unit factors for teaspoon, tablespoon, cup, fluid ounce, pint and gallon. https://www.nist.gov/document/2026-nist-handbook-44-appendix-c
- "preferred system" for trade and commerce. https://www.govinfo.gov/content/pkg/COMPS-1851/pdf/COMPS-1851.pdf
- Nonbusiness use of customary units protected, 15 U.S.C. 205b(4). https://www.govinfo.gov/content/pkg/COMPS-1851/pdf/COMPS-1851.pdf
- "shall have no compulsory powers" (see F19). https://www.govinfo.gov/content/pkg/COMPS-1851/pdf/COMPS-1851.pdf
- Redline: struck words match 15 U.S.C. 1453(a)(2), every comma; also checked against Public Law 102-329. https://www.law.cornell.edu/uscode/text/15/1453
- Redline: inserted words match NIST Appendix A, checked on the page image. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- NIST's 2018 edits strike the random-package exemption. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- Label amendment approved August 3, 1992, effective February 14, 1994. https://www.congress.gov/102/statute/STATUTE-106/STATUTE-106-Pg847.pdf
- Before 1992 the label law required customary units only. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- Wine and spirits, paint, tools and motor oil are outside the act. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- A 750 mL wine label needs no customary units: they "may also be shown". https://www.law.cornell.edu/cfr/text/27/4.37
- A 500 g pasta box alone is unlawful (statute and FDA rule both). https://www.law.cornell.edu/cfr/text/21/101.7
- 49 states and D.C. in 2018; New York the exception, would not enforce. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- Metric-only labels would come with normal redesign. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- 1 label could serve all markets; language rules still differ. https://nvlpubs.nist.gov/nistpubs/OWMWP/NIST.OWMWP.06-13-2018.pdf
- Act excludes "exports to foreign countries". https://www.law.cornell.edu/uscode/text/15/1459
- "we cannot afford to alienate our consumers!", Procter & Gamble's Mr. Guay, p. 8; the company supports the change. https://www.nist.gov/document/voluntary-metric-labeling-dec2009pdf
- At least 1,137 packages, 19 stores, 17%, almost 57.5%, December 2009. https://www.nist.gov/packaging-and-labeling
- Orbiter: units error the root cause; factor 4.45; metric already specified; not caught by project processes. https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf
- $125 million, quoted from the JPL deputy director. https://spectrum.ieee.org/why-the-mars-probe-went-off-course
- $193.1 + $91.7 + $42.8 million for the Mars Surveyor '98 program. https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1998-073A
- Yin 2014: 287 parents, 42.5% against 27.6%, odds ratio 2.3 (1.2-4.4), for a deviation of more than 20% from the intended dose. https://pmc.ncbi.nlm.nih.gov/articles/PMC4187234
- Yin 2016: 2,110 parents randomized, 1.2 (1.01-1.4), 4.6 (4.2-5.1); every parent used all 3 tools (see F5). https://pmc.ncbi.nlm.nih.gov/articles/PMC5051204
- About a fourth of the 1971 firms expected tangible savings. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication345-4.pdf
- 1971 study recommended a planned 10-year change. https://nvlpubs.nist.gov/nistpubs/Legacy/LC/nistlettercircular1136r1997.pdf
- 1981 report of no mandate; closed fall 1982 for ineffectiveness and spending. https://nvlpubs.nist.gov/nistpubs/Legacy/LC/nistlettercircular1136r1997.pdf
- House, May 7, 1974, 153 to 240, on a motion to suspend the rules. https://voteview.com/rollcall/RH0930678
- House, September 5, 1975, 300 to 63. https://voteview.com/rollcall/RH0940376
- Staats: the act "no longer contained" the declaration of "a national policy of converting to the metric system". https://gao.gov/assets/110954.pdf
- Ford: "a completely voluntary one", December 23, 1975. https://www.fordlibrarymuseum.gov/library/document/0248/whpr19751223-012.pdf
- Executive Order 12770, July 25, 1991, transition plans. https://www.presidency.ucsb.edu/node/265449
- Sign deadline postponed June 1994. https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-95-156/html/GAOREPORTS-RCED-95-156.htm
- 1995 act: no federal metric requirement before September 30, 2000. https://www.everycrsreport.com/files/19970529_95-875_38877f9abfcc0f8b5d76e06a554f630c0b0c93de.html
- 1998 act removed the target date and left the choice to states. https://www.govinfo.gov/content/pkg/FR-1999-06-24/html/99-16027.htm
- 2009 rule: "the removal of metric signs from the MUTCD". https://www.govinfo.gov/content/pkg/FR-2009-12-16/pdf/E9-28322.pdf
- Wine sizes mandatory January 1, 1979. https://www.govinfo.gov/content/pkg/FR-2019-07-01/html/2019-13768.htm
- Spirits sizes mandatory January 1, 1980. https://www.govinfo.gov/content/pkg/FR-2019-07-01/html/2019-13767.htm
- Cars, tractors and earth-moving equipment switched in the 1970s and 1980s. https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir5425.pdf
- Defense had "not fully embraced" metric, 2010. https://www.oversight.gov/sites/default/files/oig-reports/IG-10-011.pdf
- NASA: $368 million over 7 years, October 2008, mainly from reuse of older hardware and software. https://www.oversight.gov/sites/default/files/oig-reports/IG-10-011.pdf
- Pharmacy bodies endorse milliliters only; household units persist, 2021. https://pmc.ncbi.nlm.nih.gov/articles/PMC7970405
- NIST rejects the 3-country claim: "all countries have recognized and adopted the SI, including the United States". https://www.nist.gov/pml/owm/metric-si/us-metrication-frequently-asked-questions-faqs
- Vera, Appendix A: list, test and 7 non-metric countries including Samoa. https://files.znu.edu.ua/files/Bibliobooks/Inshi37/0029663.pdf
- Australia, assented June 12, 1970: "as the sole system of measurement of physical quantities". https://legislation.gov.au/C1970A00016/asmade/1970-06-12/text/original/word
- Voluntary retail failed in 3 Australian states, then law. https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf
- New Zealand 1969-1979; South Africa decided 1966, trade metric November 1977. https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf
- British board advisory only, no compulsory powers. https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf
- Director General, Confederation of British Industry, June 1979: "at the moment we are in the worst of both worlds". https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf
- Canada: about 241,000 signs, 2 months, 1977, C$6.1 million. https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-95-156/html/GAOREPORTS-RCED-95-156.htm
- GAO: $334 million and $420 million, called ballpark or rough. https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-95-156/html/GAOREPORTS-RCED-95-156.htm
- Docket: 2,288 of 2,731, about 85% opposed; most cited cost. https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-95-156/html/GAOREPORTS-RCED-95-156.htm
- Battelle: $15.6 million to $826 million, as reported by CRS. https://www.everycrsreport.com/files/19970529_95-875_38877f9abfcc0f8b5d76e06a554f630c0b0c93de.html
- Nearly $71 million, attributed to opponents of repeal (see F23). https://www.everycrsreport.com/files/19970529_95-875_38877f9abfcc0f8b5d76e06a554f630c0b0c93de.html
- 1968 act gave the study 3 years. https://www.everycrsreport.com/files/19970529_95-875_38877f9abfcc0f8b5d76e06a554f630c0b0c93de.html
- Printers' bids over 30% higher, order canceled. https://www.gao.gov/assets/rced-94-23.pdf
- 1970 poll: 25% good idea, 59% bad idea. https://files.eric.ed.gov/fulltext/ED065342.pdf
- 1977 Gallup: 74% aware, 24% in favor. https://jamanetwork.com/journals/jama/article-abstract/358248
- 1977 Gallup: 60% of those aware opposed. https://www.wral.com/why-america-wont-go-metric/20326895/
- 2015 Rasmussen: 21%, 64%, 15%, likely voters. https://www.rasmussenreports.com/public_content/lifestyle/general_lifestyle/june_2015/to_metric_or_not_to_metric_that_is_the_question
- 2022 YouGov: 25%, 48%, 27%; all 4 age groups; margin 3.3 points. https://docs.cdn.yougov.com/339heyjzkc/tabs_Changes_to_American_Life_20220816.pdf
- Air Canada: 69 aboard; kilograms, pounds and the 1.77 factor (secondary source). https://code7700.com/case_study_air_canada_143.htm
- 188 of 193 member states used feet, late 2020 (secondary source). https://code7700.com/altimetry_metric.htm

- October 1996 act limits hard-metric block and recessed light fixtures in federal buildings, 15 U.S.C. 205l. https://www.govinfo.gov/content/pkg/COMPS-1851/pdf/COMPS-1851.pdf

## Not re-verifiable
Checked only against the dossier or search extracts.
- Pennsylvania: 1,291 events, 300 mix-ups, December 2008 to November 2015. The page returned HTTP 503 on 3 tries. A search extract of the same advisory repeats all of these figures.
- Pennsylvania: harm in 11 of 1,291. Same page; the extract did not show it. Dossier only (B-018).
- Korean Air Cargo 6316, 1,500 meters taken as 1,500 feet, both causes. The report is over the 10 MB limit. Flight International and a search extract agree on the cause and on 8 dead. https://flightglobal.com/crew-confusion-blamed-for-kal-freighter-crash-/37989.article
- NBS SP 345: 126 firms, $6.2 billion to $14.3 billion. The report is over the limit. The substudy SP 345-4 gives $6.2 billion and $14.4 billion, and confirms that the sample was not random.
- NBS SP 345: defense, $18 billion over 30 years. Dossier only (B-027).
- NBS SP 345: planned change cheaper than drift. Dossier only (B-025).
- Canada: moratorium after a court case, commission closed in 1985. The URL returned only an archive notice. Search extracts of the same newsletter series agree, with March 31, 1985.
- World Bank populations for 2025. The API did not answer. Shares recomputed from the repository file.
- Road mileage, 2024: 74.3%. The catalog page shows no mileage and the FHWA table returned HTTP 500. Recomputed from the dossier.
- Weather reports in Fahrenheit and miles per hour. The page shows those units in some items and states no policy.

## Absence claims
- **"We found no bill in Congress."** Two searches of mine found none either. The limit is disclosed in the method note but not where the claim is made, or beside "No bill in Congress is shown here". Worded acceptably.
- **"No official estimate covers the whole country after 1971"** (figure title). I found no official one. Say "that we found". GAO's 1978 report runs to 768 pages, was too large to open, and must be read before this title stands.
- **"We found none that finished without it."** See F7.
- **"Nobody has measured what that is worth"** (section 6). Absolute, with no stated search. Change to "We found no measurement of what that is worth."

## Consistency, politics and copy
- **Recomputed and correct:** 11 steps and 8 multipliers; 18 steps and 10 multipliers; 57 (but see F3); 6 countries, 402,534,339 people, 4.90%; 84.9%; 74.3% from the dossier's 2024 mileage; 193.1 + 91.7 + 42.8 = 327.6; 60% of 74% = 44%; the "not sure" column; 0.9144 / 36 = 0.0254; 2026 - 1971 = 55.
- **Sources:** there are 53, not 54, and every one is cited.
- **Politics:** no party name, party label or banned political word appears anywhere in the rendered article, its data tables, labels or metadata. Two pages the article links to still use version 1 copy: `dist/index.html` ("Republicans and Democrats have both put their names to the answer") and `dist/standard/index.html` ("If Republicans or Democrats could claim an article", "a partisan wedge"). Another change to the site's page templates was under way in the working tree while I wrote this (`standard.astro` removed, `review.astro` added), so rebuild and search again before launch.
- **Copy rules:** no en dash, em dash or Unicode minus. The only exclamation mark is inside the Procter & Gamble quotation. No banned words. No question titles. Numerals are consistent in the rendered text except "a quarter" in the `payback` row.

## Judgment calls for the editor
1. **`defect: met`.** Strongest objection: the evidence is 1 spacecraft, reports from 1 state that are not a rate, and a trial in which dual labels did as well as metric. None measures the cost of dual units to the country, and the row says so. After F2 the schooling estimate helps. Without it, `partly` is the honest verdict.
2. **`payback: partly`.** The brief's test is that recurring savings outweigh the one-time cost "on the evidence". The article's own evidence is "Not shown for the whole", "The gain is modest" and "it means much of the gain has been collected". A critic would say that is `not met`, which under the brief blocks recommendation of anything beyond stages 1 and 2.
3. **`prior-art: met`.** The examples prove sectors with 1 regulator and countries that legislated for shops. None is a country of this size that converted after 50 years of drift, and Britain, the closest case, stalled.
4. **Stage 2 gives GAO a job it has already tried.** The article cites GAO's 1979 testimony about a 2-year study and never tells the reader the study happened. A secondary account says GAO called the total cost "indeterminable"; I could not confirm that. The article should say why a second attempt would do better.
5. **Mars Climate Orbiter and Korean Air as evidence for a domestic label law.** The Orbiter contract already required metric and a contractor did not follow it. The Korean Air crash involved a Korean crew in Chinese airspace, and the world standard there is feet. The dossier says American adoption "would not have prevented it", and the article does not.
6. **Section title "Where someone owned the decision, the work got done".** Canada owned the decision, with a commission, and did not finish. The title is a thesis drawn from selected cases.
7. **"it means much of the gain has been collected"** (last item). A fair concession, but no source measures how much. Label it as our judgment.

## Corrections applied

Applied 2026-12-24. The findings above are left as written; they describe the article before this pass.

- **F1.** Fixed as recommended. The row is "Toward"; section 3 puts the lock-in in the label law as first written. The highlighted row is now December 1975, the act with no deadline.
- **F2.** Fixed as recommended. The "55 years" sentence is gone. GAO 1978 and 1979 and the 2021 schooling study are in section 2; the study is labeled abstract only and is not used in the scorecard.
- **F3.** Fixed as recommended.
- **F4.** Fixed, and taken further. The redline has a second part, ours, with a 2-year date for both agencies and a sentence that makes the label lawful on that date if the rules are late. FDA's unfinished rules lead section 7. The procedure (21 U.S.C. 371(e)) and the 2004 withdrawal were added; this report cites only the 2003 notice of intent.
- **F5.** Fixed as recommended. The 3 comparisons are drawn in the figure. Section 2 is retitled "Some errors start where the 2 systems meet".
- **F6.** Fixed as recommended.
- **F7.** Fixed as recommended.
- **F8.** Fixed as recommended.
- **F9.** Fixed with NIST's 2009 wording, which keeps the exemption. All 4 amended paragraphs are printed.
- **F10.** Fixed as recommended, in the text and the log.
- **F11.** Fixed as recommended.
- **F12.** Fixed as recommended.
- **F13.** Fixed as recommended, and the log row for 1988 carries the date.
- **F14.** Fixed as recommended.
- **F15.** Fixed as recommended.
- **F16.** Fixed as recommended.
- **F17.** Fixed as recommended, citing SP 345-4.
- **F18.** Fixed as recommended.
- **F19.** Fixed as recommended.
- **F20.** Fixed as recommended.
- **F21.** Fixed as recommended.
- **F22.** Fixed as recommended.
- **F23.** Fixed as recommended.
- **F24.** Fixed as recommended.
- **F25.** Fixed as recommended.
- **F26.** Fixed as recommended.
- **F27.** All 5 citations corrected. Printers point to the full report, p. 37. Gasoline cites the Energy Information Administration. Grade 5 has its own source. Road mileage is recomputed from the 2025 rows and is now 75.8%. Canada: no later source could be opened, so the text says only what the newsletter shows, that the closing was announced in 1984.
- **F28.** Fixed: the source note gives the address of the primary. The method note itself never said this; the source entry did.
- **F29.** Fixed differently. The 2018 wording is no longer printed. The 2009 wording also ends paragraph (2) with a period, and the note says so.
- **Absence claims.** All worded as the limits of a search. The estimates title now says "that we found" in substance: "The last broad official estimate we found is from 1971". GAO's 1978 report could still not be opened, and the method note says so.
- **Consistency.** The source list now has 69 entries, numbered in the order a reader meets them. Long runs of numbers under figures moved into the rows or the data tables. "A quarter" is "about 25%". The Procter & Gamble line is paraphrased.
- **Judgment calls.** 1: `defect` is `partly`. 2: the review scores stages 1 to 3 and says so; `payback` stays `partly`. 3: `prior-art` stays `met` for stages 1 to 3 only, with the limits stated. 4: section 6 says GAO has tried, why we would ask again, and what happens if it fails. 5: section 2 says neither accident is evidence for stage 1. 6: section 4 is retitled. 7: labeled as our judgment.
