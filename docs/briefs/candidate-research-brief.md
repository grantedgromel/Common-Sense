# Candidate research brief: what else belongs in the backlog

Shared brief for the researchers who look for new subjects. Read `editorial-brief.md` (version 2) first: the site treats the United States as a codebase carrying technical debt, every subject is reviewed against the same 7 points, and political parties never appear.

## What a candidate is

One specific item of technical debt in American law, infrastructure, public systems or the economy:

- a **defect** that a referee has measured (a cost, a failure rate, a delay, a count of errors), not a general complaint;
- a **fix** that can be stated as a change to a named statute, rule or program;
- **prior art**: another country, a state, or a sector that already made the change, with a known result;
- a **price** for the change, or an honest statement that nobody has produced one;
- a question of **how** the system runs, not what it is for. If 2 reasonable people could agree on every fact and still disagree about the goal, it is out of scope. That excludes, for example, the level of taxes, the size of programs, immigration levels, guns, abortion, and anything else where the dispute is about ends.

The best candidates make an educated reader ask "why is this not already fixed?" and have been recommended for years by bodies with no stake in the answer.

Ideas that sound like this and fail the review are also valuable. The site publishes them as closed items. Record them with the reason they fail.

## Where to look first

Referee sources, in roughly this order of usefulness:

- GAO: priority open recommendations by agency, the annual duplication and cost-savings report (with estimated financial benefits), the High-Risk List, and "matters for congressional consideration" that remain open.
- The National Taxpayer Advocate's "Purple Book" of legislative recommendations.
- CBO's "Options for Reducing the Deficit" (only options that are about administration and efficiency, not the size of programs).
- Inspectors general: top management challenges and open recommendations.
- National Academies and Transportation Research Board consensus reports; NTSB's open safety recommendations.
- Congressional Research Service reports.
- The Administrative Conference of the United States; the Uniform Law Commission (acts that harmonize state law).
- MedPAC and MACPAC recommendations that are administrative rather than about coverage.
- Agency sunset, lapse and backlog facts: an authority that expired, a deadline missed for decades, a standard never updated.

Advocacy groups and industry associations may point you to a subject. They are never the evidence for it.

## What to produce for each candidate

**Long list (at least 20 per domain).** One line each: the defect, the fix, and the referee source that makes it worth a look.

**Deep vetting (the best 6 to 8 per domain).** For each:

1. **Headline fact.** One sentence a reader would repeat, with its number, unit, year and source. This may appear on a dashboard tile, so it must be exact and verified by you from the source.
2. **The defect, measured.** The best 2 to 4 figures, each with source and verbatim quote.
3. **The fix.** The statute, rule or program and the change, as specifically as the sources allow. Who holds the authority (Congress, an agency, the states).
4. **Open since.** The year the debt was created or the fix was first formally recommended, with the source.
5. **Prior art.** Who did it, when, and what happened. Include cases where it went badly.
6. **Price and payback.** What referees say it costs and returns. Say plainly when no sound estimate exists.
7. **Failure modes.** The strongest objection, written so that the people who hold it would sign it. Who loses if the fix ships.
8. **Why it has not shipped,** in an engineer's terms: no owner, no deadline, costs on the wrong budget, a lapsed authority, users who would have to relearn, a narrow interest that benefits from the status quo.
9. **A pre-score** against the 7 points (`defect`, `fix`, `prior-art`, `cost`, `payback`, `risk`, `means`): `met`, `partly` or `not met`, with one line each. Be hard on it. Most candidates should not come out clean.
10. **Readiness.** `ready` (an article could be written from the sources you opened), `promising` (needs specific further sources, named), or `fails` (with the point it fails on).

## Rules

- Research with the WebSearch and WebFetch tools only (load them with ToolSearch if needed, for example `select:WebSearch,WebFetch`). No shell commands for network access. If a page will not open with those tools, record the claim from the search result, mark it SNIPPET, and do not try other routes.
- Read the source itself before recording a claim as READ. Quote verbatim. Never reconstruct a quote or a number from memory. WebFetch can return summaries: for a quotation, ask for the exact passage.
- Every claim is an entry with an ID, the claim, exact figures with unit and year, the source (title, publisher, date, URL), a verbatim quote, verification (READ, SNIPPET or UNVERIFIED), confidence and caveats.
- All money nominal with its year.
- No party affiliations, no partisan framing; officials by office and year.
- Search queries carry no project name, no person's name from this environment, no email address.
- Do not run git commands that change state. Write only inside `research/backlog/`.
- Already covered, do not repeat: the metric system; the Great Lakes to Mississippi link and inland lock funding.
