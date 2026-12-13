# Mengaktifkan LLM Pembimbingan (sekali saja, ±5 menit)

Edge Function `propose-titles` sudah ada di repo. Yang kurang hanya **kunci API**
disimpan sebagai Secret Supabase (tidak pernah masuk ke bundel situs).

## 1) Buat API key Groq (gratis, tanpa kartu kredit)
1. Buka https://console.groq.com/keys → login → **Create API Key**.
2. Salin kuncinya (mulai `gsk_...`). **Jangan dibagikan ke siapa pun.**

Model gratis Groq saat ini (terverifikasi di dokumen resmi Groq):
`openai/gpt-oss-20b` (utama), `qwen/qwen3.8-27b`, `openai/gpt-oss-120b` (cadangan).
Batas gratis per model: 30 request/menit, 1.000 request/hari — jauh lebih dari
cukup untuk rekomendasi judul. Groq tidak melatih model dari input/output
(Services Agreement), tanpa kartu kredit untuk mulai.

## 2) Deploy fungsi + pasang kunci — pilih salah satu cara

### Cara A — Dashboard Supabase (tanpa instal apa pun)
1. Buka https://supabase.com/dashboard/project/zndmhnrzsbceoweoizmd/functions
2. **Create a new function** → nama persis `propose-titles` → tempel seluruh isi
   `supabase/functions/propose-titles/index.ts` → Deploy.
3. Di fungsi itu → **Settings / Secrets** → tambahkan secret `LLM_API_KEY` = kunci Groq.
4. Selesai. Situs (yang sudah memakai anon key yang sama) langsung memanggilnya.

### Cara B — CLI (PowerShell, dari folder repo)
```powershell
$env:SUPABASE_ACCESS_TOKEN = "<token dari supabase.com/dashboard/account/tokens>"
npx supabase link --project-ref zndmhnrzsbceoweoizmd
npx supabase functions deploy propose-titles --no-verify-jwt
npx supabase secrets set LLM_API_KEY=<kunci Groq>
```

## 3) Verifikasi
Buka situs → Pembimbingan → isi ide → Buat rekomendasi judul.
Di bawah judul terpilih akan muncul status:
- **“Judul disempurnakan model AI…”** (berhasil), atau
- **“Judul dari mesin lokal — AI belum terhubung.”** (fungsi belum aktif / kunci salah)

Bila gagal terus, cek log di Dashboard → Edge Functions → propose-titles → Logs.
Jangan pernah menulis kunci ke file repo, `.env` situs, atau chat.
