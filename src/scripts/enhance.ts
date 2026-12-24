/**
 * Progressive enhancement, all optional. Without it every chart is finished,
 * labelled and backed by a table, and the contents list is a plain list.
 */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/* Draw once, when a third of the chart is on screen. */
const figures = [...document.querySelectorAll<HTMLElement>('[data-figure]')];
if (!reduced.matches && 'IntersectionObserver' in window) {
  const show = (el: Element) => {
    el.classList.remove('will-draw');
    el.classList.add('is-drawing');
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        // A chart taller than the screen may never be a third visible by its own height.
        const seen = e.intersectionRatio >= 0.33 || e.intersectionRect.height >= innerHeight * 0.33;
        if (!e.isIntersecting || !seen) continue;
        io.unobserve(e.target);
        show(e.target.closest('[data-figure]')!);
      }
    },
    { threshold: [0, 0.1, 0.2, 0.33] },
  );
  for (const f of figures) {
    const plot = f.querySelector('.fig__plot');
    if (!plot) continue;
    f.classList.add('will-draw');
    io.observe(plot);
  }
  addEventListener('beforeprint', () => figures.forEach(show));
}

/* Values on hover, on tap and from the keyboard. */
interface Tip { title: string; rows: { label: string; value: string; color?: string }[] }
const el = (tag: string, cls: string, text = '') => {
  const n = document.createElement(tag);
  n.className = cls;
  n.textContent = text;
  return n;
};

for (const plot of document.querySelectorAll<HTMLElement>('[data-plot]')) {
  const marks = [...plot.querySelectorAll<SVGGElement>('[data-tip]')];
  if (!marks.length) continue;
  const box = el('div', 'tip');
  box.setAttribute('role', 'status');
  box.hidden = true;
  plot.append(box);
  let index = -1;

  const hide = () => {
    marks[index]?.classList.remove('is-active');
    index = -1;
    box.hidden = true;
  };
  const show = (i: number) => {
    if (i === index) return;
    marks[index]?.classList.remove('is-active');
    index = i;
    const mark = marks[i]!;
    mark.classList.add('is-active');
    const data = JSON.parse(mark.dataset.tip!) as Tip;
    box.replaceChildren(el('span', 'tip__title', data.title));
    for (const r of data.rows) {
      const row = el('span', 'tip__row');
      if (r.color) {
        const key = el('span', 'key key--line');
        key.style.background = r.color;
        row.append(key);
      }
      if (r.value) row.append(el('strong', '', r.value));
      row.append(el('span', '', r.label));
      box.append(row);
    }
    box.hidden = false;
    const p = plot.getBoundingClientRect();
    const target = mark.querySelector('.cursor__line, .bar, .seg, .rung, .event, .span, .scale__box') ?? mark;
    const m = target.getBoundingClientRect();
    const left = m.left + m.width / 2 - p.left - box.offsetWidth / 2;
    // On a line chart the readout stands beside the cursor, so it does not cover the point.
    const column = mark.classList.contains('mark--column');
    const x = m.left - p.left;
    const beside = x + 14 + box.offsetWidth > p.width ? x - 14 - box.offsetWidth : x + 14;
    box.style.left = `${Math.max(0, Math.min(column ? beside : left, p.width - box.offsetWidth))}px`;
    const above = m.top - p.top - box.offsetHeight - 10;
    box.style.top = `${column ? 0 : above > -60 ? above : m.bottom - p.top + 10}px`;
  };

  plot.addEventListener('pointermove', (e) => {
    const hit = (e.target as Element).closest<SVGGElement>('[data-tip]');
    if (hit) show(marks.indexOf(hit));
  });
  plot.addEventListener('pointerdown', (e) => {
    const hit = (e.target as Element).closest<SVGGElement>('[data-tip]');
    if (hit) show(marks.indexOf(hit));
  });
  plot.addEventListener('pointerleave', hide);

  // 1 tab stop per chart. Arrow keys step through its marks.
  plot.tabIndex = 0;
  plot.setAttribute('aria-label', `${plot.getAttribute('aria-label')!.replace(/\.$/, '')}. Use the arrow keys to read the values.`);
  plot.addEventListener('focus', () => plot.matches(':focus-visible') && show(0));
  plot.addEventListener('blur', hide);
  plot.addEventListener('keydown', (e) => {
    if (e.target !== plot) return; // A source link inside the plot keeps its own keys.
    const last = marks.length - 1;
    const next = {
      ArrowRight: Math.min(last, index + 1), ArrowDown: Math.min(last, index + 1),
      ArrowLeft: Math.max(0, index - 1), ArrowUp: Math.max(0, index - 1), Home: 0, End: last,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      show(next);
    } else if (e.key === 'Escape') hide();
  });
}

/* A source can be cited inside a closed table. The way back to it opens the table. */
document.querySelector('.sources')?.addEventListener('click', (e) => {
  const hash = (e.target as Element).closest<HTMLAnchorElement>('.sources__back a')?.hash;
  const shut = hash && document.getElementById(hash.slice(1))?.closest('details');
  if (shut) shut.open = true;
});

/* Reorder the dashboard. The tiles move in the document, so reading and tab order follow. */
const order = document.querySelector<HTMLSelectElement>('[data-order]');
const board = document.querySelector('.board');
if (order && board) {
  const tiles = [...board.querySelectorAll<HTMLElement>('.tile')];
  const by: Record<string, (a: DOMStringMap, b: DOMStringMap) => number> = {
    state: () => 0, // The order they were built in.
    age: (a, b) => Number(a.since ?? 9999) - Number(b.since ?? 9999),
    met: (a, b) => Number(b.met) - Number(a.met) || Number(b.partly) - Number(a.partly),
    subject: (a, b) => a.subject!.localeCompare(b.subject!, 'en'),
  };
  const sort = () => board.append(...[...tiles].sort((a, b) => by[order.value]!(a.dataset, b.dataset)));
  order.addEventListener('change', sort);
  // A browser can put the last choice back when the reader returns to the page.
  addEventListener('pageshow', sort);
}

/* The contents list is a rail on wide screens, so it has to be open there. */
const rail = matchMedia('(min-width: 1200px)');
rail.addEventListener('change', () => {
  for (const d of document.querySelectorAll<HTMLDetailsElement>('[data-contents] details')) d.open = rail.matches;
});

/* Mark the section being read in the contents list. */
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-contents] a')];
if (links.length) {
  const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let queued = false;
  const update = () => {
    queued = false;
    let current = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < innerHeight * 0.35) current = i; });
    links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
  };
  // On scroll and not by observer: a jump can pass a heading without its ever being on screen.
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}
