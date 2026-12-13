/**
 * Dukungan Scopus AI untuk Pembimbingan.
 *
 * Alur: judul terpilih -> prompt siap-tempel untuk Scopus AI (akun institusi
 * pemilik) -> draf Scopus AI ditempel kembali ke draf proposal; referensi
 * diekspor dari Scopus sebagai CSV lalu diimpor di sini menjadi sitasi
 * dalam teks dan Daftar Pustaka.
 */

export interface ScopusRef {
  authors: string;
  title: string;
  year: string;
  source: string;
  doi: string;
  citedBy: string;
}

export interface ScopusPromptInput {
  title: string;
  ide: string;
  jenisLabel: string;
  locale: string;
}

export function buildScopusPrompt({ title, ide, jenisLabel, locale }: ScopusPromptInput): string {
  const gapWord = locale === 'en' ? 'research gap' : locale === 'ms' ? 'jurang penyelidikan' : 'celah penelitian';
  return [
    `Proposal topic (${jenisLabel}): ${title}`,
    ide.trim() ? `Student idea: ${ide.trim()}` : '',
    '',
    'Using ONLY Scopus-indexed publications you retrieve, help me draft:',
    '1) A ranked list of the most relevant references (Author, Year — Title — Journal — DOI). Prefer Q1/Q2 journals from the last 10 years.',
    `2) Draft paragraphs I can adapt for the background and the ${gapWord}, with in-text citations in the form (Author, Year) tied to specific claims.`,
    '3) One concise research-gap statement and 3 specific research questions implied by the literature.',
    'Do not invent references or DOIs. If evidence is thin, say so explicitly.',
  ].filter(Boolean).join('\n');
}

/** Parser CSV sederhana yang menghormati tanda kutip (RFC 4180 dasar). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cell += '"'; i++; }
        else inQuotes = false;
      } else cell += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell); cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

const norm = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

function colIndex(headers: string[], candidates: string[]): number {
  const normed = headers.map(norm);
  for (const cand of candidates) {
    const idx = normed.indexOf(norm(cand));
    if (idx >= 0) return idx;
  }
  return -1;
}

/** Parse ekspor CSV Scopus (dan varian umum) menjadi daftar referensi. */
export function parseScopusCsv(text: string): ScopusRef[] {
  const rows = parseCsv(text).filter((r) => r.some((c) => c.trim() !== ''));
  if (rows.length < 2) return [];
  const headers = rows[0];
  const idxTitle = colIndex(headers, ['Title', 'Article title', 'Document title']);
  const idxAuthors = colIndex(headers, ['Authors', 'Author', 'Authors(s)']);
  const idxYear = colIndex(headers, ['Year', 'Publication year', 'Date']);
  const idxSource = colIndex(headers, ['Source title', 'Journal', 'Publication', 'Source']);
  const idxDoi = colIndex(headers, ['DOI']);
  const idxCited = colIndex(headers, ['Cited by', 'Times cited', 'Citations']);

  const hasHeader = idxTitle >= 0 || idxAuthors >= 0;
  const dataRows = hasHeader ? rows.slice(1) : rows;

  const refs: ScopusRef[] = [];
  for (const r of dataRows) {
    const get = (idx: number, fallback: number) =>
      (idx >= 0 ? r[idx] ?? '' : r[fallback] ?? '').trim();
    const ref: ScopusRef = hasHeader
      ? {
          authors: get(idxAuthors, 0),
          title: get(idxTitle, 1),
          year: get(idxYear, 2),
          source: get(idxSource, 3),
          doi: get(idxDoi, 4).replace(/^https?:\/\/(dx\.)?doi\.org\//, ''),
          citedBy: get(idxCited, 5),
        }
      : {
          authors: (r[0] ?? '').trim(),
          title: (r[1] ?? '').trim(),
          year: (r[2] ?? '').trim(),
          source: (r[3] ?? '').trim(),
          doi: (r[4] ?? '').trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, ''),
          citedBy: (r[5] ?? '').trim(),
        };
    if (ref.title || ref.authors) refs.push(ref);
  }
  return refs;
}

export function formatRef(r: ScopusRef): string {
  const parts: string[] = [];
  if (r.authors) parts.push(r.authors.endsWith('.') ? r.authors : `${r.authors}.`);
  if (r.year) parts.push(`(${r.year}).`);
  if (r.title) parts.push(r.title.endsWith('.') ? r.title : `${r.title}.`);
  if (r.source) parts.push(r.source.endsWith('.') ? r.source : `${r.source}.`);
  if (r.doi) parts.push(`https://doi.org/${r.doi}`);
  return parts.join(' ');
}

/** Label sitasi dalam teks, mis. (Smith, 2023) dari penulis pertama. */
export function citeLabel(r: ScopusRef): string {
  const first = (r.authors || '').split(';')[0].split(',')[0].trim();
  const surname = first ? first.split(/\s+/).pop() ?? first : 'Anon.';
  const clean = surname.replace(/[^A-Za-zÀ-ÿ'-]/g, '') || 'Anon.';
  return r.year ? `(${clean}, ${r.year})` : `(${clean})`;
}
