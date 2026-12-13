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

-- HARDENING (2026-12-13): anon TIDAK dapat membaca/mengubah/menghapus draft
-- orang lain. Baca & ubah status hanya untuk role authenticated (akun dosen
-- yang dibuat manual di Dashboard → Authentication → Users; sign-up publik
-- sebaiknya dimatikan). Status milik mahasiswa sendiri dibaca lewat Edge
-- Function `submission-status` (service role di server, hanya status yang
-- dikembalikan). Tanpa policy DELETE, penghapusan ditolak untuk semua role
-- aplikasi (data hanya bisa dibersihkan lewat Dashboard/SQL oleh pemilik).
drop policy if exists "anon dapat membaca draft" on public.proposal_submissions;
drop policy if exists "lecturer dapat membaca draft" on public.proposal_submissions;
create policy "lecturer dapat membaca draft"
  on public.proposal_submissions
  for select
  to authenticated
  using (true);

drop policy if exists "lecturer dapat mengubah status" on public.proposal_submissions;
create policy "lecturer dapat mengubah status"
  on public.proposal_submissions
  for update
  to authenticated
  using (true)
  with check (true);
