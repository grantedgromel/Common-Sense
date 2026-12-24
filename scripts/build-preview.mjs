/**
 * Copies dist/ to dist-preview/ and rewrites it to work from any folder, at any depth:
 *   - every internal URL in HTML and CSS becomes relative to the file that holds it,
 *     and a page link names the file (../review/index.html), not its directory;
 *   - canonical links go, because the copy has no address of its own;
 *   - each page gets a search description after its title.
 * dist/ is left as it was. Fails if a URL does not resolve inside the copy, or if a
 * request would leave it. Run after a build: node scripts/build-preview.mjs
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, sep } from 'node:path';

const from = 'dist';
const root = 'dist-preview';
const base = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
const SEARCH = 'Common Sense is an editorial site that treats United States law and infrastructure as a codebase carrying technical debt. Each article reviews 1 proposed fix against 7 points, with charts, a redline of the statute and numbered sources. It reads as a long-form article on a cream page in serif type, like a policy explainer or a data-journalism feature.';

if (!existsSync(join(from, 'index.html'))) { console.error(`No ${from}/index.html. Run the build first.`); process.exit(1); }
rmSync(root, { recursive: true, force: true });
cpSync(from, root, { recursive: true });

const files = readdirSync(root, { recursive: true }).map((f) => join(root, String(f))).filter((f) => statSync(f).isFile());
const problems = [];
const external = (url) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url);

/** A root-relative URL, as seen from `file`. Anything else is returned as it came. */
function local(url, file) {
  if (!url.startsWith('/') || external(url)) return url;
  const [, path, tail] = /^([^?#]*)(.*)$/.exec(url);
  if (base && path !== base && !path.startsWith(`${base}/`)) { problems.push(`${file}: "${url}" ignores the base path "${base}/"`); return url; }
  let target = join(root, decodeURIComponent(path.slice(base.length)));
  if (path.endsWith('/') || path === base) target = join(target, 'index.html');
  if (!existsSync(target)) { problems.push(`${file}: nothing at "${url}"`); return url; }
  // A link to a place on the same page must not reload it.
  if (target === file && tail.startsWith('#')) return tail;
  return relative(dirname(file), target).split(sep).map(encodeURIComponent).join('/') + tail;
}
const css = (text, file) => text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (_, q, url) => `url(${q}${local(url, file)}${q})`);

for (const file of files.filter((f) => f.endsWith('.css'))) writeFileSync(file, css(readFileSync(file, 'utf8'), file));

for (const file of files.filter((f) => f.endsWith('.html'))) {
  let html = readFileSync(file, 'utf8');
  const redirect = /<meta http-equiv="refresh" content="\d+;\s*url=([^"]+)"/i.exec(html);
  if (redirect) {
    const to = local(redirect[1], file);
    html = `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><title>This page has moved</title><meta http-equiv="refresh" content="0;url=${to}"><meta name="robots" content="noindex"></head><body><p>This page has moved. <a href="${to}">Go to the new page</a></p></body></html>`;
  }
  html = html
    .replace(/<link rel="canonical"[^>]*>/g, '')
    .replace(/(\s(?:href|src|poster|data)=")([^"]*)"/g, (_, attr, url) => `${attr}${local(url, file)}"`)
    .replace(/(\ssrcset=")([^"]*)"/g, (_, attr, set) => `${attr}${set.split(',').map((s) => { const [url, ...size] = s.trim().split(/\s+/); return [local(url, file), ...size].join(' '); }).join(', ')}"`)
    .replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/g, (_, open, text, close) => open + css(text, file) + close)
    .replace(/(\sstyle=")([^"]*)"/g, (_, attr, text) => `${attr}${css(text, file)}"`)
    .replace('</title>', `</title><meta name="claude:search" content="${SEARCH}">`);
  writeFileSync(file, html);

  // Read the result back as a browser would.
  if (html.split('</title><meta name="claude:search"').length !== 2) problems.push(`${file}: the search description is missing or repeated`);
  const doc = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  for (const m of doc.matchAll(/<([a-z]+)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
    const [, tag, url] = m;
    if (external(url)) { if (tag !== 'a') problems.push(`${file}: <${tag}> requests ${url}`); continue; }
    const path = url.split(/[?#]/)[0];
    if (path.startsWith('/') || path.endsWith('/')) problems.push(`${file}: "${url}" is not a relative file`);
    else if (path && !existsSync(join(dirname(file), decodeURIComponent(path)))) problems.push(`${file}: broken "${url}"`);
  }
}
for (const file of files.filter((f) => ['.css', '.js', '.mjs', '.svg'].includes(extname(f)))) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/url\(\s*['"]?([^'")]+)/g)) if (!/^(?:#|data:)/.test(m[1]) && (/^\//.test(m[1]) || external(m[1]) || !existsSync(join(dirname(file), m[1])))) problems.push(`${file}: "${m[1]}" does not resolve`);
  if (/\.m?js$/.test(file) && /["'`]\/(?:_astro|[a-z-]+\/)/.test(text)) problems.push(`${file}: holds an absolute path`);
}

if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} problems in ${root}.`); process.exit(1); }
console.log(`${root}: ${files.length} files, ready to open from any folder.`);
