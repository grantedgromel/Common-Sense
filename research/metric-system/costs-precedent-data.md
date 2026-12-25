# Article I, metric system: costs, harms, foreign precedent and data

Research dossier. Researched 2026-12-24. Companion files are in `data/`.

**How to read an entry.** Verification: READ = the source itself was fetched and read; READ (secondary) = a page that reports the original was read, the original was not; SNIPPET = seen only in search results; DERIVED = our arithmetic from READ sources. Confidence is high, medium or low. All money is nominal, in the year stated. Nothing here is adjusted for inflation.

**Access note.** gao.gov, congress.gov, faa.gov, oireachtas.ie, cbc.ca, apps.dtic.mil and several others refused or failed automated requests. They were left alone. Mirrors that openly serve the same document (govinfo.gov, the UNT web archive, archive.org) were used where they exist. Where none exists the entry says so.

**Quotes.** Checked by script against the downloaded texts. Quotes from scans (B-004, B-024, B-025, B-031, B-033, B-037, B-065) were checked by eye and have OCR errors and line-break hyphens corrected.

**The three findings that matter most**

1. No trustworthy current national estimate exists, for the cost of converting or for the cost of not converting. The best attempt is from 1971.
2. The documented American harm that is both current and routine is in medicine, not in space. The famous crashes are single events, and two of the five named incidents happened because of a transition.
3. Delay raises the price, and stopping halfway is the expensive outcome. The United Kingdom is the clearest case.

---

## 1. Incident ledger

### B-001. Mars Climate Orbiter was lost because ground software reported thrust data in pound-force seconds instead of newton-seconds.
- Figures: trajectory effect underestimated by a factor of 4.45; spacecraft about 170 km lower than planned at Mars on 1999-09-23. No casualties.
- Source: Mars Climate Orbiter Mishap Investigation Board Phase I Report, NASA, 1999-11-10. https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf
- Quote: "the root cause for the loss of the MCO spacecraft was the failure to use metric units in the coding of a ground software file, 'Small Forces,' used in trajectory models."
- Verification: READ. Confidence: high.
- Caveat: the Board named contributing causes too (undetected mismodeling, a navigation team unfamiliar with the craft, a trajectory correction not performed, weak communication). Its next sentence of judgment matters: "sufficient processes are usually in place on projects to catch these mistakes before they become critical." The metric system would have removed the root cause; so would following the interface specification, which already required metric.

### B-002. The $327.6 million figure is for two missions, the orbiter and the Mars Polar Lander, not the orbiter alone.
- Figures: $193.1 million spacecraft development + $91.7 million launch (estimated) + $42.8 million operations = $327.6 million (sum DERIVED).
- Sources: (a) JPL/NASA press kit, Mars Climate Orbiter Arrival, September 1999, https://www.jpl.nasa.gov/news/press_kits/mcoarrivehq.pdf ; (b) NASA NSSDC catalog, 1998-073A, https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1998-073A
- Quotes: (a) "Cost: $193.1M spacecraft development, $42.8M mission operations; total $235.9 million for both Mars Climate Orbiter and the Mars Polar Lander spacecraft (not including launch vehicles or landers Deep Space 2 microprobes)"; (b) "The Mars Surveyor '98 program spacecraft development cost 193.1 million dollars. Launch costs are estimated at 91.7 million dollars and mission operations at 42.8 million dollars."
- Verification: READ (both). Confidence: high.

### B-003. The figure used for the orbiter alone is $125 million.
- Sources: (a) James Oberg, "Why the Mars Probe Went Off Course", IEEE Spectrum, 1999-12-01, https://spectrum.ieee.org/why-the-mars-probe-went-off-course ; (b) NIST, U.S. Metrication FAQs, https://www.nist.gov/node/1822846
- Quotes: (a) Thomas Gavin, deputy director for space and earth science, NASA Jet Propulsion Laboratory: "A single error should not bring down a $125 million mission."; (b) "the 1999 crash of the $125 million NASA Mars Climate Orbiter spacecraft".
- Verification: READ (both). Confidence: medium-high. No NASA budget document that itemizes the $125 million was found.
- Use: "$125 million spacecraft". Do not write "$327.6 million orbiter".

### B-004. Korean Air Cargo Flight 6316 crashed at Shanghai on 1999-04-15 after the crew took a 1,500 meter clearance for 1,500 feet.
- Figures: 8 dead (3 crew, 5 on the ground); 40 injured on the ground (4 serious, 36 minor).
- Source: joint investigation final report, Civil Aviation Administration of China with Korean and U.S. participation, posted by the Bureau of Aircraft Accidents Archives. https://www.baaa-acro.com/sites/default/files/2021-01/HL7373.pdf (summary: https://www.baaa-acro.com/node/478606)
- Quote (finding 14): "The captain abruptly pushed the control column forward after he received further (but mistaken) confirmation from the first officer that their clearance altitude was 1,500 feet instead of 1500 meters." Probable cause: "the flight crew's loss of altitude situational awareness resulting from altitude clearance wrongly relayed by the first officer and the crew's overreaction with abrupt flight control inputs."
- Verification: READ (scanned text; OCR errors corrected in the quotes). Confidence: high.
- Caveats: the stated cause is wrong relay plus overreaction, not units alone. Most of the world flies altitude in feet; China uses meters. This is a cost of two systems in one industry, but American adoption of metric road signs or labels would not have prevented it. Injury counts vary: NIST says 37.

### B-005. Air Canada Flight 143 (the "Gimli Glider") ran out of fuel on 1983-07-23 after fuel was calculated in pounds and read as kilograms.
- Figures: 61 passengers and 8 crew, no deaths, minor injuries. 7,682 liters on board x 1.77 gave 13,597, taken as kilograms; the correct figure is about 6,170 kg. Needed: 22,300 kg.
- Source: Final Report of the Board of Inquiry (Justice George H. Lockwood), April 1985, as quoted at length in https://code7700.com/case_study_air_canada_143.htm . The report is hosted at faa.gov, which refused the request (HTTP 403).
- Quotes (Board, Part II, via the case study): "a decision was taken, in line with Canadian government policy, to order them with their fuel gauges reading in kilograms, a metric measurement"; "supplied to those making the calculations in Montreal and Ottawa was 1.77. This is the figure to convert litres to pounds."
- Verification: READ (secondary). Confidence: high on mechanism.
- **Cuts both ways.** This was transition risk: a new metric airplane in a pounds fleet. It is an argument for care, and against a long mixed period.

### B-006. The Lockwood board reportedly recommended converting the whole Air Canada fleet to metric at once, because a mixed fleet was the more dangerous state.
- Source: Wikipedia, "Gimli Glider", citing the Lockwood report. https://en.wikipedia.org/wiki/Gimli_Glider
- Quote (Wikipedia, not the Board): "The board also recommended the immediate conversion of all Air Canada aircraft from imperial units to SI units, since a fleet using a mix of units was more dangerous than an all-imperial or an all-metric fleet."
- Verification: READ (secondary); the report's Part V was not opened. **Treat as UNVERIFIED until someone opens the report by hand.** It is the best single sentence for the article if it holds. https://www.faa.gov/sites/faa.gov/files/2024-12/Recommendations_PartV.pdf

### B-007. A Tokyo Disneyland Space Mountain vehicle derailed on 2003-12-05 because axles were ordered from superseded inch drawings.
- Figures: axles 44.14 mm instead of 45.00 mm; no injuries; cost not published.
- Source: NIST Office of Weights and Measures, "Metrication Errors and Mishaps", updated 2025-08-27. https://www.nist.gov/node/1709841
- Quote: "In 1995, the design drawings were converted to metric and marginally adjusted. Both the original customary drawings and the metric drawings were maintained. When parts were ordered for the Space Mountain coaster, the original drawings were accidentally used".
- Verification: READ (NIST). The operator's own January 2004 statement was seen only as a search snippet of a forum repost. Confidence: medium-high.
- **Transition risk**: a conversion with the old drawings left in circulation.

### B-008. The U.S. House of Representatives overbought carbon offsets in 2007 by confusing short tons with metric tons.
- Figures: 24,000 short tons called for; 30,000 metric tons bought; about 9,075 short tons too many; estimated excess $24,447.
- Source: NIST, same page as B-007.
- Quote: "This excess offset cost the House an estimated $24,447."
- Verification: READ (NIST). Confidence: medium-high; the House document was not opened. Small, exact and nonpartisan in mechanism, though carbon offsets are a partisan subject. Use with care or leave out.

### B-009. NIST's own statement of the pattern.
- Source: NIST, "Metrication Errors and Mishaps" (B-007).
- Quote: "Simultaneously using two measurement systems, however, often causes unit errors; in some cases, these errors have been extraordinarily costly, while others have caused fatalities."
- Verification: READ. Confidence: high as NIST's position. No rate is given.

**Dual-system incidents:** B-001, B-004, B-008, and the medical events in section 2. **Transition incidents:** B-005, B-007.

**Dropped for lack of a source we could open:** the Laufenburg bridge height error on the Swiss-German border, and other cases from lists that circulate online. One search was made; no primary source came up. They are unverified, not disproved.

---

## 2. Medication dosing

### B-010. Parents given teaspoon or tablespoon instructions had about twice the odds of a dosing error of parents given milliliters only.
- Figures: n = 287 parents, 2 emergency departments. Error against intended dose: 42.5% vs 27.6% (P = .02), adjusted odds ratio 2.3 (95% CI 1.2-4.4). Error against prescribed dose: 45.1% vs 31.4% (P = .04), adjusted odds ratio 1.9 (95% CI 1.03-3.5). Error defined as more than 20% off.
- Source: Yin HS et al., "Unit of Measurement Used and Parent Medication Dosing Errors", Pediatrics 2014;134(2):e354-e361. https://pmc.ncbi.nlm.nih.gov/articles/PMC4187234
- Quote: "parents who used teaspoon or tablespoon units had twice the odds of making an error with the intended (42.5% vs 27.6%, P = .02; adjusted odds ratio=2.3; 95% confidence interval, 1.2-4.4) and prescribed (45.1% vs 31.4% ...) dose".
- Verification: READ (full text). Confidence: high.
- Caveat, from the paper: "This was a cross-sectional study ... conclusions about causality cannot be made."

### B-011. Overall, 39.4% of parents mismeasured the intended dose and 41.1% the prescribed dose; 16.7% used a kitchen spoon.
- Source and verification: as B-010. READ. Confidence: high.

### B-012. A larger randomized experiment by the same group found a real but much smaller unit effect.
- Figures: n = 2,110 parents, 3 clinics. Teaspoon-only label against milliliter-only label and tool: adjusted odds ratio 1.2 (95% CI 1.01-1.4). Cups against syringes: 4.6 (95% CI 4.2-5.1). 84.4% made at least 1 error; 21.0% at least 1 large error (more than twice the dose).
- Source: Yin HS et al., "Liquid Medication Errors and Dosing Tools: A Randomized Controlled Experiment", Pediatrics 2016;138(4). https://pmc.ncbi.nlm.nih.gov/articles/PMC5051204
- Quote: "Use of a teaspoon-only label (with a milliliter and teaspoon tool) was associated with more errors than when milliliter-only labels and tools were used (adjusted odds ratio = 1.2; 95% confidence interval, 1.01-1.4)."
- Verification: READ. Confidence: high.
- **If the article cites B-010 it must cite this.** This is the stronger design and the weaker effect. The tool (syringe or cup) matters far more than the unit.

### B-013. The American Academy of Pediatrics calls for milliliters only.
- Source: AAP policy statement, "Metric Units and the Preferred Dosing of Orally Administered Liquid Medications", Pediatrics, 2015, doi 10.1542/peds.2015-0072. Read through (a) AHRQ PSNet summary, https://psnet.ahrq.gov/issue/metric-units-and-preferred-dosing-orally-administered-liquid-medications ; (b) a pharmacy-council leaflet hosted by FDA, https://www.fda.gov/media/88498/download
- Quotes: (a) "This policy statement recommends use of milliliter-based dosing devices to enable metric-based administration of liquid medications to pediatric patients."; (b) attributing to AAP: "use mL-only and avoid spoon-based or nonmetric units".
- Verification: READ (secondary); the statement's own text was not opened. Confidence: high on the position.

### B-014. The spoon mix-ups have fixed sizes: teaspoon for tablespoon is a 3-fold error, teaspoon for milliliter a 5-fold error.
- Source: leaflet hosted by FDA (B-013b); National Council for Prescription Drug Programs, white paper version 2.0, 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC7970405
- Quote: "Common dosing errors include confusion between teaspoons and tablespoons, resulting in 3-fold dosing errors, and teaspoons and mLs, resulting in 5-fold dosing errors."
- Verification: READ. Confidence: high.

### B-015. Metric-only is already the endorsed standard across American pharmacy, and is not universally followed.
- Source: NCPDP white paper 2021 (B-014).
- Quotes: "Milliliter (mL) should be the universal standard unit of measure used on prescription container labels of oral liquid medications."; "use of household units (e.g., teaspoon) on prescription container labeling instructions for oral liquid medications persists in community pharmacy settings."
- Also in the leaflet: "Teaspoon no longer is defined by USP as a standard unit of measure, and USP standards now require that dosing devices packaged with commercially available oral medications only include metric markings."
- Verification: READ. Confidence: high. Bodies listed as endorsing: NABP, USP, ASHP, AMA, APhA, AAP; the paper also cites ISMP, FDA draft guidance and the Joint Commission.

### B-016. CDC supports milliliters on labels and dosing devices.
- Source: CDC, "About the PROTECT Initiative", https://www.cdc.gov/medication-safety/protect/index.html
- Quote: "Use of milliliters (mL) on liquid medication packaging, labels and dosing devices (such as oral syringes and dosing cups) helps reduce errors when measuring and giving doses."
- Verification: READ. Confidence: high. CDC also says unintentional overdoses are the leading cause of emergency visits in young children, but most of those are children finding the medicine, not unit errors. Do not join the two.

### B-017. In Pennsylvania, confusing pounds with kilograms was the largest single category of patient-weight medication errors in the first study: 129 of 479 reports, 26.9%.
- Source: Pennsylvania Patient Safety Authority, Advisory, March 2009 (reports from June 2004 to November 2008). https://patientsafety.pa.gov/ADVISORIES/Pages/200903_10.aspx
- Quote: "weighing and documenting patients' weights in pounds introduces the need to then calculate the weight into kilograms, an error-prone process".
- Verification: READ. Confidence: high.

### B-018. In the follow-up study it was 300 of 1,291 reports, 23.2%, and 74.8% of all the weight-related errors reached the patient.
- Source: Pennsylvania Patient Safety Authority, Advisory, June 2016 (December 2008 to November 2015). https://patientsafety.pa.gov/ADVISORIES/Pages/201606_50.aspx
- Quote: "the most common factors involved were documented weight too high (23.8%, n = 307), confusion between pounds and kilograms (23.2%, n = 300), and documented weight too low (14.9%, n = 192)."
- Verification: READ. Confidence: high.
- **Caveat that must travel with it:** 0.9% (n = 11) of the 1,291 events resulted in patient harm. "Reached the patient" is not "harmed". The 74.8% covers all weight errors, not only unit errors. These are reports in 1 state, not a rate.

### B-019. A documented case: 160 pounds was entered as 160 kilograms, and a patient given a clot-dissolving drug hemorrhaged.
- Source: as B-018.
- Quote: "The physician placed the patient's weight into the record but placed the pounds in as kilograms (i.e., 160 pounds was input as 160 kg) ... The patient subsequently hemorrhaged and required intubation and chest tube insertion for hemothorax."
- Verification: READ. Confidence: high. Report narratives are edited for confidentiality and do not prove the overdose caused the bleed.

### B-020. The national coordinating council on medication errors recommends metric-only patient weights.
- Source: NCC MERP, recommendations adopted 2018-10-25. https://www.nccmerp.org/recommendations-weigh-patients-and-document-metric-weights-ensure-accurate-medication-dosing-adopted
- Quotes: "In the United States, most patients are weighed in pounds."; "Measure and document patient weights in metric units only."; "modify the scale to lock out the ability to weigh in pounds."
- Verification: READ. Confidence: high.

### B-021. The Joint Commission told hospitals in April 2008 to weigh pediatric patients in kilograms; ISMP lists metric-only weights as a best practice.
- Sources: NIST, Metrication Case Studies, https://www.nist.gov/node/1709826 (describes the Joint Commission Sentinel Event Alert 39); Emergency Nurses Association position statement, 2026, https://www.ena.org/sites/default/files/2026-01/WeighingAllPatientsinKilograms.pdf
- Quote (NIST): "The Joint Commission states that kilograms should be the standard nomenclature for weight on prescriptions, medical records, and staff communications."
- Verification: READ (secondary). Confidence: high. ENA also cites a 2018 ISMP survey finding fewer than 60% of hospitals fully comply for adults; the survey was not opened and another version of the ENA paper dates it differently, so do not use the number.

**No national count of unit-related medication errors was found.** The often-quoted figure of about 70,000 emergency visits a year covers all pediatric overdoses and could not be confirmed here (UNVERIFIED).

---

## 3. The cost of two systems, and of converting

Reliability ratings: A = official, documented method, still usable; B = official but old, soft or partial; C = interested party or company self-report; D = folklore.

### B-022 (rating A, as a statement of absence). There is no trustworthy current national estimate of either cost.
- Support: the 1971 study is the only full attempt found; GAO in 1995 on signs, "No comprehensive national estimate of the costs to convert U.S. highway signs to metric units has been developed"; the U.K. Metrication Board in 1980, "No country has been able to calculate the costs of going metric" (https://ukma.org.uk/wp-content/uploads/2021/04/met1980.pdf).
- Verification: READ (all three). Confidence: high that none was found; medium that none exists.

### B-023 (rating B). In 1971 the National Bureau of Standards put the cost to manufacturing most likely between $6.2 billion and $14.3 billion over about 10 years.
- Figures: straight extrapolation from 126 volunteer firms gave about $25 billion; adjusted cases gave $32.6 billion, $14.3 billion and $6.2 billion.
- Source: "A Metric America: A Decision Whose Time Has Come", NBS Special Publication 345, July 1971, pp. 109-110. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication345.pdf
- Quote: "the survey team concluded that the highest figure is excessive and that the actual figure probably lies somewhere between $6.2 billion and $14.3 billion."
- Verification: READ. Confidence: high on what it says; low as a guide to today. The sample was "by no means a random or representative sample".

### B-024 (rating B). The same study put the cost of running both systems for standard parts and materials at about $0.5 billion a year in manufacturing during a transition.
- Source: as B-023, pp. 101-105.
- Quote: "the average annual cost of maintaining dual capability for the manufacture of standard parts and materials (i.e., about $0.5 billion per year)".
- Verification: READ. Confidence: high on the text. This is 1971 dollars and a modeling input. **It is the only official annual figure for dual capability that was found.** It does not measure the present cost of not converting.

### B-025 (rating B). The study's central conclusion: change is cheaper by plan than by drift.
- Source: as B-023, pp. 101, 110-111.
- Quotes: "no matter what figure is used, there is a clear-cut advantage ... in changing to metric by plan rather than drifting without one."; "it will be less costly and the benefits will come sooner, if the nation changes to metric by plan rather than leaving the change to chance."
- Verification: READ. Confidence: high. Assumptions: 10-year plan against 50-year drift. The United States is now 55 years into the drift.

### B-026 (rating B). It expected a trade gain of $600 million a year, and only about one-fourth of firms expected direct savings.
- Source: as B-023, pp. 103-104.
- Quote: "About one-fourth of the companies said that tangible savings would result and that these savings would compensate for costs over a period of 12 to 15 years."
- Verification: READ. Confidence: high. The second half is a weakness for the case and should be told.

### B-027 (rating B). Government and schools, 1971: defense $18 billion over 30 years; 55 civilian agencies about $60 million a year for 10 years; textbooks and equipment about $1 billion.
- Source: as B-023, pp. 111-112 and the education section.
- Quote: "appropriations for the Department of Defense over a 30-year conversion period would have to be increased by a total of $18 billion, most of it (about 75%) during the first 10 years." On schools: "most of the $1 billion could be completely absorbed" because books are replaced anyway.
- Verification: READ. Confidence: high. The defense figure exceeds the likely manufacturing figure and must not be left out.

### B-028 (rating A). NASA estimated $368 million over 7 years to run its Constellation program in metric, and dropped the plan.
- Figures: Orion $67 million, Ares I $231 million, ground operations $70 million; estimate of October 2008. Popularly rounded to $370 million.
- Source: NASA Office of Inspector General, IG-10-011, March 2010. https://www.oversight.gov/sites/default/files/oig-reports/IG-10-011.pdf
- Quote: "initial cost estimates for implementing the metric system in the Constellation Program totaled $368 million over a 7 year-period". Cause: "the reuse of hardware and software from previous NASA programs, including the Space Shuttle, that did not use the metric system".
- Verification: READ. Confidence: high.
- Corrections: it was for Constellation, not "NASA" and not "converting the shuttle". It is mostly the cost of inherited inch hardware. NASA did no benefit-cost analysis: "Agency officials did not conduct any of these analyses". The President's fiscal 2011 budget proposed canceling the program, and the request was put on hold.

### B-029 (rating A). NASA's inspector general found that the Pentagon's inch-based buying holds the aerospace industry in place.
- Source: as B-028.
- Quote: "because the Department of Defense (DoD) has not fully embraced the metric system as the manufacturing standard in its projects, and because of the size of its contracts, DoD exerts an overriding influence on the U.S. aerospace industry."
- Verification: READ. Confidence: high. A strong causal fact for "why it is not law".

### B-030 (rating A). NASA's first inspector-general review of its metric use was dated 2001-02-20, report G-00-021.
- Source: cited in IG-10-011 (B-028). The 2001 report itself was not opened.
- Verification: READ (secondary). Confidence: high on existence and date.

### B-031 (rating A). GAO, 1994: federal conversion was stalled by an inch-based market, and forcing the issue raised prices.
- Example: printers bid "over 30 percent higher" for two tax publications in A4 size, and the job was canceled.
- Source: GAO/RCED-94-23, "Metric Conversion: Future Progress Depends Upon Private Sector and Public Support", 1994-01-13. Full text via UNT archive: https://webarchive.library.unt.edu/eot2008/20081129080603/http://archive.gao.gov/t2pbat4/150656.pdf ; summary: https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-94-23/html/GAOREPORTS-RCED-94-23.htm
- Quotes: "Metric use among the United States government, private sector, and public is only inching along"; "printing contractors responded with bids over 30 percent higher than the cost of printing the jobs in the 8.5-by-11 inch size and therefore cancelled the bid."
- Verification: READ (OCR corrected). Confidence: high.

### B-032 (rating A). GAO, 1978, advised caution: costs were real and inevitability unproven.
- Source: GAO/CED-78-128, "Getting a Better Understanding of the Metric System: Implications If Adopted by the United States", 1978-10-20; official abstract at https://gao.justia.com/department-of-commerce/1978/10/getting-a-better-understanding-of-the-metric-system-ced-78-128
- Quote: "there is insufficient evidence to support or refute the belief that conversion to the metric system in the United States is inevitable. Costs will be incurred for education, converting computer systems and databases, changing laws, maintaining inventories, and changing product sizes."
- Verification: READ (abstract only). Confidence: high.

### B-033 (rating C). General Motors' cost came in at a small fraction of its first estimate, by its own account.
- Figures: 1972 restudy 28% of the 1966 estimate; 1973 study 19%; experience "only 4 per cent".
- Source: press article "Going Metric: a Lot Easier And Cheaper Than Expected", about 1976, reprinted in a CIA file, CIA-RDP85-00988R000400060018-4. https://archive.org/details/CIA-RDP85-00988R000400060018-4
- Quote (Everett Baugh, GM metric planning): "In 1973, another study brought it down to 19 per cent. Now, practical experience suggests that the real cost will be only 4 per cent of the original estimate."
- Verification: READ. Confidence: medium. GM never gave the dollar base here, the method changed (new models only), and it is a company speaking for itself. The publication name does not appear in the file.
- The same article: Ford's all-metric Pinto engine, "We didn't try to measure the added expense, because we thought that would cost more than the conversion itself"; Deere, "We've had no real problems yet"; a set of metric sockets for most Ford workers cost $7.50.

### B-034 (rating C). GM reported $1.6 million a year saved on standardized wire and a cut in fan-belt sizes from more than 900 to fewer than 100.
- Source: NIST, Metrication Case Studies (B-021).
- Quote: "this improvement in wire efficiency reduced costs by $1,600,000 each year. This single fiscal benefit surpassed General Motor's annual metrication costs."
- Verification: READ. Confidence: medium. NIST gives no primary source; the same number appears in a 1984 trade-council list.

### B-035 (rating C). Caterpillar converted slowly, reported savings, and kept inch fasteners.
- Figures: NIST says steel sheet sizes fell from 74 to 34 and savings ran $900,000 to $1,000,000 a year. The U.S. Metric Board's own case study says 70 to 43.
- Sources: NIST (B-021); U.S. Metric Board, "Metric Usage Study: A Look at Six Case Histories", 1982, https://archive.org/details/DTIC_ADA118601
- Quotes (Metric Board): "Caterpillar had stocked 70 different customary sizes"; "for up to 50 years after we started a change we would have to stock both metric and inch fasteners"; "the same reductions might have been achieved without metrication".
- Verification: READ (both). Confidence: medium. The two official sources disagree; prefer the 1982 case study.

### B-036 (rating C). National Distillers' change to metric bottles cost about $5 million, about one-third of 1% of sales over 3 years.
- Source: Metric Board 1982 (B-035).
- Quote: "The conversion cost the company an estimated $5 million." The company also said it lost up to $1 million in profit in the transition through pricing confusion.
- Verification: READ. Confidence: medium-high. **A useful model: a whole U.S. consumer industry (wine and spirits) already switched.**

### B-037 (rating B). Working in both systems cost British firms nearly 3% of home sales, in a 1979 survey of over 800 firms.
- Source: U.K. Metrication Board, Final Report, 1980, para. 2.24 (B-022).
- Quote: "over 50% of production is still in imperial; the costs of dual working are nearly 3% of the annual value of home sales; and the capital costs of metricating could be recovered in less than two years."
- Verification: READ (transcript hosted by an advocacy group; the percent sign is garbled in the file and is our reading). Confidence: medium. "Preliminary analysis", by a board created to promote coordination. **The only survey-based figure found for the cost of running two systems, and it is British and 47 years old.**

### B-038 (rating B). NIST's current position on cost.
- Source: NIST, "Metrication Costs and Benefits", updated 2025-08-27. https://nist.gov/pml/owm/metrication-costs-and-benefits
- Quote: "Organizations that have converted generally have found that costs are less than anticipated and that the efficiency benefit of utilizing the SI ... exceeds the cost of conversion."
- Verification: READ. Confidence: high as NIST's view; no numbers behind it on the page.

### B-039 (rating A). The European Union planned to ban non-metric labels from 2010 and then allowed them indefinitely.
- Source: Directive 2009/3/EC of 2009-03-11, amending 80/181/EEC. https://www.legislation.gov.uk/eudr/2009/3
- Quotes: "Directive 80/181/EEC authorises the use of supplementary indications ... until 31 December 2009. However, in order to avoid creating obstacles for Community undertakings exporting to certain third countries that require products to be marked in other units ... it is appropriate to maintain the authorisation"; Article 3(2): "The use of supplementary indications shall be authorised."
- Verification: READ. Confidence: high. The country that required other units was the United States: our Fair Packaging and Labeling Act forbids a metric-only label.

### B-040 (rating C). The U.S. government told the EU a metric-only rule would cost industry several hundred million dollars, quoting a trade alliance.
- Source: U.S. Government comments to the European Commission, February 2007. https://www.nist.gov/document/usgcommentstoeuconsultfeb2007pdf
- Quote: "the Alliance estimated compliances costs conservatively in excess of several hundred million dollars." (Transatlantic Labeling Alliance survey, 1999, covering more than $250 billion in trade.)
- Verification: READ. Confidence: high on the text, low on the number.
- **Irony to use carefully:** in 2007 Washington lobbied to keep inch labels lawful in Europe.

### B-041 (rating A). NIST says letting U.S. companies label in metric only would help them export.
- Source: NIST, "European Union (EU) Metric Directive". https://www.nist.gov/pml/owm/european-union-eu-metric-directive
- Quote: "Modifying the U.S. Fair Package and Labeling Act (FPLA) to permit a metric labeling option will help U.S. businesses benefit from expanded exports".
- Verification: READ. Confidence: high. **The smallest useful statute: permission, not compulsion. It compels no one.** (Judgment, not a finding: relabeling costs would be voluntary.)

---

## 4. How other countries did it

### B-042. Australia finished because the law named the goal: one system.
- Source: Metric Conversion Act 1970 (No. 16 of 1970), assented 1970-06-12. https://legislation.gov.au/C1970A00016/asmade/1970-06-12/text/original/word
- Quote (s. 5): "The object of this Act is to bring about progressively the use of the metric system of measurement in Australia as the sole system of measurement of physical quantities."
- Verification: READ. Confidence: high. Compare the U.S. act of 1975, which had voluntary use and no date.

### B-043. Voluntary retail conversion failed in Australia and compulsion ended the confusion.
- Source: U.K. Metrication Board Final Report 1980, para. 4.6 (B-022).
- Quotes: "Voluntary programmes in the retail sector were originally introduced in three States but failed due to consumer confusion and trade disadvantage."; "The Metric Conversion Board claims that resistance and confusion disappeared overnight when metric units became mandatory."
- Verification: READ. Confidence: high on the first; the second is a claim by an interested board and the report labels it so.

### B-044. Australia changed nearly every road sign within a month of 1974-07-01.
- Source: Kevin Wilks, "Metrication in Australia", Commonwealth of Australia, 1992, extract at https://metricviews.uk/2024/07/01/50-years-of-metric-road-signs-in-australia/
- Quotes: "practically every road sign in Australia was converted within one month."; method: covered metric signs were installed beside the old ones beforehand. "Despite suggestions by people opposed to metrication that ignorance of the meaning of metric speeds would lead to slaughter on the roads, such slaughter did not occur."
- Verification: READ (secondary: an extract on an advocacy site; the book is out of print and no open copy was found). Confidence: medium-high.

### B-045. Australia's Board spent A$5.955 million in 11 years; Canberra gave the states a further A$10 million; the road campaign cost A$200,000; private cost was never determined.
- Source: Wikipedia, "Metrication in Australia", citing Wilks. https://en.wikipedia.org/wiki/Metrication_in_Australia
- Quote: "The cost of metrication for the private sector was not determined".
- Verification: READ (secondary). Confidence: medium.

### B-046. Canada changed about 241,000 signs in 2 months in 1977 for C$6.1 million, C$25.43 a sign.
- Source: GAO/RCED-95-156, 1995-07-07. https://www.govinfo.gov/content/pkg/GAOREPORTS-RCED-95-156/html/GAOREPORTS-RCED-95-156.htm
- Quote: "In 1977, the Canadian Ministries changed about 241,000 signs (using overlays) on 300,000 miles of highway ... The conversion took 2 months and cost about $13.4 million in 1995 U.S. dollars, or $55.70 per sign ($6.1 million or $25.43 per sign in 1977 Canadian dollars)."
- Verification: READ. Confidence: high. DERIVED: about C$0.26 per resident (1977 population 23,725,843, World Bank).

### B-047. Two weeks after Canada's change, drivers' speeds were indistinguishable from before.
- Source: Michael L. Matthews, University of Guelph, reported in Metric Commission Canada's newsletter, 1984 no. 1. https://publications.gc.ca/collections/collection_2026/isde-ised/me21-3/Me21-3-1984-1-eng.pdf
- Quote: "After two weeks of driving under conditions with metric signing, travelled velocity is indistinguishable from pre-metrication conditions."
- Verification: READ (newsletter; the study was not opened). Confidence: medium. Radar at only 4 locations, reported by the agency responsible.

### B-048. Canada stopped halfway, and its own minister explained why.
- Facts: an Ontario court ruled for two Toronto gasoline dealers who sold by the gallon; the government declared a moratorium on enforcing some retail rules; the Metric Commission closed on 1985-03-31.
- Source: Metric Commission newsletter, 1984 no. 5. https://publications.gc.ca/collections/collection_2026/isde-ised/me21-3/Me21-3-1984-5-eng.pdf
- Quotes: "The government has declared a moratorium on the application of regulations dealing with the sale of certain consumer products in metric measure, pending the appeal."; Judy Erola (Liberal), Minister of Consumer and Corporate Affairs: industry had converted "with hardly a ripple", but the public met it as "a foreign invention with socialist overtones".
- Verification: READ. Confidence: high.
- **Correction:** the phase-out was announced in spring 1984 by the Liberal government. Accounts that credit it only to the Progressive Conservative government elected in September 1984 (Brian Mulroney) are incomplete.

### B-049. Halfway produced the disorder it was meant to avoid.
- Source: Metric Commission newsletter, 1984 no. 6. https://publications.gc.ca/collections/collection_2026/isde-ised/me21-3/Me21-3-1984-6-eng.pdf
- Quote: stores were "sliding back because of the government moratorium on enforcement of metric regulations", leaving "a very confusing marketplace".
- Verification: READ. Confidence: medium-high. The speaker was an interested retailer-side participant.

### B-050. New Zealand and South Africa finished in about a decade each.
- New Zealand: board 1969 to end of 1979; retail metric compulsory at the retailers' own request, 1978-04-01 to 1979-06-30. South Africa: decision 1966, board 1967, trade exclusively metric from 1977-11-18, and the state paid to convert traders' scales and fuel pumps.
- Source: U.K. Metrication Board 1980, paras. 4.16-4.24 (B-022).
- Quotes: "After retail federations requested that metric units should be made mandatory the Government issued regulations"; "The Government agreed to pay compensation for the conversion of assizeable measuring instruments used in trade, including retail scales and petrol pumps."
- Verification: READ. Confidence: high. The start of South Africa's board (1967) is SNIPPET. Compensation for small traders is a design feature worth copying.

### B-051. India converted by compulsion, in phases, from 1956 to 1962.
- Figures: act of December 1956, in force 1958-10-01; weights mandatory October 1960; measures April 1962. Expected cost to organized industry at most Rs 1 crore (10 million) a year for 10 years.
- Sources: Indian Standards Institution, "Weights and Measures" special report SP 4:1969, https://law.resource.org/pub/in/bis/S01/is.sp.4.1969.pdf ; dates from Wikipedia, "Metrication".
- Quote: "it seems reasonable now to accept Rs 1 crore (10 million) per year over a period of 10 years as the maximum likely cost to organized industry".
- Verification: READ (cost); READ (secondary, dates). Confidence: medium. This is an estimate before the fact.

### B-052. Ireland changed all speed limits overnight on 2005-01-20, with about 58,000 signs.
- Figures: 35,000 old signs replaced and 23,000 new ones. Government cost estimate EUR 11.5 million, of which EUR 2.5 million was publicity.
- Sources: Taipei Times (wire report), 2005-01-21, https://www.taipeitimes.com/News/world/archives/2005/01/21/2003220320 ; 4NI, https://www.4ni.co.uk/northern-ireland-news/36679/signs-and-speed-limits-to-change-in-republic ; Irish Times, https://www.irishtimes.com/news/gardai-say-motorists-coping-well-with-metrication-1.1311645
- Quotes: "workers replaced 35,000 old signs and hammered in 23,000 new ones"; "the total cost of the changeover will be 11.5 million euro of which 2.5m is being spent on a public information campaign"; police reported "no incidents of particular note" on day one.
- Verification: READ (press). Confidence: medium-high. An early press estimate was EUR 30 million (Irish Times). SNIPPET only: a Dail answer of 2006-03-30 gives EUR 4.088 million for supplying and delivering about 59,000 signs, about EUR 69 a sign (DERIVED). No audited total was found.

### B-053. The United Kingdom had a board with no power and no brief to persuade.
- Source: U.K. Metrication Board 1980, paras. 1.6-1.7, 1.10 (B-022).
- Quotes: "The misapprehensions might have been overcome if the Board had been able to campaign in favour of the adoption of the metric system. Our terms of reference did not permit us to do this."; "no compulsory powers would be sought, and that the Metrication Board would be advisory only."
- Verification: READ. Confidence: high. Total cost of the Board 1969-1980: GBP 8,319,000 (Hansard, 1979-11-14, https://api.parliament.uk/historic-hansard/written-answers/1979/nov/14/metrication-board , READ).

### B-054. British industry's verdict on stopping halfway.
- Source: as B-053, paras. 2.22-2.23.
- Quotes: director general of the Confederation of British Industry, June 1979: "at the moment we are in the worst of both worlds"; joint conference, April 1979: "prolonged general working in the two systems of measurement harms efficiency and imposes substantial cost penalties". Dual stocks of fasteners alone were put at GBP 40 million.
- Verification: READ. Confidence: high.

### B-055. Britain put off its road signs and the official estimate grew from under GBP 10 million to about GBP 700 million.
- Figures: 1970, about GBP 2 million for speed-limit signs; 1976, about GBP 4 million for speed-limit signs; January 1978, GBP 7.5 to 8.5 million for all signs in the U.K.; 2006, GBP 680 to 760 million for about half a million signs.
- Sources: Hansard 1976-06-30, https://api.parliament.uk/historic-hansard/written-answers/1976/jun/30/road-signs-metrication ; Hansard 1978-01-13, https://api.parliament.uk/historic-hansard/written-answers/1978/jan/13/metrication-road-signs (both READ); 1970 and 2006 from UKMA and Metric Views, https://ukma.org.uk/wp-content/uploads/2017/07/msaupdate.pdf and https://metricviews.uk/2023/11/16/government-cost-estimates-to-convert-all-uk-speed-limit-signs-to-km-h-in-1970-were-far-below-30-million-in-todays-money/ (READ, secondary).
- Quote (William Rodgers, Labour, Secretary of State for Transport, 1978): "At current prices, between 7 1/2 and 8 1/2 million [pounds]."
- Confidence: high for 1976 and 1978; medium for 1970 and 2006 (advocates quoting government papers).
- **Caveats.** Nominal figures: prices rose severalfold between 1978 and 2006. The 2006 number adds 25% for design and 45% to 65% "optimism bias" and is disputed; UKMA's own estimate was GBP 80 million. Do not present the ratio as pure cost of delay.

---

## 5. Adoption dataset: results

### B-056. Of 197 states, 189 have a recorded year of official adoption; 6 have none on record; for 2 the year was not established.
- By our status rule: 182 metric, 11 partial, 4 not adopted (United States, Marshall Islands, Micronesia, Palau).
- Source: Hector Vera, "The Social Life of Measures: Metrication in the United States and Mexico, 1789-2004", PhD dissertation, New School for Social Research, 2011, Appendix A, pp. 494-497. Copy read: https://files.znu.edu.ua/files/Bibliobooks/Inshi37/0029663.pdf ; record: https://www.proquest.com/docview/924487292
- Verification: READ, transcribed by hand; DERIVED counts. Confidence: medium-high. Definition: first year of "official adoption of the decimal metric system as the compulsory and exclusive system of measurement".

### B-057. "Only three countries" is wrong. Vera counted seven non-metric countries in 2010; one of them, Samoa, has since legislated.
- Quote (Vera): "As of today there are seven non-metric countries in the world: Liberia, Myanmar, United States, Independent State of Samoa, Federated States of Micronesia, Palau, and Marshall Islands. ... it is widely assumed that there are only three ... an unfounded assertion that has taken a life of its own".
- Verification: READ. Confidence: high. Samoa's Metrology Act 2015 is from Wikipedia and a search snippet of the act (SNIPPET).
- NIST calls the three-country claim a myth on another ground: "all countries have recognized and adopted the SI, including the United States" (https://www.nist.gov/node/1822846, READ). **State the test whenever a count is given:** the honest wording is "has no law making metric compulsory".

### B-058. The six states with no compulsory metric law hold 4.90% of world population, and 84.9% of those people are Americans.
- Figures, 2025: United States 341,784,857; six states 402,534,339; world 8,216,360,214. United States alone: 4.16%. Four "not adopted" states: 4.16%. The three of the popular list: 4.90%.
- Source: World Bank, SP.POP.TOTL, updated 2026-12-16. https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=2000&date=2020:2025
- Verification: READ, DERIVED. Confidence: high given the country list.

### B-059. The United States produces 25.9% of world output with 4.2% of world population.
- Figures, 2025: $30.77 trillion of $118.62 trillion, current dollars. 2024: 26.2%.
- Source: World Bank, NY.GDP.MKTP.CD, same date. Verification: READ, DERIVED. Confidence: high. Current exchange rates; the purchasing-power share is lower.
- This number cuts both ways. A market this size can afford to stand apart, which is one reason it has.

### B-060. The two great waves were 1960-1979 and the 1910s-1920s.
- Countries adopting by decade: 1860s 11, 1870s 17, 1910s 14, 1920s 22, 1960s 34, 1970s 23. Since 1990: 2. Cumulative: 105 by 1929, 125 by 1959, 182 by 1979, 189 now. Table: `data/adoption-by-decade.csv`.
- In the 1960s and 1970s, 57 states adopted, most of the former British world among them. The U.S. act of 1975 came inside that wave.
- Verification: DERIVED. Confidence: medium-high. Counts use present-day states, many of which adopted as colonies or as parts of larger states.

### B-061. Cross-check: 68 countries compared with Wikipedia's chronology; 19 match exactly, 44 are within 5 years (exact matches included), 18 differ by more than 10.
- Large differences (Vera / Wikipedia): Madagascar 1957/1897; Vietnam 1911/1963; Philippines 1906/1860; Dominican Republic 1867/1912; Portugal 1852/1814; Greece 1957/1920; Trinidad and Tobago 1970/2004; Taiwan 1952/1984; Costa Rica 1881/1908; Japan 1951/1924; North Korea 1948/1975; Jamaica 1973/1998; Indonesia 1923/1946; Chile 1865/1848; Argentina 1877/1863; China 1913/1925; South Korea 1949/1961; Thailand 1912/1923.
- Why they differ: Vera records compulsory and exclusive legal use; Wikipedia records "year official metrication process started", colonial decrees or later revivals. Neither is wrong on its own terms. Vera is better for this purpose because he applies one stated rule to every country. One clear slip: he has India at 1954; the act was passed in December 1956.
- **Chart by decade, not by year. Do not print a single country's year without checking its statute.**

---

## 6. Trade and industry

### B-062. The three largest buyers of U.S. goods, Canada, Mexico and China, are metric and took 40% of exports in 2024.
- Figures: Canada $349.4 billion (16.9%), Mexico $334.0 billion (16.2%), China $143.5 billion (7.0%), of $2,065.2 billion. The top 15 markets took 73.1% of exports, and all 15 use metric for trade by the status rule in section 5 (the United Kingdom keeps miles on its roads).
- Source: U.S. Census Bureau, Top Trading Partners, December 2024 year to date. https://www.census.gov/foreign-trade/statistics/highlights/top/top2412yr.html
- Verification: READ; metric status from B-056. Confidence: high. This says who the customers are, not what units the goods are made in.

### B-063. American car, tractor and earth-moving manufacture went metric in the 1970s and 1980s.
- Source: NIST Interagency Report 5425, 1994. https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir5425.pdf
- Quote: "Manufacturers of cars, tractors, and earth-moving equipment, including their suppliers, switched to the metric system in the 1970s and 1980s. As a result, almost all the products and components in these industries, such as engines and drive trains, are metric".
- Verification: READ. Confidence: high.

### B-064. NIST lists Caterpillar, General Motors, Xerox, IBM and Kodak as metric "for years".
- Source: NIST FAQ (B-003). Quote: "companies like Caterpillar, General Motors, Xerox, IBM, and Kodak have been metric for years because they export products and use international supply systems." READ. Confidence: medium-high. Caterpillar kept inch fasteners as of 1979 (B-035).

### B-065. Some industries are inch-based and expect high costs, above all oil and gas.
- Source: GAO 1994 (B-031), p. 52.
- Quote: "Seventy-two of the 74 respondents (mostly oil and gas companies and associations) opposed conversion. According to DOI, record keeping in oil and gas is in inch-pound measurements, and tremendous costs are involved in changing computer routines to metric units." The passage goes on to more than a million producing wells.
- Verification: READ. Confidence: high.

### B-066. No official statistic exists for the share of U.S. manufacturing done in metric, or for what dual inventories cost now.
- Searched: Census, NIST, GAO, trade press. NIST says only that "U.S. industries are increasing their SI usage at different rates" (B-021). Confidence: medium. Any percentage in circulation should be treated as folklore until sourced.

---

## 7. The road-sign objection, in numbers

### B-067. GAO's figures were $334 million and $420 million, and GAO called them "ballpark".
- $334 million = Canada's cost per sign ($55.70 in 1995 U.S. dollars) x 6 million signs. $420 million = Alabama's $70 per sign x 6 million.
- Covered: state and local road signs. Not covered: public education, mileposts, vehicles, maps.
- Source: GAO/RCED-95-156 (B-046).
- Quotes: "'ballpark' estimates of about $334 million and $420 million can be calculated"; "This estimate is very soft, however, because, among other things, FHWA's estimate of the number of signs is a 'guesstimate.'"
- Verification: READ. Confidence: high. **They are two methods, not a low and a high of one estimate.**

### B-068. The Federal Highway Administration's contractor later put the range at $15.6 million to $826 million, depending on method.
- $15.6 million: change signs as they wear out. $826 million: put up dual signs first.
- Source: Congressional Research Service, 95-875, "Metric Conversion and the Federal Role: An Update", 1997-05-29. https://www.everycrsreport.com/files/19970529_95-875_38877f9abfcc0f8b5d76e06a554f630c0b0c93de.html
- Quote: "an April 1996 Battelle study commissioned by FHWA has estimated that the cost of metric highway sign conversion could range from $15.6 million for routine replacement, to $826 million for dual posting."
- Verification: READ (secondary); Battelle's report was not found. Confidence: high that CRS says so. **Later and fuller than the GAO figure.** The method sets the cost: a 53-fold spread. The cheapest path is also the one safety officials liked least, because miles and kilometers would mix for years.

### B-069. Signs with no number need no change: Alabama found 1 state-road sign in 12 affected.
- Source: GAO (B-046), note 9. Quote: "1 out of every 12 signs would need to be changed into metric units on state roads, at an average cost of $70 per sign. Some signs, such as warning, parking, and regulatory signs, would not have to be changed."
- Verification: READ. Confidence: high for Alabama in the early 1990s.

### B-070. The network is 4.23 million miles, and states own only one-fifth of it.
- Figures, 2024: total 4,228,433 miles; state 832,176 (19.7%); county 1,800,156; town and city 1,342,689; federal 161,846; other or unreported 91,566. County plus town and city: 74.3%. 2023 total: 4,219,165.
- Source: FHWA, Public Road Length by Ownership and State (HM-10). https://catalog.data.gov/dataset/public-road-length-by-ownership-and-state-2000-2020-2022-2024-hm-10
- Verification: READ (CSV), DERIVED sums. Confidence: high. Three-quarters of the job would fall to local governments, which is why who pays matters.

### B-071. In 1993-1994, 85% of public comments on metric road signs were opposed: 2,288 of 2,731.
- Source: GAO (B-046). Quote: "about 85 percent of the respondents (2,288 out of 2,731) were opposed to converting English measurement signs to metric units. Most respondents cited the cost". READ. Confidence: high. Comments to a docket, not a poll.

### B-072. What others paid per sign.
| Country | Year | Signs | Cost | Per sign | Status |
|---|---|---|---|---|---|
| Canada | 1977 | 241,000 | C$6.1 million | C$25.43 | Outturn, GAO |
| Ireland | 2005 | about 59,000 | EUR 4.088 million, supply and delivery | about EUR 69 | SNIPPET, installation excluded |
| Alabama | 1995 | estimate | US$70 a sign | US$70 | Estimate, GAO |
| United Kingdom | 2006 | about 500,000 | GBP 680-760 million | about GBP 1,400 | Estimate, disputed |

### B-073. Congress has barred the federal government from requiring metric road signs since the mid-1990s.
- Source: CRS (B-068). Quote: "the National Highway System Designation Act of 1995 (P.L. 104-59) prohibits FHWA from requiring the states to expend any federal or state funds for metric conversion of highway signs." READ. Confidence: high. Current status is for the law and history dossier to confirm.

---

## 8. What a person has to know

### B-074. The customary ladders take 17 steps and 10 different multipliers. Metric steps are all powers of ten.
- Length: 12 inches = 1 foot; 3 feet = 1 yard; 5.5 yards = 1 rod; 4 rods = 1 chain; 10 chains = 1 furlong; 8 furlongs = 1 mile.
- Weight: 16 ounces = 1 pound; 100 pounds = 1 hundredweight; 20 hundredweight = 1 ton.
- Liquid: 3 teaspoons = 1 tablespoon; 2 tablespoons = 1 fluid ounce; 8 fluid ounces = 1 cup; 2 cups = 1 pint; 2 pints = 1 quart; 4 quarts = 1 gallon.
- Dry: 8 dry quarts = 1 peck; 4 pecks = 1 bushel.
- Distinct multipliers: 2, 3, 4, 5.5, 8, 10, 12, 16, 20, 100.
- Source: NIST Handbook 44 (2026), Appendix C. https://www.nist.gov/document/2026-nist-handbook-44-appendix-c
- Verification: READ, DERIVED count. Confidence: high. **Fairness note:** few people use rods, chains, furlongs, pecks or hundredweight. An everyday set (inch, foot, yard, mile; ounce, pound, ton; teaspoon to gallon) needs 11 steps: 12, 3, 1,760; 16, 2,000; 3, 2, 8, 2, 2, 4.

### B-075. Every customary unit is already defined by a metric one.
- Exact: 1 inch = 0.0254 m; 1 pound = 0.45359237 kg; 1 gallon = 231 cubic inches = 3.785411784 L; 1 mile = 1,609.344 m.
- Sources: Handbook 44 Appendix C (B-074); NIST FAQ (B-003), quote: "it's impossible to avoid using the metric system as all measurement units (including U.S. customary units) are defined in terms of the SI."
- Verification: READ. Confidence: high.

### B-076. The same word means different sizes.
- A U.S. liquid quart is 57.75 cubic inches and a dry quart 67.2006. A short ton is 2,000 pounds and a long ton 2,240. An avoirdupois pound has 16 ounces and a troy pound 12. The British imperial gallon is about 20% larger than the U.S. gallon.
- Source: Handbook 44 Appendix C. Quote: "The present British gallon and bushel ... are, respectively, about 20 % and 3 % larger than the United States gallon and bushel." READ. Confidence: high.

### B-077. In 1971 NBS quoted one authority that aerospace engineers alone would save about $65 million a year in time.
- Source: SP 345 (B-023), in the passage comparing the merits of the two systems; page not confirmed. Quote: "one authority is convinced the U.S. aerospace industry alone would save about $65 million a year in engineers' time by converting entirely to metric."
- Verification: READ. Confidence: low as a fact. One unnamed person's belief. **Do not use as a finding.**

---

## (a) Corrections to popular claims

1. **"NASA lost a $327.6 million orbiter."** That sum covers the orbiter and the Mars Polar Lander. The orbiter figure is $125 million. NIST itself publishes both numbers for the same loss, on two pages (B-002, B-003).
2. **"Only the U.S., Liberia and Myanmar are not metric."** The scholarly count found seven in 2010, six now. NIST calls the claim a myth. All countries recognize the SI; what the six lack is a law making it compulsory (B-057).
3. **"NASA said converting would cost $370 million."** $368 million, for one program, driven by inherited shuttle hardware, with no benefit-cost analysis (B-028).
4. **"Road signs would cost $334 to $420 million."** Two back-of-envelope sums GAO called ballpark and "very soft". The fuller federal study gave $15.6 million to $826 million (B-067, B-068).
5. **"Milliliters halve dosing errors."** The 2014 study was cross-sectional. The larger randomized trial found odds 1.2 times higher with teaspoon-only labels, and a far bigger effect from cups against syringes (B-012).
6. **"75% of pound-kilogram errors reach patients."** The 74.8% covers all patient-weight errors in the Pennsylvania data, and 0.9% caused harm (B-018).
7. **"The Gimli Glider shows why America should go metric."** It happened because Canada was going metric (B-005).
8. **"Korean Air 6316 killed 3."** It killed 8, of whom 5 were on the ground (B-004).
9. **"Mulroney's Conservatives killed Canadian metrication."** The Liberal government announced the end of the Metric Commission in 1984 (B-048).
10. **Any figure for "what not being metric costs America each year."** No sourced current figure was found. Drop on sight (B-022, B-066).

## (b) Honest weaknesses of the case

1. **No one can say what conversion would cost or save.** The only full U.S. study is 55 years old, used 126 volunteer firms, and only one-fourth of them expected direct savings (B-023, B-026).
2. **The big costs were defense and manufacturing, not signs.** In 1971 the Pentagon alone expected $18 billion over 30 years (B-027).
3. **Much of the gain is already banked.** Cars, heavy equipment, medicine, science, wine and spirits converted without a mandate. The remaining gain from changing road signs and weather reports is small and unmeasured.
4. **Transition itself causes accidents.** Gimli and Space Mountain are transition failures (B-005, B-007).
5. **The famous disasters would mostly not have been stopped by a U.S. consumer mandate.** The orbiter's specification already required metric. The Shanghai crash turned on China's use of meters in a feet-based industry.
6. **Reported medical harm is low.** 11 of 1,291 Pennsylvania weight events caused harm (B-018). And hospitals can fix this without a national change, by locking scales to kilograms.
7. **Three-quarters of road miles are local.** Without federal money it is an unfunded mandate, and in 1993-1994 the docket ran 85% against (B-070, B-071).
8. **Forcing metric on an inch market can raise prices** (30% higher bids for A4 printing, B-031). Caterpillar kept inch fasteners to avoid up to 50 years of double stock (B-035).
9. **Success abroad needed compulsion.** Australia, New Zealand, South Africa and India ended by banning the old units in trade. Voluntary retail change failed in Australia. This is the hardest point for an article that asks no one to change their values.
10. **Finished countries are not finished.** Height, newborn weight, property and pints persist nearly everywhere. Complete conversion of daily speech has not happened in any of these English-speaking countries.
11. **A quarter of world output can afford to be different** (B-059).

## (c) Open gaps

- Lockwood report (Gimli), Part V: open by hand to confirm the mixed-fleet recommendation. The most valuable single check left.
- Battelle, April 1996, for FHWA: original not found. Try the National Transportation Library.
- Wilks, "Metrication in Australia" (1992): no open copy. Needed for the A$5.955 million and A$10 million figures.
- U.K. Department for Transport 2006 cost report: original not opened.
- NASA OIG G-00-021 (2001) and GAO CED-78-128 (1978): full texts not opened.
- Ireland: audited outturn. New Zealand: road-sign dates and cost. South Africa: total cost. Canada: national total.
- AAP 2015 policy statement: full text not opened. The "70,000 emergency visits" figure is unconfirmed.
- Current legal status of metric units in the Marshall Islands, Micronesia, Palau, Liberia and Myanmar: no statutes checked.
- Oriental Land's 2004 statement on Space Mountain: original not found.
- Purchase of a sign-count update: FHWA's 6 million is a 1990s guess. No newer national count was found.

## Appendix: facts for the other dossier

- P.L. 104-59 (1995) barred FHWA from requiring metric signs; appropriation acts for fiscal 1994, 1995 and 1996 barred spending on them (CRS 95-875, READ).
- Virginia barred state funds for metric signs in 1994 (GAO/RCED-95-156, READ).
- The Fair Packaging and Labeling Act was amended 1992-08-03 to require both unit systems on most consumer packages, effective 1994-02-14 (CRS 95-875, READ).
- P.L. 104-289, the Savings in Construction Act of 1996, limited hard-metric demands for concrete block and light fixtures (CRS 95-875, READ).
- The President's 1991 order was Executive Order 12770 (George H. W. Bush); GAO in 1994 found agencies citing private and public resistance (READ).
- CRS counted nearly $71 million spent by states converting highway plans and software before the federal mandate was removed (CRS 95-875, READ: "states have spent nearly $71 million to convert standard plans, specifications, and computer programs", attributed there to opponents of repeal, including DOT). A cost of reversing.
