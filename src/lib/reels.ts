/**
 * Short vertical videos, 1 for each item. The words are in `src/reels/<slug>.json` and
 * the rest (state, verdicts, subject, key figure, sources) is read from the item. This file
 * checks the words against the item's page and works out when each thing happens.
 */
import { z } from 'astro/zod';
import { allArticles, tally, type Article } from './articles';

const text = z.string().min(1);
const chart = z.discriminatedUnion('kind', [
  /** 1 square for each thing counted. `n` squares in each group, filled (focus, rest) or left empty (open).
   *  A group without `n` is 1 square: the unit that the others are multiples of. */
  z.object({ kind: z.literal('squares'), columns: z.number().int(), groups: z.array(z.object({ n: z.number().int().positive().optional(), as: z.enum(['focus', 'rest', 'open']), label: text.optional() })).min(1) }),
  /** The key figure as a share of 100 squares. */
  z.object({ kind: z.literal('percent') }),
  /** Horizontal bars from 0, as long as the amounts printed on them: "$2.6 billion", "8.7%". */
  z.object({ kind: z.literal('bars'), rows: z.array(z.object({ amount: text, label: text, focus: z.boolean().optional() })).min(2).max(4) }),
  /** A span on a scale of 0 to 100%. */
  z.object({ kind: z.literal('range'), from: z.number(), to: z.number() }),
  /** A ruler of years with marks on it. */
  z.object({ kind: z.literal('years'), from: z.number().int(), to: z.number().int(), marks: z.array(z.object({ at: z.number().int(), label: text, focus: z.boolean().optional() })).min(1) }),
  /** A ship against the depth of a channel, both in feet on 1 scale from the surface down. */
  z.object({ kind: z.literal('draft'), channel: z.number(), ship: z.number(), labels: z.tuple([text, text]) }),
]);
export type Chart = z.infer<typeof chart>;

const schema = z.strictObject({
  /** The headline, or a shorter form that keeps its number, date and meaning. `*...*` is set in navy. */
  fact: text,
  beats: z.array(z.discriminatedUnion('kind', [
    /** 1 figure, begun by the key figure of the item unless `figure` gives another one from the page. */
    z.strictObject({ kind: z.literal('measure'), figure: z.strictObject({ value: text, unit: text.optional() }).optional(), label: text, note: text.optional(), chart, sources: z.array(text).optional() }),
    /** 1 or 2 sentences from the page. For an item in research they name whose proposal it is. */
    z.strictObject({ kind: z.literal('text'), text, sources: z.array(text).default([]) }),
  ])).min(1).max(3),
  state: z.strictObject({ /** For a reviewed item: what the verdicts cover. */ note: text.optional(), /** For an item in research: 1 or 2 things the review still needs. */ needs: z.array(text).max(2).default([]) }),
});

const files = import.meta.glob<unknown>('../reels/*.json', { eager: true, import: 'default' });

/* ---- The words against the page ---- */

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const numbers = (s: string) => s.match(NUMBER)?.map((n) => n.replace(/,+$/, '')) ?? [];
const words = (s: string) => s.toLowerCase().replace(/[*“”.,;:()]/g, ' ').match(/[a-z][a-z’'-]*/g) ?? [];
const wordCount = (s: string) => s.replace(/\*/g, '').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;

/** Keeps a number with the name before it and the noun after it: "Atlas 15", "November 25, 2025", "30 owners". */
export const bind = (s: string) => s
  .replace(/\b([A-Z][a-z]+|since) (?=\d)/g, '$1\u00a0')
  .replace(/(\d,) (?=\d{4})/g, '$1\u00a0')
  .replace(/(\d%?) (?=[a-z])/g, '$1\u00a0');

/**
 * Each number with the word after it ("7 years") and the word before it ("since 1975"), so that a
 * number borrowed from another sentence of the page is caught. Words that go with anything do not count.
 */
const LOOSE = new Set(['a', 'an', 'the', 'of', 'for', 'in', 'on', 'to', 'by', 'at', 'and', 'or', 'as', 'was', 'is', 'were', 'from', 'with', 'about', 'than', 'only']);
function pairs(s: string): { n: string; pairs: string[] }[] {
  const t = s.toLowerCase().replace(/\*/g, '').match(/\d[\d,]*(?:\.\d+)?|[a-z][a-z’'-]*|[.;:!?](?=\s|$)/g) ?? [];
  const clean = t.map((x) => x.replace(/,+$/, ''));
  const near = (x: string | undefined) => (x && /^[a-z\d]/.test(x) && !LOOSE.has(x) ? x : undefined);
  return clean.flatMap((n, i) => {
    if (!/^\d/.test(n)) return [];
    const before = near(clean[i - 1]), after = near(clean[i + 1]);
    return [{ n, pairs: [before && `${before} ${n}`, after && `${n} ${after}`].filter((x): x is string => !!x) }];
  });
}

/** What the item's page says, without its source list: a number in a report's title is not a claim of the page. */
function pageText({ body = '', data }: Article): string {
  const prose = body
    .replace(/^import .*$/gm, ' ')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ');
  return [
    data.title, data.dek, data.subject, data.key?.value, data.key?.unit, data.key?.label,
    data.open && `Open since ${data.open.since}, ${data.open.event}.`,
    data.closed?.reason, data.scope, ...data.method, ...data.scorecard.map((r) => r.evidence), prose,
  ].filter(Boolean).join(' \n ');
}

const BANNED = /\b(?:no-brainers?|obviously|common sense|10x|partisan|bipartisan|republicans?|democrats?|liberals?|conservatives?|two|three|four|five|six|seven|eight|nine|ten)\b|[!?#\u2012-\u2015\u2212]|\p{Extended_Pictographic}/iu;

/** `names` are the publishers in the source list, which spell out what the text abbreviates. */
function check(id: string, page: string, names: string[], said: string[], drawn: number[]) {
  const known = new Set(numbers(page));
  const vocabulary = new Set([...words(page), ...names, 'a', 'an', 'the', 'of', 'for', 'in', 'on', 'to', 'by', 'at']);
  const together = new Set(pairs(page).flatMap((x) => x.pairs));
  const problems: string[] = [];
  for (const s of said) {
    for (const x of pairs(s)) if (x.pairs.length && !x.pairs.some((q) => together.has(q))) problems.push(`"${x.pairs.join('" or "')}" is not on the page: "${s}"`);
    for (const n of numbers(s)) if (!known.has(n)) problems.push(`the number ${n} is not on the page: "${s}"`);
    for (const w of words(s)) if (!vocabulary.has(w)) problems.push(`the word "${w}" is not on the page: "${s}"`);
    const bad = BANNED.exec(s.replace(/\*/g, ''));
    if (bad) problems.push(`"${bad[0]}" breaks the copy rules: "${s}"`);
  }
  for (const n of drawn) if (!known.has(n.toLocaleString('en-US')) && !known.has(String(n))) problems.push(`the chart draws ${n}, which is not on the page`);
  if (problems.length) throw new Error(`Video for ${id}:\n  ${problems.join('\n  ')}`);
}

/** The size of a printed amount. */
export function amount(s: string): number {
  const n = Number(numbers(s)[0]?.replace(/,/g, ''));
  if (Number.isNaN(n)) throw new Error(`Video: no number in "${s}"`);
  return n * (/billion/.test(s) ? 1000 : 1);
}

/** Every number a chart draws and does not print. */
function drawnNumbers(c: Chart): number[] {
  switch (c.kind) {
    case 'squares': return c.groups.flatMap((g) => g.n ?? []);
    case 'range': return [c.from, c.to];
    case 'years': return [c.from, c.to, ...c.marks.map((m) => m.at)];
    case 'draft': return [c.channel, c.ship];
    default: return [];
  }
}
/** Every word a chart prints. */
function chartWords(c: Chart): string[] {
  switch (c.kind) {
    case 'squares': return c.groups.flatMap((g) => g.label ?? []);
    case 'bars': return c.rows.flatMap((r) => [r.amount, r.label]);
    case 'years': return c.marks.flatMap((m) => [String(m.at), m.label]);
    case 'draft': return [`${c.labels[0]} ${c.channel} feet`, `${c.labels[1]} up to ${c.ship} feet`];
    default: return [];
  }
}

/* ---- Time, in milliseconds ---- */

/** A step starts once the step before it has finished moving and everything on screen has been read. */
export interface Cue { start: number; dur: number }
interface Step { id: string; dur: number; words?: number; /** Starts this long after the step before it, and not when that has been read. */ after?: number }
const PACE = 3;          // words a second
const RISE = 500;        // text arriving
const HOLD = 1500;       // still, after anything finishes
const LEAVE = 300;       // a beat fading out
const TURN = 700;        // the rule moving
const LAST = 2500;       // the last frame
const COUNTED = 2200;    // the figure has counted up, and the drawing under it can start
const read = (n: number) => (n / PACE) * 1000;

export interface Timed { start: number; end: number; cues: Record<string, Cue> }
function time(start: number, steps: Step[], hold = HOLD): Timed {
  const cues: Record<string, Cue> = {};
  let moved = start, seen = start, prev = start;
  for (const s of steps) {
    const at = s.after !== undefined ? prev + s.after : Math.max(moved, seen);
    cues[s.id] = { start: Math.round(at), dur: s.dur };
    prev = at;
    moved = Math.max(moved, at + s.dur);
    seen = Math.max(seen, at) + read(s.words ?? 0);
  }
  return { start: Math.round(start), end: Math.round(Math.max(moved + hold, seen + 600)), cues };
}

/** How long a chart takes to draw, and what it prints when it has. */
function chartSteps(c: Chart): Step[] {
  switch (c.kind) {
    case 'squares': return c.groups.map((g, i) => ({ id: `chart-${i}`, dur: g.as === 'open' ? RISE : i ? 1000 : 2400, words: g.label ? wordCount(g.label) : 0, after: i ? undefined : 0 }));
    case 'percent': return [{ id: 'chart-0', dur: 2400, after: 0 }];
    case 'range': return [{ id: 'chart-0', dur: 1600, after: 0 }];
    case 'bars': return c.rows.map((r, i) => ({ id: `chart-${i}`, dur: 1200, after: i ? undefined : COUNTED, words: wordCount(`${r.amount} ${r.label}`) }));
    case 'years': return [{ id: 'chart-line', dur: 2400, after: COUNTED }, ...c.marks.map((m, i) => ({ id: `chart-${i}`, dur: RISE, words: wordCount(m.label) + 1 }))];
    case 'draft': return [{ id: 'chart-0', dur: 1000, after: COUNTED, words: wordCount(c.labels[0]) + 2 }, { id: 'chart-1', dur: 1800, words: wordCount(c.labels[1]) + 4 }];
  }
}

/* ---- The video ---- */

export const END = 'The full page, with its sources, is at the link in the profile.';
const NO_VERDICT = 'No verdict yet.';
export const NEEDS = 'What the review still needs';

export async function allReels() {
  const list = await allArticles();
  const slugs = Object.keys(files).map((f) => f.split('/').pop()!.replace('.json', ''));
  for (const s of slugs) if (!list.some((a) => a.id === s)) throw new Error(`src/reels/${s}.json: there is no item with this name`);
  const wrong: string[] = [];
  const reels = list.filter((a) => slugs.includes(a.id)).flatMap((a) => {
    try { return [build(a)]; } catch (e) { wrong.push((e as Error).message); return []; }
  });
  if (wrong.length) throw new Error(wrong.join('\n'));
  return reels;
}

function build(article: Article) {
  const { id, data } = article;
  const parsed = schema.safeParse(files[`../reels/${id}.json`]);
  if (!parsed.success) throw new Error(`src/reels/${id}.json: ${z.prettifyError(parsed.error)}`);
  const reel = parsed.data;
  const research = data.disposition === 'research';
  if (research !== reel.state.needs.length > 0) throw new Error(`Video for ${id}: an item in research says what its review still needs, and only that`);
  if (!research && data.scorecard.length !== 7) throw new Error(`Video for ${id}: a reviewed item shows 7 verdicts`);

  const from = (ids: string[]) => ids.map((s) => {
    const source = data.sources.find((x) => x.id === s);
    if (!source) throw new Error(`Video for ${id}: unknown source "${s}"`);
    return source.short ?? `${source.publisher}, ${source.date}`;
  }).join('; ');
  const beats = reel.beats.map((b) => b.kind === 'measure'
    ? { ...b, figure: b.figure ?? { value: data.key!.value, unit: data.key!.unit }, from: from(b.sources ?? data.key!.sources) }
    : { ...b, from: from(b.sources) });

  const state = {
    open: { bold: `Open since ${data.open?.since}`, plain: `, ${data.open?.event}.` },
    closed: { bold: 'Closed after review.', plain: ' Not recommended.' },
    research: { bold: 'In research.', plain: ` ${NO_VERDICT}` },
  }[data.disposition];
  const verdicts = research ? [] : data.scorecard.map((r) => r.verdict);

  const said = [reel.fact, ...beats.flatMap((b) => b.kind === 'measure'
    ? [`${b.figure.value} ${b.figure.unit ?? ''}`, b.label, b.note ?? '', ...chartWords(b.chart)]
    : [b.text]), reel.state.note ?? '', ...reel.state.needs].filter((s) => s.trim());
  check(id, pageText(article), data.sources.flatMap((x) => words(x.publisher)), said,
    beats.flatMap((b) => (b.kind === 'measure' ? drawnNumbers(b.chart) : [])));

  // The first frame is already set: it is what a viewer sees while scrolling.
  const timeline: Timed[] = [];
  const first = time(0, [{ id: 'fact', dur: 0, words: wordCount(reel.fact) }, { id: 'rule', dur: 1000 }]);
  // The rule draws while the headline is read.
  first.cues.rule = { start: 500, dur: 1000 };
  first.end = Math.max(3000, read(wordCount(reel.fact)) + 600);
  timeline.push(first);
  let at = first.end + LEAVE + TURN;
  const add = (steps: Step[], hold?: number) => { const t = time(at, steps, hold); timeline.push(t); at = t.end + LEAVE; };
  for (const b of beats) {
    if (b.kind === 'text') add([{ id: 'text', dur: RISE, words: wordCount(b.text) }]);
    else add([
      { id: 'figure', dur: RISE, words: wordCount(`${b.figure.value} ${b.figure.unit ?? ''} ${b.label}`) },
      ...chartSteps(b.chart),
      ...(b.note ? [{ id: 'note', dur: RISE, words: wordCount(b.note) }] : []),
    ]);
  }
  add([
    { id: 'state', dur: RISE, words: wordCount(state.bold + state.plain) },
    ...(verdicts.length ? [...verdicts.map((_, i) => ({ id: `mark-${i}`, dur: 260 })), { id: 'tally', dur: RISE, words: wordCount(tally(article)) + 3 }] : []),
    ...(reel.state.note ? [{ id: 'note', dur: RISE, words: wordCount(reel.state.note) }] : []),
    ...(reel.state.needs.length ? [{ id: 'needs', dur: RISE, words: wordCount(NEEDS) }] : []),
    ...reel.state.needs.map((n, i) => ({ id: `need-${i}`, dur: RISE, words: wordCount(n) })),
  ]);
  at += TURN;
  add([{ id: 'end', dur: RISE, words: wordCount(data.subject) }, { id: 'link', dur: RISE, words: wordCount(END) }], LAST);

  const seconds = timeline.at(-1)!.end / 1000;
  return { id, article, fact: reel.fact, beats, state: { ...state, ...reel.state }, verdicts, tally: tally(article), timeline, seconds, turn: TURN, leave: LEAVE };
}
