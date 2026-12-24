# Product

<!-- impeccable:product-schema 1 -->

Written from the editorial brief and the design brief. No interview was held. Lines marked (inferred) were not stated in either brief and should be confirmed by the owner.

## Platform

web

## Stack

Astro (static output), TypeScript, MDX in a content collection. Charts are SVG rendered at build time with d3 math modules. No client framework, no third-party requests. Decided by the owner's orchestrator. Host undecided: the build works at a domain root and under a subpath.

## Users

An educated American taxpayer of any party, reading on a phone or a laptop (inferred), who wants to know why a sensible change has not been made. A second reader matters as much: the careful partisan of either side, looking for the sentence that shows the article is the other side's talking point.

## Product Purpose

Common Sense is a collection of deeply researched, plainly explained public-policy subjects that the evidence has settled and the law has not. Success is a reader of either party finishing an article and asking why this is not already law.

## Positioning

Every subject has to pass 7 published points before it is admitted, and every article prints its verdict on each point, including the ones it only partly meets.

## Operating Context

Articles are numbered with Roman numerals. Research dossiers live in `research/`. An article is an MDX file whose frontmatter holds its legal authority, its scorecard and its sources. Every figure traces to a source a reader can open, and datasets are kept in the repository.

## Capabilities and Constraints

- Home page, the standard, article pages, a specimen page for the design system.
- Everything reads and works without JavaScript. Scripts add tooltips, 1 chart draw and the contents marker.
- No analytics, cookies, newsletter, accounts, comments or bylines.
- `npm run check` fails on dashes other than the hyphen, straight quotes, broken links, duplicate ids and third-party requests.
- Undecided: the domain, the host, contact and corrections channels.

## Brand Commitments

- Name: Common Sense. Descriptor: "Settled questions, unsettled law."
- The words "no-brainer", "obviously" and "common sense" do not appear in article copy.
- Voice: plain, dry, exact. Numerals always. Sentence case. No questions as titles, no exclamation marks, no emoji, no profanity.
- No en dash, em dash or Unicode minus anywhere in site copy.
- Design direction: a variation of the owner's Night Desk system. No logo, mark or monogram.

## Evidence on Hand

- Article I, the metric system: a draft shell with only facts that are exact by legal definition. The dossier is being written in `research/metric-system/`.
- There are no testimonials, readership figures, contributors or partners. Do not invent any.

## Product Principles

1. Neither party can claim an article, and neither is attacked by one.
2. Referees over advocates. Primary law and official statistics come first.
3. The costs and the strongest objection get the same care as the benefits.
4. Facts, estimates and judgments are kept apart and labeled.
5. An honest "partly met" is worth more than a clean sweep.

## Accessibility & Inclusion

WCAG 2.1 AA contrast, keyboard access to every chart value, a table behind every chart, no meaning carried by color alone, reduced motion honored.
