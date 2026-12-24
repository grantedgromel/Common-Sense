/** Reads a CSV from `research/` at build time. Quoted fields may hold commas, quotes and line breaks. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [], field = '', quoted = false;
  const endField = () => { row.push(field); field = ''; };
  const endRow = () => { endField(); if (row.length > 1 || row[0]) rows.push(row); row = []; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') endField();
    else if (c === '\n') endRow();
    else if (c !== '\r') field += c;
  }
  if (field || row.length) endRow();
  const [head = [], ...body] = rows;
  return body.map((r, i) => {
    if (r.length !== head.length) throw new Error(`CSV row ${i + 2} has ${r.length} fields, expected ${head.length}`);
    return Object.fromEntries(head.map((h, k) => [h, r[k]!]));
  });
}
