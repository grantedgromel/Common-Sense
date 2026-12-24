# Files derived for Article II

Written on 2026-12-24 while the article was drafted. The research datasets beside them are unchanged. `entry` names the dossier entry (D in `../economics-law-risks.md`).

## article-2-lock-costs.csv
- Nominal dollars. The bases differ: for Kentucky and Chickamauga, the limit in force in 2026 against the certified need at fiscal 2026 prices; for Olmsted, the first authorized cost of 1988 against the limit raised in October 2013.
- Chickamauga's authorized limit is not in the dossier. It was read in the Waterways Journal of June 26, 2026.
- CRS prints Olmsted's first figure as "$775 billion", an evident slip for million.

## article-2-comparables.csv
- Units differ between rows. Compare shares of forecast, never tons.
- The Seaway row replaces the dossier's derived 1968 figure with the operator's own table (Historical Tables 1959-1992, table 14M): 43,502,999 metric tonnes, times the operator's factor of 1.1023, is 47.95 million short tons. The forecast covers the same section.
- The Main-Danube Canal carried 8.5 million tonnes in 2000, its record, so it met the 1992 forecast once. A 1981 study had forecast 2.7 million, which it passed.

## article-2-candidates.csv
- The 7 verdicts start from section 7 of the economics dossier. 2 were changed: B `prior-art` from met to partly (the share was cut, but no result has been measured), and I `prior-art` from not met to partly (comparable waterways were built and their results are known).
- `reason` is the text printed in the figure.

## Rules applied in code (`src/figures/great-lakes-waterway/data.ts`)
- Illinois Waterway: the 2012 row is left out (search result only). 1986-2001 is drawn as a line. 2017 and 2023 are separate points with no line to them. Rows before 1986 use other scopes and are left out.
- Great Lakes domestic: 1978-2001 as a line, 2016 as a separate point.
- Seaway values stay in metric tonnes.
- Route profile: the drops are the lifts in `locks.csv` for the working barge route (O'Brien to LaGrange, 8 steps). They add to 161.7 feet. Published totals are 140 feet (Corps) and 159 feet (from elevations in the HAER history).
