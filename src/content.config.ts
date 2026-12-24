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
      status: z.enum(['draft', 'published']),
      published: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      /** Verdicts against the 7 points. Required to publish. */
      scorecard: z.array(point).default([]),
      sources: z.array(source).default([]),
      /** Set when a subject has become a partisan wedge and is under review. */
      review: z.string().optional(),
    })
    .superRefine((a, ctx) => {
      const issue = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message });
      const ids = new Set(a.sources.map((s) => s.id));
      if (ids.size !== a.sources.length) issue('sources', 'Source ids must be unique');
      for (const row of a.scorecard) {
        for (const id of row.sources) if (!ids.has(id)) issue('scorecard', `Unknown source "${id}"`);
      }
      if (a.status === 'published') {
        if (!a.published) issue('published', 'A published article needs a publication date');
        const seen = a.scorecard.map((r) => r.point);
        if (seen.length !== TEST_KEYS.length || new Set(seen).size !== TEST_KEYS.length)
          issue('scorecard', 'A published article needs a verdict on each of the 7 points, once');
      }
    }),
});

export const collections = { articles };
