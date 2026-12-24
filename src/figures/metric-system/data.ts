/**
 * Article I data. Every plotted number is read from `research/metric-system/data/`
 * at build time. Wording for labels is written in the figures; values are not.
 * Each lookup stops the build when its row is missing, so a figure cannot drift
 * from the file in silence.
 */
import { parseCsv } from '../../lib/csv';
import dosingCsv from '../../../research/metric-system/data/dosing-studies.csv?raw';
import estimatesCsv from '../../../research/metric-system/data/cost-estimates.csv?raw';
import laddersCsv from '../../../research/metric-system/data/unit-ladders.csv?raw';
import pollsCsv from '../../../research/metric-system/data/polls.csv?raw';
import sectorsCsv from '../../../research/metric-system/data/sector-status.csv?raw';
import timelineCsv from '../../../research/metric-system/data/article-1-log.csv?raw';

type Row = Record<string, string>;
const one = (rows: Row[], test: (r: Row) => boolean, what: string): Row => {
  const found = rows.filter(test);
  if (found.length !== 1) throw new Error(`Article I data: expected 1 row for ${what}, found ${found.length}`);
  return found[0]!;
};

/** Unit ladders. `skip` names rungs left out; the factors across a skipped rung are multiplied. */
const ladderRows = parseCsv(laddersCsv);
export function ladder(system: 'US customary' | 'metric', quantity: string, skip: string[] = []) {
  const rows = ladderRows.filter((r) => r.system!.startsWith(system) && r.quantity === quantity && r.factor);
  if (!rows.length) throw new Error(`Article I data: no ladder for ${system}, ${quantity}`);
  const factors: number[] = [];
  let carry = 1;
  for (const r of rows) {
    carry *= Number(r.factor);
    if (skip.includes(r.to_unit!)) continue;
    factors.push(carry);
    carry = 1;
  }
  return factors;
}
const fullFactors = ladderRows.filter((r) => r.system === 'US customary' && r.factor).map((r) => Number(r.factor));
export const fullCustomary = { steps: fullFactors.length, multipliers: new Set(fullFactors).size };

/** The log. Dates place the marks; `when` is what the reader sees. */
export const log = parseCsv(timelineCsv).map((r) => {
  const [y, m = '7', d = '1'] = r.date!.split('-');
  if (r.side !== 'toward' && r.side !== 'away') throw new Error(`Article I data: ${r.date} has no side`);
  return { at: Number(y) + (Number(m) - 1) / 12 + (Number(d) - 1) / 365, when: r.when!, side: r.side as 'toward' | 'away', label: r.event!, detail: r.office!, cite: r.cite! };
});

const sectors = parseCsv(sectorsCsv);
export const sector = (name: string) => one(sectors, (s) => s.sector === name, `sector ${name}`).status as 'metric' | 'dual' | 'customary';

const estimates = parseCsv(estimatesCsv);
export const estimate = (entry: string) => {
  const r = one(estimates, (s) => s.entry === entry, `estimate ${entry}`);
  return { year: r.year!, low: Number(r.low_usd), high: Number(r.high_usd) };
};

const studies = parseCsv(dosingCsv);
export const study = (key: string) => {
  const r = one(studies, (s) => s.key === key, `study ${key}`);
  return { value: Number(r.odds_ratio), low: Number(r.ci_low), high: Number(r.ci_high), n: Number(r.parents), year: r.year! };
};

const polls = parseCsv(pollsCsv);
export const poll = (pollster: string, dates: string, option: string, group = 'total', question = '') =>
  Number(one(polls, (r) => r.pollster!.startsWith(pollster) && r.field_dates!.startsWith(dates) && r.option === option && r.group === group && r.question!.includes(question), `poll ${pollster} ${dates}, ${option}, ${group}`).percent);
