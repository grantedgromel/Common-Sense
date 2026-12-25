# Provenance: law and history datasets

Compiled 2026-12-24 by desk research from published pages. Entry IDs (A-nnn) refer to `../law-history-politics.md`, which holds quotes, verification status and caveats. The CSV files themselves carry no verification column, so read the notes below before charting.

## us-metric-timeline.csv
- 32 rows. Dates are ISO; a year or year-month means the exact day was not confirmed.
- `direction` is our judgment: `toward` (more metric use or status), `away` (blocks, delays or narrows it), `neutral`.
- `party` mixes recorded votes with the party of the administration or of the congressional majority. Majorities and presidents' parties are general knowledge, not taken from the row's source. No party is implied to have caused an outcome.
- Votes: Voteview party counts for H.R. 11035 (1974), H.R. 8674 (1975) and H.R. 4848 (1988). The 1988 votes are on the whole trade bill. Paired votes are excluded.
- Rows known only from search results, not from the opened source: 1790, 1875 and 1878 details, 1977 withdrawal, 1978 sign restriction, 1991 ISTEA repeal, 2007. Open these before publication.
- 1968 signature by President Johnson is inferred from the date.

## sector-status.csv
- 26 rows. `status` is our classification: `metric`, `dual` or `customary`. Mixed cases are `dual` and explained in `detail`.
- `since` is blank where no sourced date was found. "as of" marks the date of the evidence, not of a change.
- Known only from search results: Nutrition Facts, Army land navigation, aviation altitude, college track. Soft drink start date is from secondary sources. The defense row is a 2010 finding.
- The science and medicine row rests on a NIST paper from 1997 that NIST withdrew in 2021 as out of date.

## polls.csv
- One row per pollster, question, answer and group. `percent` is as published and rounded; groups may not sum to 100.
- YouGov (both 2022 surveys) and the 1970 Survey Research Center figures were transcribed from the published tables or report. YouGov: opt-in online panel of adult citizens, margins of 3.3 points (August) and 3.4 points (June) for the full sample, larger for groups. YouGov publishes no education breakdown in these tables.
- 1970 rows: the single question and the multi-question index are labeled separately. Do not mix them.
- Gallup 1977: from the JAMA abstract; opposition of 45 percent is from a search result, and 60 percent (of those aware) from a news report. Wording and sample were not obtained.
- Rows marked "paraphrase" or "wording not obtained" must not be quoted as question text.
- The polls differ in wording, mode and population. Plot them as separate points, not as a continuous series.
- Four of the 7 June 2022 usage questions are included, with age and party groups only.
