# Files derived for Article I

Written on 2026-12-24 while the article was drafted. The research datasets beside them are unchanged. `entry` names the dossier entry each row came from (A in `../law-history-politics.md`, B in `../costs-precedent-data.md`).

## article-1-log.csv
- 15 rows chosen from `us-metric-timeline.csv` for the log figure, 1971-2018. Offices only.
- Left out: rows known only from a search result (1977, 1978 and 2007), acts that change no practice (survey foot, 1991 repeal of the 1978 sign rule) and statements that were not acts (2025).
- Added: December 2009, the first published version of NIST's label draft. Its own cover is dated December 2009 with no day, so the file uses the 1st to place it.
- `side`: `toward` is a step to 1 system, `away` is a step back, a delay or a block. **1992 differs from the source file.** That act added metric to labels, which is why the source file says `toward`. It also made customary units permanent on them, which is why the log says `away`. The figure's note tells the reader.

## cost-estimates.csv
- Nominal dollars of the year stated. **The rows measure different things. Do not add, rank or chart them on 1 axis.**
- `relation` says what a low and a high value mean: a range, or 2 methods that are not the ends of 1 estimate.

## dosing-studies.csv
- Adjusted odds ratios with 95% confidence intervals from 2 studies by the same group. The 2014 study was cross-sectional and cannot show cause. The 2016 study was a randomized experiment.
- The odds ratio is not a ratio of risks.

## Rules applied in code (`src/figures/metric-system/data.ts`)
- Unit ladders: the everyday set drops rods, chains, furlongs, hundredweight and dry measure from `unit-ladders.csv` and multiplies the factors across each dropped rung (5.5 x 4 x 10 x 8 = 1,760; 100 x 20 = 2,000).
- Gallup 1977 opposition: `polls.csv` holds 45 percent from a search result and 60 percent of those aware from a source that was read. The figure uses 60 percent of the 74 percent aware, which is 44.
- "No opinion or not asked" in the poll figure is 100 less the 2 published answers.
