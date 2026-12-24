import { getCollection, type CollectionEntry } from 'astro:content';
import { VERDICTS, type Verdict } from './test';

export type Article = CollectionEntry<'articles'>;
export type State = Article['data']['disposition'];

/** The states of an item, in the order the dashboard shows them: what has been reviewed comes first. */
export const STATES: { key: State; name: string; means: string }[] = [
  { key: 'open', name: 'Open', means: 'No point of its review failed, and the fix has not been made.' },
  { key: 'closed', name: 'Closed', means: 'At least 1 point failed, and it is not recommended. The page stays up with the reason.' },
  { key: 'research', name: 'In research', means: 'We are still reading. It has no verdicts, and it recommends nothing.' },
];

const year = new Date().getUTCFullYear();
export const yearsOpen = (a: Article) => (a.data.open ? year - a.data.open.since : undefined);

const rank = (a: Article) => STATES.findIndex((s) => s.key === a.data.disposition);
const dated = (a: Article) => (a.data.updated ?? a.data.published)?.getTime() ?? 0;

/**
 * Every item in the dashboard's order: by state, then the oldest debt first, then the
 * latest page, then the subject from A to Z. Drafts are included, with a visible status.
 */
export async function allArticles(): Promise<Article[]> {
  const list = await getCollection('articles');
  for (const { id, body = '', data } of list) {
    // A tile may not say what its page does not.
    if (data.key && !`${body} ${data.scorecard.map((r) => r.evidence).join(' ')}`.includes(data.key.value))
      throw new Error(`${id}: the key figure "${data.key.value}" is not in the text of the page`);
  }
  return list.sort((a, b) =>
    rank(a) - rank(b)
    || (a.data.open?.since ?? Infinity) - (b.data.open?.since ?? Infinity)
    || dated(b) - dated(a)
    || a.data.subject.localeCompare(b.data.subject, 'en'));
}

/** The result of the review in words, zeros left out: "3 met, 4 partly". */
export const count = (a: Article, v: Verdict) => a.data.scorecard.filter((r) => r.verdict === v).length;
export const tally = (a: Article) => VERDICTS.filter((v) => count(a, v)).map((v) => `${count(a, v)} ${v}`).join(', ');
