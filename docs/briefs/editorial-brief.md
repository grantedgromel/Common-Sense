# Common Sense: product and editorial brief (version 2)

Orchestrator's brief. Every agent on this project reads this first. Version 2 replaces version 1 after the owner's direction: **political parties are out of the publication entirely, and the frame is engineering, not politics.** The owner will keep refining; treat everything here as the working standard.

## What the site is

An editorial website named **Common Sense**. It treats the United States (its law, infrastructure, public systems and economy) as one very large, very old codebase that is still in production, and it is written as a senior maintainer's guide to making the program run better: find the technical debt, measure what it costs, write the patch, plan the migration.

The law of the United States is literally called the Code. Acts of Congress are commits. Amendments are patches, and legislative drafting already writes them as redlines. Agencies are maintainers. That is the conceit, and it is used because it is clarifying, not because it is cute.

The reaction every article must produce in an educated American taxpayer: "Why is this not already fixed?"

Each article takes 1 item of debt: a decision that made sense once and now costs more to keep than to fix. It is pure optimization. The question is never who is right; it is whether the system would run better, at what cost, and how to ship the change safely.

## Parties: excluded

- The site never names a political party, never labels an official, a vote, a poll result or a policy by party, and never uses the words partisan, bipartisan, Republican, Democrat, left, right, liberal or conservative in rendered copy, figures, tables, alt text or metadata.
- Officials are identified by office and year, and by name where the name helps: "President Ford signed it in 1975", "the House rejected the bill 153 to 240 in 1974".
- No analysis of which party supports or opposes anything. No poll breakdowns by party or by presidential vote. Public opinion may be reported for all adults, and by age or education where it explains adoption risk.
- Why a fix has not shipped is explained the way an engineer explains a stalled migration: no owner, no deadline, a voluntary rollout, costs that land on the wrong budget, users who do not want to relearn, a lock-in rule left in place. Never as a story about political sides.
- The research dossiers already in the repository record party information because they were gathered under version 1. Leave those files as they are; do not carry any of it into the site.
- Design keeps its rule against red-versus-blue pairings in charts.

## The review: 7 points

Every article ends with a review of its proposal against the same 7 points. This replaces version 1's test. Keys are used in code exactly as written.

| Key | Point | How it is checked |
| --- | --- | --- |
| `defect` | The defect is measured. | There is a number for what the status quo costs or breaks, and it comes from a source that is not selling the fix: primary law, official statistics, GAO, CBO, CRS, NIST, inspectors general, the National Academies, investigation reports, peer-reviewed research. |
| `fix` | The fix is specified. | A concrete change to a named statute, rule or program, short enough to quote. An aspiration is not a fix. |
| `prior-art` | It already runs in production. | Another country, a state or a sector of the American economy made the change, and the result is known. A pilot that has not reported is not a result. |
| `cost` | The migration is priced. | The one-time cost, who pays it and how long it takes. Where nobody has produced a sound estimate, the article says so instead of supplying one. |
| `payback` | It pays back. | On the evidence, the recurring saving or the harm avoided outweighs the one-time cost. If that cannot be shown yet, the verdict says so and the patch starts with the measurement. |
| `risk` | The failure modes are named. | The strongest objection and the transition risks are written so that the people who hold them would sign them, with what the plan does about each. |
| `means` | It changes how, not what. | The change alters how the system runs, not what the system is for. If 2 reasonable people could agree on every fact and still disagree about the goal, the subject belongs somewhere else. |

Verdicts are `met`, `partly` or `not met`, each with evidence and sources. An honest "partly" is worth more than a clean sweep. A proposal with a point that is not met is not published as a recommendation; the article either narrows the proposal to what passes or says plainly what is missing.

## Article anatomy (every article)

The home page is a dashboard: each item is a tile that links to its own page. Items are not numbered; an item is identified by its subject and its headline. Sections inside a page keep their numbers (§ 1, § 2) as wayfinding. Section names below are the working set; use the plain engineering word where it maps exactly and ordinary English where it does not.

1. **Headline and dek.** The headline states the defect or the surprising fact. The dek carries the fix.
2. **The opening.** Leads with the number or the fact, never with setup.
3. **The defect.** What is wrong, measured. What it costs to leave it: the interest on the debt.
4. **How it got here.** The history as a log: which act did what, when. Decisions, not villains.
5. **Prior art.** Who already made the change, how they rolled it out, what it cost, what went wrong.
6. **The patch.** What the law would say. Where the change is to statute text, show it as a redline: the words struck and the words inserted, with the citation. Who holds commit access: the constitutional or statutory authority.
7. **The migration.** The rollout in order: what ships first because it is free and safe, what is gated on measurement, the cost, who pays, the timetable, how to back out.
8. **Failure modes.** The strongest objections at full strength: cost, transition risk, people who do not want the change, sectors where the old way is the right way. Answered or conceded.
9. **The review.** The 7-point scorecard.
10. **Sources and method.** Numbered notes. Every figure traces to a source a reader can open. Datasets are in the repository.

5 to 8 figures per article, each telling 1 story, each with a source line.

## Voice

A senior engineer's review of someone else's old code: exact, unsentimental, respectful of the people who made the original decisions, impatient only with waste. Plain enough that a reader who has never written code follows every sentence.

- Lead with the number or the call. The first sentence of anything carries the conclusion.
- Engineering vocabulary is allowed only where it maps exactly and reads naturally to a lay reader: technical debt, legacy, migration, patch, deprecate, single source of truth, lock-in, rollback, backlog. Explain a term by using it well, not by defining it. No forced metaphors, no in-jokes, no memes, no "10x", no fake terminal text, no code blocks used as decoration.
- Numerals always: 3 countries, 2.5 years, $327.6 million. Every figure carries its unit, period and source.
- Sentence case for headlines and titles. No title is a question. No exclamation marks. No emoji. No profanity.
- No puffery, no scolding, no sneering. If there is no figure behind an adjective, cut the adjective.
- No en dash, no em dash, no Unicode minus anywhere in site copy. Plain hyphen for ranges (1975-1982) and negatives. Restructure sentences instead of using dashes.
- American spelling: meter, liter, kilogram.
- Address the reader as "you". The publication is "we" only when it states a judgment, and judgments are labeled.
- Facts, estimates and judgments are kept apart and labeled. An estimate names who made it and when.
- Do not overclaim. The words "no-brainer", "obviously" and "common sense" (outside the masthead) do not appear in article copy.
- No invented quotes, names, bylines, anecdotes or numbers. No author byline: articles are signed by the publication, with a date.

## Sourcing rules

- Prefer primary sources: statutes (Statutes at Large, U.S. Code), executive orders, treaties, agency reports, GAO and inspector-general reports, investigation reports, official statistics, peer-reviewed studies.
- Every claim in a dossier carries: the claim, the exact figure, the source title, publisher, date, URL, a verbatim supporting quote, how it was verified (source opened and read, or search result only), and a confidence level.
- Anything not confirmed by reading the source itself is marked UNVERIFIED. Unverified claims do not go into an article.
- Where sources disagree, record both and say which is better and why.
- Popular "facts" that turn out to be shaky are especially valuable: record them as corrections. Being right where the internet is wrong is the brand.
- Search queries and requests carry no project name, user name or email.
- Research with the WebSearch and WebFetch tools only. No shell commands for network access. If a page will not open with those tools, record the claim from the search result and mark it, and do not try other routes.

## Subjects in hand

- **Weights and measures** (open). The United States runs 2 systems of units. Brief: `article-1-brief.md`.
- **Inland waterways** (closed after review). The Great Lakes already reach the Mississippi. Brief: `article-2-brief.md`.
- **Items in research.** 14 candidates with sourced facts and no verdict yet. Briefs: `candidate-research-brief.md`, `research-items-brief.md`.
