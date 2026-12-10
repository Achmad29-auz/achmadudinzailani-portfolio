# Setup Platform Pembimbingan (Supabase + LLM opsional)

Platform ini berfungsi **penuh tanpa Supabase** — analisis, dashboard, judul
alternatif, dan rekomendasi sumber data semuanya berjalan di browser mahasiswa.
Supabase hanya dipakai untuk dua hal tambahan:

1. **Menyimpan draft** di server supaya Anda menerima semua kiriman.
2. **Memperhalus judul** lewat model bahasa besar (opsional).

Sampai di-setup, platform otomatis memakai **cadangan lokal** (localStorage)
dan mahasiswa tetap bisa menyalin/mengirim ringkasan via WhatsApp.

---

## A. Tanpa Supabase (sudah aktif sekarang)

Tidak perlu melakukan apa pun. Status di dashboard tertulis
`penyimpanan lokal`.

---

## B. Aktifkan penyimpanan server (±10 menit)

### B1. Buat proyek

1. Buka <https://supabase.com> → **New project**.
2. Catat **Project URL** dan **anon key** (Settings → API).

### B2. Jalankan SQL

Supabase Dashboard → **SQL Editor** → **New query** → tempel isi
[`supabase/setup.sql`](supabase/setup.sql) → **Run**.

Hasil: tabel `proposal_submissions` + indeks + dua policy RLS
(anon boleh insert & select).

### B3. Isi variabel lingkungan

Karena publishable key bersifat publik by design (Supabase: "safe to use in a browser" bila RLS diaktifkan), nilai sudah ter-commit ke file `.env` di repo root:

`.env` berisi:

```
VITE_SUPABASE_URL=https://zndmhnrzsbceoweoizmd.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_I7g-CsUUGboTobDLZvr30w_nsM5Prsb
```

Vite otomatis membaca `.env` saat `npm run build`, jadi workflow GitHub Pages otomatis memuatnya.
Jika nanti project Supabase berubah, cukup edit `.env` lalu commit + deploy.

### B4. Verifikasi

```powershell
npm.cmd run build
npm.cmd run preview -- --port 4173 --strictPort
```

Buka halaman → kirim draft → label di bawah tombol berubah menjadi
`server aktif`, dan muncul pesan
*"Tersimpan di server. Achmad Udin Zailani menerima ringkasan untuk ditinjau."*

---

## C. Aktifkan usulan judul lewat LLM (opsional)

Butuh CLI Supabase: `npm i -g supabase` lalu `supabase login`.

```powershell
supabase init                      # sekali saja (folder supabase/ sudah ada)
supabase functions deploy propose-titles --no-verify-jwt
supabase secrets set LLM_API_KEY=<kunci-gratuit-Groq>
```

- Kunci model **hanya** disimpan di Supabase sebagai secret — tidak pernah
  masuk ke bundel statis situs.
- Endpoint & model default sudah Groq (gratis): `https://api.groq.com/openai/v1/chat/completions`
  dan `llama-3.3-70b-versatile`. Untuk provider lain, ganti dengan:

```powershell
supabase secrets set LLM_API_URL=https://api.openai.com/v1/chat/completions LLM_MODEL=gpt-4o-mini
```

Setelah aktif, tombol **"Perhalus dengan model bahasa besar"** muncul di
kartu usulan judul. Bila fungsi belum di-deploy, tombol tetap tersembunyi dan
tiga usulan dari mesin lokal tetap ditampilkan — tidak ada tampilan rusak.

---

## D. Struktur kode

| File | Tugas |
| --- | --- |
| `src/data/expertise.ts` | Ontologi 3 arah riset + kata kunci berbobot |
| `src/data/dataSources.ts` | Registri sumber data (semua link diuji 10 Des 2026) |
| `src/lib/engine.ts` | Mesin analisis lokal: 5 dimensi, skor, judul, sumber |
| `src/lib/storage.ts` | Simpan ke Supabase, jatuh ke localStorage |
| `src/lib/exportDoc.ts` | Ekspor semua draf tersimpan sebagai PDF / DOCX (tanpa pustaka tambahan) |
| `src/lib/llm.ts` | Pemanggilan Edge Function (opsional, lazy-load) |
| `src/components/charts.tsx` | Gauge, radar, bar — SVG murni, tanpa pustaka grafik |
| `src/components/Pembimbingan.tsx` | Formulir + dashboard hasil |
| `supabase/setup.sql` | DDL tabel + policy RLS |
| `supabase/functions/propose-titles/index.ts` | Proxy LLM sisi server |

### Prinsip yang dijaga

- **Tidak ada link tanpa uji resolve.** Domain mati (Garuda, pdatin) dicatat di
  `DEAD_LINKS_LOG` dan tidak boleh dimasukkan lagi.
- **Skor transparan.** Setiap angka punya catatan dan daftar istilah pemicunya.
- **Manusia tetap menentukan.** Agent AI hanya menyiapkan ringkasan;
  keputusan akhir tetap di Achmad Udin Zailani, dengan gerbang persetujuan
  `workflow_dispatch` yang sudah berlaku untuk deploy.
