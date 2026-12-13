/**
 * Lapisan LLM opsional.
 *
 * Mesin lokal (src/lib/engine.ts) sudah memberi skor instan tanpa jaringan.
 * Fungsi ini hanya dipakai bila Supabase Edge Function `propose-titles` sudah
 * di-deploy — kunci API disimpan di sisi server, tidak pernah masuk bundel.
 *
 * Bila tidak tersedia, UI tetap jalan penuh dengan hasil mesin lokal.
 */

import { supabaseEnabled } from '@/lib/storage';

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const anon = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

/** Edge function yang melayani permintaan judul. */
const FN = 'propose-titles';

export const llmEnabled = Boolean(supabaseEnabled && url && anon);

export interface LlmRequest {
  jenis: 'ta' | 'pkm';
  /** Kode jenis PKM (mis. PKM-RE) bila jenis === 'pkm'. */
  pkmType?: string;
  /** Teks ide bebas mahasiswa (sumber utama prompt). */
  ide?: string;
  judul: string;
  masalah: string;
  tujuan: string;
  metode: string;
  area: string;
}

export interface LlmResult {
  titles: string[];
  catatan: string;
}

let fnClient: Promise<Awaited<ReturnType<typeof load>> | null> | null = null;

async function load() {
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(url as string, anon as string, {
    auth: { persistSession: false },
  });
}

function getClient() {
  if (!llmEnabled || !url || !anon) return Promise.resolve(null);
  if (!fnClient) fnClient = load().catch(() => null);
  return fnClient;
}

/**
 * Minta parafrase/judul alternatif dari model bahasa besar.
 * Mengembalikan null bila layanan tidak aktif — pemanggil wajib menangani.
 */
export async function proposeTitles(req: LlmRequest): Promise<LlmResult | null> {
  const client = await getClient();
  if (!client) return null;
  try {
    const { data, error } = await client.functions.invoke(FN, { body: req });
    if (error) return null;
    const d = data as { titles?: unknown; catatan?: unknown };
    if (!Array.isArray(d?.titles)) return null;
    return {
      titles: (d.titles as unknown[])
        .filter((t): t is string => typeof t === 'string')
        .slice(0, 5),
      catatan: typeof d.catatan === 'string' ? d.catatan : '',
    };
  } catch {
    return null;
  }
}
