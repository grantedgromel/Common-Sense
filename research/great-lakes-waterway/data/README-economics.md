# Economics data: provenance and method

Covers 3 files: `project-costs.csv`, `modal-costs.csv`, `forecast-vs-actual.csv`. Compiled 2026-12-24. Entry IDs refer to `../economics-law-risks.md`. The other files in this folder belong to the companion dossier.

## General
- Values were typed from the sources, not computed, except where a row says DERIVED or "derived".
- Money is nominal with its year, except the 2 GAO series in `modal-costs.csv`, which are constant 2010 dollars.
- Rows marked SNIPPET or "search result only" rest on search results. Do not chart them until the source is read.

## project-costs.csv (37 rows)
- `cost_usd_nominal` is in dollars. Interbasin study rows are 2014 dollars and exclude annual costs; Plan 2 is an annual cost and must not share an axis with the others.
- The 7 lock rows are 2017 Users Board figures as printed by CRS (R45211, table 1).
- Price levels differ between rows (some "fully funded", some at a stated fiscal year's prices). A chart of growth over time must say so.
- Rounded in the source: Montgomery, Tennessee-Tombigbee 1984, Brandon Road 2018 and 2026.
- Search result only: Lock 25 remaining cost ($1.5 billion), Soo lock $2.62 billion, Brandon Road $858 million.
- The 1988 Olmsted figure corrects an evident misprint (billion for million) in CRS R41430.

## modal-costs.csv (23 rows)
- GAO rows are social costs not passed on to consumers. They are not freight rates. "Over" values are lower bounds. The zero for rail fixed cost is GAO's dash. The fixed-cost table came through the fetch tool with inconsistent units; check it by eye (D-002).
- `who_funded_it` matters: the Texas A&M series is paid for by the National Waterways Foundation, an industry body.
- Search result only: both Texas A&M editions and both Btu rows.
- Missing: freight rates per ton-mile by mode (BTS pages would not open), lake vessels, and transfer cost between lake vessel and barge. No source found, so no rows.

## forecast-vs-actual.csv (10 rows)
- Tennessee-Tombigbee is in short tons, Main-Danube in tonnes, the Seaway in short tons. Do not put them on one tonnage axis; use actual as a share of forecast.
- Main-Danube: 18 million tonnes is capacity, not a forecast, and is left out. The 8.5 is the upper end of the 1992 plan. The 2000 actual is 8.53 in the source's chart.
- Seaway rows compare the 1958 forecast for 1968 with nearby years. The 1968 actual is DERIVED from a search result: 41,014,864 tons in 1969, down 14.4 percent.
- The Seaway debt row: forecast 0 means the plan was full repayment by 2009; 110 is what the Treasury was still owed when the debt was terminated in fiscal 1983.
- Search result only: Tennessee-Tombigbee 1985 actual (1.7), Seaway 1968 actual.
