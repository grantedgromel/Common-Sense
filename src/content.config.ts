import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TEST_KEYS, VERDICTS } from './lib/test';

const source = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'Source ids are lowercase letters, digits and hyphens'),
  title: z.string(),
  publisher: z.string(),
  date: z.coerce.string(),
  url: z.url().optional(),
  short: z.string().optional(),
  note: z.string().optional(),
});

const point = z.object({
  point: z.enum(TEST_KEYS),
  verdict: z.enum(VERDICTS),
  evidence: z.string(),
  sources: z.array(z.string()).default([]),
});

const articles = defineCollection({
  // The file name is the slug: src/content/articles/metric-system.mdx
  loader: glob({ base: './src/content/articles', pattern: '**/*.mdx' }),
  schema: z
    .object({
      number: z.number().int().positive(),
      title: z.string(),
      dek: z.string(),
      subject: z.string().max(40),
      authority: z.object({ citation: z.string(), /** Words the clause hangs from, set in lighter ink above it. */ stem: z.string().optional(), quote: z.string(), url: z.url().optional() }),
      /** When the debt was opened: the year, and what happened in it. Shown in the status line. */
      open: z.object({ since: z.number().int(), event: z.string() }).optional(),
      /** How the sources were chosen and what could not be established. Printed above the source list. */
      method: z.array(z.string()).default([]),
      /** Where the item stands in the backlog. Separate from `status`, which is about the page. */
      disposition: z.enum(['open', 'closed']).default('open'),
      /** Why a closed item is closed, in 1 sentence. Printed at the top of the page and in the backlog. */
      closed: z.object({ reason: z.string() }).optional(),
      /** Publication state. */
      status: z.enum(['draft', 'published']),
      published: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      /** Verdicts on the 7 points of the review. Required to publish. */
      scorecard: z.array(point).default([]),
      /** What the verdicts cover, when that is less than the whole plan. Printed at the head of the review. */
      scope: z.string().optional(),
      sources: z.array(source).default([]),
      /** Set while a published item goes through the 7 points again because the evidence changed. Says what changed, in 1 sentence. */
      review: z.string().optional(),
    })
    .superRefine((a, ctx) => {
      const issue = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message });
      const ids = new Set(a.sources.map((s) => s.id));
      if (ids.size !== a.sources.length) issue('sources', 'Source ids must be unique');
      for (const row of a.scorecard) {
        for (const id of row.sources) if (!ids.has(id)) issue('scorecard', `Unknown source "${id}"`);
      }
      if (a.disposition === 'closed' && !a.closed) issue('closed', 'A closed item needs a reason');
      if (a.disposition === 'open' && a.closed) issue('disposition', 'An item with a closing reason must be marked closed');
      if (a.status === 'published') {
        const failed = a.scorecard.some((r) => r.verdict === 'not met');
        if (failed && a.disposition === 'open') issue('disposition', 'A proposal with a point that is not met is closed, not recommended');
        if (!failed && a.disposition === 'closed') issue('disposition', 'A closed item needs at least 1 point that is not met');
        if (!a.published) issue('published', 'A published article needs a publication date');
        const seen = a.scorecard.map((r) => r.point);
        if (seen.length !== TEST_KEYS.length || new Set(seen).size !== TEST_KEYS.length)
          issue('scorecard', 'A published article needs a verdict on each of the 7 points, once');
      }
    }),
});

export const collections = { articles };
