// ============================================================================
// Supabase Edge Function: notify-whatsapp
//
// Mengirim notifikasi WhatsApp ke dosen pembimbing saat mahasiswa menyetujui
// satu judul rekomendasi. Token Fonnte & nomor WA hanya di sisi server:
//   supabase secrets set FONNTE_TOKEN=... SUPERVISOR_WA=62812xxxxxxx
// Tanpa keduanya fungsi menjawab 501 (frontend mengabaikannya dengan aman).
// ============================================================================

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

const hits = new Map<string, number[]>();
function rateOk(req: Request): boolean {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'anon';
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length <= 10;
}

const cut = (s: unknown, max: number): string =>
  typeof s === 'string' ? s.trim().slice(0, max) : '';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsFor(req) });
  if (req.method !== 'POST') return jsonFor(req, { error: 'method not allowed' }, 405);
  if (!rateOk(req)) return jsonFor(req, { error: 'terlalu banyak permintaan' }, 429);

  const token = Deno.env.get('FONNTE_TOKEN');
  const target = Deno.env.get('SUPERVISOR_WA') || Deno.env.get('WA_TARGET');
  if (!token || !target) {
    return jsonFor(req, { error: 'notifikasi WA belum dikonfigurasi', sent: false }, 501);
  }

  let body: { id?: unknown; judul?: unknown; ide?: unknown; jenis?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonFor(req, { error: 'body bukan JSON valid' }, 400);
  }
  const judul = cut(body.judul, 220);
  if (judul.length < 10) return jsonFor(req, { error: 'judul tidak valid' }, 400);
  const ide = cut(body.ide, 300);
  const id = cut(body.id, 64);
  const jenis = cut(body.jenis, 40) || 'proposal';

  const message = [
    'Pembimbingan — judul baru dipilih mahasiswa',
    '',
    `Judul: ${judul}`,
    ide ? `Ide: ${ide}` : '',
    id ? `ID draf: ${id}` : '',
    '',
    'Silakan login ke panel Pembimbingan di situs, buka draf ini, lakukan riset Scopus AI dari judul tersebut, lalu terbitkan draf awal + sitasi untuk mahasiswa.',
    'https://achmad29-auz.github.io/achmadudinzailani-portfolio/#pembimbingan',
  ].filter(Boolean).join('\n');

  try {
    const form = new URLSearchParams();
    const digits = target.replace(/[^0-9]/g, '');
    form.set('target', digits);
    form.set('message', message);
    // Nomor sudah berawalan kode negara 62 -> jangan kirim countryCode lagi
    // (menghindari awalan ganda 6262...). Nomor lokal diawali 0 -> pakai 62.
    if (!digits.startsWith('62')) form.set('countryCode', '62');
    const res = await fetch('https://api.fonnte.com/send', {
      method: 'POST',
      headers: { Authorization: token },
      body: form,
    });
    const txt = await res.text();
    let fonnteOk = res.ok;
    let detail = txt.slice(0, 300);
    try {
      const j = JSON.parse(txt) as { status?: unknown; success?: unknown; message?: unknown };
      if (j.status === false || j.success === false) fonnteOk = false;
      if (typeof j.message === 'string') detail = j.message;
    } catch {
      /* body bukan JSON — pakai cuplikan teks */
    }
    if (!fonnteOk) {
      return jsonFor(req, { error: `fonnte ${res.status}: ${detail}`, sent: false }, 502);
    }
    return jsonFor(req, { sent: true, jenis, fonnte: detail });
  } catch (e) {
    return jsonFor(req, { error: `gagal kirim WA: ${String(e).slice(0, 160)}`, sent: false }, 502);
  }
});
