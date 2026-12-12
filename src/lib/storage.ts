/**
 * Penyimpanan draft proposal.
 *
 * Dua jalur:
 *   1. Supabase (utama) — butuh VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY.
 *   2. localStorage (cadangan) — selalu tersedia, dipakai bila Supabase belum
 *      dikonfigurasi atau koneksi gagal. Data tetap bisa diunduh/dikirim.
 *
 * Prinsip: platform tidak pernah gagal total hanya karena backend belum siap.
 */

import type { Analysis, Jenis } from '@/lib/engine';

const URL_KEY = 'VITE_SUPABASE_URL';
const KEY_KEY = 'VITE_SUPABASE_ANON_KEY';

const url = (import.meta.env[URL_KEY] as string | undefined)?.trim();
const anon = (import.meta.env[KEY_KEY] as string | undefined)?.trim();

/** True hanya bila kedua variabel lingkungan terisi. */
export const supabaseEnabled = Boolean(url && anon);

type SupabaseClient = import('@supabase/supabase-js').SupabaseClient;

let clientPromise: Promise<SupabaseClient | null> | null = null;

/**
 * Impor Supabase secara dinamis — pustaka hanya dimuat saat benar-benar
 * dikonfigurasi, sehingga bundel statis tetap ringan.
 */
function getClient(): Promise<SupabaseClient | null> {
  if (!supabaseEnabled || !url || !anon) return Promise.resolve(null);
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js')
      .then(({ createClient }) =>
        createClient(url, anon, { auth: { persistSession: false } }),
      )
      .catch(() => null);
  }
  return clientPromise;
}

export interface StoredSubmission {
  id: string;
  jenis: Jenis;
  nama: string;
  nim: string;
  judul: string;
  masalah: string;
  tujuan: string;
  metode: string;
  sumber_data: string[];
  skor: number;
  ringkasan: string;
  /** salinan analisis agar tidak hilang bila logika skor berubah */
  analisis: Analysis;
  created_at: string;
  channel: 'supabase' | 'lokal';
}

export type SaveResult =
  | { ok: true; channel: 'supabase' | 'lokal'; id: string }
  | { ok: false; error: string };

const LOCAL_KEY = 'pembimbingan.submissions.v1';

function readLocal(): StoredSubmission[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredSubmission[]) : [];
  } catch {
    return [];
  }
}

function writeLocal(items: StoredSubmission[]): void {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch {
    /* kuota penuh — abaikan, data lama tetap ada */
  }
}

const uuid = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `sub-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

/** Simpan draft. Supabase dulu, jatuh ke lokal bila gagal. */
export async function saveSubmission(
  input: Omit<StoredSubmission, 'id' | 'created_at' | 'channel'>,
): Promise<SaveResult> {
  const id = uuid();
  const created_at = new Date().toISOString();

  const client = await getClient();
  if (client) {
    try {
      const { error } = await client.from('proposal_submissions').insert({
        id,
        jenis: input.jenis,
        nama: input.nama,
        nim: input.nim,
        judul: input.judul,
        masalah: input.masalah,
        tujuan: input.tujuan,
        metode: input.metode,
        sumber_data: input.sumber_data,
        skor: input.skor,
        ringkasan: input.ringkasan,
        analisis: input.analisis,
        created_at,
      });
      if (!error) return { ok: true, channel: 'supabase', id };
      // jatuh ke lokal bila tabel belum dibuat / RLS menolak
    } catch {
      /* jaringan gagal — lanjut ke lokal */
    }
  }

  const items = readLocal();
  items.unshift({ ...input, id, created_at, channel: 'lokal' });
  writeLocal(items.slice(0, 50));
  return { ok: true, channel: 'lokal', id };
}

/** Daftar tersimpan (dari Supabase bila ada, selalu digabung dengan lokal). */
export async function listSubmissions(): Promise<StoredSubmission[]> {
  const lokal = readLocal();

  const client = await getClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('proposal_submissions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      if (!error && data) {
        const remote = (data as StoredSubmission[]).map((d) => ({
          ...d,
          channel: 'supabase' as const,
        }));
        const seen = new Set(remote.map((r) => r.id));
        return [...remote, ...lokal.filter((l) => !seen.has(l.id))];
      }
    } catch {
      /* abaikan — pakai lokal */
    }
  }
  return lokal;
}

export type SubmissionStatus = 'approved' | 'rejected' | 'pending';

const STATUS_TAG: Record<SubmissionStatus, string> = {
  approved: 'VALIDASI:DISETUJUI',
  rejected: 'VALIDASI:DITOLAK',
  pending: 'MENUNGGU VALIDASI',
};

/** Status validasi dosen dibaca dari awalan ringkasan (kompatibel data lama). */
export function submissionStatus(item: StoredSubmission): SubmissionStatus {
  if (item.ringkasan.startsWith('VALIDASI:DISETUJUI')) return 'approved';
  if (item.ringkasan.startsWith('VALIDASI:DITOLAK')) return 'rejected';
  return 'pending';
}

function withStatus(ringkasan: string, status: SubmissionStatus): string {
  const clean = ringkasan.replace(
    /^(VALIDASI:DISETUJUI|VALIDASI:DITOLAK|MENUNGGU VALIDASI) — /,
    '',
  );
  return `${STATUS_TAG[status]} — ${clean}`;
}

/** Tetapkan status validasi dosen. Supabase bila tersedia, lalu lokal. */
export async function setSubmissionStatus(
  id: string,
  status: SubmissionStatus,
): Promise<boolean> {
  const client = await getClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('proposal_submissions')
        .select('ringkasan')
        .eq('id', id)
        .single();
      if (!error && data?.ringkasan) {
        const { error: upErr } = await client
          .from('proposal_submissions')
          .update({ ringkasan: withStatus(data.ringkasan as string, status) })
          .eq('id', id);
        if (!upErr) return true;
      }
    } catch {
      /* lanjut ke lokal */
    }
  }
  const items = readLocal();
  const idx = items.findIndex((x) => x.id === id);
  if (idx < 0) return false;
  items[idx] = { ...items[idx], ringkasan: withStatus(items[idx].ringkasan, status) };
  writeLocal(items);
  return true;
}

/** Unduh semua submission sebagai file JSON. */
export function exportSubmissions(items: StoredSubmission[]): void {
  const blob = new Blob([JSON.stringify(items, null, 2)], {
    type: 'application/json',
  });
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = `proposal-submissions-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(href);
}

/** Salin ringkasan analisis sebagai teks — siap dikirim via WhatsApp/email. */
export function buildShareText(
  input: { nama: string; nim: string; jenis: Jenis; judul: string },
  analysis: Analysis,
): string {
  const lines = [
    `DRAFT PROPOSAL ${input.jenis === 'ta' ? 'TUGAS AKHIR' : 'PKM'}`,
    `Nama: ${input.nama || '-'}`,
    `NIM: ${input.nim || '-'}`,
    `Judul: ${input.judul}`,
    '',
    `Skor selaras: ${analysis.overall}/100 — ${analysis.grade}`,
    '',
    'Dimensi:',
    ...analysis.dimensions.map(
      (d) => `  • ${d.label}: ${d.score} — ${d.note}`,
    ),
    '',
    'Rekomendasi judul:',
    ...analysis.titles.map((t, i) => `  ${i + 1}. ${t.title} (${t.fit})`),
    '',
    'Tindakan perbaikan:',
    ...analysis.actions.map((a) => `  [${a.priority}] ${a.text}`),
    '',
    `Dianalisis otomatis pada ${new Date(analysis.generatedAt).toLocaleString('id-ID')}`,
  ];
  return lines.join('\n');
}
