# Project memory

## Product intent & audience

- Situs web personal akademik satu halaman untuk Achmad Udin Zailani, S.Kom., M.Kom. — dosen S1 Teknologi Informasi & Ketua KK Insight, Telkom University Kampus Jakarta; anggota tim AILO (Center of Excellence).
- Bahasa konten: Indonesia, profesional tapi hangat, jargon minim.
- Tujuan: menampilkan riset, pengajaran, dampak masyarakat, thought leadership (WEF 2027 / FR-OBE / Human-Centered AI); mengarahkan pengunjung ke kolaborasi, publikasi, YouTube, kontak.
- Audiens: mahasiswa, rekan akademik, mitra riset (termasuk Universiti Malaysia Sabah), masyarakat/UMKM.

## Brand personality & voice

- Kredibel + hangat; "AI yang memahami manusia" sebagai pesan utama.
- Human-Centered AI sebagai identitas: SAFE AI, RAG for Public Service, AI for Wellbeing, Hilirisasi & UMKM.

## Visual design & UX direction

- Palet kini hangat bernuansa identitas Telkom University (revisi dari teal/navy/oranye awal): merah Tel-U sebagai warna utama (pengganti teal), charcoal brown sebagai pengganti navy, terracotta/copper sebagai aksen (pengganti oranye), background off-white dengan sentuhan blush merah lembut.
- Section riset, pengajaran, YouTube, kontak, dan hover menu memakai background hangat yang konsisten; foto profil menyatu via efek blend lembut.
- Keterbacaan dijaga: kontras teks dan tombol tetap dipertahankan setelah pergantian palet.
- Banyak white space, card halus, rounded corners; mobile-first, cepat, aksesibel.
- Struktur 12 section dalam satu halaman: Navbar sticky ("Ajak Kolaborasi" CTA), Hero, Tentang, Statistik sitasi (bar chart per tahun 2019–2026), Riset (3 kartu), Publikasi (6 kartu "Terverifikasi" + DOI), Pengajaran, Dampak & Hilirisasi (4 project cards), WEF 2027 & FR-OBE, YouTube (placeholder video cards), Kontak (form), Footer.
- SEO dasar: title, meta description, Open Graph.
- Avatar inisial "AZ" (dulu gradient teal-navy, kini menyatu dengan palet hangat); form kontak memakai mailto tanpa server.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX + Tailwind, ikon lucide-react, alias `@/` (sesuai instruksi global di `.bolt/prompt` — tidak diulang di sini).
- Palet diganti dari teal/navy/oranye ke merah Tel-U / charcoal brown / terracotta atas permintaan user ("nuansa warna lebih hangat, background warna Telkom University"); lint dan build lolos tanpa error.
- Link resmi dipakai: Scholar, SINTA, Scopus, ORCID, AILO, KK Insight, LinkedIn, DOI Sinkron (10.33395/sinkron.v10i3.16088), DOI JQAI (10.63913/jqai.v1i3.20), Drive folder sebagai "referensi materi" (tidak di-embed).
- Tombol "Kunjungi YouTube" masih `#` (link kanal belum ada); ganti nanti.
- Metrik Scholar (396 sitasi, h-index 10, i10-index 10) ditampilkan dengan akses 2026-12-06.
- Kolaborasi UMS difrasiskan sebagai "kolaborasi riset/afiliasi publikasi UMS" — bukan klaim gelar/kedudukan yang belum dikonfirmasi.
- Produk kesehatan mental (SahabatTenang-ID/MY) wajib berlabel "psychoeducation, bukan diagnosis".
- Tidak mengarang gelar/klaim; konten hanya dari data yang diberikan user.

## Open questions & assumptions

- Link YouTube kanal asli masih placeholder; menunggu URL kanal "AI yang Berguna — Achmad Udin Zailani".
- Foto profil asli belum tersedia (sementara avatar inisial "AZ").
- Video YouTube berupa kartu placeholder/rencana (RAG Kampus, AI untuk UMKM, FR-OBE, AI Kesehatan Mental).
- Tahun referensi © 2026 dan data Scholar per 2026-12-06 digunakan sesuai spesifikasi user; perlu verifikasi bila waktu nyata berbeda.
- Hex eksak palet baru belum dikonfirmasi user — asumsi merah Tel-U, charcoal brown, terracotta/copper, blush off-white sebagai implementasi "hangat + Telkom University".