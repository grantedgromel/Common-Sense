---
name: Common Sense
description: A statute book's structure around a calm reading column. A cream-ground variation of Night Desk.
colors:
  ground: "#F4EFE4"
  surface-2: "#EAE4D5"
  ink: "#1B1A17"
  ink-2: "#44546A"
  muted: "#59626C"
  hairline: "#DCD5C4"
  grid: "#D6CFBE"
  border-strong: "#44546A"
  accent: "#1C5080"
  accent-soft: "#1C50801F"
  tag: "#C8961E"
  series-rest: "#7F868F"
  down: "#C0241F"
  series-1: "#175488"
  series-2: "#B17915"
  series-3: "#5988C4"
  series-4: "#0C7554"
  series-5: "#55498B"
  for-strong: "#1C5080"
  for: "#6C95B9"
  neither: "#C4BBA6"
  against: "#BE8B34"
  against-strong: "#8A5C0C"
typography:
  display:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(2.75rem, 1.55rem + 5.35vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(2.125rem, 1.53rem + 2.62vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  preamble:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.1875rem, 1.04rem + 0.64vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.42
    letterSpacing: "-0.006em"
  section:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.625rem, 1.41rem + 0.95vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.14rem + 0.48vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.006em"
  dek:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.1875rem, 1.11rem + 0.36vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.125rem, 1.1rem + 0.12vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "onum, pnum"
  body-sm:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "onum, pnum"
  tile-title:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.008em"
  figure:
    fontFamily: "Fira Sans, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontFeature: "lnum, pnum"
  aside:
    fontFamily: "Fira Sans, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "lnum"
  ui:
    fontFamily: "Fira Sans, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "20px"
  data:
    fontFamily: "Fira Sans, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: "20px"
    fontFeature: "tnum, lnum"
  caption:
    fontFamily: "Fira Sans, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "18px"
  label:
    fontFamily: "Fira Sans, Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: "16px"
    letterSpacing: "0.08em"
rounded:
  xs: "2px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
components:
  draft-tag:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "1px 7px"
  state:
    textColor: "{colors.ink-2}"
    typography: "{typography.aside}"
  tile:
    textColor: "{colors.ink}"
    typography: "{typography.tile-title}"
    padding: "18px 20px"
  tile-hover:
    backgroundColor: "{colors.surface-2}"
  filter-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ground}"
    padding: "11px 14px"
  tooltip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: "8px 12px"
---

# Design System: Common Sense

## Overview

**Creative North Star: "The Annotated Statute"**

A statute book numbers everything, hangs its marginal titles beside the text and keeps the text itself plain. Common Sense takes that structure and sets it with Night Desk's grammar: serif speaks, sans counts, figures are the hero, color is rationed, rules are hairlines, every chart tells 1 story under a small gilt tag.

The publication treats the country as a codebase carrying technical debt. That idea lives in structure and words, in forms that law and engineering already share: a backlog, an item with a state and an age, a redline, a review checklist. The Constitutional idea lives in the frame: § for sections, a preamble, an enacting clause, marginalia. Neither one is a costume, and the reading column stays calm.

**Key Characteristics:**
- 1 cream ground, no dark mode, no images. The dashboard is a board of ruled cells, not a set of cards.
- An item is known by its subject and its headline. The subject hangs in the left rail on wide screens and runs into the title everywhere else, as a caption does in a statute. Items are never numbered.
- Old-style figures wherever the serif speaks, tabular lining figures wherever the sans counts.
- Source notes sit in the right margin beside the claim they support.

## Colors

Navy and gilt on cream, with stone and slate for everything that is not the story.

### Primary
- **Navy** (accent): the focus series, the highlighted mark, inserted statute text, links, focus rings, the selected filter.

### Secondary
- **Gilt** (tag): the 36 x 6px tag above every figure title. Decorative only.

### Neutral
- **Cream** (ground), **Vellum** (surface-2): page, and small insets such as a folded note, a shaded band or the tooltip. Vellum is never a page section.
- **Ink**, **Slate** (ink-2), **Muted**: titles and body; deks and annotations; axis labels and source lines.
- **Series-rest**: all context in a chart.

### Measured contrast

| Color | On ground | On surface-2 | Use |
| --- | --- | --- | --- |
| ink | 15.18 | 13.72 | text |
| ink-2 | 6.73 | 6.08 | text, strong lines |
| muted | 5.40 | 4.89 | small text |
| accent | 7.30 | 6.60 | text, marks |
| down | 5.21 | 4.71 | text |
| series-rest | 3.21 | 2.90 | marks on ground only |
| tag | 2.34 | 2.11 | decoration only |

Categorical order (series-1 to series-5), dataviz validator, light, surface #F4EFE4: all 5 checks pass. Worst adjacent pair under color-vision deficiency: 13.4 (deutan), 9.9 (tritan). Worst adjacent pair in normal vision: 18.9. All 5 are at least 3:1 on the ground. Series-1 is the accent moved 1 step lighter: #1C5080 itself misses the lightness band (0.422 against 0.43) and the chroma floor (0.097 against 0.10) by a hair. The accent stays pinned everywhere else.

The opinion scale (for, against, neither) is diverging, so the categorical lightness and chroma checks do not apply. Neither (stone) is below 3:1 by design, and its values are always printed.

### Named Rules
**The 1 Accent Rule.** A chart has 1 navy series. Reach for the categorical order only when the comparison itself is the story, never past 4 series.
**The No Red and Blue Rule.** Red never faces blue. For and against are navy and ochre. Nothing on the site is grouped, colored or labeled by political party.
**The Signed Red Rule.** Red marks a negative change, always with its sign, and nothing else. A closed item, a verdict that is not met and struck text are not red.

## Typography

**Display and body:** Source Serif 4, shipped as "Common Sense Serif". **Labels and data:** Fira Sans 400 and 700.

The serif is a renamed Latin subset of Adobe's variable font (weights 400 to 600, optical sizes 14 to 60, 124 KB roman, 103 KB italic). The common npm and Google builds drop `onum` and `smcp`; this one keeps them, along with `lnum`, `pnum`, `tnum`, `c2sc` and `sups`. The italic has no small caps. The Open Font License reserves the name "Source", which is why it is renamed. Fallback faces are metric-adjusted, but a paragraph can still wrap at another word, so a swap would move the page. The site uses `font-display: optional` and preloads every face the first screen needs: a font that is late is not swapped in, and that page keeps the fallback. Layout shift on load is 0, also when the fonts take 1.5 seconds. The video pages wait for their fonts instead (`reel-fonts.css`).

### Hierarchy
- **Display** (600, 44 to 88px): the wordmark on the home page.
- **Headline** (600, 34 to 56px): the title of a page.
- **Section** (600, 26 to 34px): § headings and part titles in the rail.
- **Tile title** (600, 22px): fixed, not fluid. The subject is in regular slate.
- **Preamble** (400, 19 to 24px): the home page statement.
- **Title** (600, 20 to 24px): figure titles, subheads. In regular weight, the authority clause.
- **Dek** (400 italic, 19 to 22px).
- **Body** (400, 18 to 19px, 1.6): 640px measure, about 70 characters. **Body small** (16px): evidence, sources, contents on narrow screens, footer.
- **Figure** (sans 400, 28px): the key figure of an item.
- **Aside** (15px), **UI** (14px), **Data** (13px), **Caption** (12px), **Label** (11px, 700, uppercase): sans.

### Named Rules
**The Figures Rule.** Serif figures are old-style and proportional. Sans figures are lining, and tabular in columns.
**The Uppercase Rule.** Uppercase appears only in the label style: table heads, and the Draft tag when there is one. Marginal titles use true small caps.
**The No Eyebrow Rule.** Nothing sits above a heading. A section number or a subject hangs beside it or runs into it.

## Layout

A 200px rail, a 56px gap and an 880px field from 1200px up. Inside the field: a 640px column, a 32px gap and a 208px margin, which add up to 880, so a figure spans the column and the margin exactly. From 960 to 1199px the rail goes and the margin stays. Below 960px there is 1 column: citations are superscripts linked to the source list, and marginal notes become shaded insets in the flow.

Spacing is a 4px grid: tight inside a figure (4 to 16px), generous between parts (48 to 112px). More space above a heading than below it.

Nothing is fixed to the top of the window. A bar in view covers the legends of tall figures, and the contents rail already says where the reader is.

In print the rail, navigation, contents, disclosures, back links and footer go, figures are set at 84% so that the tallest fits 1 page with its title, and source addresses are written out.

From 1200px the dashboard uses the full 1136px, rail included, on the same left edge as the wordmark.

## Elevation & Depth

Flat. The only shadow is the chart tooltip (`0 8px 24px #1b1a1724`).

## Shapes

Square. A 2px radius on focus outlines, the Draft tag, the tooltip and folded notes. Rules are 1px: hairline for division, ink for the head and foot of a page part. The 1 heavier rule is 2px ink under a table head.

## Components

### Masthead
The name alone in serif 600, with the navigation on the same baseline at the far edge. The home page sets it at display size over an ink rule; on a phone the navigation drops to a line under it. Other pages set it at 20px over a hairline. No descriptor or tagline. It scrolls away with the page.

### Title lockup (`.lockup`)
The subject in regular slate, the headline in semibold ink. 1 heading element, 2 layouts.

### Dashboard (`.backlog`, `.board`)
A bar and a board. The bar holds the title and the state filter, and the filter's options carry the counts, so the summary of the backlog is also its control. The selected option is filled with navy. It is styled radio buttons and `:has()`, and works without scripts.

3 columns from 1200px, 2 from 720px, 1 on a phone. Each tile draws its own hairline edges, so the board stays ruled under any filter, and a short last row ends where its tiles do.

There is no order menu, no legend and no summary chart. The order is fixed (open, closed, in research), the filter reaches each state, and each tile says what its state means. Look at an order menu again when a reader can no longer scan the board, and at a chart when 8 or more items are open.

The preamble above the board states the premise, and its last sentence links to the 7 points, which is all the board needs to explain its marks.

### Tile (`Tile`)
3 rows, shared across the board by subgrid, in the order a reader needs them:
1. Subject and headline, as 1 run-in heading. It is the link, and its hit area is the whole tile.
2. The state: "**Open since 1975**", "**Closed**, not recommended" or "**In research**, not yet reviewed". A reviewed item adds its 7 marks in the order of the 7 points, never sorted, and the same result in words ("3 of 7 points met, 4 partly met"). An item in research draws no marks, because an empty square means not met.
3. The key figure, which begins a sentence ("**300** mix-ups of pounds ..."), and its source.

No rules inside a tile: the shared rows and the space do that work. Hover fills the tile with Vellum and underlines the title; pressed darkens its edge to ink; focus is the 2px outline around the tile. The outlined Draft tag shows only when some items are published and some are not.

### State (`State`)
A bold clause and a plain one: "**Open since 1975**, when Congress began a voluntary changeover."; "**Closed, not recommended.**" and the reason, with a link to the review; or "**In research, not yet reviewed.** We make no recommendation." The same ink, size and place for all 3, at the head of the item's page, and the same words as the tile. No pill, icon or color: a closed item is a completed review and not a failure.

### Status (`Status`)
Publication only, 1 step quieter than the state, in plain text: "Draft, not yet published", or the dates. It is said here and nowhere else.

### Authority
The clause between 2 ink rules: stem in slate, text indented in ink, citation in italic.

### Contents
A sticky rail from 1200px. Below that, 1 line that opens, so the text starts sooner. Open by default without scripts. The current section is underlined, as in the navigation; bold would rewrap the entry and move the ones below it.

### Citations, notes, sources
`Cite` prints a navy superscript with the source's number, a short form in the margin, and a link back from the end of the source's entry: a drawn arrow for 1 citation, the arrow and a letter for each of several. Several numbers print in rising order. `Note` is an unnumbered marginal annotation. The `method` paragraphs are printed above the list.

### Redline (`Redline`)
Statute text between 2 ink rules, citation first. Struck words are muted with a line through them; inserted words are semibold, underlined and navy. Neither depends on color, and screen readers hear where each begins and ends. The key line says whose wording it is. The key names only the marks that are present. Never green and red.

### Scorecard
A scope paragraph when the verdicts cover less than the whole plan, a tally in words, then 7 rows. The verdict is a word with a square that is full, half or empty. On a closed item the tally adds "Not recommended."

### Figure
Tag, title that states the finding, subtitle with unit and period, legend, plot, source line, note, and "Data table". No frame. Sources that differ by row are cited in the row or in the data table, not in a run on the source line.

### Disclosure (`.disclose`)
A drawn arrow that turns, and an underlined label that names what opens, so it is right both open and shut. The whole line is the target. The same for "Data table" and the contents.

### Table (`DataTable`)
1 table for ledgers and for the data behind a chart. Below 480px of figure width it becomes a list of labeled entries if it has more than 4 columns, 4 with words in them, or cells with a second line. A plain grid of numbers stays a grid.

### Chart rules
- Pick the relationship first (FT Visual Vocabulary), then the form:

| Form | Use |
| --- | --- |
| `BarChart` | ranking, magnitude |
| `Dumbbell` | 2 values a row on 1 scale from 0, rising |
| `ScaleDrawing` | real sizes against a limit, with length and width on 1 scale |
| `LineChart` | change over time |
| `Timeline` | dates and durations |
| `TwoSidedLog` | dated acts on 1 of 2 sides; crowded labels spread up and down around their dates |
| `PanelLines` | change over time for series that must not share an axis; lone and estimated points stay unjoined |
| `Schedule` | a proposed rollout, with its gate; outlined for no end date, dashed for a stage that waits on the gate |
| `IntervalPlot` | estimates with their intervals |
| `UnitGrid` | part-to-whole by counting |
| `StackedBar` | opinion and shares |
| `StepProfile` | a route from the side: distance, and the drop at each step |
| `UnitLadder` | factors on a log scale |
| `StatusMatrix` | where each item stands on a short ordered scale |
| `VerdictGrid` | several proposals against the 7 points, with the reason in words |
| `Ledger` | exact values |

- Bars start at 0. No pies, dual axes, gradients or 3D. Horizontal gridlines only, except where the value axis is horizontal.
- SVGs have a fixed height and fluid width with no viewBox, so type is never scaled. Each form has a wide and a narrow layout, chosen by the width of the figure (560px; 760px for dense forms). No chart text is under 12px.
- Tooltips add nothing that the labels or the table do not have. Each chart is 1 tab stop; arrow keys step through its marks.
- Motion runs once, when a third of the plot is visible: a line draws over 4 seconds, bars grow over 1 second, 120ms apart. Skipped under reduced motion.

## Interface rules

The owner's 10 principles, as standing rules for every label, control, mark and status on the site. They govern the interface, not the reviewed text of an item. The full wording is in `docs/briefs/ui-cleanup-brief.md`.

1. **No colored side borders.** No one-sided colored border or inset bar on a cell, a row or a control. Order comes from space, type and hairlines. The gilt tag above a figure is a top mark, and the only one.
2. **Delete extra text.** Do not explain what a label or its place already says. Keep what prevents a mistake: that an item in research has no verdict, that a closed item is not recommended, a figure's source, unit and date, whose wording a redline is.
3. **Never nest modals.** There are none. Detail opens in place.
4. **Plain copy.** A control says what it does, a state says what it is, a link says where it goes. 1 name for 1 thing: "The review" is a section of an item, "How we review" is the page about the 7 points.
5. **Critique it, then delete more.** Ask of each element whether it helps the reader, tells them something they need, or would be missed. Where 2 things say the same, keep the one nearer the decision.
6. **Badges are for exceptions.** A state that applies to everything is plain text, said once. The review marks are data, not badges.
7. **No layout shift.** 0 on load and on scroll. A control stays where it is when it is used, and only what the reader opened or filtered moves.
8. **The full row is the target.** A row with 1 destination is 1 link, whitespace included, with hover, pressed and focus states and nothing interactive inside it. The source list is the exception: an entry has several ways out and its text is there to be copied, so its links are its title and its way back.
9. **Study real apps.** The filter sits on the list it filters and shows its counts, the way back is in the navigation and at the end of the page, notes return to the place that cites them.
10. **1 skeleton.** Nothing loads late, so there is none. If something ever does, it gets 1 placeholder in its final layout.

## Do's and Don'ts

### Do:
- **Do** hang the subject in the rail and let it run into the title when there is no rail.
- **Do** write a figure title as a sentence that a reader could dispute.
- **Do** label series directly and in text colors.
- **Do** print the value beside a segment that is too small to hold it.
- **Do** use an engineering word only where it maps exactly and a reader who has never written code follows it.

### Don't:
- **Don't** use parchment, paper grain, torn edges, blackletter, script faces, quills, eagles, flags, stars, stripes, seals, scrolls, domes or founders.
- **Don't** use terminal windows, command lines, version-control output, monospace type, syntax colors, editor chrome or glitch effects. If a device needs explaining, it is the wrong device.
- **Don't** set red against blue.
- **Don't** put a label above a heading, content in floating or rounded cards, or a big number over a small label. On a tile the number starts a sentence.
- **Don't** use the tag color for text.
- **Don't** add a logo, mark or monogram to the wordmark.

## Detector notes

`npx impeccable detect` on source leaves 9 advisories, all intentional: the white page in `print.css`, and 8 type sizes in `reel.css`, which are for 1080 x 1920 video frames. On the served pages:
- `cream-palette`: the owner pinned the cream ground.
- The dashboard has no other finding at 1440 or 390px.
- `text-overflow` on article paragraphs: that is the marginal citation, which hangs 240px outside its paragraph and inside the 880px field.
- On the specimen page at 390px, `tight-leading` and `straggler`: type samples, set to show the face.
