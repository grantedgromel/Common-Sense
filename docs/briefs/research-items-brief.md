# Research items: editorial brief

Read with `editorial-brief.md` (version 2) and `candidate-research-brief.md`. The dashboard now has a third state, "In research", for a subject that has sourced facts and no verdict yet. This brief says which candidates go on the dashboard in that state and how their short pages are written.

The research is in `research/backlog/`: `government-operations.md` (entries G-xxx), `infrastructure.md` (N-xxx), `health-and-everyday-rules.md` (H-xxx), each with a `-candidates.csv`.

## The editor's shortlist

14 items, chosen for a verified headline fact, a nameable fix, and spread across domains. The first 5 were rated ready by the researchers; the next 7 promising; the last 2 are popular ideas the referees have already tested and found wanting, included because the site also publishes closed items.

| Slug | Subject | Dossier |
| --- | --- | --- |
| `tax-return-codes` | Scannable codes on tax returns printed by software | G |
| `bridge-ship-strikes` | Ship-collision checks on older bridges | N |
| `flood-insurance-expiry` | Flood insurance that expires | N |
| `prescriber-leaflets` | Paper leaflets for prescribers | H |
| `clinician-on-the-claim` | The clinician missing from the Medicare claim | H |
| `year-end-spending` | Spending that must happen before the fiscal year ends | G |
| `rainfall-atlas` | Rainfall estimates last updated in 1973 | N |
| `intersection-evaluation` | Choosing the safer intersection | N |
| `air-traffic-control` | The air traffic control rebuild without a master schedule | N |
| `recalls-at-registration` | Open recalls checked when a vehicle is registered | H |
| `food-date-labels` | Date labels on food | H |
| `unused-kidneys` | Donor kidneys recovered and not transplanted | H |
| `dollar-coin` | Replacing the $1 note with a coin | G |
| `buried-power-lines` | Burying all power lines | N |

The subject field holds at most 40 characters, so shorten these (for example "Air traffic control rebuild"). You may retitle subjects for accuracy and plainness. If the sources will not support an item to the standard below, drop it and say so; do not pad.

## What a research item's page says

Short: 150 to 300 words of body copy, in the site's voice. It is a status report on an item that has not been reviewed, not an argument. Its parts, using whatever fields and headings the template provides (see `README.md` for exactly how a research item is written):

- **Headline.** The defect stated as a fact, with its number. Not a call to action.
- **Key figure** for the tile: one number with its unit and what it measures, taken from the body.
- **What we have found so far.** 3 to 5 sourced facts: what is wrong and how large it is, who has said so, how long it has been open.
- **The fix that has been proposed.** Who proposed it and what it would change, in 1 or 2 sentences. Attribute it; the site has not endorsed it.
- **What the review still needs.** The specific things missing before a verdict: a price, a measured result from prior art, a current count, the statute text, a source we could not open. Be concrete. For the 2 items where referees already found the idea does not pay, say what they found and that a full review is still to come; do not announce a verdict.
- **Sources.** Numbered, with working addresses.

No scorecard verdicts, no redline, no recommendation. The researchers' pre-scores are leads for the "still needs" section and are not printed as verdicts.

## Rules for using the dossiers

- Use only claims the dossier marks as read from the source's own text (READ, READ-TEXT, "READ (text)") with high or medium confidence. For any claim marked as read through a fetch extract (READ-TOOL, READ-X, "READ (extract)"), open the source yourself and confirm the number and the wording before you use it. SNIPPET and UNVERIFIED claims stay out unless you verify them yourself from the source.
- Verify with WebSearch and WebFetch only (load via ToolSearch). No shell commands for network access. If a page will not open with those tools, do not try other routes; leave the claim out.
- No direct quotation unless you have checked it character for character against the source. Paraphrase otherwise.
- Follow every correction and caution in the dossiers. Examples: never write that 2.5% of flood policies cause 48% of claims (they are different sets); the $161 billion food figure is all food lost at stores and homes, not waste caused by labels; a roundabout's proven safety record is not evidence about a rule requiring designs to be compared; the kidney figure is a share of kidneys recovered, and many unused kidneys are poor ones.
- Anything that can change with the calendar (a pending bill, a renewal date, a count that is being updated) carries its as-of date in the sentence.
- All money nominal with its year. No political parties; officials by office and year. No en or em dashes, numerals always, sentence case, no question as a title, none of the banned words.
- Keep a claims ledger at `research/backlog/item-claims.md`: one row per factual claim on any research item's tile or page, with the dossier entry, the source, and whether you re-opened the source. An independent fact-checker audits against it.
