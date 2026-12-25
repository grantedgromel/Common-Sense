/** Shared math and text helpers for the chart kit. No DOM, no client code. */
import { formatLocale } from 'd3-format';

/** d3-format with a plain hyphen for negatives. The site ships no Unicode minus. */
const locale = formatLocale({
  decimal: '.', thousands: ',', grouping: [3], currency: ['$', ''], minus: '-',
});
export const format = locale.format;

export const count = format(',');
export const digits = (n: number) => format(`,.${n}f`);
/** Percentages arrive as whole numbers: 47 becomes 47%. */
export const percent = (v: number) => `${format(',.3~f')(v)}%`;

export const pct = (v: number) => `${Math.round(v * 1000) / 1000}%`;

/** Average Fira Sans advance widths in em, by character class. */
function advance(ch: string): number {
  if (/[ijl.,:;'|!]/.test(ch)) return 0.27;
  if (/[ftr()\-/ ]/.test(ch)) return 0.35;
  if (/[mwMW%]/.test(ch)) return 0.84;
  if (/[A-Z]/.test(ch)) return 0.63;
  return 0.56;
}
export function textWidth(text: string, size = 13, bold = false): number {
  let w = 0;
  for (const ch of text) w += advance(ch);
  return w * size * (bold ? 1.06 : 1);
}

/** Greedy wrap to a pixel width. SVG text does not wrap by itself. */
export function wrap(text: string, max: number, size = 13, bold = false): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, size, bold) > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Push labels apart to a minimum gap while keeping their order. */
export function spread(ys: number[], gap: number, min: number, max: number): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  for (let k = 0; k < order.length; k++) {
    const floor = k ? order[k - 1]!.y + gap : min;
    order[k]!.y = Math.max(order[k]!.y, floor);
  }
  let ceil = max;
  for (let k = order.length - 1; k >= 0; k--) {
    order[k]!.y = Math.min(order[k]!.y, ceil);
    ceil = order[k]!.y - gap;
  }
  const out: number[] = [];
  for (const o of order) out[o.i] = o.y;
  return out;
}

/**
 * Place labels of different heights as near as possible to where they want to be,
 * in order and without overlap. `want` and the result are top edges. A crowded
 * group is centered on its marks, so its leaders fan both ways and stay short.
 */
export function settle(items: { want: number; h: number }[], gap: number, min = 0): number[] {
  // Take the heights out, and the task is to find the nearest rising sequence.
  const offset: number[] = [];
  items.reduce((sum, it, i) => ((offset[i] = sum), sum + it.h + gap), 0);
  const blocks: { sum: number; n: number }[] = [];
  items.forEach((it, i) => {
    blocks.push({ sum: it.want - offset[i]!, n: 1 });
    for (let b = blocks.length - 1; b > 0 && blocks[b - 1]!.sum / blocks[b - 1]!.n > blocks[b]!.sum / blocks[b]!.n; b--) {
      const last = blocks.pop()!;
      blocks[b - 1] = { sum: blocks[b - 1]!.sum + last.sum, n: blocks[b - 1]!.n + last.n };
    }
  });
  return blocks.flatMap((b) => Array<number>(b.n).fill(Math.max(min, b.sum / b.n))).map((v, i) => v + offset[i]!);
}

export interface TipRow { label: string; value: string; color?: string }
/** Serialized onto marks as data-tip and read by scripts/enhance.ts. */
export const tip = (title: string, rows: TipRow[]) => JSON.stringify({ title, rows });

export interface TableColumn { key: string; label: string; align?: 'left' | 'right'; /** Cells hold source ids, shown as numbered links. */ cites?: boolean; /** The column of row headers. Default: the first. */ header?: boolean; /** Key of a second, quieter line in the same cell. */ detail?: string; /** Key of the source ids printed after that line. */ detailCite?: string }
export type TableRow = Record<string, string | number>;
export interface TableData { columns: TableColumn[]; rows: TableRow[] }

/** The part of the props every chart shares. The chart passes them to Figure. */
export interface FigureProps {
  /** Stable anchor. Defaults to a slug of the title. */
  id?: string;
  /** The finding, as a sentence. No final period needed. */
  title: string;
  /** Unit, basis and period. */
  subtitle?: string;
  /** Plain-text source line, without the word "Source". */
  source: string;
  /** Source ids from the article, for a numbered link beside the source line. */
  cite?: string;
  note?: string;
  /** Source ids for a claim made only in the note. */
  noteCite?: string;
  /** Spoken summary of the shape of the data. Defaults to the title. */
  alt?: string;
}

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '');

export function figureProps<T extends FigureProps>(p: T): FigureProps {
  const { id, title, subtitle, source, cite, note, noteCite, alt } = p;
  return { id: id ?? slugify(title), title, subtitle, source, cite, note, noteCite, alt };
}
