// ============================================================================
// Supabase Edge Function: submission-update
//
// Memperbarui isi draf milik mahasiswa sendiri (berdasarkan UUID acak yang
// menjadi kemampuan aksesnya) HANYA selama statusnya masih MENUNGGU VALIDASI.
// Setelah dosen menerbitkan draf (DRAF:SIAP) atau memvalidasi, update ditolak.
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
  return arr.length <= 30;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const cut = (s: unknown, max: number): string =>
  typeof s === 'string' ? s.slice(0, max) : '';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsFor(req) });
  if (req.method !== 'POST') return jsonFor(req, { error: 'method not allowed' }, 405);
  if (!rateOk(req)) return jsonFor(req, { error: 'terlalu banyak permintaan' }, 429);

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) return jsonFor(req, { error: 'layanan belum dikonfigurasi' }, 501);

  let body: { id?: unknown; judul?: unknown; masalah?: unknown; tujuan?: unknown; metode?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonFor(req, { error: 'body bukan JSON valid' }, 400);
  }
  const id = cut(body.id, 64);
  if (!UUID_RE.test(id)) return jsonFor(req, { error: 'id tidak valid' }, 400);

  const base = url.replace(/\/$/, '');
  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const curRes = await fetch(
    `${base}/rest/v1/proposal_submissions?select=ringkasan&id=eq.${id}`,
    { headers },
  );
  if (!curRes.ok) return jsonFor(req, { error: 'gagal membaca draf' }, 502);
  const rows = (await curRes.json()) as Array<{ ringkasan?: unknown }>;
  if (!rows?.length) return jsonFor(req, { error: 'not found' }, 404);
  const ringkasan = String(rows[0].ringkasan ?? '');
  if (!ringkasan.startsWith('MENUNGGU VALIDASI')) {
    return jsonFor(req, { error: 'draf sudah diproses dosen' }, 409);
  }

  const upd = await fetch(`${base}/rest/v1/proposal_submissions?id=eq.${id}`, {
    method: 'PATCH',
    headers: { ...headers, Prefer: 'return=minimal' },
    body: JSON.stringify({
      ...(cut(body.judul, 300).trim() ? { judul: cut(body.judul, 300) } : {}),
      masalah: cut(body.masalah, 20000),
      tujuan: cut(body.tujuan, 5000),
      metode: cut(body.metode, 30000),
    }),
  });
  if (!upd.ok) return jsonFor(req, { error: 'gagal memperbarui draf' }, 502);
  return jsonFor(req, { ok: true });
});
