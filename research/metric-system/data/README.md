# Data for Article I: the metric system

## Costs, precedent and datasets

Files built for `../costs-precedent-data.md`. Retrieved 2026-12-24. Money is nominal; nothing is adjusted for inflation. Blank means not found, never zero.

### adoption-by-country.csv
- **Rows:** 197 = 193 UN members, the Holy See and Palestine (UN observers), Kosovo and Taiwan. Territories are left out. The `note` column marks the four that are not UN members.
- **`year_adopted`:** from Hector Vera, "The Social Life of Measures" (PhD dissertation, New School for Social Research, 2011), Appendix A, pp. 494-497, transcribed by hand. His test is official adoption "as the compulsory and exclusive system of measurement".
- **Our additions, not in Vera:** Samoa 2015 (Metrology Act 2015; he listed it as non-metric), South Sudan 1954 (inherited from Sudan), Kosovo 1873 (inherited from Serbia). The Holy See and Palestine are left blank: year not established.
- **Colonies and successor states:** the year is when the rule began on that territory. The note says where it came under colonial rule or as part of a larger state.
- **`status` rule:**
  - `not_adopted`: no compulsory metric law on record and customary units dominate. United States, Marshall Islands, Micronesia, Palau.
  - `partial`: metric is legally adopted but road speeds are still posted in miles per hour (United Kingdom, Belize, Antigua and Barbuda, Bahamas, Dominica, Grenada, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines), or adoption was announced and no law was found (Liberia, Myanmar).
  - `metric`: everything else. Canada is `metric` under this rule, though imperial units persist there in building and body measures.
  - The miles-per-hour list is from Wikipedia ("Miles per hour"), a secondary source. Status is our classification, not Vera's.
- **Cross-check:** 68 countries compared with the chronology in Wikipedia's "Metrication" article (Samoa excluded, since its year came from there). 19 match exactly, 44 are within 5 years (exact matches included), 18 differ by more than 10. Where they differ the note gives Wikipedia's year. Wikipedia records when a process started; Vera records compulsory use.
- **Known doubtful years:** Belize 1910 (unlikely for a British colony); India 1954 (the act was passed in December 1956).
- **`population`:** World Bank SP.POP.TOTL, 2025, updated 2026-12-16. None is published for Taiwan or the Holy See.
- **`source_url`:** opens the copy of the dissertation that was read. The library record is https://www.proquest.com/docview/924487292

### adoption-by-decade.csv
- Counts from the file above. `1790s` means 1790-1799.
- Shares of countries use 197 as the base. Shares of population use each country's **2025** population against a world total of 8,216,360,214. They do not show the population of the time.
- The last value, 94.6% of people, is not 100% less 4.9%: Palestine has no year, and the listed countries do not sum to the World Bank world total because Taiwan and the territories are outside the list.

### Headline shares (derived)
| Measure | Value |
|---|---|
| U.S. share of world population, 2025 | 4.16% |
| U.S. share of world GDP, current dollars, 2025 (NY.GDP.MKTP.CD) | 25.9% |
| World population in the 6 states with no compulsory metric law (U.S., Liberia, Myanmar, Marshall Islands, Micronesia, Palau) | 4.90% |
| U.S. share of the people in those 6 states | 84.9% |

### incidents.csv
- `dual_system`: the error came from two systems in use side by side. `transition`: it came from a changeover.
- Mars Climate Orbiter is set at $125 million, the figure quoted for the orbiter. The $327.6 million figure covers the orbiter and the Mars Polar Lander.
- The two Pennsylvania rows are counts of hospital reports over a period, not single events. Dates there are ranges, written start/end.
- No incident went in without a source that was read. The sources for the Gimli and Space Mountain rows are secondary.

### country-transitions.csv
- `end_year` is blank where conversion was never completed (Canada, United Kingdom).
- **`cost_nominal` is not comparable between rows.** It is a board's spending (Australia, United Kingdom), road signs only (Canada, Ireland) or an estimate made beforehand (India). Read `cost_note` before using it. Do not chart it as one series.

### unit-ladders.csv
- `factor` is how many `from_unit` make one `to_unit`. `exact_si_value` is the size of the **`to_unit`** in `si_unit`.
- Rows with `(ladder start)` in `to_unit` give the SI size of the smallest unit in the ladder.
- Source: NIST Handbook 44 (2026), Appendix C. Values are computed exactly from 1 inch = 0.0254 m, 1 pound = 0.45359237 kg, 1 gallon = 231 cubic inches and 1 bushel = 2,150.42 cubic inches. Length uses the international foot; the survey foot was retired at the end of 2022.
- The metric liter is a unit accepted for use with the SI, not an SI unit.
