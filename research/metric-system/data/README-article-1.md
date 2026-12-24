# Files derived for Article I

Written on 2026-12-24 while the article was drafted. Corrected on the same day after the fact-check (`../fact-check.md`). The research datasets beside them are unchanged. `entry` names the dossier entry each row came from (A in `../law-history-politics.md`, B in `../costs-precedent-data.md`).

## article-1-log.csv
- 16 rows chosen from `us-metric-timeline.csv` for the log figure, 1971-2018. Offices only.
- Left out: rows known only from a search result (1977, 1978 and 2007), acts that change no practice (survey foot, 1991 repeal of the 1978 sign rule) and statements that were not acts (2025).
- Added: December 2009, the first published version of NIST's label draft. Its own cover is dated December 2009 with no day, so the file uses the 1st to place it.
- `side`: `toward` is a step to 1 system, `away` is a step back, a delay or a block. 1992 is `toward`, as in the source file: the act added metric to labels and left in place the older requirement for customary units. An earlier version of this file had it as `away`, which was wrong.
- Added: November 2004, when FDA withdrew the metric label rules it proposed in 1993 (V20 in `../article-claims.md`).
- `cite`: the ids of the article's sources for that row, shown in the figure's data table.
- The highlighted row is December 1975, the act that set no deadline.

## cost-estimates.csv
- Nominal dollars of the year stated. **The rows measure different things. Do not add, rank or chart them on 1 axis.**
- `relation` says what a low and a high value mean: a range, or 2 methods that are not the ends of 1 estimate.

- The 2021 row covers schools only and comes from the abstract of a journal article. Its method was not reviewed. It is shown with that label and is not used in the review.
- The 1971 row on standard parts is a cost during a transition, not a running cost of 2 systems.

## dosing-studies.csv
- Adjusted odds ratios with 95% confidence intervals from 2 studies by the same group. The 2014 study was cross-sectional and cannot show cause. The 2016 study was a randomized experiment.
- The 2016 trial's 4 unit comparisons are all here. Only the teaspoon-only label did worse than milliliters alone; the 3 pairings that showed both units did not. Print them together.
- `parents` is the whole trial, not the size of a group.
- The odds ratio is not a ratio of risks.

## road-ownership-2025.csv
- National miles by owner, summed from the 2025 rows (50 states, D.C. and Puerto Rico) of FHWA table HM-10, as updated October 29, 2026. County 1,813,998 plus township 1,392,577, over 4,229,689, is 75.8%.
- **Do not compare it with the 74.3% computed from the 2024 rows.** The 2024 file gives Pennsylvania 73,277 miles of rural state road; the 2025 file gives 29,631 state and 43,577 township. The 2024 rows appear to count township roads there as state roads.
- The rows were relayed by the page reader, not downloaded. The state-owned rows were read twice and agree.

## Rules applied in code (`src/figures/metric-system/data.ts`)
- Unit ladders: the everyday set drops rods, chains, furlongs, hundredweight and dry measure from `unit-ladders.csv` and multiplies the factors across each dropped rung (5.5 x 4 x 10 x 8 = 1,760; 100 x 20 = 2,000).
- Gallup 1977 opposition: `polls.csv` holds 45 percent from a search result and 60 percent of those aware from a source that was read. The figure uses 60 percent of the 74 percent aware, which is 44.
- "No opinion or not asked" in the poll figure is 100 less the 2 published answers.
