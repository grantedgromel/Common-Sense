# Common Sense

A maintainer's guide to the United States. An editorial site that treats the country as a codebase in production: each article takes 1 item of technical debt, measures it, writes the patch and prints its result on a 7-point review. Product rules are in `PRODUCT.md`, design rules in `DESIGN.md`.

## Run

Needs Node 22.12 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview
npm run check     # types, build, then copy and link checks on the built pages
```

To build for a subpath:

```sh
SITE_URL=https://example.github.io BASE_PATH=/Common-Sense npm run check
```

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

The build stops if a published open item has a point that is `not met`, or a published closed item has none. `method` is a list of paragraphs printed above the sources. The 7 points and their keys are in `src/lib/test.ts`.

```mdx
import Cite from '../../components/Cite.astro';
import Note from '../../components/Note.astro';

The opening has no heading.<Cite s="source-id" />

<Note>A marginal annotation, placed before the paragraph it belongs to.</Note>

The paragraph it belongs to.<Cite s="source-id">Page 12, table 3</Cite>

## A section heading
```

- `##` headings get their § number and their place in the contents list. The review and the sources are added at the end from the frontmatter.
- `<Cite s="a, b" />` cites by source id. The number is the source's place in `sources`. Add `plain` to leave the margin empty when the same source is cited again nearby.
- An unknown source id stops the build.

## Add a figure

Put it in `src/figures/<slug>/` and keep its data in the repository. Chart components are in `src/components/charts/`; each takes `title`, `subtitle`, `source`, and optionally `cite`, `note` and `alt`, and builds its own data table.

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

`/specimen/` shows every form with real data, and `src/pages/specimen.astro` shows the props. To put a figure on the home page, register it in `src/figures/index.ts`. The first item in the backlog that has one shows it in full; the others open on request.

`Redline` (in `src/components/`) shows a change to statute text. Give it the citation, the `parts` in reading order (`keep`, `strike`, `insert`) and a `wording` line that says whose words are inserted.

## Copy rules the build enforces

`scripts/check-copy.mjs` reads the built pages. It fails on any dash but the hyphen, straight quotes, words that name or allude to political parties, broken links and anchors, duplicate ids and requests to other origins.
