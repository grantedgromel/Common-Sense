# Common Sense

Settled questions, unsettled law. An editorial site about public questions that the evidence has settled and American law has not. Product rules are in `PRODUCT.md`, design rules in `DESIGN.md`.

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

```mdx
import Cite from '../../components/Cite.astro';
import Note from '../../components/Note.astro';

The opening has no heading.<Cite s="source-id" />

<Note>A marginal annotation, placed before the paragraph it belongs to.</Note>

The paragraph it belongs to.<Cite s="source-id">Page 12, table 3</Cite>

## A section heading
```

- `##` headings get their § number and their place in the contents list. The test and the sources are added at the end from the frontmatter.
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

`/specimen/` shows every form with real data, and `src/pages/specimen.astro` shows the props. To put a figure on the home page, register it in `src/figures/index.ts`.
