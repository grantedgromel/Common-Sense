# Files derived for Article II

Written on 2026-12-24 while the article was drafted. The research datasets beside them are unchanged. `entry` names the dossier entry (D in `../economics-law-risks.md`).

## article-2-lock-costs.csv
- Nominal dollars. The bases differ: for Kentucky and Chickamauga, the limit in force in 2026 against the certified need at fiscal 2026 prices; for Olmsted, the first authorized cost of 1988 against the limit raised in October 2013.
- Chickamauga's authorized limit is not in the dossier. It was read in the Waterways Journal of June 26, 2026.
- CRS prints Olmsted's first figure as "$775 billion", an evident slip for million.

## article-2-comparables.csv
- 4 projects in 6 rows. The Seaway and the lock at Sault Ste. Marie have 2 rows each, for 2 dates.
- Units and measures differ between rows. The first 3 projects are traffic. The last is benefit per dollar of cost, and no share is computed for it.
- The Seaway rows use the operator's own table (Historical Tables 1959-1992, table 14M) times its factor of 1.1023: 43,502,999 metric tonnes in 1968 is 47.95 million short tons, and 46,421,434 in 1970 is 51.17 million. The forecast covers the same section.
- The Main-Danube Canal carried 8.5 million tonnes in 2000, its record, so it met the 1992 forecast once. 2016 was a low-water year. A 1981 study had forecast 2.7 million, which it passed.

## article-2-lock-studies.csv
- Published results on the 7 longer barge locks. `finding` is the text printed in the figure, `points` our reading of it, `cites` the article's source ids.
- The works, prices and years differ, so the ratios must not be plotted as a series. The 1999 row prices lock extensions, not new locks.

## article-2-candidates.csv
- The 7 verdicts start from section 7 of the economics dossier. `reason` is the text printed in the figure, `cites` its source ids.
- 1 rule for each of these points, applied to all 11 rows. **Defect**: met with a measure from a source not selling the fix, partly met with a measure made by the agency that would do the work or a partial one, not met with none. **Cost**: met with a current price, partly met with an old or incomplete one, not met with none. **Payback**: partly met where an estimate exists and is contested, modeled or made by the agency that would do the work, not met where none was found or it came out negative. **Means**: partly met where the change also settles who should pay, or whether the link should exist.
- Changed from the dossier: A `cost` and `payback` from not met to partly (a 2018 total; published ratios on both sides of 1). B `prior-art` from met to partly (no result measured). C `defect` from partly to not met (no measure of harm found). D `payback` from partly to not met (no estimate found) and `means` from met to partly (it includes a user fee, as B does). I `prior-art` from not met to partly (comparable waterways were built and their results are known). J `payback` from partly to not met (no estimate for the lakes).
- 4 rows have no failed point: A, E, F and K. `data.ts` stops the build if that changes, because the article names them.

## Rules applied in code (`src/figures/great-lakes-waterway/data.ts`)
- Illinois Waterway: the 2012 row is left out (search result only). 1986-2001 is drawn as a line. 2017 and 2023 are separate points with no line to them. Rows before 1986 use other scopes and are left out.
- Great Lakes domestic: 1978-2001 as a line, 2016 as a separate point.
- Seaway values stay in metric tonnes.
- Route profile: the drops are the lifts in `locks.csv` for the working barge route (O'Brien to LaGrange, 8 steps). They add to 161.7 feet. Published totals are 140 feet (Corps) and 159 feet (from elevations in the HAER history).
- Every figure title that states a count or a direction is computed or checked against these files at build time.
