/**
 * Great Lakes data. Every plotted number is read from `research/great-lakes-waterway/data/`
 * at build time. The rules for what may be drawn are in README-article-2.md there.
 */
import { parseCsv } from '../../lib/csv';
import { VERDICTS, type Verdict } from '../../lib/test';
import candidatesCsv from '../../../research/great-lakes-waterway/data/article-2-candidates.csv?raw';
import comparablesCsv from '../../../research/great-lakes-waterway/data/article-2-comparables.csv?raw';
import studiesCsv from '../../../research/great-lakes-waterway/data/article-2-lock-studies.csv?raw';
import costsCsv from '../../../research/great-lakes-waterway/data/article-2-lock-costs.csv?raw';
import locksCsv from '../../../research/great-lakes-waterway/data/locks.csv?raw';
import tonnageCsv from '../../../research/great-lakes-waterway/data/tonnage.csv?raw';
import vesselsCsv from '../../../research/great-lakes-waterway/data/vessels.csv?raw';

type Row = Record<string, string>;
const one = (rows: Row[], test: (r: Row) => boolean, what: string): Row => {
  const found = rows.filter(test);
  if (found.length !== 1) throw new Error(`Great Lakes data: expected 1 row for ${what}, found ${found.length}`);
  return found[0]!;
};
const num = (v: string | undefined, what: string) => {
  const n = Number(v);
  if (!v || Number.isNaN(n)) throw new Error(`Great Lakes data: no number for ${what}`);
  return n;
};

/** The 9 lock sites of the Illinois Waterway, lake end first. */
export const locks = parseCsv(locksCsv)
  .filter((r) => r.waterway!.includes('Illinois Waterway'))
  .map((r) => ({
    name: r.lock!, mile: num(r.river_mile, r.lock!), year: r.year_opened!, length: num(r.chamber_length_ft, r.lock!),
    width: num(r.chamber_width_ft, r.lock!), lift: num(r.lift_ft, r.lock!),
  }))
  .sort((a, b) => b.mile - a.mile);
if (locks.length !== 9) throw new Error('Great Lakes data: expected 9 locks');

const vessels = parseCsv(vesselsCsv);
export const vessel = (start: string) => {
  const r = one(vessels, (v) => v.vessel_class!.startsWith(start), `vessel ${start}`);
  return { length: num(r.length_ft, start), beam: num(r.beam_ft, start), draft: r.draft_ft ? Number(r.draft_ft) : undefined };
};

const tonnage = parseCsv(tonnageCsv);
/** Millions, in the unit of the source, for a span of years with no gap, or for single years. */
export const series = (system: string, from: number, to = from) => {
  const rows = tonnage.filter((r) => r.system === system && Number(r.year) >= from && Number(r.year) <= to);
  if (rows.length !== to - from + 1) throw new Error(`Great Lakes data: ${system} ${from}-${to} has a gap`);
  return rows.map((r) => ({ x: Number(r.year), y: num(r.short_tons, system) / 1e6 }));
};

export const comparables = parseCsv(comparablesCsv).map((r) => ({
  name: r.project!, opened: r.opened!, measure: r.measure!, expected: num(r.expected, r.project!), actual: num(r.actual, r.project!), basis: r.actual_basis!,
}));
/** Published results on the longer barge locks, in date order. */
export const lockStudies = parseCsv(studiesCsv).map((r) => ({ year: r.year!, source: r.source!, finding: r.finding!, points: r.points!, cite: r.cites! }));
export const costs = parseCsv(costsCsv).map((r) => ({
  name: r.lock!, river: r.river!, status: r.status!, startYear: r.authorized_year!, endYear: r.latest_year!,
  start: num(r.authorized_usd, r.lock!) / 1e9, end: num(r.latest_usd, r.lock!) / 1e9,
}));

const verdict = (v: string | undefined, what: string): Verdict => {
  if (!VERDICTS.includes(v as Verdict)) throw new Error(`Great Lakes data: bad verdict "${v}" for ${what}`);
  return v as Verdict;
};
export const candidates = parseCsv(candidatesCsv).map((r) => ({
  letter: r.letter!, name: r.candidate!, reason: r.reason!, cite: r.cites!,
  verdicts: Object.fromEntries(['defect', 'fix', 'prior-art', 'cost', 'payback', 'risk', 'means'].map((k) => [k, verdict(r[k], `${r.letter} ${k}`)])) as Record<string, Verdict>,
}));
/** The ideas with no failed point. The article's text names them, so a change here must be a change there. */
export const survivors = candidates.filter((c) => !Object.values(c.verdicts).includes('not met'));
if (candidates.length !== 11 || survivors.map((c) => c.letter).join('') !== 'AEFK') throw new Error('Great Lakes data: the ideas that survive have changed. Rewrite the end of "11 ideas, tested" to match');
