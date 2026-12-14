// ============================================================================
// Supabase Edge Function: submission-status
//
// Mengembalikan HANYA status validasi (pending/approved/rejected) untuk satu
// submission berdasarkan UUID-nya, memakai service role di server. Mahasiswa
// dapat memeriksa status miliknya tanpa membuka akses baca tabel untuk anon.
// UUID submission dibuat acak (crypto.randomUUID) — fungsi ini tidak
// mengembalikan isi proposal apa pun selain status.
// Deploy: supabase functions deploy submission-status --no-verify-jwt
// (SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY tersedia otomatis di runtime.)
// Tanpa dependensi eksternal: query PostgREST langsung via fetch.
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
  return arr.length <= 60;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function statusOf(ringkasan: string): string {
  if (ringkasan.startsWith('VALIDASI:DISETUJUI')) return 'approved';
  if (ringkasan.startsWith('VALIDASI:DITOLAK')) return 'rejected';
  if (ringkasan.startsWith('DRAF:SIAP')) return 'draft-ready';
  return 'pending';
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsFor(req) });
  if (req.method !== 'POST') return jsonFor(req, { error: 'method not allowed' }, 405);
  if (!rateOk(req)) return jsonFor(req, { error: 'terlalu banyak permintaan' }, 429);

  let id = '';
  try {
    const body = await req.json();
    id = typeof body?.id === 'string' ? body.id : '';
  } catch {
    return jsonFor(req, { error: 'body bukan JSON valid' }, 400);
  }
  if (!UUID_RE.test(id)) return jsonFor(req, { error: 'id tidak valid' }, 400);

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) return jsonFor(req, { error: 'layanan belum dikonfigurasi' }, 501);

  const res = await fetch(
    `${url.replace(/\/$/, '')}/rest/v1/proposal_submissions?select=ringkasan,judul,masalah,tujuan,metode&id=eq.${id}`,
    {
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Accept: 'application/json',
      },
    },
  );
  if (!res.ok) return jsonFor(req, { error: 'gagal membaca status' }, 502);
  const rows = (await res.json()) as Array<Record<string, unknown>>;
  if (!rows?.length) return jsonFor(req, { error: 'not found' }, 404);
  const row = rows[0];
  const status = statusOf(String(row.ringkasan ?? ''));
  const body: Record<string, unknown> = { status };
  if (status === 'draft-ready' || status === 'approved') {
    body.draft = {
      judul: String(row.judul ?? ''),
      masalah: String(row.masalah ?? ''),
      tujuan: String(row.tujuan ?? ''),
      metode: String(row.metode ?? ''),
    };
  }
  return jsonFor(req, body);
});
