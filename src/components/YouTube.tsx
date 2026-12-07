import { Youtube, FileText, PlayCircle } from 'lucide-react';
import { LINKS } from '@/data/content';

const VIDEOS = [
  {
    title: 'RAG untuk Kampus: Chatbot yang Bisa Diaudit',
    desc: 'Bagaimana chatbot akademik menjawab dengan sumber yang jelas dan transparan.',
    duration: 'Segera hadir',
  },
  {
    title: 'AI untuk UMKM: Mulai dari yang Hemat Komputasi',
    desc: 'Cara UMKM memanfaatkan AI tanpa biaya infrastruktur yang besar.',
    duration: 'Segera hadir',
  },
  {
    title: 'FR-OBE: Menyiapkan Lulusan Relevan di Era AI',
    desc: 'Membahas agenda kurikulum dan employability berbasis skill.',
    duration: 'Segera hadir',
  },
  {
    title: 'AI & Kesehatan Mental: Adaptif Budaya, Tetap Etis',
    desc: 'Psychoeducation adaptif budaya — bersifat edukasi, bukan diagnosis.',
    duration: 'Segera hadir',
  },
];

export default function YouTube() {
  return (
    <section id="youtube" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-ember">
              YOUTUBE / MEDIA
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              AI yang Berguna — Achmad Udin Zailani
            </h2>
            <p className="mt-3 text-base text-navy-muted">
              "AI yang Paham Manusia, Bukan Menggantikan." Riset AI, bahasa manusia — dari kampus untuk masyarakat.
            </p>
          </div>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
          >
            <Youtube className="h-5 w-5" aria-hidden />
            Kunjungi YouTube
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEOS.map((v) => (
            <article
              key={v.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-video bg-gradient-to-br from-navy via-navy-light to-brand">
                <div className="grid h-full place-items-center">
                  <PlayCircle
                    className="h-12 w-12 text-white/80 transition group-hover:scale-110"
                    aria-hidden
                  />
                </div>
                <span className="absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">
                  {v.duration}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-sm font-bold leading-snug text-navy">
                  {v.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-muted">
                  {v.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ember/25 bg-ember-soft/60 p-5">
          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden />
          <p className="text-sm text-navy-muted">
            <span className="font-semibold text-navy">Referensi materi video: </span>
            <a
              href={LINKS.driveRef}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:text-ember transition-colors underline underline-offset-2"
            >
              folder referensi (Google Drive)
            </a>
            {' '}— dikumpulkan sebagai bahan produksi konten.
          </p>
        </div>
      </div>
    </section>
  );
}
