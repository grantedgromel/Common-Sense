# Data: system, locks, traffic, vessels

Provenance for the CSV files from the system, history and traffic slice. Compiled 24 December 2026. Entry numbers (C-...) refer to `../system-history-traffic.md`.

## locks.csv
Nine Illinois Waterway locks and 7 Upper Mississippi locks. Main chamber only; Melvin Price and Locks 27 each also have a 600 x 110 foot auxiliary chamber.
- Each row carries 1 `source_url`, for the dimensions. Some other fields come from elsewhere, as follows.
- River miles: Lockport, O'Brien and Chicago from the Corps manual. Brandon Road to LaGrange from Wikipedia, which cites the Corps profile chart. Mississippi miles from the National Park Service history and Wikipedia. Miles are measured from the mouth of the Illinois River, or from the mouth of the Ohio for the Mississippi.
- `lift_ft`: normal lift on the Illinois; maximum lift for Locks 20-22, Melvin Price and Chicago; average lift for Locks 24 and 25. Do not chart these as 1 measure without saying so.
- `year_opened`: O'Brien was built 1957-60 and went into service in 1965. Chicago Harbor Lock is 1938. Peoria is 1939 (completed 1938 in 1 passage of the source).
- **Search result only:** opening years for Locks 20, 21, 22, 24 and 25; lift for Locks 27 (from a 2008 Corps table).
- **Conflict:** Chicago Harbor Lock is 80 feet wide here (Wikipedia); the Corps manual appendix prints 50.

## tonnage.csv
- **Short tons except the St. Lawrence Seaway, which is in metric tonnes** despite the column name. Multiply by 1.1023 before comparing. The `note` column says so on every Seaway row.
- Illinois Waterway 1986-2001: Corps comparative statements, read. 1935-37, 1953 and 1975: HAER, different scopes. **2012 is a search result only. 2017 is trade press. 2023 is derived** (40.9 million less 36 percent). Do not draw a continuous line across 2001-2012.
- Upper Mississippi: Minneapolis to the mouth of the Ohio, 1992-1999 only. It includes the busy reach below St. Louis.
- Great Lakes domestic: lakewise traffic 1978-2001, plus a rounded GAO figure for 2016. Before 1990, sand, gravel and marine products were classed as local traffic, not lakewise.
- Seaway: 1960-2024, combined traffic of the 2 sections with duplicates removed. The operator lists 1959 as not available.
- The systems overlap: do not add them.

## vessels.csv
- Barge draft is given as 9 feet because that is the channel depth, not from a barge specification.
- 23,550 tons (15 barges) and 12,560 tons (8 barges) are derived at 1,570 tons a barge.
- `capacity_tons` is ore for lake and Seaway ships. The 1,000-foot laker's draft was not found.
- The `source_url` for the first 2 rows supports capacity; dimensions are from Wikipedia ("Lake freighter") and the Seaway website.
- The Lake Michigan row records an operating limit, so its size fields are blank.

## connections.csv
- Depth is the current controlling or maintained depth. The Sanitary and Ship Canal was built 20 to 24 feet deep and is maintained at 9. Dead canals show their built depth.
- The Erie Canal row pairs the 1825 opening with the length of the present canal (338 miles, search result only). Its controlling depth is the western section; clearances are in C-006.
- The Lake Erie and Ohio River Canal length is 59 + 44.6 miles; its 12-foot depth is from a search result for a 1939 study.
- **Search result only:** Miami and Erie Canal row; New York season dates. Sources give 244 to 274 miles for the Miami and Erie.
- `smallest_chamber_ft` is length x width. Illinois Waterway locks count 8 steps; a 9th lock (Chicago) is an alternative entrance.

## interchange.csv (additional file)
Our calculation from Corps tables of Illinois Waterway internal traffic, thousand short tons. `crossing_lake_end_kt` = inbound downbound + outbound upbound + both through columns. It is an upper bound: the section ends at 130th Street and Lake Street in Chicago, so cargo for Chicago docks past that line is included. `great_lakes_internal_million_tons` is the Corps count of barge cargo on the Great Lakes system. 1997 was not opened.

## lock-tonnage.csv (additional file)
Million short tons by lock, 2020 and 2023, **measured by pixel from bar charts** in Corps state fact sheets (plus or minus about 0.2 million). Estimates, not published numbers; label them so.
