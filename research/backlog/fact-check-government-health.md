# Fact check: 8 research items on government operations and health

Checked December 24, 2026 (UTC), against the pages as built in `dist/`. No site file was changed.

**Verdict.** 72 ledger claims checked: 49 against the source's own text, 18 through fetch extracts only, 3 in search results only, 2 not re-verified. 29 problems: 2 wrong, 1 unsupported, 6 stale, 20 imprecise, 0 style. No number is misquoted from its cited source. Both flagged key figures, 38.9% and 29.3%, match their sources, by extract. No item needs to come off the dashboard, but `dollar-coin` and `prescriber-leaflets` should be corrected before they are shown.

How sources were read:

- **TEXT**: WebFetch saved the PDF, which was converted to text, and the passage was read in it.
- **EXTRACT**: WebFetch returned quoted extracts chosen by a small model. Numbers match; exact wording is not confirmed.
- **SEARCH**: seen only in a search result summary. A lead, not proof. Open the source before printing.

## dollar-coin

**D1. wrong.** Page, "What the review still needs".
- Published: "A test of how far the result depends on 1.5 coins for each note."
- GAO ran this test and printed it in the cited report, Table 4, appendix I, about page 32 (TEXT). Net result over 30 years, in millions of fiscal 2018 dollars:

| Coins per note | Active | Gradual |
| --- | --- | --- |
| 1 | -2,294.0 | -3,957.7 |
| 1.5 (used by GAO) | -611.3 | -2,627.5 |
| 2 | 497.2 | -1,189.8 |

- GAO: "a key driver of the estimated net benefit is the extent to which the public would hold more cash when $1 coins are used instead of notes". https://www.gao.gov/assets/d19300.pdf
- Replace with: "Better evidence on how many coins would replace each note. GAO assumed 1.5. At 2, active replacement gained $497 million; at 1, it lost about $2.3 billion."

**D2. imprecise.** Page, "What appears to be wrong".
- Published: "By 2019 the note lasted 7.9 years [...] and processing cost less. GAO also assumed that the public would need 1.5 coins for each note. It was the first time GAO had found a net loss."
- This reads as if the 1.5 ratio helped cause the loss. The table shows the reverse: a higher ratio shrinks the loss. GAO also says more than 1 coin per note is "consistent with simulations in our previous reports" (TEXT).
- Move the ratio sentence out of the explanation. Also say that some of GAO's alternative cases showed a gain: "In almost every simulation, the net benefit [...] was negative" (TEXT). That is the other side's best fact and the page omits it. The active case also turned positive ($227.5 million) when demand for currency grew at half the rate after 2028.

**D3. stale.** Page, "What the review still needs".
- Published: "The life of the $1 note and the cost of processing it since 2019".
- The Federal Reserve publishes the life: 7.2 years, "Estimated lifespans as of May 2025", with a method "updated in 2025" (EXTRACT). https://www.uscurrency.gov/life-cycle/data
- Replace with: "GAO's model rerun with current figures. The Federal Reserve put the life of a $1 note at 7.2 years as of May 2025, by a new method. We have no current processing cost."

**D4. imprecise.** Headline and tile.
- Published: "Replacing the $1 note with a coin would lose $611 million to $2.6 billion, GAO found in 2019".
- The 30-year period is missing, and GAO says "would likely".
- Use: "Replacing the $1 note with a coin would likely lose $611 million or more over 30 years, GAO found in 2019". Add "in fiscal 2018 dollars" to the sentence on net present values.

The page attributes its findings and reads as a report of GAO, not as a verdict.

## clinician-on-the-claim

**C1. wrong.** Page, "What the review still needs".
- Published: "The commission's 2019 report mentions 1 private payer that generally does not allow indirect billing for these clinicians."
- The report identifies at least 2 and says there are more (TEXT). Note 41: "some private plans prohibit the practice", and "as of 2017, BlueCross BlueShield of Montana does not recognize 'incident to' billing". The text box cites PacificSource Health Plans. It also says "Several other private payers use the SA modifier more broadly to identify 'incident to' services", which is prior art for the code the page describes. https://medpac.gov/wp-content/uploads/import_data/scrape_files/docs/default-source/reports/jun19_ch5_medpac_reporttocongress_sec.pdf
- Replace with: "A measured result from a payer that made the switch. The commission's 2019 report says some private plans prohibit indirect billing and several others mark it with a code, but gives no measured result."
- We read the relevant passages, not all of the chapter; confirm the last clause.

**C2. imprecise.** Headline and tile.
- Published: "38.9% of Medicare office visits with nurse practitioners and similar clinicians were billed under another number".
- No year, and no sign that it is an estimate.
- Use: "An estimated 38.9% of Medicare office visits with nurse practitioners and similar clinicians in 2022 were billed under another number".

**C3. imprecise.** Page, "What appears to be wrong".
- Published: "An earlier study [...] found the indirect share falling, from 54.3% of visits in 2010 to 37.8% in 2018."
- Next to 38.9% for 2022, this looks like a rise after 2018. The 2 studies differ: the earlier one used fee-for-service claims and established patients only. The 2025 study itself found a fall: "indirect billing declined from 45.1% in 2016 to 38.9% in 2022" (EXTRACT). https://pmc.ncbi.nlm.nih.gov/articles/PMC11992606/
- Add: "The newer study also found a fall, from 45.1% in 2016. The 2 series are not comparable." The decline is the best fact for leaving things alone.

**C4. imprecise.** Page, "What the fix would be". The association asked for the code "for NPs", not for all these clinicians (TEXT). Use: "a code on the claim that marks these visits for nurse practitioners".

## prescriber-leaflets

**P1. stale.** Page, "What the fix would be".
- Published: "S. 2027, introduced in June 2025, would let manufacturers provide this text by electronic means only".
- A newer version, S. 5242, the Prescription Information Modernization Act of 2026, was introduced on August 4, 2026, and referred to committee. No later action is recorded for either (EXTRACT). https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s5242.xml
- Both expire when this Congress ends in January 2027. Use: "S. 2027, introduced in June 2025, would let [...]. A newer version, S. 5242, was introduced in August 2026. As of December 2026 neither had left committee, and both expire when this Congress ends in January 2027." We did not read S. 5242's text; do not say that its terms match.

**P2. stale.** Headline and tile.
- Published: "The paper leaflet packed with a drug can run more than 39 months behind a change to its text".
- A present-tense claim resting on a 2014 document. The page itself asks for a current measure.
- Use: "In 2014, FDA said a change to a drug's paper leaflet could take more than 39 months to reach the market".

**P3. unsupported.** Line under the dek, from the `open` field.
- Published: "The defect dates from 2015, when spending laws began to bar FDA from allowing an electronic leaflet in place of paper."
- Stated as fact, but the only source for the start date is a law firm's blog: "language included in appropriations bills passed by Congress since 2015" (EXTRACT). The body labels it; this line does not. The ledger says each year's act was not checked. A search summary of press reports agrees on 2015 (SEARCH).
- Add "by a law firm's account" to the event text, or open the first act and cite it. The delay is also older than the ban, so "the defect dates from 2015" is loose.

**P4. imprecise.** Opening. "FDA reported in 2014 that a change [...]" FDA was relaying a report by a contractor, Eastern Research Group: "It was estimated that [...]" (TEXT). Use: "A consultant's report cited by FDA in 2014 estimated that [...]".

**P5. imprecise.** Page, "The House bill has no such ban, and the Senate committee's draft repeats it."
- Both halves hold: the House text by extract across all 3 parts, the Senate draft in text. But the same law-firm post reports a rider "directing FDA to develop an electronic prescribing information" framework within 12 months (EXTRACT). That is a stronger fact than the absence of a ban. We did not find it in the House bill's text, so it may sit in the committee report. Locate it, then add it.
- The Senate source is dated August 3, 2026. That is the print stamp. The committee's release is dated November 10, 2026 (SEARCH; the release returned HTTP 403). Use "printed August 3, 2026".
- Add that a stopgap law funds the remaining agencies through March 19, 2027 (EXTRACT, same counties association page).

## recalls-at-registration

**R1. stale.** Page, "What the review still needs".
- Published: "A completion rate newer than the 2018 recalls."
- NHTSA published a report in January 2025, DOT HS 813 687, that "updates the recall completion rates up to 2022" (SEARCH; the PDF returned HTTP 403). https://www.nhtsa.gov/sites/nhtsa.gov/files/2025-01/recall-completion-rates-report-update-01172025.pdf
- Replace with: "NHTSA's January 2025 report, which covers recalls up to 2022 and which we could not open." If it has a comparable 15-month rate, the headline and key figure should move to it.

**R2. imprecise.** Page, "What the fix would be" and the first needs bullet.
- Published: "Maryland reported that about 37% of the recalls [...] were repaired", then "GAO's account of the Maryland figure gives no comparison with owners who got no notice."
- True, but the page leaves out the sentence before it: "Generally, these states saw an increase in completion rates after notifying owners of recalls on their vehicles" (TEXT). It is the best fact for the idea.
- Add: "GAO said the states generally saw completion rates rise after notices went out, but gave no size for the change." https://www.gao.gov/assets/d24106356.pdf

**R3. imprecise.** Same paragraph. "4 states had taken part" in a pilot "for state notices", on a page about registration. 3 attached the notice to registration; "the fourth state attached it to the safety inspection reports" (TEXT). Add this. The program was also "formalized and expanded" by the 2021 infrastructure law, so "pilot" describes only its start.

**R4. imprecise.** Page: "The owner must be told in writing of every open recall." The statute's definition leaves out recalls about labels or the owner's manual, and recalls settled by buyback or payment (TEXT). Use: "of every open recall that needs a repair". Add that the law took effect on July 1, 2024 (SEARCH): "Results from Washington state" means more when the reader knows notices have been required for over 2 years.

## food-date-labels

**F1. stale.** Page and dek, New York.
- Published: "New York's law was signed on December 19, 2026, and foods must comply by July 1, 2028."
- The governor signed on condition of an amendment that would exempt dietary supplements, which the legislature would pass next session (EXTRACT, trade press). https://www.nutritionaloutlook.com/view/new-york-governor-hochul-signs-law-with-food-date-labeling-requirements-contingent-on-dietary-supplement-exemption
- The bill bars the sale of food "manufactured on or after July first, two thousand twenty-eight" with other wording (TEXT, S. 7618-B, not the chaptered law). https://legislation.nysenate.gov/pdf/bills/2025/S7618B
- Use: "New York's law, signed on December 19, 2026, covers food made on or after July 1, 2028, by the trade press's account. An amendment to exempt dietary supplements is expected." The page now rests on 1 trade magazine and does not say so in the text.

**F2. imprecise.** Opening: "Some states add rules of their own, most often for eggs, dairy and shellfish." GAO: "the majority of states and the District of Columbia have some date labeling requirements" (TEXT). Use "Most states".

**F3. imprecise.** Needs list: "In December 2024 an FDA official put it at about 20% of food waste in the home." The official was relaying someone else's figure: "It has been estimated that confusion [...] accounts for about 20% of food waste in the home" (EXTRACT). Use: "In December 2024 an FDA official cited an estimate of about 20% of food waste in the home, without naming its source."

**F4. imprecise.** Needs list, wording test. The page does not say that "best if used by", the phrase that did worse in the survey, is the one both state laws require (California and New York, TEXT). Add: "That second phrase is the one California and New York chose." For balance, GAO also reports an industry survey in which 88% of those surveyed called the 2 standard phrases clear (TEXT).

**F5. imprecise.** Page, "What the fix would be". It omits the federal proposal: S. 2541, the Food Date Labeling Act of 2025, introduced July 30, 2025, would set the same 2 phrases nationally (EXTRACT). https://www.congress.gov/119/bills/s2541/BILLS-119s2541is.htm A headline about federal rules needs it. Check its status first; it too expires in January 2027.

The 34-70% figure is a survey of beliefs, and the page presents it as one.

## tax-return-codes

**T1. stale within days.** Page: "As of December 22, 2026, it had passed the House and was with the Senate Finance Committee."
- Correct today (EXTRACT; last action April 28, 2026). The bill dies when this Congress ends in January 2027.
- Add: "It expires if the Senate does not act before this Congress ends in January 2027." Recheck in the first week of January.

**T2. imprecise.** Dek: "GAO has asked Congress to require software to print a scannable code". GAO's words: "Congress should consider legislation to require [...]" (TEXT). The body has it right. Use: "GAO has asked Congress to consider requiring a scannable code on them."

**T3. imprecise.** Page: "IRS lawyers have advised that the agency cannot require software companies to print the code." The same passage continues: "the IRS may request that tax return software developers incorporate scannable barcodes" (TEXT). Add: "but may ask them to."

**Note, not counted.** The source says "43 times more to process" (TEXT). Read strictly, that is 44 times as much. The page takes the common and lower reading. Keep it. The headline omits "by the IRS's own estimate"; the tile label carries it.

The Congressional Budget Office estimate exists, published April 21, 2026 (EXTRACT, bill status record), at https://www.cbo.gov/publication/62371, which returned HTTP 403. "Which we could not open" is accurate. House Report 119-508 is a place to look for it.

## year-end-spending

**Y1. imprecise.** Headline and tile.
- Published: "Federal agencies made 8.7% of a year's contract spending in its last week".
- The data are for fiscal 2004 to 2009 (TEXT). The headline gives no period, so it reads as a general or current rate.
- Use: "Federal agencies made 8.7% of their contract spending in the last week of the year, in data for 2004 to 2009".

**Y2. imprecise.** Page, "What the review still needs": "The authors warn that the Justice Department result rests on 1 agency and few contracts."
- The warning is about quality: "our DOJ evidence on quality is based on a single agency and a small number of contracts" (TEXT). The page never states that quality result; its only Justice figures are about timing. A reader will attach the warning to 3.4% against 12.1%.
- Add to the Justice paragraph: "The study found no drop in quality there at year's end." The bullet then makes sense.

**Y3. imprecise.** Page: "modest changes of this kind could remove most of the inefficiency". The authors' example is specific: "a four-month grace period" (TEXT). Name it. They also warn that 1-year budgets may bring "greater Congressional control"; the page reaches this only as a need, without crediting the authors.

**Note, not counted.** "4.9 times the average for the rest of the year" should say "the weekly average".

## unused-kidneys

**K1. imprecise.** Dek: "The share has risen 2 years in a row."
- True of the 3 years on the page, but it makes a long climb look recent. The registry's 2024 kidney chapter puts the share at 18.2% in 2013 (SEARCH; the page was too large to open). For all organs together, the share "has increased annually since 2018" (EXTRACT). https://srtr.hrsa.gov/adr/2024/DOD
- Use: "The share was 26.6% in 2022 and 27.9% in 2023." Add the 2013 figure once someone has read it in the chapter.

**Notes, not counted.**
- The 2022 share is 26.6% in the 2023 report and 26.7% in the 2022 report (EXTRACT). A revision; the page uses the later one.
- Medicare revised its model in a rule published June 1, 2026 (SEARCH). The sentences on the page still hold.
- The page says that many unused kidneys are poorer ones and does not call them wasted. That is fair.

## What was verified

| Item | Rows | Text | Extract | Search only | Not re-verified |
| --- | --- | --- | --- | --- | --- |
| tax-return-codes | 12 | 8 | 3 | 0 | 1 |
| year-end-spending | 8 | 6 | 2 | 0 | 0 |
| dollar-coin | 8 | 8 | 0 | 0 | 0 |
| prescriber-leaflets | 11 | 6 | 5 | 0 | 0 |
| clinician-on-the-claim | 9 | 6 | 2 | 0 | 1 |
| recalls-at-registration | 8 | 8 | 0 | 0 | 0 |
| food-date-labels | 9 | 6 | 3 | 0 | 0 |
| unused-kidneys | 7 | 1 | 3 | 3 | 0 |
| Total | 72 | 49 | 18 | 3 | 2 |

Key figures:

- **38.9%**: EXTRACT, in 5 separate passages of the article, and repeated in the association's letter (TEXT). The October 2026 commission slides round it to 39% (TEXT). Covers fee-for-service and Medicare Advantage; clinicians are nurse practitioners, physician assistants and clinical nurse specialists.
- **29.3%**: EXTRACT from the registry's 2024 chapter on deceased donation, with the definition the tile uses. A search summary of the kidney chapter gives the same figure.
- **43, 8.7%, $611 million, 39 months, 69%, 34-70%**: TEXT.

Copy rules: the 8 built pages have no en or em dashes, party names or banned words, and no title is a question. Body copy is within the 150 to 300 word limit.

## What could not be re-verified

- The French comparison study (Aubert and others): the page returned a browser check. The figures 1.83 and 1.23, 17.9% and 9.1%, and 62% match in a search summary of the article and its table. The sentence on donor differences the authors could not measure was not re-verified.
- The Congressional Budget Office estimate, NHTSA's January 2025 report and the Senate committee's release: HTTP 403.
- 42 U.S.C. 1395x(s)(2)(A): not re-opened.
- New York's chaptered law: only the bill text was read.
- The start of the leaflet ban in 2015: no act before fiscal 2026 was read.

## Items to hold back

None for good. 2 need fixes first:

- `dollar-coin`: the page asks for a test that its only source contains, and leaves out that some of GAO's cases showed a gain.
- `prescriber-leaflets`: the headline puts a 2014 estimate in the present tense, and the bill it names has a newer version.

For `recalls-at-registration`, someone should read NHTSA's January 2025 report before the 2018 figure stays as the headline.

## Corrections applied

Applied December 24, 2026 (UTC) to the 8 pages, their tiles and the claims ledger. All 29 findings are resolved. New sources were opened with WebFetch; "text" and "extract" mean what they mean above.

| Finding | What was done |
| --- | --- |
| D1 | Request for a test removed. The page reports GAO's results at 2 coins and at 1 coin for each note (text, table 4), and asks for better evidence on the ratio. |
| D2 | Ratio sentence moved out of the explanation of the loss. The page says that almost every case showed a loss and gives a case that showed a gain. The slower-growth case is not on the page, for length. |
| D3 | Replaced with a rerun of GAO's model. Adds the Federal Reserve's 7.2 years, as of May 2025, by a method updated that year (extract). |
| D4 | Headline says likely, over 30 years, estimated in 2019. It keeps both of GAO's main figures. Fiscal 2018 dollars added. |
| C1 | Count of payers removed. The page says that some private plans prohibit indirect billing, that several payers already use a code, and that the report gives no measured result. Every mention of private payers and plans in the chapter was searched (text). |
| C2 | Headline says estimated and 2022. The tile says by 1 estimate. |
| C3 | Adds 45.1% in 2016, the narrower population of the earlier study, and that the 2 series are not comparable. |
| C4 | The code is described as one for nurse practitioners. |
| P1 | Adds S. 5242 with its terms, which we read (extract): the same 2 terms the page gives for S. 2027. Status as of December 2026 and the January 2027 expiry added. |
| P2 | Headline, tile and needs list now date the estimate. It is from 2012, not 2014: see P4. |
| P3 | The act itself is cited: Public Law 114-113, division A, section 746, December 18, 2015 (extract). The Agriculture and FDA title of the fiscal 2015 act has no such section (extract). The law firm's account is off the page. |
| P4 | Attributed to a consultant's report cited by FDA. The proposed rule's reference list dates that report June 22, 2012 (text). |
| P5 | Senate draft marked as printed August 3, 2026, and the stopgap to March 19, 2027 added. The rider on an electronic framework was not found in a source we could open, so it stays off the page. |
| R1 | NHTSA's January 2025 report returned HTTP 403 again. The 2018 figure stays, dated, and the report is named under what the review needs. |
| R2 | GAO's finding that these states generally saw rates rise is added, with the note that it gave no size. |
| R3 | 3 states at registration and 1 on safety inspection reports, and the later law that expanded the pilot, added. |
| R4 | Now every open recall that needs a repair. Effective date of July 1, 2024 added from the code's own note (extract). |
| F1 | New York now rests on the bill text (text) and the state senate's record of signing, chapter 578 (extract): food made on or after July 1, 2028. The supplement exemption is attributed to the trade press. |
| F2 | Most states. |
| F3 | The official cited an estimate, and we have not found its source. |
| F4 | The page says that both state laws and S. 2541 require the phrase that did worse in the Cornell survey, and gives the 88% from the industry survey. |
| F5 | S. 2541 added with its phrases and status (extract), and its January 2027 expiry. |
| T1 | Expiry in January 2027 added. |
| T2 | Dek says that GAO asked Congress to consider requiring a code. |
| T3 | Adds that the IRS may ask software companies for the code. |
| Y1 | Headline carries 2004 to 2009. |
| Y2 | Adds that the study found no drop in quality at the Justice Department. The warning now names that finding. |
| Y3 | Names the 4-month grace period and its 90% of the modeled gain (text), and credits the authors for the point about control by Congress. |
| K1 | No claim about direction. The page gives 18.2% for 2013, from the registry's 2024 overview (extract), and 26.6%, 27.9% and 29.3% for 2022 to 2024. |

Also changed: the tax and food headlines now carry "estimated" and 2019, and the year-end page says weekly average.

Still open: NHTSA's report and the Congressional Budget Office's estimate (HTTP 403), New York's chaptered copy, the spending laws between fiscal 2016 and 2026, and the source of the 20% estimate. Recheck every pending bill in the first week of January 2027.
