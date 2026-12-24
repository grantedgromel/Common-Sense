# Common Sense: design brief

Orchestrator's brief for the build. The owner pinned the direction; this brief is the pinned brief in impeccable's sense ("the brief wins"). Do not roll alternative visual worlds, do not use impeccable's remote World Builder / roll API, do not sign in to anything, do not turn telemetry on.

## Direction: "Constitutional", a variation of Night Desk

The owner's existing design system is **Night Desk** (reference copy in `/tmp/claude-0/s/274066629224/scratchpad/ref/night-desk/`: read `README.md`, `charts.md`, `tokens.json`, `components/bundle.css`). Night Desk sets charts the way The Economist does: serif speaks, sans counts, figures are the hero, colour is rationed, every rule is a hairline, every chart tells 1 story and opens with a small coloured tag at top left.

Common Sense keeps Night Desk's grammar, fonts and colour family, and moves it onto a neutral cream ground with the bearing of a founding document: a printed charter, a statute book, a pamphlet. Constitutional is a matter of structure, numbering, measure and restraint. It is not a costume.

Hard limits on the costume:
- No parchment textures, no paper grain, no torn edges, no burnt corners, no fake aging, no drop caps in blackletter, no script or calligraphy fonts, no "We the People" lettering, no quill, eagle, flag, star, stripe, seal, scroll or Capitol dome imagery, no red-white-and-blue bunting. No stock photos, no illustrations of founders.
- No red-versus-blue pairing anywhere. Navy is the single accent. Red appears only as the sign of a negative change, and never opposite blue in the same chart. The site never shows data by political party (see the editorial brief, version 2).

## The engineering conceit (added in version 2)

The publication is now framed as a maintainer's guide that treats the country as a codebase carrying technical debt (editorial brief, version 2). The visual direction does not change: it is still the Constitutional variation of Night Desk on cream. The conceit lives in structure and vocabulary, in forms that law and engineering genuinely share:

- **The redline.** A proposed change to statute text is shown the way legislative drafters and code reviewers both show a change: words struck, words inserted, the citation, and a plain line saying whose wording it is. Set in the site's serif and sans. Struck and inserted text must be distinguishable without colour (strike-through and underline or weight); no green-and-red diff colours.
- **Status.** An item of debt has a state and an age, like an open issue: for example "Open since 1975". Use it where it is true and informative (the article header, the home page roll).
- **The backlog.** The home page roll of articles is the list of open items.
- **The review.** The 7-point scorecard reads as a review checklist.

Limits on this costume, as strict as the limits on the constitutional one: no terminal windows, no fake command lines or git output, no monospace type used as a "technical" look (monospace only if real code or fixed-width data ever appears), no syntax-highlighting colours, no code-editor chrome, no "10x" language, no hacker green, no pixel or glitch effects. If a device needs explaining to a reader who has never written code, it is the wrong device.

Where the Constitutional idea lives (frame, not column):
- **Numbering.** Articles carry Roman numerals (Article I). Sections inside an article are numbered as sections of that article (Section 1, Section 2, or the section sign: § 1). The numbering is real wayfinding and carries sequence; it is not decoration. Note impeccable's ban on kicker/eyebrow labels above a heading: integrate the article number into the masthead/running head and the title lockup rather than floating an uppercase eyebrow above the headline.
- **The preamble.** The home page opens with a short preamble that states the premise of the publication in 2 or 3 sentences.
- **The enacting clause.** Each article states its authority the way a statute does: the clause of the Constitution or the statute that gives a legislature the power to act (for Article I: U.S. Const. art. I, § 8, cl. 5).
- **Marginalia.** On wide screens, source notes and small annotations may sit in the margin beside the text they support, the way annotated statutes and old pamphlets carry sidenotes; on narrow screens they fold into the column. This is the signature move if you can make it work well; if it harms reading, drop it.
- **Measure and rule.** A calm single reading column, hairline rules, generous top-of-page air, old-style proportional figures in running text if the font supports them, tabular lining figures in data.

## Tokens (pinned; validate and adjust only where a check fails)

Colour, single light theme (no dark mode in v1; set `color-scheme: light`):

| Token | Value | Use |
| --- | --- | --- |
| ground | #F4EFE4 | Page and chart background. Neutral cream. |
| surface-2 | #EAE4D5 | Insets: shaded chart bands, table stripes, callout bodies, tooltip. Never a page section. |
| ink | #1B1A17 | Titles, body, figures. |
| ink-2 | #44546A | Deks, subtitles, legends, annotations. |
| muted | #59626C | Axis labels, source lines, timestamps. Must hold 4.5:1 on ground and surface-2; adjust if it does not. |
| hairline | #DCD5C4 | Decorative rules. |
| grid | #D6CFBE | Chart gridlines, horizontal only. |
| border-strong | #44546A | Lines that carry meaning: 0 baseline, reference lines, leaders, inputs. |
| accent | #1C5080 | The story colour: focus series, highlighted mark, links. Night Desk navy. |
| accent-soft | #1C50801F | Highlighted row, selected state. |
| tag | #C8961E | The chart tag, 36 x 6px at top left of every chart and section head. Night Desk's yellow, deepened to a gilt that holds on cream. Decorative only; never text. |
| series-rest | #7F868F | Everything in a chart that is not the story. |
| down | #C0241F | Negative deltas only, always with a sign. |
| focus | #1C5080 | 2px focus outline, offset 2px. |

Chart series beyond the accent: derive a short categorical order that reads as Night Desk's family (navy first, then a gilt/ochre, a slate, a deep teal, a dark slate) and passes the dataviz skill's validator on the cream surface. Run `node <dataviz skill dir>/scripts/validate_palette.js "<hexes>" --mode light --surface "#F4EFE4"` (check the script's flags first) and fix every FAIL. Most charts need only accent plus series-rest.

Type:
- **Source Serif 4** (variable, with optical size axis if available) for everything that speaks: display, headlines, titles, deks, body, quotes. Weight 600 for display and titles with slight negative tracking; 400 for body. This variation may use the serif italic (Night Desk ships none) for the dek, titles of works and legal citations.
- **Fira Sans** for everything that counts or operates: figures, labels, axes, legends, source lines, navigation, controls. Tabular figures in tables and tiles.
- Self-host both (for example `@fontsource-variable/source-serif-4` and `@fontsource/fira-sans`); no requests to Google Fonts or any other third party at runtime. Subset to Latin. Preload what the first viewport needs.
- Start from Night Desk's scale (`tokens.json`: display 56/1.02/600, headline 36/1.1/600, title 24/1.2/600, dek 20/1.4/400, body-long 18/1.6/400, body 16/1.55, data 13/20, caption 12/18, label 11/16/700/0.08em uppercase) and make it fluid. Reading measure 640px (60 to 72 characters); charts and tables may run to 880px.
- Uppercase lives only in the small `label` style, used sparingly.

Spacing, radii, rules, motion: take Night Desk's values (`tokens.json`): 4px grid, almost-square controls (2px radius), hairline rules, no shadows except a tooltip, slow one-time chart draws that honor `prefers-reduced-motion`, nothing bounces.

## Charts

- Chart layout follows Night Desk `charts.md`: tag, serif title that states the finding as a sentence, sans subtitle with unit and period, plot, source line bottom left. No frame, no card. 1 focus series in accent, the rest in series-rest, labeled directly. No pies, no donuts, no 3D, no gradients, no dual axes. Bars start at 0.
- Choose the form with the FT Visual Vocabulary: first name the relationship the reader needs (deviation, correlation, ranking, distribution, change over time, magnitude, part-to-whole, spatial, flow), then pick the form from that family. Reference: `/tmp/claude-0/s/274066629224/scratchpad/ref/chart-doctor/visual-vocabulary/README.md` and `Visual-vocabulary-en.txt` beside it. There is also a Priestley timeline example in `ref/chart-doctor/priestley-timeline/`.
- Follow the `dataviz` skill's procedure (invoke the skill named `dataviz`, or read `/tmp/claude-0/bundled-skills/2.1.357/a89996e0e97cf54b80923b7008bce924/dataviz/SKILL.md` and its `references/`): form first, colour last, validate the palette with its script, apply its mark specs where they do not conflict with Night Desk (Night Desk wins on conflicts: straight line segments, square-ish marks, the tag), add the hover layer, provide a table view for every chart whose values matter, then render and look.
- Charts are server-rendered SVG (no client chart library needed for first paint), responsive, legible at 360px wide (no text under 11px effective size; re-lay out for narrow screens rather than shrinking), with a real `<title>`/`aria-label` and an accessible data table.

## impeccable

The owner asked for the impeccable library to keep the UI free of generic AI design. It is installed in the project at `.claude/skills/impeccable/` (telemetry is off; leave it off).

- Read `.claude/skills/impeccable/SKILL.md`, then `reference/mode-read.md` (this is a Read surface), `reference/craft-floor.md` (before any UI edit), and the command playbooks you use (`typeset.md`, `layout.md`, `polish.md`, `critique.md`, `audit.md`, `document.md`, `init.md`).
- Skip the World Builder / roll / comp / decision-page flow entirely: the direction is pinned by this brief. Do not call any impeccable command that contacts a remote service or needs an account.
- The local tools are in scope: `.claude/skills/impeccable/scripts/impeccable context`, `... shot <page>`, and the deterministic detector `npx impeccable detect <dir-or-url>` (also `--json`). Run the detector on source and on rendered pages; fix what it finds or record why a finding is intentional.
- Write `PRODUCT.md` (per `reference/init.md`) and `DESIGN.md` (per `reference/document.md`) at the project root from the two briefs, so later sessions stay on-brand.
