/**
 * The one place that knows where the site is mounted. Every internal link and
 * public asset goes through `href`, so the site works at a domain root and
 * under a subpath such as /Common-Sense/.
 */
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function href(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${base}${path}`;
}

export const paths = {
  home: '/',
  articles: '/#articles',
  standard: '/standard/',
  article: (slug: string) => `/articles/${slug}/`,
};
