export interface Source {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url?: string;
  /** Short form for the margin. Defaults to publisher and date. */
  short?: string;
  /** What was read and how, when the reader needs to know. */
  note?: string;
}

/**
 * Collects citations while a page renders. A source has one number, its place
 * in the article's `sources` list, however often it is cited. Each mark gets its
 * own id so the source list can link back to every place it is used.
 */
export class Citations {
  readonly marks = new Map<string, string[]>();
  constructor(readonly sources: Source[]) {}

  cite(id: string, where: string) {
    const index = this.sources.findIndex((s) => s.id === id);
    if (index < 0) {
      throw new Error(`Unknown source "${id}" in ${where}. Add it to \`sources\` in the article's frontmatter.`);
    }
    const marks = this.marks.get(id) ?? [];
    const n = index + 1;
    const markId = `cite-${n}-${marks.length + 1}`;
    marks.push(markId);
    this.marks.set(id, marks);
    return { n, markId, source: this.sources[index]! };
  }
}

export const parseIds = (s: string) => s.split(/[\s,]+/).filter(Boolean);
