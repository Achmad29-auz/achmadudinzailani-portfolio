# Video: AI untuk UMKM — Mulai dari yang Hemat Komputasi

Video edukasi pendek (±57 detik, 16:9) untuk section YouTube situs personal.
Narasi: AI Bahasa Indonesia profesional (bukan kloning suara — lihat catatan
suara di bawah). Visual: animasi editorial maroon Telkom University dengan
caption narasi terbakar (burned-in) di setiap scene.

## Naskah & storyboard

| # | Visual | Narasi |
| --- | --- | --- |
| 1 | Judul besar di atas gradasi maroon + ilustrasi toko & ponsel | "Banyak UMKM ingin memakai AI, tetapi terkendala biaya. Padahal, mulainya bisa hemat komputasi." |
| 2 | Checklist data usaha muncul berurutan + clipboard | "Pertama, rapikan data usaha Anda: daftar produk, harga, dan pertanyaan pelanggan yang paling sering muncul." |
| 3 | Mockup ponsel: katalog, template jawaban, chip alat yang sudah ada | "Kedua, gunakan alat yang sudah ada: katalog WhatsApp, dokumen usaha, dan template jawaban yang rapi." |
| 4 | Gelembung pelanggan → asisten, chip emas "Sumber: Katalog Toko" | "Ketiga, buat asisten sederhana yang hanya menjawab dari data usaha Anda sendiri, dengan sumber yang jelas." |
| 5 | Tiga langkah berpanah: uji → perbaiki → naikkan skala | "Uji pada beberapa pelanggan, perbaiki yang keliru, lalu naikkan skala pelan-pelan." |
| 6 | Penutup maroon: Aman · Jelas sumbernya · Terjangkau + kontak | "AI yang baik untuk UMKM bukan yang paling canggih, tetapi yang aman, jelas sumbernya, dan terjangkau dipakai setiap hari." |

## Catatan suara — penting dan transparan

- Narasi versi ini dihasilkan AI (suara Bahasa Indonesia profesional) agar
  video bisa selesai diproduksi sekarang. **Bukan kloning suara Achmad Udin
  Zailani**, dan tidak diklaim sebagai suara beliau.
- Bila ingin suara asli: rekam 6 baris di atas (tempo ±130 kata/menit),
  lalu ganti berkas audio dan render ulang. Visual sudah disinkronkan per
  baris narasi, jadi durasi rekaman baru akan menggeser timing scene secara
  proporsional bila di-render dengan durasi baris yang baru.

## Berkas

| Berkas | Fungsi |
| --- | --- |
| `public/videos/umkm-ai-hemat.mp4` | video final (±57 dtk, 720p, H.264+AAC) |
| `public/videos/umkm-ai-hemat-thumb.jpg` | thumbnail/poster kartu |
| Skrip produksi (lokal, tidak di repo) | render frame PIL + ffmpeg; narasi edge-tts |

## Siap unggah ke YouTube (salin-tempel)

**Judul:** AI untuk UMKM: Mulai dari yang Hemat Komputasi

**Deskripsi:**
`Banyak UMKM ingin memakai AI, tetapi terkendala biaya. Padahal mulainya bisa hemat komputasi: rapikan data produk, pertanyaan pelanggan, dan dokumen usaha — lalu pakai alat yang sudah ada seperti katalog WhatsApp dan template jawaban. Buat asisten sederhana yang hanya menjawab dari data usaha Anda sendiri dengan sumber yang jelas, uji pada beberapa pelanggan, lalu naikkan skala pelan-pelan. AI yang baik bukan yang paling canggih, tetapi yang aman, jelas sumbernya, dan terjangkau dipakai setiap hari. — Achmad Udin Zailani, Telkom University Jakarta (KK Insight).`

**Tag:** `AI untuk UMKM, UMKM digital, hemat komputasi, asisten AI, literasi digital, Telkom University`

## Produksi (ringkas)

1. Narasi per baris → WAV (16 kHz mono), digabung dengan jeda 0,45 dtk.
2. Animasi digambar per-frame (1280×720, 24 fps) dengan PIL mengikuti
   durasi tiap baris narasi.
3. Frame JPEG digabung ffmpeg (libx264 + AAC) menjadi MP4.
