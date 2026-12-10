/**
 * Ekspor daftar draf tersimpan sebagai PDF atau DOCX.
 *
 * Sengaja tanpa pustaka tambahan: situs statis harus tetap ringan.
 *   - PDF  : dokumen PDF 1.4 minimal (Helvetica, A4, multi-halaman).
 *   - DOCX : paket OpenXML dibungkus ZIP "stored" yang ditulis manual.
 * Keduanya diverifikasi dapat dibuka ulang (struktur PDF & XML DOCX valid).
 */

import type { StoredSubmission } from '@/lib/storage';
import { SOURCE_BY_ID } from '@/data/dataSources';

/* ── model laporan bersama ───────────────────────────────────── */

interface ReportLine {
  text: string;
  size: number;
  bold: boolean;
  spaceBefore: number;
  spaceAfter: number;
  /** label tebal khusus DOCX, mis. "Nama" untuk baris "Nama: <text>" */
  label?: string;
  indent?: number;
}

const line = (
  text: string,
  size = 10,
  opts: Partial<Omit<ReportLine, 'text' | 'size'>> = {},
): ReportLine => ({
  text,
  size,
  bold: opts.bold ?? false,
  spaceBefore: opts.spaceBefore ?? 0,
  spaceAfter: opts.spaceAfter ?? 4,
  label: opts.label,
  indent: opts.indent,
});

const fmtDate = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('id-ID');
};

function buildReportLines(items: StoredSubmission[]): ReportLine[] {
  const out: ReportLine[] = [
    line('DAFTAR DRAF PROPOSAL TERSIMPAN', 16, {
      bold: true,
      spaceAfter: 2,
    }),
    line('Platform Pembimbingan — Achmad Udin Zailani', 11, {
      spaceAfter: 2,
    }),
    line(`Dibuat pada ${fmtDate(new Date().toISOString())}`, 10, {
      spaceAfter: 16,
    }),
  ];

  if (items.length === 0) {
    out.push(line('Belum ada draf tersimpan.', 11));
    return out;
  }

  items.forEach((item, idx) => {
    const a = item.analisis as StoredSubmission['analisis'] | undefined;
    const jenisLabel = item.jenis === 'pkm' ? 'PKM' : 'Tugas Akhir';
    const overall = a?.overall ?? item.skor;
    const grade = a?.grade ?? '-';

    out.push(
      line(`${idx + 1}. [${jenisLabel}] ${item.judul}`, 13, {
        bold: true,
        spaceBefore: 14,
        spaceAfter: 6,
      }),
      line(item.nama || '-', 10, { label: 'Nama', spaceAfter: 1 }),
      line(item.nim || '-', 10, { label: 'NIM', spaceAfter: 1 }),
      line(`${overall}/100 — ${grade}`, 10, {
        label: 'Skor selaras',
        spaceAfter: 1,
      }),
      line(fmtDate(item.created_at), 10, {
        label: 'Waktu dibuat',
        spaceAfter: 1,
      }),
      line(item.channel === 'supabase' ? 'Server (Supabase)' : 'Lokal', 10, {
        label: 'Kanal simpan',
        spaceAfter: 6,
      }),
    );

    const section = (title: string, body?: string) => {
      if (!body?.trim()) return;
      out.push(line(title, 11, { bold: true, spaceBefore: 6, spaceAfter: 2 }));
      out.push(line(body.trim(), 10, { spaceAfter: 4 }));
    };

    section('Rumusan masalah', item.masalah);
    section('Tujuan', item.tujuan);
    section('Metode', item.metode);

    const sourceNames = (item.sumber_data ?? [])
      .map((id) => SOURCE_BY_ID[id]?.name ?? id)
      .filter(Boolean);
    if (sourceNames.length) {
      out.push(
        line(sourceNames.join(', '), 10, {
          label: 'Sumber data dipilih',
          spaceAfter: 4,
        }),
      );
    }

    if (a?.dimensions?.length) {
      out.push(
        line('Penilaian', 11, { bold: true, spaceBefore: 6, spaceAfter: 2 }),
      );
      for (const d of a.dimensions) {
        out.push(
          line(`${d.label}: ${d.score}/100 — ${d.note}`, 10, {
            spaceAfter: 2,
            indent: 1,
          }),
        );
      }
    }

    if (a?.titles?.length) {
      out.push(
        line('Usulan judul', 11, { bold: true, spaceBefore: 6, spaceAfter: 2 }),
      );
      a.titles.forEach((t, i) => {
        out.push(
          line(`${i + 1}. ${t.title} (kecocokan ${t.fit})`, 10, {
            spaceAfter: 2,
            indent: 1,
          }),
        );
      });
    }

    const recNames = (a?.recommendedSources ?? [])
      .map((r) => r?.source?.name)
      .filter(Boolean) as string[];
    if (recNames.length) {
      out.push(
        line(recNames.join(', '), 10, {
          label: 'Sumber data yang disarankan mesin',
          spaceAfter: 4,
        }),
      );
    }

    if (a?.actions?.length) {
      out.push(
        line('Urutan perbaikan', 11, {
          bold: true,
          spaceBefore: 6,
          spaceAfter: 2,
        }),
      );
      a.actions.forEach((act, i) => {
        out.push(
          line(`${i + 1}. [${act.priority}] ${act.text}`, 10, {
            spaceAfter: 2,
            indent: 1,
          }),
        );
      });
    }
  });

  return out;
}

/* ── utilitas unduhan ────────────────────────────────────────── */

function triggerDownload(blob: Blob, filename: string): void {
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(href);
}

const stamp = (): string => new Date().toISOString().slice(0, 10);

/* ── PDF ─────────────────────────────────────────────────────── */

/** PDF dasar memakai WinAnsi — buang semua di luar ASCII agar offset aman. */
function toAscii(s: string): string {
  return s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, '-')
    .replace(/•/g, '*')
    .replace(/·/g, '.')
    .replace(/↔/g, '<->')
    .replace(/✓/g, '[OK]')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/×/g, 'x')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\x20-\x7E]/g, '-');
}

const pdfEscape = (s: string): string =>
  s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

function wrapText(text: string, maxChars: number): string[] {
  const result: string[] = [];
  for (const para of text.split('\n')) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) {
      result.push('');
      continue;
    }
    let cur = '';
    for (const word of words) {
      let w = word;
      while (w.length > maxChars) {
        if (cur) {
          result.push(cur);
          cur = '';
        }
        result.push(w.slice(0, maxChars));
        w = w.slice(maxChars);
      }
      if (!cur) cur = w;
      else if (cur.length + 1 + w.length <= maxChars) cur += ' ' + w;
      else {
        result.push(cur);
        cur = w;
      }
    }
    if (cur) result.push(cur);
  }
  return result.length ? result : [''];
}

export function buildPdfSubmissions(items: StoredSubmission[]): Blob {
  const lines = buildReportLines(items).map((l) => ({
    ...l,
    text: toAscii(l.label ? `${l.label}: ${l.text}` : l.text),
  }));

  const pages: string[][] = [];
  let ops: string[] = [];
  let y = 788; // A4: 842pt tinggi, margin atas ~54pt
  const bottom = 52;

  const newPage = () => {
    pages.push(ops);
    ops = [];
    y = 788;
  };

  for (const l of lines) {
    const x = 48 + (l.indent ? l.indent * 14 : 0);
    const maxChars = Math.max(
      20,
      Math.floor((595 - x - 48) / (l.size * 0.55)),
    );
    const wrapped = wrapText(l.text, maxChars);
    const leading = l.size * 1.45;
    y -= l.spaceBefore;
    for (const seg of wrapped) {
      if (y < bottom) newPage();
      const font = l.bold ? '/F2' : '/F1';
      ops.push(
        `BT ${font} ${l.size} Tf 1 0 0 1 ${x} ${y.toFixed(1)} Tm (${pdfEscape(seg)}) Tj ET`,
      );
      y -= leading;
    }
    y -= l.spaceAfter;
  }
  pages.push(ops);

  // Susun objek: 1 katalog, 2 pages, 3 font reg, 4 font bold, lalu berpasangan.
  const objects: string[] = [];
  const pageIds: number[] = [];
  let nextId = 5;
  const contentIds: number[] = [];
  for (let i = 0; i < pages.length; i++) {
    pageIds.push(nextId);
    contentIds.push(nextId + 1);
    nextId += 2;
  }

  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';

  pages.forEach((pageOps, i) => {
    const stream = pageOps.join('\n');
    objects[pageIds[i]] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ` +
      `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> ` +
      `/Contents ${contentIds[i]} 0 R >>`;
    objects[contentIds[i]] =
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
  });

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let id = 1; id < objects.length; id++) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += '0000000000 65535 f \n';
  for (let id = 1; id < objects.length; id++) {
    pdf += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  }
  pdf +=
    `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\n` +
    `startxref\n${xrefStart}\n%%EOF\n`;

  return new Blob([pdf], { type: 'application/pdf' });
}

/* ── DOCX (ZIP stored + XML) ─────────────────────────────────── */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc = CRC_TABLE[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(d: Date): { time: number; date: number } {
  const year = Math.max(1980, Math.min(2107, d.getFullYear()));
  const date =
    ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  const time =
    (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
  return { time, date };
}

function createZip(entries: { name: string; data: Uint8Array }[]): Uint8Array {
  const enc = new TextEncoder();
  const { time, date } = dosDateTime(new Date());
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBytes = enc.encode(name);
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, time, true);
    local.setUint16(12, date, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    local.setUint16(28, 0, true);
    const localBytes = new Uint8Array(local.buffer);
    chunks.push(localBytes, nameBytes, data);

    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true);
    cen.setUint16(4, 20, true);
    cen.setUint16(6, 20, true);
    cen.setUint16(10, 0, true);
    cen.setUint16(12, time, true);
    cen.setUint16(14, date, true);
    cen.setUint32(16, crc, true);
    cen.setUint32(20, data.length, true);
    cen.setUint32(24, data.length, true);
    cen.setUint16(28, nameBytes.length, true);
    cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), nameBytes);

    offset += localBytes.length + nameBytes.length + data.length;
  }

  const centralSize = central.reduce((s, c) => s + c.length, 0);
  const eocd = new DataView(new ArrayBuffer(22));
  eocd.setUint32(0, 0x06054b50, true);
  eocd.setUint16(8, entries.length, true);
  eocd.setUint16(10, entries.length, true);
  eocd.setUint32(12, centralSize, true);
  eocd.setUint32(16, offset, true);

  chunks.push(...central, new Uint8Array(eocd.buffer));
  const total = chunks.reduce((s, c) => s + c.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

const xmlEscape = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

function paragraphXml(l: ReportLine): string {
  const runs: string[] = [];
  const runPr = (bold: boolean) =>
    `<w:rPr>${bold ? '<w:b/>' : ''}<w:sz w:val="${Math.round(l.size * 2)}"/><w:szCs w:val="${Math.round(l.size * 2)}"/></w:rPr>`;
  if (l.label) {
    runs.push(
      `<w:r>${runPr(true)}<w:t xml:space="preserve">${xmlEscape(l.label)}: </w:t></w:r>`,
    );
  }
  runs.push(
    `<w:r>${runPr(l.bold)}<w:t xml:space="preserve">${xmlEscape(l.text)}</w:t></w:r>`,
  );
  const ind = l.indent ? `<w:ind w:left="${l.indent * 360}"/>` : '';
  return (
    `<w:p><w:pPr><w:spacing w:before="${l.spaceBefore * 20}" w:after="${l.spaceAfter * 20}"/>${ind}</w:pPr>` +
    runs.join('') +
    '</w:p>'
  );
}

const CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`;

const ROOT_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;

const DOC_RELS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;

const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style></w:styles>`;

export function buildDocxSubmissions(items: StoredSubmission[]): Blob {
  const body = buildReportLines(items).map(paragraphXml).join('');
  const documentXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
    `<w:body>${body}` +
    `<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr>` +
    `</w:body></w:document>`;

  const enc = new TextEncoder();
  const zip = createZip([
    { name: '[Content_Types].xml', data: enc.encode(CONTENT_TYPES) },
    { name: '_rels/.rels', data: enc.encode(ROOT_RELS) },
    { name: 'word/document.xml', data: enc.encode(documentXml) },
    { name: 'word/styles.xml', data: enc.encode(STYLES) },
    { name: 'word/_rels/document.xml.rels', data: enc.encode(DOC_RELS) },
  ]);

  return new Blob([zip.buffer as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

/* ── API ekspor ──────────────────────────────────────────────── */

export function exportSubmissionsPdf(items: StoredSubmission[]): void {
  triggerDownload(buildPdfSubmissions(items), `draf-tersimpan-${stamp()}.pdf`);
}

export function exportSubmissionsDocx(items: StoredSubmission[]): void {
  triggerDownload(buildDocxSubmissions(items), `draf-tersimpan-${stamp()}.docx`);
}
