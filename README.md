# Common Sense

An editorial site that treats the United States as a codebase in production. The home page is a dashboard with 1 tile for each item of technical debt. Each tile opens a page that measures the debt, writes the patch and prints its result on a 7-point review. Product rules are in `PRODUCT.md`, design rules in `DESIGN.md`.

## Run

Needs Node 22.12 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview
npm run build:preview   # a copy in dist-preview/ that works from any folder
npm run check     # types, build, then copy and link checks on the built pages
```

To build for a subpath:

```sh
SITE_URL=https://example.github.io BASE_PATH=/Common-Sense npm run check
```

`npm run build:preview` builds the site, copies it to `dist-preview/` and runs `scripts/build-preview.mjs` on the copy: every internal URL becomes relative to its file, page links name `index.html`, canonical links are dropped and each page gets a search description. The script fails if a URL does not resolve or a request would leave the folder. `dist/` is not changed, and neither folder is in git.

An address that is no longer used is listed under `redirects` in `astro.config.mjs`.

Internal links in `.astro` files go through `href()` in `src/lib/url.ts`. Links in MDX that start with `/` are handled for you.

## Add an item

Create `src/content/articles/<slug>.mdx`. The file name is the address: `/items/<slug>/`. The dashboard, the filter counts and the links between items follow from the frontmatter, which is checked by `src/content.config.ts`.

Every item is in 1 of 3 states, whatever its publication status: `open` (the default), `closed` or `research`. Every item needs `title`, `dek`, `subject` (at most 40 characters), `status`, `sources` and a key figure for its tile. `status` is `draft` or `published`; `published` needs a date. Drafts render with a Draft tag and are not indexed.

```yaml
title: The defect, stated as a fact
dek: The fix, in 1 to 3 sentences.
subject: Weights and measures
key:                        # Reads as 1 phrase: "300 mix-ups of pounds and kilograms, ..."
  value: "300"              # In quotes, at most 9 characters. For money, put the scale in the unit: "$327.6"
  unit: mix-ups             # Optional: a noun, or million, billion
  label: of pounds and kilograms, reported by Pennsylvania hospitals in 7 years   # No final period, at most 140
  sources: [papsa-2016]     # Ids from `sources`. Their `short` forms are printed on the tile
status: draft
```

The build stops if the key figure is not in the text of the page, so a tile cannot say what its page does not.

### An open item

```yaml
open:
  since: 1975
  event: when Congress began a voluntary changeover
authority: { citation: ..., quote: ... }   # `stem` and `url` are optional
scorecard: [...]                           # All 7 points before it can be published
```

### A closed item

Reviewed, and not recommended. It needs `authority` and a reason.

```yaml
disposition: closed
closed:
  reason: The reason, in 1 sentence.
```

The build stops if a published open item has a point that is `not met`, or a published closed item has none. A closed item keeps the same anatomy as an open one. `closed.reason` is printed at the top of the page, the tally adds that the proposal is not recommended, and the text says what would reopen the item.

### An item in research

A short page of sourced facts, before there is a review. The whole file:

```mdx
---
title: What appears to be wrong, stated as a fact
dek: What the fix would be, in 1 or 2 sentences.
subject: The subject in plain words
key:
  value: "300"
  unit: mix-ups
  label: of pounds and kilograms, reported by Pennsylvania hospitals in 7 years
  sources: [source-id]
disposition: research
open:                       # Optional: when the defect dates from. Printed as "Dates from 1975"
  since: 1975
  event: when Congress began a voluntary changeover
status: draft               # Or `published`, with `published: 2027-01-15`
sources:
  - id: source-id           # Lowercase letters, digits and hyphens
    title: Title of the source
    publisher: Who published it
    date: June 2016
    url: https://example.org/
    short: Short form, 2016 # For the margin and the tile
---
import Cite from '../../components/Cite.astro';

An opening paragraph with no heading. It leads with the number.<Cite s="source-id" />

## What appears to be wrong

## What the fix would be

## What the review still needs
```

- The 3 headings are fixed, in that order. The build stops if they differ.
- `scorecard` and `scope` are refused. The template prints that the item has not been reviewed and recommends nothing, and the tile says "Not yet reviewed" where the 7 marks would be.
- `authority` and `method` are optional.
- To move it on, write the full page, add `authority` and the `scorecard`, and change `disposition`. The address stays the same.

### Order on the dashboard

Open, then closed, then in research. Inside a state: the oldest `open.since` first, then the latest page, then the subject from A to Z. The code is in `src/lib/articles.ts`. Tiles are roomy up to 4 items, 3 across up to 18, and set tighter beyond that (`src/pages/index.astro`).

### The review, citations and sections

`scope` is optional: 1 short paragraph at the head of the review that says what the verdicts cover, when that is less than the whole plan or a narrower reading of the proposal. `method` is a list of paragraphs printed above the sources. The 7 points and their keys are in `src/lib/test.ts`.

```mdx
import Cite from '../../components/Cite.astro';
import Note from '../../components/Note.astro';

The opening has no heading.<Cite s="source-id" />

<Note>A marginal annotation, placed before the paragraph it belongs to.</Note>

The paragraph it belongs to.<Cite s="source-id">Page 12, table 3</Cite>

## A section heading
```

- `##` headings get their § number and their place in the contents list. The review and the sources are added at the end from the frontmatter.
- `<Cite s="a, b" />` cites by source id. The number is the source's place in `sources`, and several numbers print in rising order. Add `plain` to leave the margin empty when the same source is cited again nearby.
- An unknown source id stops the build.

## Add a figure

Put it in `src/figures/<slug>/` and keep its data in the repository. Chart components are in `src/components/charts/`; each takes `title`, `subtitle`, `source`, and optionally `cite`, `note`, `noteCite` and `alt`, and builds its own data table.

```astro
---
import BarChart from '../../components/charts/BarChart.astro';
---
<BarChart
  title="The finding, as a sentence"
  subtitle="Unit, basis, period"
  source="Publisher, title (year)"
  highlight="The bar in question"
  data={[{ label: 'The bar in question', value: 12 }, { label: 'Another', value: 8 }]}
/>
```

Write the title as a sentence with the finding, the subtitle as unit, basis and period, and the source as publisher, title and year. None of the 3 ends in a period; the note does.

Where sources differ by row, cite them by row and leave `cite` off the source line. `cite` on a row takes source ids:

- `StatusMatrix`, `VerdictGrid`, `ScaleDrawing` (vessels) and `PanelLines` (panels) print the numbers beside the row.
- `StackedBar` (groups), `TwoSidedLog` (events) and `Dumbbell` (rows) list them in the data table.
- `Ledger` takes a column with `cites: true`, or `detail` and `detailCite` on a column for a second line in its cells with its sources. `header: true` marks the column of row headers when it is not the first.
- `noteCite` cites a claim made only in the note.

`Schedule` stages take `focus`, `open` (outlined, no end date) and `held` (dashed, depends on the gate and is not recommended yet).

`/specimen/` shows every form with real data, grouped by the relationship it shows. The props are in `src/pages/specimen.astro` and at the top of each component.

`Redline` (in `src/components/`) shows a change to statute text. Give it the citation, the `parts` in reading order (`keep`, `strike`, `insert`) and a `wording` line that says whose words are inserted. `heading` starts a part with its own author. The key names only the marks that are present.

## Copy rules the build enforces

`scripts/check-copy.mjs` reads the built pages. It fails on any dash but the hyphen, straight quotes, words that name or allude to political parties, broken links, redirects and anchors, duplicate ids and requests to other origins.
