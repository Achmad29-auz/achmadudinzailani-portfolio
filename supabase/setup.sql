-- ============================================================================
-- Platform Pembimbingan — setup tabel Supabase
-- Jalankan di: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================================

create table if not exists public.proposal_submissions (
  id           uuid primary key,
  jenis        text not null check (jenis in ('ta', 'pkm')),
  nama         text not null default '',
  nim          text not null default '',
  judul        text not null,
  masalah      text not null default '',
  tujuan       text not null default '',
  metode       text not null default '',
  sumber_data  jsonb not null default '[]'::jsonb,
  skor         integer not null default 0,
  ringkasan    text not null default '',
  analisis     jsonb not null default '{}'::jsonb,
  created_at   timestamptz not null default now()
);

create index if not exists proposal_submissions_created_at_idx
  on public.proposal_submissions (created_at desc);

-- ── Row Level Security ──────────────────────────────────────────────────────
-- Anon boleh MENULIS (kirim draft) dan MEMBACA daftar sendiri secara terbatas.
-- Kunci API anon tidak pernah disimpan di bundel statis untuk operasi sensitif;
-- semua akses tetap terbatas policy di bawah.
alter table public.proposal_submissions enable row level security;

drop policy if exists "anon dapat mengirim draft" on public.proposal_submissions;
create policy "anon dapat mengirim draft"
  on public.proposal_submissions
  for insert
  to anon
  with check (true);

drop policy if exists "anon dapat membaca draft" on public.proposal_submissions;
create policy "anon dapat membaca draft"
  on public.proposal_submissions
  for select
  to anon
  using (true);

-- Catatan: bila ingin mahasiswa HANYA mengirim (tidak membaca draft orang lain),
-- hapus policy "anon dapat membaca draft" dan gunakan Service Role key di sisi
-- server (Edge Function) untuk membaca.
