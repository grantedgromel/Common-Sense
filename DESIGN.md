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
  entry:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.75rem, 1.43rem + 1.43vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.014em"
  preamble:
    fontFamily: "Common Sense Serif, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.16rem + 0.95vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.38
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
  status-tag:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "1px 7px"
  state:
    textColor: "{colors.ink-2}"
    typography: "{typography.aside}"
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

The publication is a maintainer's guide that treats the country as a codebase carrying technical debt. That idea lives in structure and words, in forms that law and engineering already share: a backlog, an item with a state and an age, a redline, a review checklist. The Constitutional idea lives in the frame: Roman numerals for articles, § for sections, a preamble, an enacting clause, marginalia. Neither one is a costume, and the reading column stays calm.

**Key Characteristics:**
- 1 cream ground, no cards, no dark mode, no images.
- Numbers and states hang in the left rail on wide screens. On narrow ones the number runs into the title, as "Article I." does in a statute.
- Old-style figures wherever the serif speaks, tabular lining figures wherever the sans counts.
- Source notes sit in the right margin beside the claim they support.

## Colors

Navy and gilt on cream, with stone and slate for everything that is not the story.

### Primary
- **Navy** (accent): the focus series, the highlighted mark, inserted statute text, links, focus rings.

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

The serif is a renamed Latin subset of Adobe's variable font (weights 400 to 600, optical sizes 14 to 60, 124 KB roman, 103 KB italic). The common npm and Google builds drop `onum` and `smcp`; this one keeps them, along with `lnum`, `pnum`, `tnum`, `c2sc` and `sups`. The italic has no small caps. The Open Font License reserves the name "Source", which is why it is renamed. Fallback faces are metric-adjusted; measured layout shift on load is under 0.001.

### Hierarchy
- **Display** (600, 44 to 88px): the wordmark on the home page.
- **Headline** (600, 34 to 56px): the title of an article or a page.
- **Entry** (600, 28 to 40px): a headline in the backlog.
- **Section** (600, 26 to 34px): § headings and part titles in the rail.
- **Preamble** (400, 22 to 30px): the home page statement.
- **Title** (600, 20 to 24px): figure titles, subheads. In regular weight, the authority clause.
- **Dek** (400 italic, 19 to 22px).
- **Body** (400, 18 to 19px, 1.6): 640px measure, about 70 characters. **Body small** (16px): evidence, sources, contents, footer.
- **Aside** (15px), **UI** (14px), **Data** (13px), **Caption** (12px), **Label** (11px, 700, uppercase): sans.

### Named Rules
**The Figures Rule.** Serif figures are old-style and proportional. Sans figures are lining, and tabular in columns.
**The Uppercase Rule.** Uppercase appears only in the label style: the descriptor, table heads, the Draft tag. Marginal titles use true small caps.
**The No Eyebrow Rule.** Nothing sits above a heading. A number hangs beside it or runs into it.

## Layout

A 200px rail, a 56px gap and an 880px field from 1200px up. Inside the field: a 640px column, a 32px gap and a 208px margin, which add up to 880, so a figure spans the column and the margin exactly. From 960 to 1199px the rail goes and the margin stays. Below 960px there is 1 column: citations are superscripts linked to the source list, and marginal notes become shaded insets in the flow.

Spacing is a 4px grid: tight inside a figure (4 to 16px), generous between parts (48 to 112px). More space above a heading than below it.

Nothing is fixed to the top of the window. A bar in view covers the legends of tall figures, and the contents rail already says where the reader is.

In print the rail, navigation, contents, disclosures, back links and footer go, figures are set at 84% so that the tallest fits 1 page with its title, and source addresses are written out.

## Elevation & Depth

Flat. The only shadow is the chart tooltip (`0 8px 24px #1b1a1724`).

## Shapes

Square. A 2px radius on the Draft tag, the tooltip and folded notes. Rules are 1px: hairline for division, ink for the head and foot of a page part. The 1 heavier rule is 2px ink under a table head.

## Components

### Masthead
Name in serif 600, descriptor in label style behind a hairline. On article pages the subject, in plain words, takes the descriptor's place. It scrolls away with the page.

### Title lockup (`.lockup`)
"Article I" in regular slate, the headline in semibold ink. 1 heading element, 2 layouts.

### Backlog (`.roll`)
Open items first, then closed ones, newest first in each group, with the count in words. Number and state hang in the rail; headline, dek, publication line, link and figure sit in the column. The first item that has a signature figure (`src/figures/index.ts`) prints it in full. The others keep theirs behind "Show the figure", so 12 items are still a list.

### State (`State`)
A bold clause and a plain one: "**Open since 1975**, when Congress began a voluntary changeover." or "**Closed after review.**" and the reason. The same ink, size and place for both. No pill, icon or color: a closed item is a completed review and not a failure.

### Status (`Status`)
Publication only, 1 step quieter than the state: the outlined Draft tag with its sentence, or the dates.

### Authority
The clause between 2 ink rules: stem in slate, text indented in ink, citation in italic.

### Contents
A sticky rail from 1200px. Below that, 1 line that opens, so the text starts sooner. Open by default without scripts.

### Citations, notes, sources
`Cite` prints a navy superscript with the source's number, a short form in the margin, and a link back from the source list. Several numbers print in rising order. `Note` is an unnumbered marginal annotation. The `method` paragraphs are printed above the list.

### Redline (`Redline`)
Statute text between 2 ink rules, citation first. Struck words are muted with a line through them; inserted words are semibold, underlined and navy. Neither depends on color, and screen readers hear where each begins and ends. The key line says whose wording it is. The key names only the marks that are present. Never green and red.

### Scorecard
A scope paragraph when the verdicts cover less than the whole plan, a tally in words, then 7 rows. The verdict is a word with a square that is full, half or empty. On a closed item the tally adds that the proposal is not recommended.

### Figure
Tag, title that states the finding, subtitle with unit and period, legend, plot, source line, note, and "Show the data". No frame. Sources that differ by row are cited in the row or in the data table, not in a run on the source line.

### Disclosure (`.disclose`)
A drawn arrow that turns, and an underlined label that does not change. The same for "Show the data", "Show the figure" and the contents.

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

## Do's and Don'ts

### Do:
- **Do** hang numbers in the rail and let them run into the title when there is no rail.
- **Do** write a figure title as a sentence that a reader could dispute.
- **Do** label series directly and in text colors.
- **Do** print the value beside a segment that is too small to hold it.
- **Do** use an engineering word only where it maps exactly and a reader who has never written code follows it.

### Don't:
- **Don't** use parchment, paper grain, torn edges, blackletter, script faces, quills, eagles, flags, stars, stripes, seals, scrolls, domes or founders.
- **Don't** use terminal windows, command lines, version-control output, monospace type, syntax colors, editor chrome or glitch effects. If a device needs explaining, it is the wrong device.
- **Don't** set red against blue.
- **Don't** put a label above a heading, content in cards, or a big number over a small label.
- **Don't** use the tag color for text.
- **Don't** add a logo, mark or monogram to the wordmark.

## Detector notes

`npx impeccable detect` on source leaves 4 advisories, all intentional: the 3 metric-adjusted fallback font names in `fonts.css`, and the white page in `print.css`. On the served pages:
- `cream-palette`: the owner pinned the cream ground.
- `text-overflow` on article paragraphs: that is the marginal citation, which hangs 240px outside its paragraph and inside the 880px field.
- On the specimen page at 390px, `tight-leading` and `straggler`: type samples, set to show the face.
