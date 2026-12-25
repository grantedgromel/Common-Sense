/**
 * Plays a video page from 1 clock. `window.reel.seek(ms)` sets every moving part from the
 * time alone, so a frame is the same however it is reached; the renderer calls it for each
 * frame. Opened in a browser, the page scales to the window and plays once.
 */
import type { Timed } from '../lib/reels';

const stage = document.querySelector<HTMLElement>('[data-reel]')!;
const { beats, turn, leave } = JSON.parse(stage.dataset.reel!) as { beats: Timed[]; turn: number; leave: number };
const duration = beats.at(-1)!.end;

/* Curves from tokens.css: --ease-enter for arrivals, --ease-draw for drawing. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1;
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (at(m, x1, x2) < x) lo = m; else hi = m; }
    return at((lo + hi) / 2, y1, y2);
  };
}
const enter = bezier(0.05, 0.7, 0.1, 1);
const draw = bezier(0.37, 0, 0.63, 1);

const drawn = new Set(['squares', 'wipe', 'wipe-down', 'draw', 'late']);
interface Part { el: HTMLElement; cue: { start: number; dur: number }; fx: string }
const sections = beats.map((time, i) => {
  const el = stage.querySelector<HTMLElement>(`[data-beat="${i}"]`)!;
  const parts: Part[] = [...el.querySelectorAll<HTMLElement>('[data-cue]')].map((p) => {
    const cue = time.cues[p.dataset.cue!];
    if (!cue) throw new Error(`Beat ${i} has no cue "${p.dataset.cue}"`);
    return { el: p, cue, fx: p.dataset.fx! };
  });
  return { el, time, parts, count: el.querySelector<HTMLElement>('[data-count]') };
});

/** `k` squares of a grid from `from` on; the last may be part of a square. */
function squares(el: HTMLElement, k: number) {
  const { columns, pitch, size, from } = JSON.parse(el.dataset.squares!) as Record<'columns' | 'pitch' | 'size' | 'from', number>;
  let d = '';
  for (let i = 0; i < Math.ceil(k - 1e-6); i++) {
    const at = from + i, w = size * Math.min(1, k - i);
    d += `M${((at % columns) * pitch).toFixed(2)} ${(Math.floor(at / columns) * pitch).toFixed(2)}h${w.toFixed(2)}v${size.toFixed(2)}h-${w.toFixed(2)}z`;
  }
  el.setAttribute('d', d);
}
// Squares that are not counted one by one are drawn once.
for (const el of stage.querySelectorAll<HTMLElement>('[data-squares]:not([data-fx="squares"])')) squares(el, (JSON.parse(el.dataset.squares!) as { n: number }).n);

function apply({ el, fx }: Part, p: number) {
  switch (fx) {
    case 'rise': el.style.opacity = String(p); el.style.transform = p < 1 ? `translateY(${((1 - p) * 28).toFixed(2)}px)` : 'none'; break;
    case 'fade': el.style.opacity = String(p); break;
    case 'late': el.style.opacity = String(Math.max(0, (p - 0.8) / 0.2)); break;
    case 'wipe': el.style.clipPath = `inset(0 ${((1 - p) * 100).toFixed(3)}% 0 0)`; break;
    case 'wipe-down': el.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(3)}% 0)`; break;
    case 'draw': el.style.strokeDasharray = '1'; el.style.strokeDashoffset = (1 - p).toFixed(5); break;
    case 'squares': squares(el, (JSON.parse(el.dataset.squares!) as { n: number }).n * p); break;
    default: throw new Error(`No motion called "${fx}"`);
  }
}

/** The figure, part of the way there, with the same prefix, decimals and suffix. */
function counted(value: string, p: number): string {
  const m = /^(\D*)([\d,.]+)(%?)$/.exec(value);
  if (!m) return p > 0 ? value : '';
  const decimals = m[2]!.split('.')[1]?.length ?? 0;
  const n = Number(m[2]!.replace(/,/g, '')) * p;
  return m[1] + (p >= 1 ? m[2]! : (decimals ? n : Math.floor(n)).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })) + m[3];
}

const rule = stage.querySelector<HTMLElement>('[data-rule]')!;
const name = stage.querySelector<HTMLElement>('[data-name]')!;
const px = (prop: string) => parseFloat(getComputedStyle(stage).getPropertyValue(prop));
let ruleFrom = 0;

function frame(t: number) {
  const first = beats[0]!, second = beats[1]!, last = beats.at(-1)!, before = beats.at(-2)!;
  for (const { el, time, parts, count } of sections) {
    const on = t >= time.start && t < time.end + leave || time === last && t >= time.start;
    el.style.visibility = on ? 'visible' : 'hidden';
    if (!on) continue;
    el.style.opacity = time === last ? '1' : String(1 - Math.min(1, Math.max(0, (t - time.end) / leave)));
    for (const part of parts) {
      const x = part.cue.dur ? Math.min(1, Math.max(0, (t - part.cue.start) / part.cue.dur)) : Number(t >= part.cue.start);
      apply(part, drawn.has(part.fx) ? draw(x) : enter(x));
    }
    // The figure counts with the first thing drawn, so the number is always the number of marks shown.
    const cue = time.cues['chart-0'];
    const own = cue && time.cues.figure && cue.start === time.cues.figure.start ? cue : { start: time.cues.figure?.start ?? 0, dur: 1600 };
    const p = draw(Math.min(1, Math.max(0, (t - own.start) / own.dur)));
    if (count) count.textContent = count.dataset.hold !== undefined ? count.dataset.count! : counted(count.dataset.count!, p);
  }
  // 1 rule runs through the whole video: under the headline, then under the name, then under the name at full size.
  const small = px('--name-small'), big = px('--name-big'), head = px('--head'), endAt = px('--end-at');
  const up = draw(Math.min(1, Math.max(0, (t - first.end - leave) / turn)));
  const down = draw(Math.min(1, Math.max(0, (t - before.end - leave) / turn)));
  const under = (y: number, size: number) => y + size * 1.24;
  const y = ruleFrom + (under(head, small) - ruleFrom) * up + (under(endAt, big) - under(head, small)) * down;
  rule.style.transform = `translateY(${y.toFixed(2)}px) scaleX(${draw(Math.min(1, Math.max(0, (t - first.cues.rule!.start) / first.cues.rule!.dur))).toFixed(5)})`;
  name.style.opacity = String(enter(Math.min(1, Math.max(0, (t - second.start + 200) / 400))));
  name.style.transform = `translateY(${(head + (endAt - head) * down).toFixed(2)}px) scale(${((small + (big - small) * down) / big).toFixed(5)})`;
}

let shown = '';
/** Sets the frame for a time and says whether anything changed since the last one. */
function seek(t: number): boolean {
  frame(Math.min(duration, Math.max(0, t)));
  const now = stage.innerHTML;
  const changed = now !== shown;
  shown = now;
  return changed;
}

const ready = document.fonts.ready.then(() => Promise.all(['400 20px "Common Sense Serif"', '600 20px "Common Sense Serif"', '400 20px "Fira Sans"', '700 20px "Fira Sans"'].map((f) => document.fonts.load(f)))).then(() => {
  const fact = stage.querySelector<HTMLElement>('[data-fact]')!;
  ruleFrom = fact.offsetTop + fact.offsetHeight + (fact.offsetParent as HTMLElement).offsetTop + 56;
  seek(0);
});

declare global { interface Window { reel: { duration: number; beats: Timed[]; ready: Promise<void>; seek: typeof seek } } }
window.reel = { duration, beats, ready, seek };

if (!new URLSearchParams(location.search).has('render')) {
  const fit = () => { stage.style.zoom = String(Math.min(innerWidth / 1080, innerHeight / 1920)); };
  addEventListener('resize', fit);
  ready.then(() => {
    fit();
    let start = 0;
    const tick = (now: number) => { start ||= now; seek(now - start); if (now - start < duration) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    stage.addEventListener('click', () => { const over = start; start = 0; if (over) requestAnimationFrame(tick); });
  });
}
