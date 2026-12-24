/**
 * Reads the built HTML and fails on:
 *   - an en dash, em dash, figure dash, horizontal bar or Unicode minus in rendered text,
 *     attributes a reader can hear or see, or JSON carried in data attributes;
 *   - a straight quotation mark or apostrophe in rendered text;
 *   - a political party named or alluded to, in text, a title or a description;
 *   - an internal link, asset, redirect or #anchor that does not resolve;
 *   - a request to another origin (scripts, styles, images, fonts, frames).
 * Run after a build: node scripts/check-copy.mjs [dist]
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist';
const base = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
const DASH = /[\u2012-\u2015\u2212]|&(?:ndash|mdash|minus|horbar);|&#(?:821[0-3]|8722);|&#x(?:201[2-5]|2212);/gi;

const PARTY = /\b(?:republicans?|democrats?|democratic\s+party|gop|(?:bi|non)?partisan)\b/gi;

const files = readdirSync(root, { recursive: true }).map((f) => join(root, String(f))).filter((f) => statSync(f).isFile());
const pages = files.filter((f) => f.endsWith('.html'));
if (!pages.length) { console.error(`No HTML in ${root}. Run the build first.`); process.exit(1); }
const html = new Map(pages.map((p) => [p, readFileSync(p, 'utf8')]));
const problems = [];

for (const [page, source] of html) {
  const name = relative(root, page);
  const doc = source.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  for (const m of doc.matchAll(DASH)) {
    const around = doc.slice(Math.max(0, m.index - 50), m.index + 50).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    problems.push(`${name}: dash "${m[0]}" near: ...${around}...`);
  }
  // Parties: text nodes, comments, and the attributes a reader or a search engine sees. Not URLs.
  const seen = source.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');
  const attributes = [...seen.matchAll(/\s(?:content|title|alt|aria-label|aria-description|data-tip|data-label|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const text = [seen.replace(/<!--|-->/g, ' ').replace(/<[^>]*>/g, ' '), ...attributes];
  for (const t of text.map((x) => x.replace(/\s+/g, ' '))) for (const m of t.matchAll(PARTY)) {
    problems.push(`${name}: party word "${m[0]}" near: ...${t.slice(Math.max(0, m.index - 50), m.index + m[0].length + 50).trim()}...`);
  }
  // Straight quotes: text nodes only.
  for (const m of doc.replace(/<[^>]*>/g, '\u0000').matchAll(/[^\u0000]{0,30}(?:"|&quot;|[A-Za-z](?:'|&#39;)[a-z])[^\u0000]{0,30}/g)) problems.push(`${name}: straight quote near: ${m[0].trim()}`);
  for (const m of source.matchAll(/<(script|img|iframe|source|link)\b[^>]*?\b(?:src|href)="(https?:)?\/\/[^"]*"[^>]*>/gi)) {
    if (!/rel="canonical"/.test(m[0])) problems.push(`${name}: third-party request: ${m[0].slice(0, 120)}`);
  }
  for (const m of doc.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [path, hash] = url.split('#');
    let target = page;
    if (path) {
      if (!path.startsWith(`${base}/`)) { problems.push(`${name}: "${url}" ignores the base path "${base}/"`); continue; }
      const local = join(root, decodeURIComponent(path.slice(base.length)));
      target = path.endsWith('/') ? join(local, 'index.html') : local;
      if (!existsSync(target)) { problems.push(`${name}: broken link "${url}"`); continue; }
    }
    if (hash && html.has(target) && !html.get(target).includes(`id="${decodeURIComponent(hash)}"`)) problems.push(`${name}: no #${hash} in ${relative(root, target)}`);
  }
  const moved = /<meta http-equiv="refresh" content="\d+;\s*url=([^"#?]+)/i.exec(source)?.[1];
  if (moved && !(moved.startsWith(`${base}/`) && existsSync(join(root, moved.slice(base.length), 'index.html')))) problems.push(`${name}: redirects to "${moved}", which is not here`);
  const ids = [...doc.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((v, i) => ids.indexOf(v) !== i))) problems.push(`${name}: duplicate id "${id}"`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem${problems.length > 1 ? 's' : ''} in ${pages.length} pages.`);
  process.exit(1);
}
console.log(`${pages.length} pages: no dashes, no straight quotes, no party words, no broken links, no duplicate ids, no third-party requests.`);
