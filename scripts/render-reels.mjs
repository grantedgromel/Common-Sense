/**
 * Renders the video pages of a build to MP4, with a PNG cover for each.
 *   node scripts/render-reels.mjs [slug ...] [--stills]
 * Reads dist/, so build first (`npm run reels` does both). Each page is asked for 1 frame at a
 * time by its own clock, so the same build gives the same frames. `--stills` skips the video and
 * writes the last moment of each beat. Everything goes to reels/out/, which is not in git.
 *
 * It stops if a video breaks a rule of the format: text under the platform's controls, text too
 * small to read, too long, too short, or too many words.
 *
 * Needs ffmpeg, and Playwright with Chromium, in the project or installed globally.
 */
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';

const FPS = 30, WIDTH = 1080, HEIGHT = 1920;
const SAFE = { left: 48, top: 298, right: 912, bottom: 1552 };
const SECONDS = [20, 40], WORDS = [60, 110], TYPE = 44, SOURCE_TYPE = 32;
const root = 'dist', out = 'reels/out';
const base = (process.env.BASE_PATH || '/').replace(/\/+$/, '');

const args = process.argv.slice(2);
const stills = args.includes('--stills');
const asked = args.filter((a) => !a.startsWith('--'));
const built = existsSync(join(root, 'reels')) ? readdirSync(join(root, 'reels')) : [];
if (!built.length) { console.error('No video pages in dist/. Run the build first.'); process.exit(1); }
const unknown = asked.filter((s) => !built.includes(s));
if (unknown.length) { console.error(`No video page for ${unknown.join(', ')}. There is 1 for: ${built.join(', ')}`); process.exit(1); }
const slugs = asked.length ? asked : built;

function playwright() {
  const require = createRequire(import.meta.url);
  try { return require('playwright'); } catch { /* not in the project */ }
  try { return require(join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright')); } catch {
    console.error('Playwright is not installed. Run: npm install --no-save playwright && npx playwright install chromium');
    process.exit(1);
  }
}

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname).slice(base.length);
  if (path.endsWith('/')) path += 'index.html';
  const file = join(root, normalize(path));
  if (!file.startsWith(root) || !existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
}).listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}${base}`;

/** What is on screen at the end of a beat: every line of text with its box and size, and its words. */
const read = () => {
  const stage = document.querySelector('[data-reel]');
  const lines = [], words = [];
  const walk = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT);
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const el = node.parentElement;
    if (!node.data.trim() || !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const scale = el.closest('[data-name]') ? el.getBoundingClientRect().height / el.offsetHeight : 1;
    for (const r of range.getClientRects()) lines.push({ text: node.data.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom, size: parseFloat(getComputedStyle(el).fontSize) * scale, source: !!el.closest('.from') });
    if (!el.closest('[data-name]')) words.push(...node.data.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)));
  }
  for (const el of stage.querySelectorAll('.chart, .drawing > *')) {
    if (!el.checkVisibility({ checkVisibilityCSS: true })) continue;
    const r = el.getBoundingClientRect();
    lines.push({ text: 'a drawing', left: r.left, right: r.right, top: r.top, bottom: r.bottom, size: 99 });
  }
  // Nothing may run into the source line or past the foot of its beat.
  const crowded = [...stage.querySelectorAll('.beat')].filter((b) => b.checkVisibility({ checkVisibilityCSS: true }) && b.scrollHeight > b.clientHeight + 1).length > 0;
  return { lines, words: words.length, crowded };
};

const { chromium } = playwright();
const browser = await chromium.launch({ args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text'] });
let failed = false;

async function render(slug) {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${origin}/reels/${slug}/?render`);
  if (errors.length) throw new Error(`${slug}: ${errors.join('; ')}`);
  await page.evaluate(() => window.reel.ready);
  const { duration, beats } = await page.evaluate(() => ({ duration: window.reel.duration, beats: window.reel.beats }));
  const shot = () => page.screenshot({ type: 'png' });

  let words = 2; // the name on the end card
  const problems = [];
  for (const [i, beat] of beats.entries()) {
    await page.evaluate((t) => window.reel.seek(t), beat.end - 1);
    const seen = await page.evaluate(read);
    words += seen.words;
    if (seen.crowded) problems.push(`beat ${i + 1} does not fit`);
    for (const l of seen.lines) {
      if (l.left < SAFE.left - 1 || l.right > SAFE.right + 1 || l.top < SAFE.top - 1 || l.bottom > SAFE.bottom + 1) problems.push(`beat ${i + 1}: "${l.text}" is outside the safe area (${[l.left, l.top, l.right, l.bottom].map(Math.round).join(', ')})`);
      if (l.size < (l.source ? SOURCE_TYPE : TYPE) - 0.5) problems.push(`beat ${i + 1}: "${l.text}" is ${Math.round(l.size)}px`);
    }
    if (stills) writeFileSync(join(out, `${slug}-${i + 1}.png`), await shot());
  }
  const seconds = duration / 1000;
  if (seconds < SECONDS[0] || seconds > SECONDS[1]) problems.push(`runs ${seconds.toFixed(1)} seconds, not ${SECONDS.join(' to ')}`);
  if (words < WORDS[0] || words > WORDS[1]) problems.push(`has ${words} words, not ${WORDS.join(' to ')}`);

  // The cover is the first beat once its rule has drawn.
  await page.evaluate((t) => window.reel.seek(t), beats[0].end - 1);
  writeFileSync(join(out, `${slug}.png`), await shot());

  if (!stills && !problems.length) {
    const file = join(out, `${slug}.mp4`);
    const ffmpeg = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-threads', '2',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
      '-fflags', '+bitexact', '-flags:v', '+bitexact', '-map_metadata', '-1', '-movflags', '+faststart', '-an', file], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = once(ffmpeg, 'close');
    let png;
    const frames = Math.round(seconds * FPS);
    await page.evaluate(() => window.reel.seek(-1));
    for (let f = 0; f < frames; f++) {
      const changed = await page.evaluate((t) => window.reel.seek(t), (f * 1000) / FPS);
      if (changed || !png) png = await shot();
      if (!ffmpeg.stdin.write(png)) await once(ffmpeg.stdin, 'drain');
    }
    ffmpeg.stdin.end();
    const [code] = await closed;
    if (code) problems.push(`ffmpeg stopped with ${code}`);
  }
  await page.close();
  console.log(`${slug.padEnd(24)} ${seconds.toFixed(1).padStart(5)} s  ${String(words).padStart(3)} words  ${beats.length} beats${problems.length ? `\n  ${problems.join('\n  ')}` : ''}`);
  if (problems.length) { failed = true; rmSync(join(out, `${slug}.mp4`), { force: true }); }
}

mkdirSync(out, { recursive: true });
try {
  const queue = [...slugs];
  await Promise.all(Array.from({ length: Math.min(3, queue.length) }, async () => { for (let s = queue.shift(); s; s = queue.shift()) await render(s); }));
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
