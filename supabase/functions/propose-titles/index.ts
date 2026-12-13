// ============================================================================
// Supabase Edge Function: propose-titles
//
// Memperhalus/membuat rekomendasi judul dari ide mahasiswa dengan model
// bahasa besar. Kunci API hanya di sisi server (Supabase Secrets), tidak
// pernah masuk ke bundel statis situs.
//
// Deploy (sekali, oleh pemilik proyek):
//   supabase functions deploy propose-titles --no-verify-jwt
//   supabase secrets set LLM_API_KEY=<kunci Groq dari console.groq.com/keys>
// Opsional: LLM_MODEL (default berurutan: openai/gpt-oss-20b, qwen/qwen3.8-27b,
// openai/gpt-oss-120b — model gratis Groq per 2026), LLM_API_URL.
// Panduan lengkap: supabase/DEPLOY_LLM.md
// ============================================================================

// Hanya origin situs produksi (+ localhost untuk pengembangan) yang diizinkan.
const ALLOWED_ORIGINS = ['https://achmad29-auz.github.io'];

function corsFor(req: Request): Record<string, string> {
  const origin = req.headers.get('Origin') ?? '';
  const allowed =
    ALLOWED_ORIGINS.includes(origin) ||
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return {
    'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

const jsonFor = (req: Request, body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsFor(req), 'Content-Type': 'application/json' },
  });

// Rate limit sederhana per IP (best effort per isolat edge runtime).
const hits = new Map<string, number[]>();
function rateOk(req: Request): boolean {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'anon';
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length <= 15;
}

interface ReqBody {
  jenis?: string;
  pkmType?: string;
  ide?: string;
  judul?: string;
  masalah?: string;
  tujuan?: string;
  metode?: string;
  area?: string;
}

const cut = (s: unknown, max: number): string =>
  typeof s === 'string' ? s.trim().slice(0, max) : '';

const DEFAULT_MODELS = [
  'openai/gpt-oss-20b',
  'qwen/qwen3.8-27b',
  'openai/gpt-oss-120b',
];

function parseTitles(content: string): string[] {
  const cleaned = content
    .replace(/```(?:json)?/gi, '')
    .trim();
  const tryParse = (txt: string): string[] => {
    try {
      const p = JSON.parse(txt) as { titles?: unknown };
      if (!Array.isArray(p.titles)) return [];
      return p.titles
        .filter((t): t is string => typeof t === 'string')
        .map((t) => t.trim())
        .filter((t) => t.length >= 12)
        .slice(0, 5);
    } catch {
      return [];
    }
  };
  let titles = tryParse(cleaned);
  if (titles.length) return titles;
  const m = cleaned.match(/\{[\s\S]*\}/);
  if (m) titles = tryParse(m[0]);
  return titles;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsFor(req) });
  if (req.method !== 'POST') return jsonFor(req, { error: 'method not allowed' }, 405);
  if (!rateOk(req)) return jsonFor(req, { error: 'terlalu banyak permintaan, coba lagi sebentar' }, 429);

  const apiKey = Deno.env.get('LLM_API_KEY');
  if (!apiKey) return jsonFor(req, { error: 'LLM_API_KEY belum diatur' }, 501);

  let body: ReqBody;
  try {
    body = await req.json();
  } catch {
    return jsonFor(req, { error: 'body bukan JSON valid' }, 400);
  }

  const ide = cut(body.ide, 1200) || cut(body.masalah, 1200);
  const judulAwal = cut(body.judul, 300);
  if (ide.length < 20 && judulAwal.length < 10) {
    return jsonFor(req, { error: 'ide/judul terlalu pendek' }, 400);
  }

  const isPkm = body.jenis === 'pkm';
  const prompt = [
    'Anda dosen pembimbing yang membantu mahasiswa merumuskan judul proposal yang tajam dan ilmiah.',
    'Aturan keras: JANGAN mengubah tujuan dan topik dari ide mahasiswa. Pertahankan objek, masalah, dan pendekatan metodenya; hanya pertajam redaksi dan sudut pandang.',
    `Jenis tugas: ${isPkm ? `PKM ${cut(body.pkmType, 20) || ''}` : 'Tugas Akhir (TA)'}.`,
    `Arah riset dosen pembimbing: ${cut(body.area, 160) || 'tidak disebutkan'}.`,
    ide ? `Ide mahasiswa: ${ide}` : '',
    judulAwal ? `Rumusan awal mahasiswa: ${judulAwal}` : '',
    cut(body.tujuan, 500) ? `Tujuan: ${cut(body.tujuan, 500)}` : '',
    cut(body.metode, 500) ? `Metode: ${cut(body.metode, 500)}` : '',
    'Buat 5 alternatif judul berbahasa Indonesia yang berbeda sudut pandang (mis. fokus metode, fokus objek/lokasi, fokus luaran/dampak), masing-masing 8–16 kata, spesifik dan terukur bila mungkin.',
    'Balas HANYA dengan JSON valid: {"titles":["...","...","...","...","..."],"catatan":"satu kalimat alasan singkat"}',
  ].filter(Boolean).join('\n');

  const apiUrl = Deno.env.get('LLM_API_URL') ??
    'https://api.groq.com/openai/v1/chat/completions';
  const envModel = Deno.env.get('LLM_MODEL');
  const models = envModel ? [envModel, ...DEFAULT_MODELS] : DEFAULT_MODELS;

  let lastError = 'tidak ada model berhasil';
  for (const model of models) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          max_completion_tokens: 4000,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: 'Anda penulis judul penelitian berbahasa Indonesia yang presisi. Balas hanya JSON.' },
            { role: 'user', content: prompt },
          ],
        }),
        signal: AbortSignal.timeout(25000),
      });
      if (!res.ok) {
        lastError = `${model} mengembalikan ${res.status}`;
        continue;
      }
      const data = await res.json();
      const content: string = data?.choices?.[0]?.message?.content ?? '';
      const titles = parseTitles(content);
      if (!titles.length) {
        lastError = `${model} tidak mengembalikan judul valid`;
        continue;
      }
      return jsonFor(req, {
        titles,
        catatan: 'Dihasilkan model bahasa besar; tujuan penelitian mahasiswa tidak diubah.',
        model,
      });
    } catch (e) {
      lastError = `${model} gagal: ${String(e).slice(0, 120)}`;
    }
  }
  return jsonFor(req, { error: `semua model gagal — terakhir: ${lastError}` }, 502);
});
