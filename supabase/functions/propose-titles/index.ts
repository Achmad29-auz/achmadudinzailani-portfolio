// ============================================================================
// Supabase Edge Function: propose-titles
//
// Tugas: memperhalus usulan judul proposal dengan model bahasa besar.
// Kunci API model TIDAK pernah masuk ke bundel statis — disimpan sebagai
// Secret di Supabase dan hanya dibaca di sini (sisi server).
//
// Deploy:
//   supabase functions deploy propose-titles --no-verify-jwt
//   supabase secrets set LLM_API_KEY=...
//
// Default memakai endpoint OpenAI-compatible Groq (model gratis llama-3.3-70b-versatile).
// Ganti LLM_API_URL bila memakai provider lain (OpenAI, Together, OpenRouter, dll).
// ============================================================================

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });

interface ReqBody {
  jenis?: string;
  judul?: string;
  masalah?: string;
  tujuan?: string;
  metode?: string;
  area?: string;
}

const cut = (s: unknown, max: number): string =>
  typeof s === 'string' ? s.slice(0, max) : '';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);

  const apiKey = Deno.env.get('LLM_API_KEY');
  if (!apiKey) return json({ error: 'LLM_API_KEY belum diatur' }, 501);

  let body: ReqBody;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'body bukan JSON valid' }, 400);
  }

  const judul = cut(body.judul, 300);
  if (judul.trim().length < 10) {
    return json({ error: 'judul terlalu pendek' }, 400);
  }

  const prompt = [
    'Anda membantu dosen pembimbing menyarankan judul penelitian yang lebih tajam.',
    'Aturan: JANGAN mengubah tujuan penelitian mahasiswa. Pertahankan topik, objek, dan metode yang ada.',
    'Hanya memperhalus redaksi agar judul lebih spesifik, terukur, dan ilmiah.',
    `Jenis: ${body.jenis === 'pkm' ? 'PKM' : 'Tugas Akhir'}`,
    `Arah riset dosen: ${cut(body.area, 120) || 'tidak disebutkan'}`,
    `Judul awal: ${judul}`,
    `Rumusan masalah: ${cut(body.masalah, 700)}`,
    `Tujuan: ${cut(body.tujuan, 500)}`,
    `Metode: ${cut(body.metode, 500)}`,
    'Balas HANYA dengan JSON valid berbentuk {"titles":["...","...","..."]}, 3 sampai 5 judul, tanpa teks lain.',
  ].join('\n');

  try {
    const apiUrl = Deno.env.get('LLM_API_URL') ??
      'https://api.groq.com/openai/v1/chat/completions';
    const model = Deno.env.get('LLM_MODEL') ?? 'llama-3.3-70b-versatile';

    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: 'Anda penulis judul penelitian berbahasa Indonesia yang presisi.' },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (!res.ok) {
      return json({ error: `model mengembalikan ${res.status}` }, 502);
    }

    const data = await res.json();
    const content: string = data?.choices?.[0]?.message?.content ?? '';

    let parsed: { titles?: unknown };
    try {
      parsed = JSON.parse(content);
    } catch {
      // model kadang membungkus JSON dengan backtick — bersihkan dulu
      const m = content.match(/\{[\s\S]*\}/);
      if (!m) return json({ error: 'respons model tidak berupa JSON' }, 502);
      parsed = JSON.parse(m[0]);
    }

    const titles = Array.isArray(parsed.titles)
      ? parsed.titles.filter((t): t is string => typeof t === 'string').slice(0, 5)
      : [];

    if (!titles.length) return json({ error: 'judul kosong' }, 502);

    return json({
      titles,
      catatan: 'Dihasilkan model bahasa besar; tujuan penelitian tidak diubah.',
    });
  } catch (e) {
    return json({ error: `gagal memanggil model: ${String(e).slice(0, 200)}` }, 502);
  }
});
