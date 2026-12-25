# Product

<!-- impeccable:product-schema 1 -->

Written from version 2 of the editorial brief and the design brief. No interview was held. Lines marked (inferred) were not stated in either brief and should be confirmed by the owner.

## Platform

web

## Stack

Astro (static output), TypeScript, MDX in a content collection. Charts are SVG rendered at build time with d3 math modules. No client framework, no third-party requests. Decided by the owner's orchestrator. Host undecided: the build works at a domain root and under a subpath.

## Users

An educated American taxpayer, reading on a phone or a laptop (inferred), who has never written code and wants to know why something this fixable is not already fixed. A second reader matters as much: the specialist who knows the system, and checks the numbers, the sources and whether the strongest objection is stated fairly.

## Product Purpose

Common Sense treats the country's law, infrastructure, public systems and economy as 1 very large, very old codebase that is still in production. Each item is 1 piece of technical debt, a decision that made sense once and now costs more to keep than to fix, measures it, writes the patch and plans the migration. Success is a reader finishing a page and asking why this is not already fixed.

## Positioning

Every proposal goes through the same published 7-point review, and every reviewed item prints its verdict on each point, including the ones it meets only partly. Popular proposals that do not pass are published too, closed, with the reason.

## Operating Context

- The home page is a dashboard of the backlog: 1 tile for each item, each opening a page of its own. The unit is called an item. Items are identified by subject and headline, and are not numbered.
- An item is **in research** (a short sourced page, no verdicts, no recommendation), **open** (since a year, and what happened in it) or **closed** (with the reason). A closed item is a completed review: at least 1 point is not met, the proposal is not recommended, and the page stays up. It is reopened when the evidence changes.
- That state is separate from the publication state, which is draft or published. The page of a draft says so once, in plain text.
- The 7 points: the defect is measured; the fix is specified; it already runs in production; the migration is priced; it pays back; the failure modes are named; it changes how, not what. Verdicts are met, partly met or not met. The wording lives in `src/lib/test.ts`.
- An item is an MDX file whose frontmatter holds its subject, key figure, legal authority, state, method, scorecard and sources. Sections inside a page are numbered (§ 1, § 2). Every figure traces to a source a reader can open. Research dossiers and datasets live in `research/`.

## Capabilities and Constraints

- The dashboard, the review, item pages, a specimen page for the design system.
- Everything reads and works without JavaScript. The state filter is radio buttons and CSS. Scripts add tooltips, 1 chart draw, the contents marker and a folded contents list on narrow screens.
- No analytics, cookies, newsletter, accounts, comments or bylines.
- `npm run check` fails on dashes other than the hyphen, straight quotes, words that name or allude to political parties, broken links, duplicate ids and third-party requests.
- Undecided: the domain, the host, contact and corrections channels.

## Brand Commitments

- Name: Common Sense. The name stands alone: no descriptor, tagline or strapline.
- Political parties are excluded: not named, not used as a label for an official, a vote or a policy, and not analyzed. Officials are identified by office and year. The research dossiers predate this rule and keep what they recorded; none of it is carried into the site.
- The words "no-brainer", "obviously" and "common sense" do not appear in article copy.
- Voice: a senior engineer's review of someone else's old code. Exact, unsentimental, respectful of the original decisions. Numerals always. Sentence case. No questions as titles, no exclamation marks, no emoji, no profanity.
- Engineering words only where they map exactly and read naturally. No in-jokes, no fake terminal text.
- No en dash, em dash or Unicode minus anywhere in site copy.
- Design direction: a variation of the owner's Night Desk system. No logo, mark or monogram.

## Evidence on Hand

- Weights and measures: complete draft, open since 1975, 3 points met and 4 partly met. Dossier in `research/metric-system/`, claims traced in `article-claims.md`.
- Inland waterways, the Great Lakes and the rivers: complete draft, the first closed item, 3 points partly met and 4 not met. Dossier in `research/great-lakes-waterway/`, claims traced in `article-claims.md`.
- There are no testimonials, readership figures, contributors or partners. Do not invent any.

## Product Principles

1. The question is never who is right. It is whether the system would run better, at what cost, and how to ship the change safely.
2. Referees over advocates. Primary law and official statistics come first.
3. The costs and the strongest objection get the same care as the benefits.
4. Facts, estimates and judgments are kept apart and labeled.
5. An honest "partly met" is worth more than a clean sweep, and a closed item is worth publishing.

## Accessibility & Inclusion

WCAG 2.1 AA contrast, keyboard access to every chart value, a table behind every chart, no meaning carried by color alone, reduced motion honored.
