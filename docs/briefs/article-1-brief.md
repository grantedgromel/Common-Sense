# Article I: weights and measures. Editorial brief, version 2

Read with `editorial-brief.md` (version 2) and `design-brief.md` in this folder. Version 2 replaces version 1 completely: the owner has removed political parties from the publication and set the frame as engineering. Nothing about parties appears anywhere in this article: not in copy, figures, tables, alt text, source notes' margin text or the scorecard.

The research dossiers are in `/home/user/Common-Sense/research/metric-system/` (`law-history-politics.md`, entries A-xxx; `costs-precedent-data.md`, entries B-xxx; datasets in `data/` with two READMEs). They were gathered under version 1 and contain party information; ignore it and leave the files unchanged.

## The argument

Two systems of units is technical debt, and the migration to one has been open since 1975.

- **The single source of truth already exists.** Every customary unit is defined in metric terms: the yard and pound have been derived from metric standards since the Mendenhall Order of 1893, and since July 1, 1959 the inch is exactly 25.4 millimeters and the pound exactly 0.45359237 kilogram (A-015, A-016). The country stores its measurements in metric and maintains a second interface on top. Until December 31, 2022 it even maintained 2 different feet (A-041): use that if the dossier supports the detail.
- **The migration was started without an owner or a deadline.** The 1975 Act was voluntary, the national-policy language was removed before passage, and the Board it created had no powers; the Board told Congress in 1981 that it lacked the mandate to do the job and closed in 1982 (A-023 to A-025, A-093 to A-096). In 1988 Congress declared metric the preferred system for trade and commerce (A-030). In 1992 it required both systems on consumer packages, which makes a metric-only label unlawful on most packaged goods even though 49 states and D.C. permitted one as of 2018 (A-033, A-054 to A-056). The old interface was not deprecated; it was made mandatory.
- **A half-finished migration is the expensive state.** The United Kingdom and Canada stopped partway and say so (B-054: "we are in the worst of both worlds", 1979). The United States has been partway since 1975.
- **The interest on the debt is real but unmonitored.** Incidents at the seam between the 2 systems (Mars Climate Orbiter was a units mismatch between 2 pieces of software, B-001 to B-003; Korean Air Cargo 6316, B-004), dosing and weight errors in medicine (B-010 to B-018; print both studies' effect sizes), duplicate inventories (A-073). No trustworthy national estimate of the cost of running both, or of finishing, exists after 1971 (B-023 to B-029, B-067, B-068). Say that plainly: the system has had no cost monitoring for over 50 years.
- **Prior art is complete.** Australia named metric the sole system in 1970, gave a board a sector-by-sector schedule, and made retail conversion mandatory when the voluntary version failed (B-042, B-043). Canada changed about 241,000 road signs in 2 months in 1977 for C$6.1 million (B-046). At home, wine has been sold only in metric sizes since 1979 and spirits since 1980 (A-072).

## The proposal: a staged migration

Write the fix as a rollout a careful engineer would sign, in this order. Adjust the stages where the evidence requires it and say why in your report.

1. **Remove the lock-in (ships first: it compels no one).** Amend 15 U.S.C. 1453(a)(2) so a label may state net quantity in metric units alone. Show this as a redline of the statute: fetch the current text of the subsection yourself (WebFetch, from law.cornell.edu or uscode.house.gov) and, if NIST's 2018 proposal (A-040) gives amendment wording, use and cite that wording; otherwise mark the inserted words clearly as this publication's illustrative draft. Never present draft wording as an existing bill.
2. **Turn the monitoring on.** Order the first national estimate since 1971 of what running 2 systems costs and what finishing would cost, from a referee (GAO, NIST or the National Academies). The larger stages are gated on it.
3. **Finish where the government is already the customer or the profession already agrees.** Federal procurement under the existing 1988 law (A-051, A-052). Milliliter-only labels and dosing devices for liquid medicine, if the dossier's evidence supports it at the stated strength (A-070, A-071, B-010 to B-018).
4. **Set an owner, a schedule and an end date for the rest,** sector by sector, with road signs last and federally funded, because 74.3% of public road mileage belongs to counties, towns and cities (B-070). Present this stage as the end state the evidence points to and as our judgment, gated on stage 2. Print the sign-cost estimates as what they are (B-067, B-068: two ballpark sums and a contractor range, not one study).

State the boundary: the migration covers trade, labels, government and signs. It does not tell anyone how to talk, cook or give their height; current law already protects customary units in nonbusiness activities (A-050).

## Failure modes to state at full strength

- People do not want it: support has sat between 21% and 25% in the 4 best-documented polls from 1970 to 2022, and opposition outweighs support in every poll that measured both (A-110 to A-119). Report all adults, and age where it bears on adoption (A-117). No party or vote-choice breakdowns.
- The 2 federal sign dockets drew overwhelmingly negative comments (A-026, A-034; check each entry's verification status before using its number).
- Transition is itself a risk: the Gimli Glider happened because Canada was converting (dossier B).
- Some domains should not move: aviation uses feet worldwide (A-079, check status).
- Every country that finished used compulsion in trade; voluntary conversion has not finished anywhere. The staged plan has to face that honestly at stage 4.
- "Those who want metric already use it": true, except on labels.
- Much of the gain is already banked in the sectors that converted; the remaining gain from signs and weather reports is unmeasured.

## The log (how it got here)

Tell it as a sequence of decisions with dates, acts and offices; names where they help; no parties and no motive-reading beyond what the record states. The dossier's corrections apply: the 1975 Act set no mandate and no deadline; the phrase "preferred system" dates from 1988; the recorded House vote in 1975 was 300 to 63; the Board was closed on spending grounds after reporting it lacked a mandate; omit the Nofziger and Mankiewicz story. Do not print "only 3 countries": the defensible statements are that 6 states have no law making metric compulsory, that they hold 4.90% of world population, and that 84.9% of those people are Americans (dossier B, Vera 2011 base), or Congress's own 1975 finding, attributed and dated (A-134).

## Figures (6 to 8, tables count; choose the strongest and cut the rest)

- The unit ladders (exists): correct it against `data/unit-ladders.csv` so title, counts and text agree.
- The log: official acts over time, each marked as moving toward or away from one system.
- Migration status by sector: metric, dual, customary. Solid rows only.
- Incidents at the seam: a ledger, each incident categorized honestly (2 systems side by side, or transition).
- What cost estimates exist: a ledger stating what each covers and its year. Unlike figures never share an axis; nothing is inflation-adjusted.
- Adoption by decade worldwide (chart by decade, not single years).
- The polls: 4 separate polls, not a trend line; age split for 2022.
- Dosing errors: both studies.
- The patch: the redline of 15 U.S.C. 1453(a)(2). Build a reusable `Redline` component for the site (struck words and inserted words distinguishable without colour alone, citation line, a plain statement of whose wording it is); it will be used in every article.
- The migration: the stages as a schedule.

## The review (scorecard)

Score the staged proposal against the 7 points in `editorial-brief.md` (`defect`, `fix`, `prior-art`, `cost`, `payback`, `risk`, `means`), each with evidence and sources. Expect honest "partly" verdicts on `cost` and `payback`: say exactly what is missing and that stage 2 exists to supply it.

## Code changes this article needs outside its own files

You own these, because the article cannot build without them:
- `src/lib/test.ts`: replace the 7 points with the keys, names and checks from the table in `editorial-brief.md` (wording may be tightened to fit, meaning unchanged).
- `src/content.config.ts`: keep it consistent with the new keys; reword the comment on the `review` field so it no longer mentions partisanship (the field marks an article under review). You may add 1 optional field recording when the debt was opened (year plus a short phrase, for example the year the migration began) if you use it in the article header; say what you chose and why.
- `src/components/Scorecard.astro`, `Status.astro` and the article layout: only what is needed for the new points, the redline and the status line.

Do not rewrite the home page preamble, the standard page prose, the masthead descriptor, `PRODUCT.md`, `DESIGN.md` or `README.md`: a second pass handles the site-level reframing after your article lands. It is fine if those still read as version 1 when you finish, as long as the build and checks pass.

## Rules for using the dossiers (unchanged)

- Use only claims marked READ with high or medium confidence. A claim marked SNIPPET or UNVERIFIED stays out unless you verify it yourself from the source with WebSearch or WebFetch; never use shell commands for network access, and do not try other routes to a page that will not open.
- Direct quotations: use only quotes the dossier marks [text], or verify the wording yourself. Quotes marked [relayed] must be checked character for character before they are printed, or paraphrased without quotation marks.
- Follow each dossier's "Corrections to popular claims" and its caveats exactly. Honor the explicit "do not print" notes (for example: the 82 or 71 classroom days; "voice vote"; "70,000 emergency visits"; the U.K. sign-cost ratio as cost of delay; metric signs "banned").
- Every number in the article carries a source note that resolves to an entry in the article's source list, with a working URL. List only sources that were actually read.
- All money is nominal with its year stated.

Target length: 2,200 to 3,000 words of body copy.
