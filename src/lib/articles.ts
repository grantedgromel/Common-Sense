import { getCollection, type CollectionEntry } from 'astro:content';
import { roman } from './roman';

export type Article = CollectionEntry<'articles'>;

/** Every article in number order. Drafts render too, with a visible status. */
export async function allArticles(): Promise<Article[]> {
  const list = (await getCollection('articles')).sort((a, b) => a.data.number - b.data.number);
  const numbers = new Set(list.map((a) => a.data.number));
  if (numbers.size !== list.length) throw new Error('Two articles share a number.');
  return list;
}

export const articleName = (a: Article) => `Article ${roman(a.data.number)}`;
