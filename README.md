# Common Sense

A maintainer's guide to the United States. An editorial site that treats the country as a codebase in production: each article takes 1 item of technical debt, measures it, writes the patch and prints its result on a 7-point review. Product rules are in `PRODUCT.md`, design rules in `DESIGN.md`.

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

Internal links in `.astro` files go through `href()` in `src/lib/url.ts`. Links in MDX that start with `/` are handled for you.

## Add an article

Create `src/content/articles/<slug>.mdx`. The file name is the address. The frontmatter is checked by `src/content.config.ts`: `number`, `title`, `dek`, `subject`, `authority`, `status`, `sources`, and, to publish, `published` and a `scorecard` with all 7 points. Drafts render with a Draft tag and are not indexed.

Every item is open or closed, whatever its publication status:

```yaml
# An open item. `disposition: open` is the default.
open:
  since: 1975
  event: when Congress began a voluntary changeover
```

```yaml
# A closed item: reviewed, and not recommended. It needs a reason.
disposition: closed
closed:
  reason: The reason, in 1 sentence.
```

The build stops if a published open item has a point that is `not met`, or a published closed item has none. A closed item keeps the same anatomy as an open one. `closed.reason` is printed at the top of the page and in the backlog, the tally adds that the proposal is not recommended, and the text says what would reopen the item.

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

`/specimen/` shows every form with real data, grouped by the relationship it shows. The props are in `src/pages/specimen.astro` and at the top of each component. To put a figure on the home page, register it in `src/figures/index.ts`. The first item in the backlog that has one shows it in full; the others open on request.

`Redline` (in `src/components/`) shows a change to statute text. Give it the citation, the `parts` in reading order (`keep`, `strike`, `insert`) and a `wording` line that says whose words are inserted. `heading` starts a part with its own author. The key names only the marks that are present.

## Copy rules the build enforces

`scripts/check-copy.mjs` reads the built pages. It fails on any dash but the hyphen, straight quotes, words that name or allude to political parties, broken links and anchors, duplicate ids and requests to other origins.
