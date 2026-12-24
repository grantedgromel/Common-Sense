# Article II: inland waterways. Editorial brief

Read with `editorial-brief.md` (version 2) and `design-brief.md` in this folder. Research: `/home/user/Common-Sense/research/great-lakes-waterway/` (`system-history-traffic.md`, entries C-xxx; `economics-law-risks.md`, entries D-xxx; datasets in `data/` with `README-system.md` and `README-economics.md`, which say which rows rest on search results and which must not be charted).

## What the research did to the premise

The owner proposed: "Connecting the Great Lakes to the river is such a no-brainer for trade." The research says the proposal, as stated, asks for something that exists, and that enlarging it does not pass this site's review:

- The lakes have been connected to the Mississippi since the Illinois and Michigan Canal opened in 1848, and since 1933 by the Illinois Waterway, a continuous 9-foot barge channel of 327 miles (C-001, C-002).
- What does not exist is a ship connection: a Seaway-size ship is stopped by depth, lock length and bridge height (C-017), and river barges may work Lake Michigan only under a restrictive rule (C-018, C-019). When that rule was relaxed for Milwaukee, the service ran from 1993 to 1996 and was dropped for commercial reasons (D-063).
- Traffic is falling on the waterway, the Seaway and the lakes (C-028, C-036, C-037, D-014), and only a small part of the waterway's cargo moves between lake and river (C-031).
- No study was found showing that a larger or deeper link pays (D-060 and the summary of dossier D). The 7 longer locks authorized in 2007 have never been shown to pay in a review the researcher could confirm; the National Research Council's 2004 conclusion is quoted in D-020. Comparable connectors disappointed on traffic or on repayment (D-067 to D-069).
- The link is the feared route for invasive carp into the lakes; the federal study of this junction priced ways to restrict or cut it, and a barrier costing about $1.15 billion is being built at Brandon Road (D-080 to D-084, D-072).

So Article II is the site's first **closed item**: a popular proposal, reviewed in full and not recommended, with the reasons. That is what an honest maintainer does with a change request that is already implemented and whose extension fails review. It also carries what the review found instead.

## The article

Working headline: "The Great Lakes have reached the Mississippi since 1848". Subject: "Inland waterways". Write a dek that carries the verdict: the link exists, enlarging it fails the review, and the documented waste is in how locks are paid for.

Frontmatter, in addition to the usual fields: `disposition: closed` and `closed: { reason: "<one sentence>" }`. Omit the `open` field. Keep `status: draft`. (The schema in your checkout does not know `disposition` or `closed` yet and will ignore them; a parallel site-level pass adds them and the display for closed items. Do not implement that yourself.)

Argument spine (retitle, merge or reorder if the piece reads better):

- **Opening.** The fact that overturns the premise, with the date and the dimensions.
- **§ What exists.** The route from Lake Michigan to the Mississippi, lock by lock: 9 locks, 7 of them 600 by 110 feet, none with a 1,200-foot chamber, single chambers so a closed lock closes the river (C-022, C-024). How it was built: the Corps's 1890s prices for an 8-foot and a 14-foot channel, Illinois running out of money, the federal takeover in 1930 (C-054, C-056). The first chamber of this project was a sewage canal.
- **§ What cannot pass.** The mismatch between lake vessels and the river system, to scale: a Seaway-size ship, a 1,000-foot laker, a 15-barge tow, a single barge, against a 9-foot channel, a 600-foot chamber and a 19.7-foot bridge. A tow must be split at a 600-foot lock (C-016, D-010). The Lake Michigan barge rule and the Milwaukee trial.
- **§ The traffic.** Falling, with the numbers and their caveats. Honor the data cautions exactly: Seaway rows are metric tonnes; the Illinois Waterway series has a gap from 2002 to 2011 and weaker sources afterward, so do not draw one continuous line; lock tonnages read off a Corps chart are estimates and must be labeled so.
- **§ What a bigger link has been found to be worth.** The 1962 and 2007 authorizations, the funding gap, the referees' conclusions in their own words (only quotes you have checked), the Lake Erie to Ohio River finding of 1994, and forecast against outcome for comparable waterways, using only rows the README allows.
- **§ What the link already costs to keep safe.** The carp barrier and its cost growth, the 2014 options and what their price tags actually cover, the fishery values from the Corps (use the net figures, not the gross figure the dossier corrects), the diversion cap.
- **§ The review.** Score the proposal as submitted (a larger or deeper connection for trade) against the 7 points: expect several `not met`. Then show the 11 candidate fixes the research scored (D, section 7) as one table with a line of reasoning each, so the reader sees popular ideas tested and where each fails. Treat the researcher's verdicts as a draft to check against the entries; change any you cannot support and say so in your report.
- **§ What the review found instead.** The best-documented waste nearby is how the country pays for locks: started and stopped, in annual slices, with users paying about a tenth of the system's cost (D-030 to D-046). Present candidate E (no new lock starts until those under way are funded to completion) as an item opened for review, not as a recommendation: state the draft rule as a draft, the evidence for it, and its weak points at full strength (D-044: locks funded "to completion" in 2022 still overran; the $229 million figure is 1 project). Say what would have to be shown before it could become an article of its own.
- **Sources and method.**

Target: 1,800 to 2,600 words of body copy, 6 to 8 figures including tables. Candidate figures: the route and its locks by river mile (this is the signature figure for the home page); vessel classes against the channel, to scale; tonnage, in separate panels where units or sources differ; forecast against outcome for comparable waterways; the 11 candidates with verdicts; authorized cost against current cost for the locks under construction; who pays for the system. Choose the strongest, cut the rest. No map tiles or third-party map assets; a schematic is enough and is more honest than a decorative map.

## Rules for using the dossiers

- Use only claims marked READ with high or medium confidence, and honor each dossier's corrections, caveats and "do not publish yet" notes (for example: Lock 25's implied cost; the 2008 benefit-cost ratios seen only in search results; the 5 to 6 percent interchange figure from an unread industry study; the Seaway's 1966 and 1968 tonnages; the signing of the 2026 water resources act).
- Both researchers warn that quotes marked plain READ came through a fetch tool's extracts. Before printing any direct quotation, open the source yourself with WebFetch and check it character for character, or paraphrase without quotation marks. Quotes marked READ (text) may be used as recorded.
- A claim marked SNIPPET or UNVERIFIED stays out unless you verify it yourself with WebSearch or WebFetch. Never use shell commands for network access, and do not try other routes to a page that will not open.
- All money nominal with its year. Tons are short tons unless stated; say which.
- No political parties, anywhere. Officials by office and year.
- Every number carries a source note that resolves to the article's source list. List only sources that were actually read.
- Keep a claims ledger at `research/great-lakes-waterway/article-claims.md`, one row per factual claim in the published text, as Article I does at `research/metric-system/article-claims.md`.
